# Changed — Bundle Modifications Report (Part 048 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `48 / 118` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 047](part-047.md) · [Part 049 →](part-049.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L926-L929` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L171-L172) · [Before (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L926-L929)

```diff
-     function Bo(rr, Wr, or) {
-       const mr = rr.vn(67, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setUint32(mr + 0, or, !0), !0
+     function Rx(xx) {
+       return "[object ShadowRoot]" === Object.prototype.toString.call(xx)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L932-L935` → after: `L175-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L175-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L175-L186) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L932-L935)

```diff
-     function No(rr, Wr, or) {
-       const mr = rr.vn(68, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setUint8(mr + 0, or), !0
+     function tx(xx) {
+       try {
+         const Hx = xx.rules || xx.cssRules;
+         if (!Hx) return null;
+         let Kx = xx.href;
+         !Kx && xx.ownerNode && (Kx = xx.ownerNode.baseURI);
+         const rx = Array.from(Hx, (xx => Ax(xx, Kx))).join("");
+         return (Ex = rx).includes(" background-clip: text;") && !Ex.includes(" -webkit-background-clip: text;") && (Ex = Ex.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Ex
+       } catch (Hx) {
+         return null
+       }
+       var Ex
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L938-L942` → after: `L189-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L189-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L189-L215) · [Before (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L938-L942)

```diff
-     function Uo(rr, Wr, or, mr) {
-       const xr = rr.vn(69, Wr, 4 + mr.length);
-       if (xr < 0) return !1;
-       const Vr = rr.view;
-       return Vr.setUint8(xr + 0, or), So(Vr).set(mr, Vr.byteOffset + xr + 4), !0
+     function Ax(xx, Ex) {
+       if (function(xx) {
+           return "styleSheet" in xx
+         }(xx)) {
+         let Ex;
+         try {
+           Ex = tx(xx.styleSheet) || function(xx) {
+             const {
+               cssText: Ex
+             } = xx;
+             if (Ex.split('"').length < 3) return Ex;
+             const Hx = ["@import", `url(${JSON.stringify(xx.href)})`];
+             return "" === xx.layerName ? Hx.push("layer") : xx.layerName && Hx.push(`layer(${xx.layerName})`), xx.supportsText && Hx.push(`supports(${xx.supportsText})`), xx.media.length && Hx.push(xx.media.mediaText), Hx.join(" ") + ";"
+           }(xx)
+         } catch (Hx) {
+           Ex = xx.cssText
+ ... (11 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L944-L949` → after: `L217-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L217-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L217-L259) · [Before (L944-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L944-L949)

```diff
- 
-     function zo(rr, Wr, or, mr, xr) {
-       const Vr = rr.vn(128, Wr, 4 + xr.length);
-       if (Vr < 0) return !1;
-       const Zr = rr.view;
-       return Zr.setUint8(Vr + 0, or), Zr.setUint16(Vr + 2, mr, !0), So(Zr).set(xr, Zr.byteOffset + Vr + 4), !0
+     class bx {
+       constructor() {
+         ox(this, "idNodeMap", new Map), ox(this, "nodeMetaMap", new WeakMap)
+       }
+       getId(xx) {
+         var Ex;
+         if (!xx) return -1;
+         return (null == (Ex = this.getMeta(xx)) ? void 0 : Ex.id) ?? -1
+       }
+       HJ(xx) {
+         return this.idNodeMap.get(xx) || null
+       }
+       getIds() {
+         return Array.from(this.idNodeMap.keys())
+       }
+       getMeta(xx) {
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L952-L955` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L262-L263) · [Before (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L952-L955)

```diff
-     function Do(rr, Wr, or) {
-       const mr = rr.vn(131, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setInt32(mr + 0, or, !0), !0
+     function Qx() {
+       return new bx
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L958-L961` → after: `L266-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L266-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L266-L276) · [Before (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L958-L961)

```diff
-     function po(rr, Wr, or) {
-       const mr = rr.vn(132, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setUint32(mr + 0, or, !0), !0
+     function nx(xx) {
+       let {
+         element: Ex,
+         maskInputOptions: Hx,
+         tagName: Kx,
+         type: rx,
+         value: vx,
+         maskInputFn: Bx
+       } = xx, ox = vx || "";
+       const fx = rx && wx(rx);
+       return (Hx[Kx.toLowerCase()] || fx && Hx[fx]) && (ox = Bx ? Bx(ox, Ex) : "*".repeat(ox.length)), ox
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L964-L967` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L279-L280) · [Before (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L964-L967)

```diff
-     function Ko(rr, Wr, or) {
-       const mr = rr.vn(133, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setUint32(mr + 0, or, !0), !0
+     function wx(xx) {
+       return xx.toLowerCase()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L970-L973` → after: `L284-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L284-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L284-L286) · [Before (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L970-L973)

```diff
-     function Lo(rr, Wr, or) {
-       const mr = rr.vn(144, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setUint8(mr + 0, or), !0
+     function Fx(xx) {
+       const Ex = xx.type;
+       return xx.hasAttribute("data-rr-is-password") ? "password" : Ex ? wx(Ex) : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L976-L980` → after: `L289-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L289-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L289-L297) · [Before (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L976-L980)

```diff
-     function Qo(rr, Wr, or, mr, xr) {
-       const Vr = rr.vn(145, Wr, 12);
-       if (Vr < 0) return !1;
-       const Zr = rr.view;
-       return Zr.setInt32(Vr + 0, or, !0), Zr.setInt32(Vr + 4, mr, !0), Zr.setInt32(Vr + 8, xr, !0), !0
+     function Xx(xx, Ex) {
+       let Hx;
+       try {
+         Hx = new URL(xx, Ex ?? window.location.href)
+       } catch (rx) {
+         return null
+       }
+       const Kx = Hx.pathname.match(/\.([0-9a-z]+)(?:$)/i);
+       return (null == Kx ? void 0 : Kx[1]) ?? null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L983-L987` → after: `L304-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L304-L319) · [Before (L983-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L983-L987)

```diff
-     function Fo(rr, Wr, or, mr) {
-       const xr = rr.vn(256, Wr, 4 + mr.length);
-       if (xr < 0) return !1;
-       const Vr = rr.view;
-       return Vr.setUint16(xr + 0, or, !0), So(Vr).set(mr, Vr.byteOffset + xr + 4), !0
+     function lx(xx, Ex) {
+       return (xx || "").replace(qx, ((xx, Hx, Kx, rx, vx, Bx) => {
+         const ox = Kx || vx || Bx,
+           fx = Hx || rx || "";
+         if (!ox) return xx;
+         if (gx.test(ox) || Vx.test(ox)) return `url(${fx}${ox}${fx})`;
+         if (Ix.test(ox)) return `url(${fx}${ox}${fx})`;
+         if ("/" === ox[0]) return `url(${fx}${function(xx){let Ex="";return Ex=xx.indexOf("//")>-1?xx.split("/").slice(0,3).join("/"):xx.split("/")[0],Ex=Ex.split("?")[0],Ex}(Ex)+ox}${fx})`;
+         const cx = ox.split("#")[0],
+           Tx = ox.substring(cx.length),
+           px = Ex.split("#")[0].split("/"),
+           hx = cx.split("/");
+         px.pop();
+         for (const Ex of hx) "." !== Ex && (".." === Ex ? px.pop() : px.push(Ex));
+         return `url(${fx}${px.join("/")}${Tx}${fx})`
+       }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L990-L993` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L325-L326) · [Before (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L990-L993)

```diff
-     function ao(rr, Wr, or) {
-       const mr = rr.vn(258, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setUint8(mr + 0, or), !0
+     function Mx(xx) {
+       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? xx.replace(kx, "") : xx.replace(Ux, "$1")
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L996-L1003` → after: `L329-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L329-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L329-L378) · [Before (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L996-L1003)

```diff
-     function Co(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
-       const gr = rr.vn(320, Wr, 48 + Rr.length);
-       if (gr < 0) return !1;
-       const Xr = rr.view;
-       Xr.setUint32(gr + 0, or, !0), Xr.setUint16(gr + 4, mr, !0), Xr.setUint16(gr + 6, xr, !0), Xr.setUint32(gr + 8, Vr, !0);
-       for (let nr = 0; nr < 3; nr++) Xr.setFloat64(gr + 12 + 8 * nr, Zr[nr], !0);
-       for (let nr = 0; nr < 3; nr++) Xr.setFloat32(gr + 36 + 4 * nr, dr[nr], !0);
-       return So(Xr).set(Rr, Xr.byteOffset + gr + 48), !0
+     function Jx(xx, Ex) {
+       return function(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const Kx = Array.from(Ex.childNodes),
+           rx = [];
+         let vx = 0;
+         if (Kx.length > 1 && xx && "string" === typeof xx) {
+           let Ex = Mx(xx, Hx);
+           const Bx = Ex.length / xx.length;
+           for (let ox = 1; ox < Kx.length; ox++)
+             if (Kx[ox].textContent && "string" === typeof Kx[ox].textContent) {
+               const fx = Mx(Kx[ox].textContent, Hx),
+                 cx = 100;
+               let Tx = 3;
+               for (; Tx < fx.length && (fx[Tx].match(/[a-zA-Z0-9]/) || -1 !== fx.indexOf(fx.substring(0, Tx), 1)); Tx++);
+               for (; Tx < fx.length; Tx++) {
+ ... (34 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1006-L1013` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L383-L384) · [Before (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1006-L1013)

```diff
-     function Ao(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
-       const gr = rr.vn(321, Wr, 48 + Rr.length);
-       if (gr < 0) return !1;
-       const Xr = rr.view;
-       Xr.setUint32(gr + 0, or, !0), Xr.setInt32(gr + 4, mr, !0), Xr.setUint16(gr + 8, xr, !0), Xr.setUint16(gr + 10, Vr, !0);
-       for (let nr = 0; nr < 3; nr++) Xr.setFloat64(gr + 12 + 8 * nr, Zr[nr], !0);
-       for (let nr = 0; nr < 3; nr++) Xr.setFloat32(gr + 36 + 4 * nr, dr[nr], !0);
-       return So(Xr).set(Rr, Xr.byteOffset + gr + 48), !0
+     function Lx() {
+       return ex++
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1016-L1023` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L391-L392) · [Before (L1016-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1016-L1023)

```diff
-     function fo(rr, Wr, or, mr, xr, Vr, Zr) {
-       const dr = rr.vn(322, Wr, 44 + Zr.length);
-       if (dr < 0) return !1;
-       const Rr = rr.view;
-       Rr.setUint32(dr + 0, or, !0), Rr.setUint32(dr + 4, mr, !0);
-       for (let gr = 0; gr < 3; gr++) Rr.setFloat64(dr + 8 + 8 * gr, xr[gr], !0);
-       for (let gr = 0; gr < 3; gr++) Rr.setFloat32(dr + 32 + 4 * gr, Vr[gr], !0);
-       return So(Rr).set(Zr, Rr.byteOffset + dr + 44), !0
+     function Cx(xx, Ex) {
+       return Ex && "" !== Ex.trim() ? xE(xx, Ex) : Ex
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1026-L1029` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L395-L396) · [Before (L1026-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1026-L1029)

```diff
-     function wo(rr, Wr, or) {
-       const mr = rr.vn(323, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setUint32(mr + 0, or, !0), !0
+     function sx(xx) {
+       return Boolean("svg" === xx.tagName || xx.ownerSVGElement)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1032-L1038` → after: `L399-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L399-L404) · [Before (L1032-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1032-L1038)

```diff
-     function Oo(rr, Wr, or, mr, xr, Vr) {
-       const Zr = rr.vn(324, Wr, 32 + Vr.length);
-       if (Zr < 0) return !1;
-       const dr = rr.view;
-       dr.setUint32(Zr + 0, or, !0), dr.setUint32(Zr + 4, mr, !0);
-       for (let Rr = 0; Rr < 3; Rr++) dr.setFloat64(Zr + 8 + 8 * Rr, xr[Rr], !0);
-       return So(dr).set(Vr, dr.byteOffset + Zr + 32), !0
+     function xE(xx, Ex) {
+       let Hx = Nx.get(xx);
+       if (Hx || (Hx = xx.createElement("a"), Nx.set(xx, Hx)), Ex) {
+         if (Ex.startsWith("blob:") || Ex.startsWith("data:")) return Ex
+       } else Ex = "";
+       return Hx.setAttribute("href", Ex), Hx.href
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1041-L1042` → after: `L407-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L407-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L407-L444) · [Before (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1041-L1042)

```diff
-     function ko(rr, Wr) {
-       return !(rr.vn(325, Wr, 0) < 0)
+     function EE(xx, Ex, Hx, Kx) {
+       return Kx ? "src" === Hx || "href" === Hx && ("use" !== Ex || "#" !== Kx[0]) || "xlink:href" === Hx && "#" !== Kx[0] || "background" === Hx && ["table", "td", "th"].includes(Ex) ? Cx(xx, Kx) : "srcset" === Hx ? function(xx, Ex) {
+         if ("" === Ex.trim()) return Ex;
+         let Hx = 0;
+ 
+         function Kx(xx) {
+           let Kx;
+           const rx = xx.exec(Ex.substring(Hx));
+           return rx ? (Kx = rx[0], Hx += Kx.length, Kx) : ""
+         }
+         const rx = [];
+         for (; Kx(zx), !(Hx >= Ex.length);) {
+           let vx = Kx(ix);
+           if ("," === vx.slice(-1)) vx = Cx(xx, vx.substring(0, vx.length - 1)), rx.push(vx);
+           else {
+             let Kx = "";
+ ... (22 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1045-L1080` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L447-L448) · [Before (L1045-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1045-L1080)

```diff
-     function ho(rr, Wr, or, mr, xr, Vr) {
-       const Zr = rr.vn(384, Wr, 16);
-       if (Zr < 0) return !1;
-       const dr = rr.view;
-       return dr.setUint32(Zr + 0, or, !0), dr.setUint32(Zr + 4, mr, !0), dr.setFloat32(Zr + 8, xr, !0), dr.setFloat32(Zr + 12, Vr, !0), !0
-     }
- 
-     function co(rr, Wr, or, mr, xr, Vr, Zr) {
-       const dr = rr.vn(385, Wr, 36 + Zr.length);
-       if (dr < 0) return !1;
-       const Rr = rr.view;
-       Rr.setUint32(dr + 0, or, !0), Rr.setUint32(dr + 4, mr, !0);
-       for (let gr = 0; gr < 3; gr++) Rr.setFloat64(dr + 8 + 8 * gr, xr[gr], !0);
-       return Rr.setUint32(dr + 32, Vr, !0), So(Rr).set(Zr, Rr.byteOffset + dr + 36), !0
-     }
- 
- ... (20 more removed lines; see GitHub link above)
+     function HE(xx, Ex, Hx) {
+       return ["video", "audio"].includes(xx) && "autoplay" === wx(Ex)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1084-L1086` → after: `L452-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L452-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L452-L458) · [Before (L1084-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1084-L1086)

```diff
-       const mr = rr.vn(388, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setUint32(mr + 0, or, !0), !0
+       if (!xx) return !1;
+       if (xx.nodeType !== xx.ELEMENT_NODE) return !!Hx && KE(Gx.parentNode(xx), Ex, Hx);
+       for (let Kx = xx.classList.length; Kx--;) {
+         const Hx = xx.classList[Kx];
+         if (Ex.test(Hx)) return !0
+       }
+       return !!Hx && KE(Gx.parentNode(xx), Ex, Hx)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1090-L1093` → after: `L462-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L462-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L462-L480) · [Before (L1090-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1090-L1093)

```diff
-       const xr = rr.vn(389, Wr, 8);
-       if (xr < 0) return !1;
-       const Vr = rr.view;
-       return Vr.setInt32(xr + 0, or, !0), Vr.setFloat32(xr + 4, mr, !0), !0
+       let rx;
+       if (ux(xx)) {
+         if (rx = xx, !Gx.childNodes(rx).length) return !1
+       } else {
+         if (null === Gx.parentElement(xx)) return !1;
+         rx = Gx.parentElement(xx)
+       }
+       try {
+         if ("string" === typeof Ex) {
+           if (Kx) {
+             if (rx.closest(`.${Ex}`)) return !0
+           } else if (rx.classList.contains(Ex)) return !0
+         } else if (KE(rx, Ex, Kx)) return !0;
+         if (Hx)
+           if (Kx) {
+             if (rx.closest(Hx)) return !0
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1096-L1100` → after: `L483-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L483-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L483-L695) · [Before (L1096-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1096-L1100)

```diff
-     function Io(rr, Wr, or, mr) {
-       const xr = rr.vn(390, Wr, 8);
-       if (xr < 0) return !1;
-       const Vr = rr.view;
-       return Vr.setInt32(xr + 0, or, !0), Vr.setFloat32(xr + 4, mr, !0), !0
+     function vE(xx, Ex) {
+       const {
+         doc: Hx,
+         mirror: Kx,
+         blockClass: rx,
+         blockSelector: vx,
+         needsMask: Bx,
+         inlineStylesheet: ox,
+         maskInputOptions: cx = {},
+         maskTextFn: Tx,
+         maskInputFn: px,
+         dataURLOptions: hx = {},
+         inlineImages: Px,
+         recordCanvas: Zx,
+         keepIframeSrcFn: jx,
+         newlyAddedElement: Yx = !1,
+ ... (197 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1103-L1107` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L698-L699) · [Before (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1103-L1107)

```diff
-     function vo(rr, Wr, or, mr, xr, Vr) {
-       const Zr = rr.vn(391, Wr, 12);
-       if (Zr < 0) return !1;
-       const dr = rr.view;
-       return dr.setFloat32(Zr + 0, or, !0), dr.setFloat32(Zr + 4, mr, !0), dr.setUint8(Zr + 8, xr), dr.setUint8(Zr + 9, Vr), !0
+     function BE(xx) {
+       return void 0 === xx || null === xx ? "" : xx.toLowerCase()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1110-L1113` → after: `L702-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L702-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L702-L715) · [Before (L1110-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1110-L1113)

```diff
-     function Mo(rr, Wr, or) {
-       const mr = rr.vn(392, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setUint32(mr + 0, or, !0), !0
+     function oE(xx) {
+       return !0 === xx || "all" === xx ? {
+         script: !0,
+         comment: !0,
+         headFavicon: !0,
+         headWhitespace: !0,
+         headMetaSocial: !0,
+         headMetaRobots: !0,
+         headMetaHttpEquiv: !0,
+         headMetaVerification: !0,
+         headMetaAuthorship: "all" === xx,
+         headMetaDescKeywords: "all" === xx,
+         headTitleMutations: "all" === xx
+       } : xx || {}
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1116-L1120` → after: `L718-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L718-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L718-L935) · [Before (L1116-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1116-L1120)

```diff
-     function Jo(rr, Wr, or, mr, xr) {
-       const Vr = rr.vn(393, Wr, 12);
-       if (Vr < 0) return !1;
-       const Zr = rr.view;
-       return Zr.setUint32(Vr + 0, or, !0), Zr.setUint16(Vr + 4, mr, !0), Zr.setFloat32(Vr + 8, xr, !0), !0
+     function fE(xx, Ex) {
+       const {
+         doc: Hx,
+         mirror: Kx,
+         blockClass: rx,
+         blockSelector: vx,
+         maskTextClass: Bx,
+         maskTextSelector: ox,
+         skipChild: cx = !1,
+         inlineStylesheet: Tx = !0,
+         maskInputOptions: px = {},
+         maskTextFn: hx,
+         maskInputFn: Px,
+         slimDOMOptions: Zx,
+         dataURLOptions: jx = {},
+         inlineImages: Yx = !1,
+ ... (202 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1123-L1131` → after: `L961-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L961-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L961-L962) · [Before (L1123-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1123-L1131)

```diff
-     function qo(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr) {
-       const Sr = rr.vn(394, Wr, 56 + nr.length);
-       if (Sr < 0) return !1;
-       const Er = rr.view;
-       Er.setUint32(Sr + 0, or, !0), Er.setUint16(Sr + 4, mr, !0), Er.setUint8(Sr + 6, xr), Er.setUint8(Sr + 7, Vr);
-       for (let Br = 0; Br < 3; Br++) Er.setFloat64(Sr + 8 + 8 * Br, Zr[Br], !0);
-       Er.setFloat32(Sr + 32, dr, !0), Er.setInt32(Sr + 36, Rr, !0);
-       for (let Br = 0; Br < 3; Br++) Er.setFloat32(Sr + 40 + 4 * Br, gr[Br], !0);
-       return Er.setFloat32(Sr + 52, Xr, !0), So(Er).set(nr, Er.byteOffset + Sr + 56), !0
+     function hE(xx) {
+       return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1134-L1137` → after: `L965-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L965-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L965-L984) · [Before (L1134-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1134-L1137)

```diff
-     function Ho(rr, Wr, or) {
-       const mr = rr.vn(398, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setUint32(mr + 0, or, !0), !0
+     function PE(xx) {
+       if (xx.__esModule) return xx;
+       var Ex = xx.default;
+       if ("function" == typeof Ex) {
+         var Hx = function xx() {
+           return this instanceof xx ? Reflect.construct(Ex, arguments, this.constructor) : Ex.apply(this, arguments)
+         };
+         Hx.prototype = Ex.prototype
+       } else Hx = {};
+       return Object.defineProperty(Hx, "__esModule", {
+         value: !0
+       }), Object.keys(xx).forEach((function(Ex) {
+         var Kx = Object.getOwnPropertyDescriptor(xx, Ex);
+         Object.defineProperty(Hx, Ex, Kx.get ? Kx : {
+           enumerable: !0,
+           get: function() {
+ ... (4 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1140-L1144` → after: `L990-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L990-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L990-L1024) · [Before (L1140-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1140-L1144)

```diff
-     function uo(rr, Wr, or, mr, xr) {
-       const Vr = rr.vn(399, Wr, 12);
-       if (Vr < 0) return !1;
-       const Zr = rr.view;
-       return Zr.setUint32(Vr + 0, or, !0), Zr.setUint32(Vr + 4, mr, !0), Zr.setFloat32(Vr + 8, xr, !0), !0
+     function YE() {
+       if (ZE) return jE.exports;
+       ZE = 1;
+       var xx = String,
+         Ex = function() {
+           return {
+             isColorSupported: !1,
+             reset: xx,
+             bold: xx,
+             dim: xx,
+             italic: xx,
+             underline: xx,
+             inverse: xx,
+             hidden: xx,
+             strikethrough: xx,
+             black: xx,
+ ... (19 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1147-L1150` → after: `L1034-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1034-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1034-L1077) · [Before (L1147-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1147-L1150)

```diff
-     function To(rr, Wr, or) {
-       const mr = rr.vn(448, Wr, 4);
-       if (mr < 0) return !1;
-       return rr.view.setFloat32(mr + 0, or, !0), !0
+     function uE() {
+       if (GE) return dE;
+       GE = 1;
+       let xx = YE(),
+         Ex = SE;
+       class Hx extends Error {
+         constructor(xx, Ex, Kx, rx, vx, Bx) {
+           super(xx), this.name = "CssSyntaxError", this.reason = xx, vx && (this.file = vx), rx && (this.source = rx), Bx && (this.plugin = Bx), "undefined" !== typeof Ex && "undefined" !== typeof Kx && ("number" === typeof Ex ? (this.line = Ex, this.column = Kx) : (this.line = E … [truncated]
+         }
+         setMessage() {
+           this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
+         }
+         showSourceCode(Hx) {
+           if (!this.source) return "";
+           let Kx = this.source;
+           null == Hx && (Hx = xx.isColorSupported), Ex && Hx && (Kx = Ex(Kx));
+ ... (28 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1153-L1158` → after: `L1081-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1081-L1082) · [Before (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1153-L1158)

```diff
-     function Yo(rr, Wr, or, mr) {
-       const xr = rr.vn(450, Wr, 12);
-       if (xr < 0) return !1;
-       const Vr = rr.view;
-       for (let Zr = 0; Zr < 2; Zr++) Vr.setFloat32(xr + 0 + 4 * Zr, or[Zr], !0);
-       return Vr.setUint8(xr + 8, mr), !0
+     function tH() {
+       return aE || (aE = 1, RH.isClean = Symbol("isClean"), RH.my = Symbol("my")), RH
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1161-L1165` → after: `L1085-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1085-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1085-L1251) · [Before (L1161-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1161-L1165)

```diff
-     function so(rr, Wr, or, mr) {
-       const xr = rr.vn(452, Wr, 8);
-       if (xr < 0) return !1;
-       const Vr = rr.view;
-       return Vr.setFloat32(xr + 0, or, !0), Vr.setUint8(xr + 4, mr), !0
+     function AH() {
+       if (tE) return RE;
+       tE = 1;
+       const xx = {
+         after: "\n",
+         beforeClose: "\n",
+         beforeComment: "\n",
+         beforeDecl: "\n",
+         beforeOpen: " ",
+         beforeRule: "\n",
+         colon: ": ",
+         commentLeft: " ",
+         commentRight: " ",
+         emptyBody: "",
+         indent: "    ",
+         semicolon: !1
+ ... (151 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1168-L1172` → after: `L1254-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1254-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1254-L1262) · [Before (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1168-L1172)

```diff
-     function yo(rr, Wr, or, mr, xr) {
-       const Vr = rr.vn(454, Wr, 4);
-       if (Vr < 0) return !1;
-       const Zr = rr.view;
-       return Zr.setUint8(Vr + 0, or), Zr.setUint8(Vr + 1, mr), Zr.setUint8(Vr + 2, xr), !0
+     function bH() {
+       if (bE) return AE;
+       bE = 1;
+       let xx = AH();
+ 
+       function Ex(Ex, Hx) {
+         new xx(Hx).stringify(Ex)
+       }
+       return AE = Ex, Ex.default = Ex, AE
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1175-L1180` → after: `L1265-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1265-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1265-L1484) · [Before (L1175-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1175-L1180)

```diff
-     function io(rr, Wr, or, mr) {
-       const xr = rr.vn(455, Wr, 40);
-       if (xr < 0) return !1;
-       const Vr = rr.view;
-       for (let Zr = 0; Zr < 9; Zr++) Vr.setInt32(xr + 0 + 4 * Zr, or[Zr], !0);
-       return Vr.setUint32(xr + 36, mr, !0), !0
+     function QH() {
+       if (nE) return QE;
+       nE = 1;
+       let {
+         isClean: xx,
+         my: Ex
+       } = tH(), Hx = uE(), Kx = AH(), rx = bH();
+ 
+       function vx(xx, Ex) {
+         let Hx = new xx.constructor;
+         for (let Kx in xx) {
+           if (!Object.prototype.hasOwnProperty.call(xx, Kx)) continue;
+           if ("proxyCache" === Kx) continue;
+           let rx = xx[Kx],
+             Bx = typeof rx;
+           "parent" === Kx && "object" === Bx ? Ex && (Hx[Kx] = Ex) : "source" === Kx ? Hx[Kx] = rx : Array.isArray(rx) ? Hx[Kx] = rx.map((xx => vx(xx, Hx))) : ("object" === Bx && null !== rx && (rx = vx(rx)), Hx[Kx] = rx)
+ ... (204 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1183-L1187` → after: `L1487-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1487-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1487-L1502) · [Before (L1183-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1183-L1187)

```diff
-     function Po(rr, Wr, or, mr) {
-       const xr = rr.vn(456, Wr, 8);
-       if (xr < 0) return !1;
-       const Vr = rr.view;
-       return Vr.setFloat32(xr + 0, or, !0), Vr.setUint8(xr + 4, mr), !0
+     function nH() {
+       if (DE) return wE;
+       DE = 1;
+       let xx = QH();
+       class Ex extends xx {
+         constructor(xx) {
+           xx && "undefined" !== typeof xx.value && "string" !== typeof xx.value && (xx = {
+             ...xx,
+             value: String(xx.value)
+           }), super(xx), this.type = "decl"
+         }
+         get variable() {
+           return this.prop.startsWith("--") || "$" === this.prop[0]
+         }
+       }
+       return wE = Ex, Ex.default = Ex, wE
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1190-L1196` → after: `L1505-L1524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1505-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1505-L1524) · [Before (L1190-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1190-L1196)

```diff
-     function jo(rr, Wr, or, mr, xr) {
-       const Vr = rr.vn(457, Wr, 16);
-       if (Vr < 0) return !1;
-       const Zr = rr.view;
-       for (let dr = 0; dr < 3; dr++) Zr.setInt32(Vr + 0 + 4 * dr, or[dr], !0);
-       for (let dr = 0; dr < 3; dr++) Zr.setInt8(Vr + 12 + 1 * dr, mr[dr]);
-       return Zr.setUint8(Vr + 15, xr), !0
+     function wH() {
+       if (XE) return FE;
+       XE = 1;
+       return FE = {
+         nanoid: function() {
+           let xx = "",
+             Ex = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+           for (; Ex--;) xx += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
+           return xx
+         },
+         customAlphabet: function(xx) {
+           let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
+           return function() {
+             let Hx = "",
+               Kx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ex;
+             for (; Kx--;) Hx += xx[Math.random() * xx.length | 0];
+ ... (4 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1199-L1204` → after: `L1527-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1527-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1527-L1606) · [Before (L1199-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1199-L1204)

```diff
-     function rm(rr, Wr, or, mr) {
-       const xr = rr.vn(458, Wr, 16);
-       if (xr < 0) return !1;
-       const Vr = rr.view;
-       for (let Zr = 0; Zr < 3; Zr++) Vr.setFloat32(xr + 0 + 4 * Zr, or[Zr], !0);
-       return Vr.setFloat32(xr + 12, mr, !0), !0
+     function DH() {
+       if (gE) return qE;
+       gE = 1;
+       let {
+         SourceMapConsumer: xx,
+         SourceMapGenerator: Ex
+       } = SE, {
+         existsSync: Hx,
+         readFileSync: Kx
+       } = SE, {
+         dirname: rx,
+         join: vx
+       } = SE;
+       class Bx {
+         constructor(xx, Ex) {
+           if (!1 === Ex.map) return;
+ ... (64 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1207-L1211` → after: `L1609-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1609-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1609-L1746) · [Before (L1207-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1207-L1211)

```diff
-     function Wm(rr, Wr, or, mr) {
-       const xr = rr.vn(530, Wr, 4 + mr.length);
-       if (xr < 0) return !1;
-       const Vr = rr.view;
-       return Vr.setUint8(xr + 0, or), So(Vr).set(mr, Vr.byteOffset + xr + 4), !0
+     function FH() {
+       if (IE) return VE;
+       IE = 1;
+       let {
+         SourceMapConsumer: xx,
+         SourceMapGenerator: Ex
+       } = SE, {
+         fileURLToPath: Hx,
+         pathToFileURL: Kx
+       } = SE, {
+         isAbsolute: rx,
+         resolve: vx
+       } = SE, {
+         nanoid: Bx
+       } = wH(), ox = SE, fx = uE(), cx = DH(), Tx = Symbol("fromOffsetCache"), px = Boolean(xx && Ex), hx = Boolean(vx && rx);
+       class Px {
+ ... (122 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1214-L1218` → after: `L1749-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1749-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1749-L1927) · [Before (L1214-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1214-L1218)

```diff
-     function om(rr, Wr, or, mr, xr, Vr) {
-       const Zr = rr.vn(531, Wr, 12 + Vr.length);
-       if (Zr < 0) return !1;
-       const dr = rr.view;
-       return dr.setFloat32(Zr + 0, or, !0), dr.setFloat32(Zr + 4, mr, !0), dr.setUint32(Zr + 8, xr, !0), So(dr).set(Vr, dr.byteOffset + Zr + 12), !0
+     function XH() {
+       if (yE) return lE;
+       yE = 1;
+       let {
+         SourceMapConsumer: xx,
+         SourceMapGenerator: Ex
+       } = SE, {
+         dirname: Hx,
+         relative: Kx,
+         resolve: rx,
+         sep: vx
+       } = SE, {
+         pathToFileURL: Bx
+       } = SE, ox = FH(), fx = Boolean(xx && Ex), cx = Boolean(Hx && rx && Kx && vx);
+       return lE = class {
+         constructor(xx, Ex, Hx, Kx) {
+ ... (163 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1221-L1225` → after: `L1930-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1930-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1930-L1939) · [Before (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1221-L1225)

```diff
-     function mm(rr, Wr, or, mr, xr, Vr) {
-       const Zr = rr.vn(532, Wr, 12 + Vr.length);
-       if (Zr < 0) return !1;
-       const dr = rr.view;
-       return dr.setInt32(Zr + 0, or, !0), dr.setInt32(Zr + 4, mr, !0), dr.setUint32(Zr + 8, xr, !0), So(dr).set(Vr, dr.byteOffset + Zr + 12), !0
+     function qH() {
+       if (kE) return UE;
+       kE = 1;
+       let xx = QH();
+       class Ex extends xx {
+         constructor(xx) {
+           super(xx), this.type = "comment"
+         }
+       }
+       return UE = Ex, Ex.default = Ex, UE
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1228-L1232` → after: `L1942-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1942-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L1942-L2134) · [Before (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1228-L1232)

```diff
-     function xm(rr, Wr, or, mr, xr) {
-       const Vr = rr.vn(533, Wr, 8 + xr.length);
-       if (Vr < 0) return !1;
-       const Zr = rr.view;
-       return Zr.setInt32(Vr + 0, or, !0), Zr.setInt32(Vr + 4, mr, !0), So(Zr).set(xr, Zr.byteOffset + Vr + 8), !0
+     function gH() {
+       if (JE) return ME;
+       JE = 1;
+       let xx, Ex, Hx, Kx, {
+           isClean: rx,
+           my: vx
+         } = tH(),
+         Bx = nH(),
+         ox = qH(),
+         fx = QH();
+ 
+       function cx(xx) {
+         return xx.map((xx => (xx.nodes && (xx.nodes = cx(xx.nodes)), delete xx.source, xx)))
+       }
+ 
+       function Tx(xx) {
+ ... (177 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1235-L1236` → after: `L2137-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L2137-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L2137-L2157) · [Before (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1235-L1236)

```diff
-     function Vm(rr, Wr) {
-       return !(rr.vn(576, Wr, 0) < 0)
+     function VH() {
+       if (mE) return eE;
+       mE = 1;
+       let xx, Ex, Hx = gH();
+       class Kx extends Hx {
+         constructor(xx) {
+           super({
+             type: "document",
+             ...xx
+           }), this.nodes || (this.nodes = [])
+         }
+         toResult() {
+           let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+           return new xx(new Ex, this, Hx).stringify()
+         }
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1239-L1246` → after: `L2160-L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L2160-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L2160-L2166) · [Before (L1239-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1239-L1246)

```diff
-     function Zm(rr, Wr, or, mr, xr, Vr) {
-       const Zr = rr.vn(577, Wr, 36 + Vr.length);
-       if (Zr < 0) return !1;
-       const dr = rr.view;
-       dr.setUint8(Zr + 0, or);
-       for (let Rr = 0; Rr < 16; Rr++) dr.setUint8(Zr + 4 + 1 * Rr, mr[Rr]);
-       for (let Rr = 0; Rr < 16; Rr++) dr.setUint8(Zr + 20 + 1 * Rr, xr[Rr]);
-       return So(dr).set(Vr, dr.byteOffset + Zr + 36), !0
+     function IH() {
+       if (OE) return LE;
+       OE = 1;
+       let xx = {};
+       return LE = function(Ex) {
+         xx[Ex] || (xx[Ex] = !0, "undefined" !== typeof console && console.warn && console.warn(Ex))
+       }
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1249-L1253` → after: `L2169-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L2169-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L2169-L2189) · [Before (L1249-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1249-L1253)

```diff
-     function dm(rr, Wr, or, mr) {
-       const xr = rr.vn(578, Wr, 4 + mr.length);
-       if (xr < 0) return !1;
-       const Vr = rr.view;
-       return Vr.setUint8(xr + 0, or), So(Vr).set(mr, Vr.byteOffset + xr + 4), !0
+     function lH() {
+       if (iE) return WE;
+       iE = 1;
+       class xx {
+         constructor(xx) {
+           let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           if (this.type = "warning", this.text = xx, Ex.node && Ex.node.source) {
+             let xx = Ex.node.rangeBy(Ex);
+             this.line = xx.start.line, this.column = xx.start.column, this.endLine = xx.end.line, this.endColumn = xx.end.column
+           }
+           for (let Hx in Ex) this[Hx] = Ex[Hx]
+         }
+         toString() {
+           return this.node ? this.node.error(this.text, {
+             index: this.index,
+             plugin: this.plugin,
+ ... (5 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1256-L1260` → after: `L2192-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L2192-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L2192-L2216) · [Before (L1256-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1256-L1260)

```diff
-     function Rm(rr, Wr, or, mr, xr, Vr, Zr, dr) {
-       const Rr = rr.vn(579, Wr, 36);
-       if (Rr < 0) return !1;
-       const gr = rr.view;
-       return gr.setFloat64(Rr + 0, or, !0), gr.setFloat64(Rr + 8, mr, !0), gr.setFloat64(Rr + 16, xr, !0), gr.setFloat64(Rr + 24, Vr, !0), gr.setUint16(Rr + 32, Zr, !0), gr.setUint8(Rr + 34, dr), !0
+     function yH() {
+       if (NE) return zE;
+       NE = 1;
+       let xx = lH();
+       class Ex {
+         constructor(xx, Ex, Hx) {
+           this.processor = xx, this.messages = [], this.root = Ex, this.opts = Hx, this.css = void 0, this.map = void 0
+         }
+         toString() {
+           return this.css
+         }
+         warn(Ex) {
+           let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+           Hx.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Hx.plugin = this.lastPlugin.postcssPlugin);
+           let Kx = new xx(Ex, Hx);
+           return this.messages.push(Kx), Kx
+ ... (9 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1262-L1264` → after: `L2218-L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L2218-L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L2218-L10472) · [Before (L1262-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1262-L1264)

```diff
-     class gm {
-       constructor(rr, Wr) {
-         this.core = rr, this.afterCall = Wr
+ 
+     function UH() {
+       if (EH) return xH;
+       EH = 1;
+       let xx = gH();
+       class Ex extends xx {
+         constructor(xx) {
+           super(xx), this.type = "atrule"
+         }
+         append() {
+           return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
+         }
+         prepend() {
+           return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
+         }
+       }
+ ... (8239 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1266-L1268` → after: `L10474-L10476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10474-L10476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10474-L10476) · [Before (L1266-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1266-L1268)

```diff
-       canModify(rr, Wr, or) {
-         const mr = this.core.orr(rr, Wr, or);
-         return this.afterCall(), mr
+       resume() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(xx), this.emitter.emit(gB.Resume)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1270-L1272` → after: `L10478-L10479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10478-L10479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10478-L10479) · [Before (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1270-L1272)

```diff
-       terrainBlocked(rr, Wr, or, mr, xr) {
-         const Vr = this.core.aWr(rr, Wr, or, mr, xr);
-         return this.afterCall(), Vr
+       destroy() {
+         this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(gB.Destroy)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1274-L1276` → after: `L10481-L10487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10481-L10487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10481-L10487) · [Before (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1274-L1276)

```diff
-       LS(rr, Wr, or, mr) {
-         const xr = this.core.EN(rr, Wr, or, mr);
-         return this.afterCall(), xr
+       startLive(xx) {
+         this.service.send({
+           type: "TO_LIVE",
+           payload: {
+             baselineTime: xx
+           }
+         })
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1278-L1280` → after: `L10489-L10496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10489-L10496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10489-L10496) · [Before (L1278-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1278-L1280)

```diff
-       blockData(rr, Wr, or) {
-         const mr = this.core.fY(rr, Wr, or);
-         return this.afterCall(), mr
+       addEvent(xx) {
+         const Ex = this.config.unpackFn ? this.config.unpackFn(xx) : xx;
+         ff(Ex) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
+           type: "ADD_EVENT",
+           payload: {
+             event: Ex
+           }
+         })))
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1282-L1284` → after: `L10498-L10499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10498-L10499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10498-L10499) · [Before (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1282-L1284)

```diff
-       cameraSweep(rr, Wr, or, mr, xr, Vr, Zr) {
-         const dr = this.core.Wrr(rr, Wr, or, mr, xr, Vr, Zr);
-         return this.afterCall(), dr
+       enableInteract() {
+         this.iframe.setAttribute("scrolling", "auto"), this.iframe.style.pointerEvents = "auto"
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1286-L1288` → after: `L10501-L10502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10501-L10502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10501-L10502) · [Before (L1286-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1286-L1288)

```diff
-       hasServerTarget(rr) {
-         const Wr = this.core.lrr(rr);
-         return this.afterCall(), Wr
+       disableInteract() {
+         this.iframe.setAttribute("scrolling", "no"), this.iframe.style.pointerEvents = "none"
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1290-L1292` → after: `L10504-L10505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10504-L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10504-L10505) · [Before (L1290-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1290-L1292)

```diff
-       entityInteractable(rr) {
-         const Wr = this.core.zrr(rr);
-         return this.afterCall(), Wr
+       resetCache() {
+         this.cache = NH()
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1294-L1296` → after: `L10507-L10519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10507-L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10507-L10519) · [Before (L1294-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1294-L1296)

```diff
-       entityCrouching(rr) {
-         const Wr = this.core.Brr(rr);
-         return this.afterCall(), Wr
+       setupDom() {
+         this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== t … [truncated]
+           var Ex;
+           if (!xx.root.isConnected) throw new Error(CH);
+           const Hx = xx.root.ownerDocument.createElement("iframe");
+           for (const [rx, vx] of Object.entries(xx.iframeAttributes || {})) "sandbox" !== rx && Hx.setAttribute(rx, vx);
+           Hx.setAttribute("sandbox", "allow-same-origin"), xx.root.appendChild(Hx);
+           const Kx = Hx.contentDocument;
+           if (!Kx || !Hx.contentWindow) throw null == (Ex = Hx.parentNode) || Ex.removeChild(Hx), new Error(CH);
+           return sH.add(Kx), Hx
+         }({
+           root: this.wrapper
+         }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Do(this.iframe.contentWindow, this.iframe.contentDocument), hB(this.iframe.contentWindow))
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1298-L1300` → after: `L10521-L10555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10521-L10555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10521-L10555) · [Before (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1298-L1300)

```diff
-       entityDrawn(rr) {
-         const Wr = this.core.Nrr(rr);
-         return this.afterCall(), Wr
+       rebuildFullSnapshot(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
+         Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
+         const Hx = [],
+           Kx = new Set,
+           rx = (Ex, rx) => {
+             if ("DIALOG" === Ex.nodeName && Kx.add(Ex), this.collectIframeAndAttachDocument(Hx, Ex), this.mediaManager.isSupportedMediaElement(Ex)) {
+               const {
+                 events: Hx
+               } = this.service.state.context;
+               this.mediaManager.addMediaElements(Ex, xx.timestamp - Hx[0].timestamp, this.mirror)
+             }
+             for (const xx of this.config.plugins || []) xx.onBuild && xx.onBuild(Ex, {
+               id: rx,
+               replayer: this
+ ... (19 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1302-L1304` → after: `L10557-L10575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10557-L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10557-L10575) · [Before (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1302-L1304)

```diff
-       predictServerPosition(rr, Wr, or, mr) {
-         const xr = this.core.qrr(rr, Wr, or, mr);
-         return this.afterCall(), xr
+       insertStyleRules(xx, Ex) {
+         var Hx;
+         const Kx = (rx = this.config.blockClass, [`.${rx} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
+         var rx;
+         if (this.config.pauseAnimation && Kx.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Kx.length)
+           if (this.usingVirtualDom) {
+             const Hx = this.virtualDom.createElement("style");
+             this.virtualDom.mirror.add(Hx, lv(Hx, this.virtualDom.unserializedId)), xx.insertBefore(Hx, Ex), Hx.rules.push({
+               source: wB.StyleSheetRule,
+               adds: Kx.map(((xx, Ex) => ({
+                 rule: xx,
+                 index: Ex
+               })))
+             })
+           } else {
+             const rx = document.createElement("style");
+ ... (3 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1306-L1308` → after: `L10577-L10610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10577-L10610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10577-L10610) · [Before (L1306-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1306-L1308)

```diff
-       setOtherEntitySetting(rr, Wr, or) {
-         const mr = this.core.SWr(rr, Wr, or);
-         return this.afterCall(), mr
+       attachDocumentToIframe(xx, Ex) {
+         const Hx = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
+           Kx = [],
+           rx = new Set,
+           vx = (xx, vx) => {
+             "DIALOG" === xx.nodeName && rx.add(xx), this.collectIframeAndAttachDocument(Kx, xx);
+             const Bx = Hx.getMeta(xx);
+             if ((null == Bx ? void 0 : Bx.type) === VB.Element && "HTML" === (null == Bx ? void 0 : Bx.tagName.toUpperCase())) {
+               const {
+                 documentElement: xx,
+                 head: Hx
+               } = Ex.contentDocument;
+               this.insertStyleRules(xx, Hx)
+             }
+             if (!this.usingVirtualDom)
+               for (const Ex of this.config.plugins || []) Ex.onBuild && Ex.onBuild(xx, {
+ ... (18 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1310-L1312` → after: `L10612-L10619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10612-L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10612-L10619) · [Before (L1310-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1310-L1312)

```diff
-       entityInfoBatch(rr) {
-         const Wr = this.core.Urr(rr);
-         return this.afterCall(), Wr
+       collectIframeAndAttachDocument(xx, Ex) {
+         if (jB(Ex, this.mirror)) {
+           const Hx = this.newDocumentQueue.find((xx => xx.parentId === this.mirror.getId(Ex)));
+           Hx && xx.push({
+             mutationInQueue: Hx,
+             builtNode: Ex
+           })
+         }
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1314-L1316` → after: `L10621-L10643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10621-L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10621-L10643) · [Before (L1314-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1314-L1316)

```diff
-       entityName(rr) {
-         const Wr = this.core.FY(rr);
-         return this.afterCall(), Wr
+       waitForStylesheetLoad() {
+         var xx;
+         const Ex = null == (xx = this.iframe.contentDocument) ? void 0 : xx.head;
+         if (Ex) {
+           const xx = new Set;
+           let Hx, Kx = this.service.state;
+           const rx = () => {
+             Kx = this.service.state
+           };
+           this.emitter.on(gB.Start, rx), this.emitter.on(gB.Pause, rx);
+           const vx = () => {
+             this.emitter.off(gB.Start, rx), this.emitter.off(gB.Pause, rx)
+           };
+           Ex.querySelectorAll('link[rel="stylesheet"]').forEach((Ex => {
+             Ex.sheet || (xx.add(Ex), Ex.addEventListener("load", (() => {
+               xx.delete(Ex), 0 === xx.size && -1 !== Hx && (Kx.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(gB.LoadStylesheetEnd), Hx && clearTimeout(Hx), vx())
+ ... (7 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1318-L1320` → after: `L10645-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10645-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10645-L10653) · [Before (L1318-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1318-L1320)

```diff
-       hasEffect(rr, Wr) {
-         const or = this.core.aY(rr, Wr);
-         return this.afterCall(), or
+       async preloadAllImages() {
+         const xx = [];
+         for (const Ex of this.service.state.context.events)
+           if (Ex.type === nB.IncrementalSnapshot && Ex.data.source === wB.CanvasMutation) {
+             xx.push(this.deserializeAndPreloadCanvasEvents(Ex.data, Ex));
+             ("commands" in Ex.data ? Ex.data.commands : [Ex.data]).forEach((xx => {
+               this.preloadImages(xx, Ex)
+             }))
+           } return Promise.all(xx)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1322-L1324` → after: `L10655-L10661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10655-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10655-L10661) · [Before (L1322-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1322-L1324)

```diff
-       scratchPtr() {
-         const rr = this.core.mWr();
-         return this.afterCall(), rr
+       preloadImages(xx, Ex) {
+         if ("drawImage" === xx.property && "string" === typeof xx.args[0] && !this.imageMap.has(Ex)) {
+           const xx = document.createElement("canvas"),
+             Ex = xx.getContext("2d"),
+             Hx = null == Ex ? void 0 : Ex.createImageData(xx.width, xx.height);
+           null == Ex || Ex.putImageData(Hx, 0, 0)
+         }
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1326-L1328` → after: `L10663-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10663-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10663-L10687) · [Before (L1326-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1326-L1328)

```diff
-       invSwap(rr, Wr) {
-         const or = this.core.wrr(rr, Wr);
-         return this.afterCall(), or
+       async deserializeAndPreloadCanvasEvents(xx, Ex) {
+         if (!this.canvasEventMap.has(Ex)) {
+           const Hx = {
+             isUnchanged: !0
+           };
+           if ("commands" in xx) {
+             const Kx = await Promise.all(xx.commands.map((async xx => {
+               const Ex = await Promise.all(xx.args.map(Co(this.imageMap, null, Hx)));
+               return {
+                 ...xx,
+                 args: Ex
+               }
+             })));
+             !1 === Hx.isUnchanged && this.canvasEventMap.set(Ex, {
+               ...xx,
+               commands: Kx
+ ... (9 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1330-L1332` → after: `L10689-L10850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10689-L10850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10689-L10850) · [Before (L1330-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1330-L1332)

```diff
-       invMove(rr, Wr, or) {
-         const mr = this.core.arr(rr, Wr, or);
-         return this.afterCall(), mr
+       applyIncremental(xx, Ex) {
+         var Hx, Kx, rx;
+         const {
+           data: vx
+         } = xx;
+         switch (vx.source) {
+           case wB.Mutation:
+             try {
+               this.applyMutation(vx, Ex)
+             } catch (Bx) {
+               this.warn(`Exception in mutation ${Bx.message||Bx}`, vx)
+             }
+             break;
+           case wB.Drag:
+           case wB.TouchMove:
+           case wB.MouseMove:
+ ... (146 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1334-L1336` → after: `L10852-L11020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR10852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L10852-L11020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L10852-L11020) · [Before (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1334-L1336)

```diff
-       invQuickMove(rr, Wr, or, mr) {
-         const xr = this.core.Crr(rr, Wr, or, mr);
-         return this.afterCall(), xr
+       applyMutation(xx, Ex) {
+         if (this.config.useVirtualDom && !this.usingVirtualDom && Ex && (this.usingVirtualDom = !0, Vv(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
+           for (const fx in this.legacy_missingNodeRetryMap) try {
+             const xx = this.legacy_missingNodeRetryMap[fx],
+               Ex = gv(xx.node, this.virtualDom, this.mirror);
+             Ex && (xx.node = Ex)
+           } catch (ox) {
+             this.warn(ox)
+           }
+         const Hx = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
+         xx.removes = xx.removes.filter((Ex => !!Hx.HJ(Ex.id) || (this.warnNodeNotFound(xx, Ex.id), !1))), xx.removes.forEach((Ex => {
+           var Kx;
+           const rx = Hx.HJ(Ex.id);
+           if (!rx) return;
+           let vx = Hx.HJ(Ex.parentId);
+           if (!vx) return this.warnNodeNotFound(xx, Ex.parentId);
+ ... (153 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1338-L1340` → after: `L11022-L11043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11022-L11043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11022-L11043) · [Before (L1338-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1338-L1340)

```diff
-       invRemove(rr, Wr, or) {
-         const mr = this.core.frr(rr, Wr, or);
-         return this.afterCall(), mr
+       applyScroll(xx, Ex) {
+         var Hx, Kx;
+         const rx = this.mirror.HJ(xx.id);
+         if (!rx) return this.debugNodeNotFound(xx, xx.id);
+         const vx = this.mirror.getMeta(rx);
+         if (rx === this.iframe.contentDocument) null == (Hx = this.iframe.contentWindow) || Hx.scrollTo({
+           top: xx.y,
+           left: xx.x,
+           behavior: Ex ? "auto" : "smooth"
+         });
+         else if ((null == vx ? void 0 : vx.type) === VB.Document) null == (Kx = rx.defaultView) || Kx.scrollTo({
+           top: xx.y,
+           left: xx.x,
+           behavior: Ex ? "auto" : "smooth"
+         });
+         else try {
+ ... (6 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1342-L1344` → after: `L11045-L11050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11045-L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11045-L11050) · [Before (L1342-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1342-L1344)

```diff
-       invEnchant(rr, Wr, or, mr, xr) {
-         const Vr = this.core.Frr(rr, Wr, or, mr, xr);
-         return this.afterCall(), Vr
+       applyInput(xx) {
+         const Ex = this.mirror.HJ(xx.id);
+         if (!Ex) return this.debugNodeNotFound(xx, xx.id);
+         try {
+           Ex.checked = xx.isChecked, Ex.value = xx.text
+         } catch (Hx) {}
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1346-L1348` → after: `L11052-L11078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11052-L11078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11052-L11078) · [Before (L1346-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1346-L1348)

```diff
-       craft(rr, Wr, or) {
-         const mr = this.core.craft(rr, Wr, or);
-         return this.afterCall(), mr
+       applySelection(xx) {
+         try {
+           const Ex = new Set,
+             Hx = xx.Ph.map((xx => {
+               let {
+                 start: Hx,
+                 startOffset: Kx,
+                 end: rx,
+                 endOffset: vx
+               } = xx;
+               const Bx = this.mirror.HJ(Hx),
+                 ox = this.mirror.HJ(rx);
+               if (!Bx || !ox) return;
+               const fx = new Range;
+               fx.setStart(Bx, Kx), fx.setEnd(ox, vx);
+               const cx = Bx.ownerDocument,
+ ... (11 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1350-L1352` → after: `L11080-L11083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11080-L11083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11080-L11083) · [Before (L1350-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1350-L1352)

```diff
-       salvage(rr, Wr, or) {
-         const mr = this.core.salvage(rr, Wr, or);
-         return this.afterCall(), mr
+       applyStyleSheetMutation(xx) {
+         var Ex;
+         let Hx = null;
+         xx.styleId ? Hx = this.styleMirror.getStyle(xx.styleId) : xx.id && (Hx = (null == (Ex = this.mirror.HJ(xx.id)) ? void 0 : Ex.sheet) || null), Hx && (xx.source === wB.StyleSheetRule ? this.applyStyleSheetRule(xx, Hx) : xx.source === wB.StyleDeclaration && this.applyStyleDe … [truncated]
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1354-L1356` → after: `L11085-L11122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11085-L11122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11085-L11122) · [Before (L1354-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1354-L1356)

```diff
-       selectSlot(rr) {
-         const Wr = this.core.xWr(rr);
-         return this.afterCall(), Wr
+       applyStyleSheetRule(xx, Ex) {
+         var Hx, Kx, rx, vx;
+         if (null == (Hx = xx.adds) || Hx.forEach((xx => {
+             let {
+               rule: Hx,
+               index: Kx
+             } = xx;
+             try {
+               if (Array.isArray(Kx)) {
+                 const {
+                   positions: xx,
+                   index: rx
+                 } = uB(Kx), vx = GB(Ex.cssRules, xx);
+                 null == vx || vx.insertRule(Hx, rx)
+               } else {
+                 const xx = void 0 === Kx ? void 0 : Math.min(Kx, Ex.cssRules.length);
+ ... (22 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1358-L1360` → after: `L11124-L11132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11124-L11132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11124-L11132) · [Before (L1358-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1358-L1360)

```diff
-       closeChest() {
-         const rr = this.core.mrr();
-         return this.afterCall(), rr
+       applyStyleDeclaration(xx, Ex) {
+         if (xx.set) {
+           const Hx = GB(Ex.rules, xx.index);
+           (null == Hx ? void 0 : Hx.style) && Hx.style.setProperty(xx.set.property, xx.set.value, xx.set.priority)
+         }
+         if (xx.remove) {
+           const Hx = GB(Ex.rules, xx.index);
+           (null == Hx ? void 0 : Hx.style) && Hx.style.removeProperty(xx.remove.property)
+         }
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1362-L1364` → after: `L11134-L11154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11134-L11154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11134-L11154) · [Before (L1362-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1362-L1364)

```diff
-       itemAttributesBatch(rr) {
-         const Wr = this.core.Orr(rr);
-         return this.afterCall(), Wr
+       applyAdoptedStyleSheet(xx) {
+         var Ex;
+         const Hx = this.mirror.HJ(xx.id);
+         if (!Hx) return;
+         null == (Ex = xx.styles) || Ex.forEach((xx => {
+           var Ex;
+           let Kx = null,
+             rx = null;
+           if (dB(Hx) ? rx = (null == (Ex = Hx.ownerDocument) ? void 0 : Ex.defaultView) || null : "#document" === Hx.nodeName && (rx = Hx.defaultView), rx) try {
+             Kx = new rx.CSSStyleSheet, this.styleMirror.add(Kx, xx.styleId), this.applyStyleSheetRule({
+               source: wB.StyleSheetRule,
+               adds: xx.rules
+             }, Kx)
+           } catch (vx) {}
+         }));
+         let Kx = 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1366-L1368` → after: `L11156-L11174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11156-L11174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11156-L11174) · [Before (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1366-L1368)

```diff
-       itemNames() {
-         const rr = this.core.uG();
-         return this.afterCall(), rr
+       legacy_resolveMissingNode(xx, Ex, Hx, Kx) {
+         const {
+           previousId: rx,
+           nextId: vx
+         } = Kx, Bx = rx && xx[rx], ox = vx && xx[vx];
+         if (Bx) {
+           const {
+             node: Kx,
+             mutation: rx
+           } = Bx;
+           Ex.insertBefore(Kx, Hx), delete xx[rx.node.id], delete this.legacy_missingNodeRetryMap[rx.node.id], (rx.previousId || rx.nextId) && this.legacy_resolveMissingNode(xx, Ex, Kx, rx)
+         }
+         if (ox) {
+           const {
+             node: Kx,
+             mutation: rx
+ ... (3 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1370-L1372` → after: `L11176-L11185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11176-L11185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11176-L11185) · [Before (L1370-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1370-L1372)

```diff
-       blockProps() {
-         const rr = this.core.I3();
-         return this.afterCall(), rr
+       moveAndHover(xx, Ex, Hx, Kx, rx) {
+         const vx = this.mirror.HJ(Hx);
+         if (!vx) return this.debugNodeNotFound(rx, Hx);
+         const Bx = SB(vx, this.iframe),
+           ox = xx * Bx.absoluteScale + Bx.x,
+           fx = Ex * Bx.absoluteScale + Bx.y;
+         this.mouse.style.left = `${ox}px`, this.mouse.style.top = `${fx}px`, Kx || this.drawMouseTail({
+           x: ox,
+           y: fx
+         }), this.hoverElements(vx)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1374-L1376` → after: `L11187-L11201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11187-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11187-L11201) · [Before (L1374-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1374-L1376)

```diff
-       itemProps() {
-         const rr = this.core.krr();
-         return this.afterCall(), rr
+       drawMouseTail(xx) {
+         if (!this.mouseTail) return;
+         const {
+           lineCap: Ex,
+           lineWidth: Hx,
+           strokeStyle: Kx,
+           duration: rx
+         } = !0 === this.config.mouseTail ? of : Object.assign({}, of, this.config.mouseTail), vx = () => {
+           if (!this.mouseTail) return;
+           const xx = this.mouseTail.getContext("2d");
+           xx && this.tailPositions.length && (xx.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), xx.beginPath(), xx.lineWidth = Hx, xx.lineCap = Ex, xx.strokeStyle = Kx, xx.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Ex => x … [truncated]
+         };
+         this.tailPositions.push(xx), vx(), setTimeout((() => {
+           this.tailPositions = this.tailPositions.filter((Ex => Ex !== xx)), vx()
+         }), rx / this.speedService.state.context.timer.speed)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1378-L1380` → after: `L11203-L11209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11203-L11209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11203-L11209) · [Before (L1378-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1378-L1380)

```diff
-       salvageRecipe(rr) {
-         const Wr = this.core.oWr(rr);
-         return this.afterCall(), Wr
+       hoverElements(xx) {
+         var Ex;
+         null == (Ex = this.lastHoveredRootNode || this.iframe.contentDocument) || Ex.querySelectorAll(".\\:hover").forEach((xx => {
+           xx.classList.remove(":hover")
+         })), this.lastHoveredRootNode = xx.getRootNode();
+         let Hx = xx;
+         for (; Hx;) Hx.classList && Hx.classList.add(":hover"), Hx = Hx.parentElement
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1382-L1384` → after: `L11211-L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11211-L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11211-L11212) · [Before (L1382-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1382-L1384)

```diff
-       craftingView(rr, Wr, or) {
-         const mr = this.core.drr(rr, Wr, or);
-         return this.afterCall(), mr
+       isUserInteraction(xx) {
+         return xx.type === nB.IncrementalSnapshot && (xx.data.source > wB.Mutation && xx.data.source <= wB.Input)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1386-L1388` → after: `L11214-L11219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11214-L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11214-L11219) · [Before (L1386-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1386-L1388)

```diff
-       directorView() {
-         const rr = this.core.nrr();
-         return this.afterCall(), rr
+       backToNormal() {
+         this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
+           type: "BACK_TO_NORMAL"
+         }), this.emitter.emit(gB.SkipEnd, {
+           speed: this.speedService.state.context.normalSpeed
+         }))
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1390-L1392` → after: `L11221-L11222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11221-L11222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11221-L11222) · [Before (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1390-L1392)

```diff
-       directorDefaultPose() {
-         const rr = this.core.Rrr();
-         return this.afterCall(), rr
+       warnNodeNotFound(xx, Ex) {
+         this.warn(`Node with id '${Ex}' not found. `, xx)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1394-L1396` → after: `L11224-L11225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11224-L11225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11224-L11225) · [Before (L1394-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1394-L1396)

```diff
-       directorEntity(rr) {
-         const Wr = this.core.grr(rr);
-         return this.afterCall(), Wr
+       warnCanvasMutationFailed(xx, Ex) {
+         this.warn("Has error on canvas update", Ex, "canvas mutation:", xx)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1398-L1400` → after: `L11227-L11228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11227-L11228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11227-L11228) · [Before (L1398-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1398-L1400)

```diff
-       directorPose(rr, Wr, or, mr, xr, Vr) {
-         const Zr = this.core.Xrr(rr, Wr, or, mr, xr, Vr);
-         return this.afterCall(), Zr
+       debugNodeNotFound(xx, Ex) {
+         this.debug(`Node with id '${Ex}' not found. `, xx)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1402-L1404` → after: `L11230-L11234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11230-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11230-L11234) · [Before (L1402-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1402-L1404)

```diff
-       passTimings(rr) {
-         const Wr = this.core.Irr(rr);
-         return this.afterCall(), Wr
+       warn() {
+         if (this.config.showWarning) {
+           for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
+           this.config.logger.warn(Bf, ...Ex)
+         }
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L1406-L1408` → after: `L11236-L11240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR11236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L11236-L11240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/308.js#L11236-L11240) · [Before (L1406-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/308.js#L1406-L1408)

```diff
-       drawCensus() {
-         const rr = this.core.Srr();
-         return this.afterCall(), rr
+       debug() {
+         if (this.config.showDebug) {
+           for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
+           this.config.logger.log(Bf, ...Ex)
+         }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L8` → after: `L5-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L5-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/309.js#L5-L24) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L8)

```diff
-   41956: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Rr,
-       d: () => dr,
-       h: () => Zr
+   42013: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       FirebaseError: () => Kx.d,
+       SDK_VERSION: () => Kx.g,
+       _DEFAULT_ENTRY_NAME: () => Kx.j,
+       lL: () => Kx.l,
+       _addOrOverwriteComponent: () => Kx.m,
+       _apps: () => Kx.q,
+       _clearComponents: () => Kx.u,
+       _components: () => Kx.x,
+       _getProvider: () => Kx.A,
+       _registerComponent: () => Kx.D,
+       _removeServiceInstance: () => Kx.F,
+       deleteApp: () => Kx.G,
+       getApp: () => Kx.M,
+       getApps: () => Kx.K,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L10-L1122` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/309.js#L26-L27) · [Before (L10-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/309.js#L10-L1122)

```diff
-     var mr = or(41960),
-       xr = or(6995),
-       Vr = or(41963);
- 
-     function Zr(rr) {
-       return rr.payloadKind === xr.Ac.Msgpack ? (0, mr.d)(rr.payload) : void 0
-     }
- 
-     function dr(rr, Wr) {
-       if (Wr.payloadKind === xr.Ac.Bytes || Wr.payloadKind === xr.Ac.MsgpackBin) return (0, Vr.c)(rr, Wr.payload)
-     }
- 
-     function Rr(rr) {
-       return null !== rr && "object" === typeof rr
-     }
-   },
- ... (1097 more removed lines; see GitHub link above)
+     var Kx = Hx(42022);
+     (0, Kx.T)("firebase", "9.23.0", "app")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L5) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L4)

```diff
-   42124: (rr, Wr, or) => {
+   42031: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L6-L7` → after: `L7-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L7-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L7-L30) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L6-L7)

```diff
-       d: () => xr,
-       e: () => Vr
+       A: () => Fx,
+       D: () => px,
+       G: () => Tx,
+       I: () => hx,
+       J: () => kx,
+       L: () => Zx,
+       O: () => Yx,
+       S: () => bx,
+       U: () => dx,
+       W: () => Gx,
+       Y: () => jx,
+       Z: () => Sx,
+       ab: () => Dx,
+       db: () => wx,
+       e: () => Px,
+       f: () => tx,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L9` → after: `L32-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L32-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L32-L196) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L9)

```diff
-     let mr = Number.NEGATIVE_INFINITY;
+     const Kx = function(xx) {
+         const Ex = [];
+         let Hx = 0;
+         for (let Kx = 0; Kx < xx.length; Kx++) {
+           let rx = xx.charCodeAt(Kx);
+           rx < 128 ? Ex[Hx++] = rx : rx < 2048 ? (Ex[Hx++] = rx >> 6 | 192, Ex[Hx++] = 63 & rx | 128) : 55296 === (64512 & rx) && Kx + 1 < xx.length && 56320 === (64512 & xx.charCodeAt(Kx + 1)) ? (rx = 65536 + ((1023 & rx) << 10) + (1023 & xx.charCodeAt(++Kx)), Ex[Hx++] = rx >> 1 … [truncated]
+         }
+         return Ex
+       },
+       rx = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (149 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L12` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L199) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L12)

```diff
-       mr = performance.now()
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L15-L16` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L202-L203) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L15-L16)

```diff
-     function Vr(rr, Wr) {
-       return Wr - mr <= rr
+     function jx() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Zx())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L18-L32` → after: `L205-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L205-L208) · [Before (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L18-L32)

```diff
-   },
-   42097: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => mr
-     });
-     const mr = {
-       stop: () => mr,
-       fade: () => mr,
-       rate: () => mr,
-       getVolume: () => 0,
-       getRelativeVolume: () => 0,
-       setRelativeVolume: () => mr,
-       setPannerAttr: () => mr,
-       setPosition: () => mr,
-       setMuffle: () => mr
+ 
+     function Yx() {
+       const xx = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof xx && void 0 !== xx.id
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L47-L48` → after: `L211-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L211-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L211-L220) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L47-L48)

```diff
-     function Rr(rr) {
-       Zr = !0;
+     function Sx() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
+     }
+ 
+     function dx() {
+       const xx = Zx();
+       return xx.indexOf("MSIE ") >= 0 || xx.indexOf("Trident/") >= 0
+     }
+ 
+     function Gx() {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L50-L52` → after: `L222-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L222-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L222-L224) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L50-L52)

```diff
-         rr()
-       } finally {
-         Zr = !1
+         return "object" === typeof indexedDB
+       } catch (xx) {
+         return !1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L57-L69` → after: `L283-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L283-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L283-L361) · [Before (L57-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L57-L69)

```diff
-       if (Zr) return !1;
-       switch (rr) {
-         case mr.I.MouseDown:
-         case mr.I.MouseUp:
-         case mr.I.TouchStart:
-         case mr.I.TouchEnd:
-         case mr.I.TouchCancel:
-         case mr.I.TouchButton:
-           return !0;
-         case mr.I.KeyDown:
-         case mr.I.KeyUp:
-           return 0 === (Wr & xr.e.Repeat) && !(0, Vr.g)(document.activeElement);
-         default:
+       if (xx === Ex) return !0;
+       const Hx = Object.keys(xx),
+         Kx = Object.keys(Ex);
+       for (const rx of Hx) {
+         if (!Kx.includes(rx)) return !1;
+         const Hx = xx[rx],
+           vx = Ex[rx];
+         if (nx(Hx) && nx(vx)) {
+           if (!Qx(Hx, vx)) return !1
+         } else if (Hx !== vx) return !1
+       }
+       for (const rx of Kx)
+         if (!Hx.includes(rx)) return !1;
+       return !0
+     }
+ 
+ ... (63 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L75-L77` → after: `L405-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L405-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L405-L412) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L75-L77)

```diff
-       dr || (dr = !0, queueMicrotask((() => {
-         dr = !1, rr()
-       })))
+       let Ex = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ix;
+       const Hx = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vx) * Math.pow(Ex, xx),
+         Kx = Math.round(yx * Hx * (Math.random() - .5) * 2);
+       return Math.min(lx, Hx + Kx)
+     }
+ 
+     function kx(xx) {
+       return xx && xx._delegate ? xx._delegate : xx
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L80-L86` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L415) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L80-L86)

```diff
-   42208: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => mr
-     });
-     const mr = 2e3
-   },
-   42223: (rr, Wr, or) => {
+   42022: (xx, Ex, Hx) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L88-L90` → after: `L417-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L417-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L417-L434) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L88-L90)

```diff
-       c: () => Zr,
-       f: () => Vr,
-       i: () => xr
+       d: () => vx.j,
+       g: () => pE,
+       j: () => Cx,
+       l: () => HE,
+       m: () => KE,
+       q: () => xE,
+       u: () => oE,
+       x: () => EE,
+       A: () => vE,
+       D: () => rE,
+       F: () => BE,
+       G: () => jE,
+       M: () => PE,
+       K: () => ZE,
+       O: () => hE,
+       Q: () => SE,
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L92` → after: `L436-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L436-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L436-L470) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L92)

```diff
-     let mr = null;
+     var Kx = Hx(42027),
+       rx = Hx(42040),
+       vx = Hx(42031);
+     let Bx, ox;
+     const fx = new WeakMap,
+       cx = new WeakMap,
+       Tx = new WeakMap,
+       px = new WeakMap,
+       hx = new WeakMap;
+     let Px = {
+       get(xx, Ex, Hx) {
+         if (xx instanceof IDBTransaction) {
+           if ("done" === Ex) return cx.get(xx);
+           if ("objectStoreNames" === Ex) return xx.objectStoreNames || Tx.get(xx);
+           if ("store" === Ex) return Hx.objectStoreNames[1] ? void 0 : Hx.objectStore(Hx.objectStoreNames[0])
+         }
+ ... (19 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L95` → after: `L473-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L473-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L473-L696) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L95)

```diff
-       mr = rr
+       return "function" === typeof xx ? Zx(xx) : (xx instanceof IDBTransaction && function(xx) {
+         if (cx.has(xx)) return;
+         const Ex = new Promise(((Ex, Hx) => {
+           const Kx = () => {
+               xx.removeEventListener("complete", rx), xx.removeEventListener("error", vx), xx.removeEventListener("abort", vx)
+             },
+             rx = () => {
+               Ex(), Kx()
+             },
+             vx = () => {
+               Hx(xx.error || new DOMException("AbortError", "AbortError")), Kx()
+             };
+           xx.addEventListener("complete", rx), xx.addEventListener("error", vx), xx.addEventListener("abort", vx)
+         }));
+         cx.set(xx, Ex)
+       }(xx), Ex = xx, (Bx || (Bx = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((xx => Ex instanceof xx)) ? new Proxy(xx, Px) : xx);
+ ... (208 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L99` → after: `L701-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L701-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L701-L727) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L99)

```diff
-       mr === rr && (mr = null)
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Hx = xx;
+       if ("object" !== typeof Ex) {
+         Ex = {
+           name: Ex
+         }
+       }
+       const rx = Object.assign({
+           name: Cx,
+           automaticDataCollectionEnabled: !1
+         }, Ex),
+         Bx = rx.name;
+       if ("string" !== typeof Bx || !Bx) throw cE.create("bad-app-name", {
+         appName: String(Bx)
+       });
+       if (Hx || (Hx = (0, vx.D)()), !Hx) throw cE.create("no-options");
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L104` → after: `L750-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L750-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L750-L761) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L104)

```diff
-       null === (rr = mr) || void 0 === rr || rr()
+       let vx = null !== (rx = sx[xx]) && void 0 !== rx ? rx : xx;
+       Hx && (vx += `-${Hx}`);
+       const Bx = vx.match(/\s|\//),
+         ox = Ex.match(/\s|\//);
+       if (Bx || ox) {
+         const xx = [`Unable to register library "${vx}" with version "${Ex}":`];
+         return Bx && xx.push(`library name "${vx}" contains illegal characters (whitespace or "/")`), Bx && ox && xx.push("and"), ox && xx.push(`version name "${Ex}" contains illegal characters (whitespace or "/")`), void bx.warn(xx.join(" "))
+       }
+       rE(new Kx.f(`${vx}-version`, (() => ({
+         library: vx,
+         version: Ex
+       })), "VERSION"))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L106-L107` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L763) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L106-L107)

```diff
-   },
-   42100: (rr, Wr, or) => {
+ 
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L109-L110` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L765-L766) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L109-L110)

```diff
-       if (!Object.prototype.hasOwnProperty.call(rr, Wr)) throw new TypeError("attempted to use private field on non-instance");
-       return rr
+       if (null !== xx && "function" !== typeof xx) throw cE.create("invalid-log-argument");
+       (0, rx.n)(xx, Ex)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L113-L114` → after: `L941-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L941-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L941-L1116) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L113-L114)

```diff
-       d: () => mr
-     })
+       c: () => ox,
+       f: () => rx
+     });
+     var Kx = Hx(42031);
+     class rx {
+       constructor(xx, Ex, Hx) {
+         this.name = xx, this.instanceFactory = Ex, this.type = Hx, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+       }
+       setInstantiationMode(xx) {
+         return this.instantiationMode = xx, this
+       }
+       setMultipleInstances(xx) {
+         return this.multipleInstances = xx, this
+       }
+       setServiceProps(xx) {
+         return this.serviceProps = xx, this
+ ... (160 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L116` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L1118) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L116)

```diff
-   42109: (rr, Wr, or) => {
+   42040: (xx, Ex, Hx) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L118` → after: `L1120-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1120-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L1120-L1123) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L118)

```diff
-       e: () => xr
+       d: () => rx,
+       g: () => cx,
+       k: () => Tx,
+       n: () => px
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L120` → after: `L1125-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1125-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L1125-L1201) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L120)

```diff
-     var mr = 0;
+     const Kx = [];
+     var rx;
+     ! function(xx) {
+       xx[xx.DEBUG = 0] = "DEBUG", xx[xx.VERBOSE = 1] = "VERBOSE", xx[xx.INFO = 2] = "INFO", xx[xx.WARN = 3] = "WARN", xx[xx.ERROR = 4] = "ERROR", xx[xx.SILENT = 5] = "SILENT"
+     }(rx || (rx = {}));
+     const vx = {
+         debug: rx.DEBUG,
+         verbose: rx.VERBOSE,
+         info: rx.INFO,
+         warn: rx.WARN,
+         error: rx.ERROR,
+         silent: rx.SILENT
+       },
+       Bx = rx.INFO,
+       ox = {
+         [rx.DEBUG]: "log",
+ ... (61 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L123` → after: `L1204-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L1204-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/310.js#L1204-L1232) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/310.js#L123)

```diff
-       return "__private_" + mr++ + "_" + rr
+       Kx.forEach((Ex => {
+         Ex.setLogLevel(xx)
+       }))
+     }
+ 
+     function px(xx, Ex) {
+       for (const Hx of Kx) {
+         let Kx = null;
+         Ex && Ex.level && (Kx = vx[Ex.level]), Hx.userLogHandler = null === xx ? null : function(Ex, Hx) {
+           for (var vx = arguments.length, Bx = new Array(vx > 2 ? vx - 2 : 0), ox = 2; ox < vx; ox++) Bx[ox - 2] = arguments[ox];
+           const fx = Bx.map((xx => {
+             if (null == xx) return null;
+             if ("string" === typeof xx) return xx;
+             if ("number" === typeof xx || "boolean" === typeof xx) return xx.toString();
+             if (xx instanceof Error) return xx.message;
+             try {
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L8` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L5-L18) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L8)

```diff
-   42243: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => Sr,
-       h: () => Rr,
-       i: () => Xr
+   42043: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       getAnalytics: () => OE,
+       getGoogleAnalyticsClientId: () => NE,
+       initializeAnalytics: () => WE,
+       isSupported: () => iE,
+       logEvent: () => HH,
+       setAnalyticsCollectionEnabled: () => xH,
+       setConsent: () => KH,
+       setCurrentScreen: () => zE,
+       setDefaultEventParameters: () => EH,
+       setUserId: () => CE,
+       setUserProperties: () => sE,
+       settings: () => mE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L10-L17` → after: `L20-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L20-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L20-L53) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L10-L17)

```diff
-     var mr = or(2330),
-       xr = or(1435),
-       Vr = or(41947),
-       Zr = or(41956),
-       dr = or(41967);
-     const Rr = new class {
-       constructor() {
-         this.members = new Map
+     var Kx = Hx(42022),
+       rx = Hx(42040),
+       vx = Hx(42031),
+       Bx = Hx(42027);
+     let ox, fx;
+     const cx = new WeakMap,
+       Tx = new WeakMap,
+       px = new WeakMap,
+       hx = new WeakMap,
+       Px = new WeakMap;
+     let Zx = {
+       get(xx, Ex, Hx) {
+         if (xx instanceof IDBTransaction) {
+           if ("done" === Ex) return Tx.get(xx);
+           if ("objectStoreNames" === Ex) return xx.objectStoreNames || px.get(xx);
+           if ("store" === Ex) return Hx.objectStoreNames[1] ? void 0 : Hx.objectStore(Hx.objectStoreNames[0])
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L19-L36` → after: `L55-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L55-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L55-L476) · [Before (L19-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L19-L36)

```diff
-       apply(rr) {
-         const Wr = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const mr of rr.sV) {
-           let rr = this.members.get(mr.yV);
-           if (rr || (rr = {
-               name: null,
-               settings: {}
-             }, this.members.set(mr.yV, rr), Wr.added.push(mr.yV)), null !== mr.iV && (rr.name = mr.iV), null !== mr.PV || mr.jV.length > 0) {
-             const or = null === mr.PV ? {} : JSON.parse(mr.PV);
-             Object.assign(rr.settings, or);
-             for (const Wr of mr.jV) delete rr.settings[Wr], or[Wr] = void 0;
-             Wr.settingChanges.push({
- ... (2 more removed lines; see GitHub link above)
+     }
+ 
+     function Yx(xx) {
+       return "function" === typeof xx ? jx(xx) : (xx instanceof IDBTransaction && function(xx) {
+         if (Tx.has(xx)) return;
+         const Ex = new Promise(((Ex, Hx) => {
+           const Kx = () => {
+               xx.removeEventListener("complete", rx), xx.removeEventListener("error", vx), xx.removeEventListener("abort", vx)
+             },
+             rx = () => {
+               Ex(), Kx()
+             },
+             vx = () => {
+               Hx(xx.error || new DOMException("AbortError", "AbortError")), Kx()
+             };
+           xx.addEventListener("complete", rx), xx.addEventListener("error", vx), xx.addEventListener("abort", vx)
+ ... (406 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L40-L46` → after: `L558-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L558-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L558-L571) · [Before (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L40-L46)

```diff
-         for (const mr of rr.rZ) {
-           const rr = this.members.get(mr);
-           var or;
-           if (rr) this.members.delete(mr), Wr.removed.push({
-             playerId: mr,
-             name: null !== (or = rr.name) && void 0 !== or ? or : void 0
-           })
+       },
+       ZE = xx => {
+         const Ex = xx.getProvider("app").getImmediate(),
+           Hx = (0, Kx.A)(Ex, hE).getImmediate();
+         return {
+           getId: () => async function(xx) {
+             const Ex = xx,
+               {
+                 installationEntry: Hx,
+                 registrationPromise: Kx
+               } = await HE(Ex);
+             return Kx ? Kx.catch(console.error) : oE(Ex).catch(console.error), Hx.fid
+           }(Hx),
+           getToken: xx => TE(Hx, xx)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L48-L51` → after: `L573-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L573-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L573-L599) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L48-L51)

```diff
-         return Wr
-       }
-       has(rr) {
-         return this.members.has(rr)
+       };
+     (0, Kx.D)(new Bx.f(hE, PE, "PUBLIC")), (0, Kx.D)(new Bx.f("installations-internal", ZE, "PRIVATE")), (0, Kx.T)(tx, Ax), (0, Kx.T)(tx, Ax, "esm2017");
+     const jE = "analytics",
+       YE = "https://www.googletagmanager.com/gtag/js",
+       SE = new rx.g("@firebase/analytics"),
+       dE = {
+         "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
+         "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the alrea … [truncated]
+         "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
+         "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
+         "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
+         "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
+         "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
+         "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
+         "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L53-L54` → after: `L601-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L601-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L601-L675) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L53-L54)

```diff
-       ids() {
-         return [...this.members.keys()]
+       return xx
+     }
+ 
+     function aE(xx) {
+       return Promise.all(xx.map((xx => xx.catch((xx => xx)))))
+     }
+ 
+     function RE(xx, Ex) {
+       const Hx = function(xx, Ex) {
+           let Hx;
+           return window.trustedTypes && (Hx = window.trustedTypes.createPolicy(xx, Ex)), Hx
+         }("firebase-js-sdk-policy", {
+           createScriptURL: uE
+         }),
+         Kx = document.createElement("script"),
+         rx = `${YE}?l=${xx}&id=${Ex}`;
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L56-L58` → after: `L677-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L677-L682) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L56-L58)

```diff
-       getName(rr) {
-         var Wr, or;
-         return null !== (Wr = null === (or = this.members.get(rr)) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : void 0
+     }
+     const AE = new class {
+       constructor() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = xx, this.intervalMillis = Ex
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L60-L62` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L684-L685) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L60-L62)

```diff
-       getSettings(rr) {
-         var Wr;
-         return null === (Wr = this.members.get(rr)) || void 0 === Wr ? void 0 : Wr.settings
+       getThrottleMetadata(xx) {
+         return this.throttleMetadata[xx]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L64-L66` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L687-L688) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L64-L66)

```diff
-       getSetting(rr, Wr) {
-         var or;
-         return null === (or = this.members.get(rr)) || void 0 === or ? void 0 : or.settings[Wr]
+       setThrottleMetadata(xx, Ex) {
+         this.throttleMetadata[xx] = Ex
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L68-L69` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L690-L691) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L68-L69)

```diff
-       clear() {
-         this.members.clear()
+       deleteThrottleMetadata(xx) {
+         delete this.throttleMetadata[xx]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L75` → after: `L696-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L696-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L696-L728) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L75)

```diff
-       return gr[rr]
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": xx
+       })
+     }
+     async function QE(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AE,
+         Hx = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: Kx,
+         apiKey: rx,
+         measurementId: vx
+       } = xx.options;
+       if (!Kx) throw GE.create("no-app-id");
+       if (!rx) {
+         if (vx) return {
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L77` → after: `L730-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L730-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L730-L816) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L77)

```diff
-     const nr = new xr.e;
+     async function nE(xx, Ex, Hx) {
+       let {
+         throttleEndTimeMillis: Kx,
+         backoffCount: rx
+       } = Ex, Bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AE;
+       var ox;
+       const {
+         appId: fx,
+         measurementId: cx
+       } = xx;
+       try {
+         await
+         function(xx, Ex) {
+           return new Promise(((Hx, Kx) => {
+             const rx = Math.max(Ex - Date.now(), 0),
+               vx = setTimeout(Hx, rx);
+ ... (71 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L80` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L819) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L80)

```diff
-       return nr.add(rr)
+       FE = xx
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L84-L109` → after: `L823-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L823-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L823-L840) · [Before (L84-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L84-L109)

```diff
-       nr.callEach(rr, "a roster listener")
-     }(0, dr.m)(Vr.gb, (rr => {
-       const Wr = (0, Zr.d)(Vr.gb, rr);
-       if (void 0 === Wr) return;
-       const or = Wr.sV.some((rr => {
-           let {
-             yV: Wr,
-             iV: or
-           } = rr;
-           return null !== or && Rr.has(Wr) && Rr.getName(Wr) !== or
-         })),
-         {
-           added: xr,
-           removed: dr,
-           settingChanges: gr
-         } = Rr.apply(Wr),
- ... (10 more removed lines; see GitHub link above)
+       DE = xx
+     }
+     async function gE(xx, Ex, Hx, Kx, rx, Bx, ox) {
+       var fx;
+       const cx = QE(xx);
+       cx.then((Ex => {
+         Hx[Ex.measurementId] = Ex.appId, xx.options.measurementId && Ex.measurementId !== xx.options.measurementId && SE.warn(`The measurement ID in the local Firebase config (${xx.options.measurementId}) does not match the measurement ID fetched from the server (${Ex.measurement … [truncated]
+       })).catch((xx => SE.error(xx))), Ex.push(cx);
+       const Tx = async function() {
+         if (!(0, vx.W)()) return SE.warn(GE.create("indexeddb-unavailable", {
+           errorInfo: "IndexedDB is not available in this environment."
+         }).message), !1;
+         try {
+           await (0, vx.hb)()
+         } catch (xx) {
+           return SE.warn(GE.create("indexeddb-unavailable", {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L111-L132` → after: `L842-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L842-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L842-L855) · [Before (L111-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L111-L132)

```diff
-         mr.c.replaceAll(rr)
-       }(), Er({
-         kind: "roster",
-         members: nr,
-         settings: Xr
-       })
-     })), (0, dr.m)(Vr.S, (rr => {
-       const Wr = (0, Zr.d)(Vr.S, rr);
-       if (void 0 !== Wr) {
-         for (const {
-             wV: rr,
-             OV: or,
-             kV: mr
-           }
-           of Wr) gr[rr] = {
-           ...gr[rr],
- ... (6 more removed lines; see GitHub link above)
+         return !0
+       }().then((xx => xx ? Kx.getId() : void 0)), [px, hx] = await Promise.all([cx, Tx]);
+       (function(xx) {
+         const Ex = window.document.getElementsByTagName("script");
+         for (const Hx of Object.values(Ex))
+           if (Hx.src && Hx.src.includes(YE) && Hx.src.includes(xx)) return Hx;
+         return null
+       })(Bx) || RE(Bx, px.measurementId), FE && (rx("consent", "default", FE), XE(void 0)), rx("js", new Date);
+       const Px = null !== (fx = null === ox || void 0 === ox ? void 0 : ox.config) && void 0 !== fx ? fx : {};
+       return Px.origin = "firebase", Px.update = !0, null != hx && (Px.firebase_id = hx), rx("config", px.measurementId, Px), DE && (rx("set", DE), qE(void 0)), px.measurementId
+     }
+     class VE {
+       constructor(xx) {
+         this.app = xx
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L134-L156` → after: `L857-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L857-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L857-L866) · [Before (L134-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L134-L156)

```diff
-     })), (0, dr.f)((() => {
-       Rr.clear(), gr = {}, mr.c.clear(), Er({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, dr.i)((() => {
-       Rr.clear(), Er({
-         kind: "reset",
-         resume: !0
-       })
-     }))
-   },
-   54243: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       packetTapSource: () => Sr
-     });
- ... (7 more removed lines; see GitHub link above)
+       _delete() {
+         return delete IE[this.app.options.appId], Promise.resolve()
+       }
+     }
+     let IE = {},
+       lE = [];
+     const yE = {};
+     let UE, kE, ME = "dataLayer",
+       JE = "gtag",
+       eE = !1;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L159-L177` → after: `L869-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L869-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L869-L888) · [Before (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L159-L177)

```diff
-       const Wr = rr.host(),
-         or = [],
-         mr = [NaN, NaN, NaN];
-       let Vr = Number.MAX_SAFE_INTEGER,
-         Zr = !1;
-       if (null !== Wr && void 0 !== Wr && Wr.isCoreRunning)
-         if (Wr.api.readPosition(Wr.api.localId, mr)) {
-           Zr = Wr.chunks.isLoaded(mr[0], mr[1], mr[2]);
-           const rr = Wr.api.apiView;
-           Vr = Math.max(Math.abs(xr.q.localVel(rr, 0, 0)), Math.abs(xr.q.localVel(rr, 0, 1)), Math.abs(xr.q.localVel(rr, 0, 2))), Zr || or.push("the player's chunk isn't stored")
-         } else or.push("the local player hasn't spawned");
-       else or.push("no game session");
-       const dr = rr.header();
-       let Xr = !0;
-       if (rr.rendererBound()) {
-         var nr, Sr;
- ... (3 more removed lines; see GitHub link above)
+       if (eE) throw GE.create("already-initialized");
+       xx.dataLayerName && (ME = xx.dataLayerName), xx.gtagName && (JE = xx.gtagName)
+     }
+ 
+     function LE(xx, Ex, Hx) {
+       ! function() {
+         const xx = [];
+         if ((0, vx.O)() && xx.push("This is a browser extension environment."), (0, vx.m)() || xx.push("Cookies are not available."), xx.length > 0) {
+           const Ex = xx.map(((xx, Ex) => `(${Ex+1}) ${xx}`)).join(" "),
+             Hx = GE.create("invalid-analytics-context", {
+               errorInfo: Ex
+             });
+           SE.warn(Hx.message)
+         }
+       }();
+       const Kx = xx.options.appId;
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L179-L190` → after: `L890-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L890-L911) · [Before (L179-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L179-L190)

```diff
-       const Er = Zr ? 0 : 1;
-       return {
-         gameState: Rr.d.get("gameState"),
-         playerChunkReady: Zr,
-         pendingChunks: Er,
-         pendingByQueue: {
-           playerChunk: Er
-         },
-         sceneReady: Xr,
-         notReady: or,
-         playerPosition: mr,
-         playerSpeed: Vr
+       if (null != IE[Kx]) throw GE.create("already-exists", {
+         id: Kx
+       });
+       if (!eE) {
+         ! function(xx) {
+           let Ex = [];
+           Array.isArray(window[xx]) ? Ex = window[xx] : window[xx] = Ex
+         }(ME);
+         const {
+           wrappedGtag: xx,
+           gtagCore: Ex
+         } = function(xx, Ex, Hx, Kx, rx) {
+           let vx = function() {
+             for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
+             window[Kx].push(arguments)
+           };
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L204-L273` → after: `L925-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L925-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/311.js#L925-L943) · [Before (L204-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/311.js#L204-L273)

```diff
-       const Wr = () => {
-           const rr = (0, dr.i)();
-           return null !== rr && void 0 !== rr && rr.isCoreRunning ? rr : null
-         },
-         or = [0, 0, 0];
-       return {
-         loadState: () => {
-           const or = Xr({
-               host: dr.i,
-               ...rr
-             }),
-             mr = Wr(),
-             [Vr, Zr, Rr] = or.playerPosition;
-           let gr = 0;
-           if (mr && Number.isFinite(Vr) && Number.isFinite(Zr) && Number.isFinite(Rr))
-             for (const [rr, Wr, dr] of nr) mr.chunks.isLoaded(Vr + rr * xr.B, Zr + Wr * xr.B, Rr + dr * xr.B) || gr++;
- ... (54 more removed lines; see GitHub link above)
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Hx = (0, Kx.A)(xx, jE);
+       if (Hx.isInitialized()) {
+         const xx = Hx.getImmediate();
+         if ((0, vx.y)(Ex, Hx.getOptions())) return xx;
+         throw GE.create("already-initialized")
+       }
+       return Hx.initialize({
+         options: Ex
+       })
+     }
+     async function iE() {
+       if ((0, vx.O)()) return !1;
+       if (!(0, vx.m)()) return !1;
+       if (!(0, vx.W)()) return !1;
+       try {
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L44` → after: `L5-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L5-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/312.js#L5-L258) · [Before (L4-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L44)

```diff
-   42309: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       AchievementsMenuBody: () => ar,
-       AchievementsTabLabel: () => pr,
-       AchievementsTabShown: () => Qr,
-       default: () => Lr
-     });
-     or(39999);
-     var mr = or(68),
-       xr = or(412),
-       Vr = or(20),
-       Zr = or(1329),
-       dr = or(1776),
-       Rr = or(42313),
-       gr = or(42345),
-       Xr = or(42351),
- ... (25 more removed lines; see GitHub link above)
+     42051: (xx, Ex, Hx) => {
+         Hx.r(Ex), Hx.d(Ex, {
+           ActionCodeOperation: () => hx,
+           ActionCodeURL: () => NE,
+           AuthCredential: () => yE,
+           AuthErrorCodes: () => Sx,
+           EmailAuthCredential: () => LE,
+           EmailAuthProvider: () => sE,
+           FacebookAuthProvider: () => KH,
+           FactorId: () => fx,
+           GithubAuthProvider: () => vH,
+           GoogleAuthProvider: () => rH,
+           OAuthCredential: () => WE,
+           OAuthProvider: () => HH,
+           OperationType: () => px,
+           PhoneAuthCredential: () => zE,
+ ... (238 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L46-L100` → after: `L260-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L260-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/312.js#L260-L562) · [Before (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/312.js#L46-L100)

```diff
-           children: Sr > Dr ? `${Dr.toLocaleString(Er)}+` : Sr.toLocaleString(Er)
-         })]
-       })
-     }
-     const Kr = {
-       claim: async rr => {
-         if (!Rr.achievementClientState.claim(rr)) throw new Error("The claim request wasn't sent");
-         (0, Nr.d)()
-       },
-       claimAll: async () => {
-         if (!Rr.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
-         (0, Nr.d)()
-       }
-     };
- 
-     function Lr() {
- ... (39 more removed lines; see GitHub link above)
+           Sx = {
+             ADMIN_ONLY_OPERATION: "auth/admin-restricted-operation",
+             ARGUMENT_ERROR: "auth/argument-error",
+             APP_NOT_AUTHORIZED: "auth/app-not-authorized",
+             APP_NOT_INSTALLED: "auth/app-not-installed",
+             CAPTCHA_CHECK_FAILED: "auth/captcha-check-failed",
+             CODE_EXPIRED: "auth/code-expired",
+             CORDOVA_NOT_READY: "auth/cordova-not-ready",
+             CORS_UNSUPPORTED: "auth/cors-unsupported",
+             CREDENTIAL_ALREADY_IN_USE: "auth/credential-already-in-use",
+             CREDENTIAL_MISMATCH: "auth/custom-token-mismatch",
+             CREDENTIAL_TOO_OLD_LOGIN_AGAIN: "auth/requires-recent-login",
+             DEPENDENT_SDK_INIT_BEFORE_AUTH: "auth/dependent-sdk-initialized-before-auth",
+             DYNAMIC_LINK_NOT_ACTIVATED: "auth/dynamic-link-not-activated",
+             EMAIL_CHANGE_NEEDS_VERIFICATION: "auth/email-change-needs-verification",
+             EMAIL_EXISTS: "auth/email-already-in-use",
+ ... (287 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L103-L201` → after: `L850-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L850-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/312.js#L850-L4026) · [Before (L103-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/312.js#L103-L201)

```diff
-         })
-       })
-     }
- 
-     function Qr(rr) {
-       let {
-         children: Wr
-       } = rr;
-       const {
-         hidden: or
-       } = (0, gr.f)(), {
-         openEverythingMenuName: Zr
-       } = (0, Vr.s)(["openEverythingMenuName"]), dr = !0 === or && Zr === xr.w;
-       return (0, mr.useEffect)((() => {
-         dr && Vr.d.set({
-           openEverythingMenuName: xr.o.SETTINGS
- ... (83 more removed lines; see GitHub link above)
+         }
+         class KE {
+           constructor(xx) {
+             var {
+               uid: Ex,
+               auth: Hx,
+               stsTokenManager: Kx
+             } = xx, rx = vx(xx, ["uid", "auth", "stsTokenManager"]);
+             this.providerId = "firebase", this.proactiveRefresh = new Nx(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = Ex, this.auth = Hx, this.stsTokenManager = Kx, this.accessToken = Kx.accessToken, this.displayName = rx.displayName || null, this.ema … [truncated]
+           }
+           async getIdToken(xx) {
+             const Ex = await zx(this, this.stsTokenManager.getToken(this.auth, xx));
+             return bx(Ex, this.auth, "internal-error"), this.accessToken !== Ex && (this.accessToken = Ex, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), Ex
+           }
+           getIdTokenResult(xx) {
+             return Ox(this, xx)
+ ... (3161 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L4)

```diff
-   42317: (rr, Wr, or) => {
+   42067: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L7-L8` → after: `L80-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L80-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L80-L143) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L7-L8)

```diff
-       g: () => Zr,
-       h: () => xr
+       db: () => oK,
+       dc: () => Ox,
+       dd: () => jx,
+       dg: () => mH,
+       eb: () => sE,
+       ed: () => Zx,
+       f: () => Bx,
+       fc: () => Xx,
+       fd: () => vH,
+       fe: () => SH,
+       ff: () => DH,
+       gc: () => vE,
+       hb: () => ix,
+       hd: () => BH,
+       hg: () => hH,
+       i: () => tx,
+ ... (48 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L10` → after: `L145-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L145-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L145-L801) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L10)

```diff
-     var mr = or(40043);
+     const Kx = -2147483648,
+       rx = 12,
+       vx = 12,
+       Bx = 4095,
+       ox = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       fx = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (641 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L12-L16` → after: `L803-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L803-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L803-L857) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L12-L16)

```diff
-     function xr(rr) {
-       const Wr = new Map;
-       for (const mr of rr) {
-         var or;
-         if (mr) Wr.set(mr.currency, (null !== (or = Wr.get(mr.currency)) && void 0 !== or ? or : 0) + mr.amount)
+     function fH(xx, Ex, Hx, Kx, rx) {
+       var vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx, Sx, dx, Gx, ux, ax, Rx, tx, Ax, bx, Qx, nx, wx, Dx;
+       switch (xx) {
+         case 32:
+           return 4 === Kx && (null === (vx = rx.tickEnd) || void 0 === vx || vx.call(rx, SE.zp(Ex, Hx)), !0);
+         case 33:
+           return 12 === Kx && (null === (Bx = rx.entitySpawned) || void 0 === Bx || Bx.call(rx, dE.serverId(Ex, Hx), dE.index(Ex, Hx), dE.kind(Ex, Hx)), !0);
+         case 34:
+           return 12 === Kx && (null === (ox = rx.entityDespawned) || void 0 === ox || ox.call(rx, dE.serverId(Ex, Hx), dE.index(Ex, Hx), dE.kind(Ex, Hx)), !0);
+         case 39:
+           return !(Kx < 20) && (null === (fx = rx.changeBlockFail) || void 0 === fx || fx.call(rx, GE.pos(Ex, Hx, 0), GE.pos(Ex, Hx, 1), GE.pos(Ex, Hx, 2), GE.actual(Ex, Hx), GE.dataLen(Ex, Hx), Hx + 20, Kx - 20), !0);
+         case 46:
+           return 0 === Kx && (null === (cx = rx.changeBlockFailEnd) || void 0 === cx || cx.call(rx), !0);
+         case 48:
+           return 20 === Kx && (null === (Tx = rx.inventoryEvent) || void 0 === Tx || Tx.call(rx, uE.what(Ex, Hx), uE.value(Ex, Hx), uE.pos(Ex, Hx, 0), uE.pos(Ex, Hx, 1), uE.pos(Ex, Hx, 2), uE.block(Ex, Hx)), !0);
+         case 49:
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L28-L48` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L917) · [Before (L28-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L28-L48)

```diff
-       let Wr = 0;
-       for (const or of rr.achClaims) Wr += or.achXp;
-       return {
-         keys: rr.achClaims.map((rr => {
-           let {
-             achKey: Wr
-           } = rr;
-           return Wr
-         })),
-         xp: Wr,
-         rewards: xr(rr.achClaims.map((rr => {
-           let {
-             achReward: Wr
-           } = rr;
-           return Wr && {
-             currency: Wr.achCurrency,
- ... (5 more removed lines; see GitHub link above)
+       return TH.buffer !== xx.buffer && (TH = new Uint8Array(xx.buffer)), TH
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L51-L58` → after: `L920-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L920-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L920-L923) · [Before (L51-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L51-L58)

```diff
-     function Zr(rr, Wr) {
-       const or = [rr.newLevel, Wr.newLevel].filter((rr => null !== rr));
-       return {
-         keys: [...rr.keys, ...Wr.keys],
-         xp: rr.xp + Wr.xp,
-         rewards: xr([...rr.rewards, ...Wr.rewards]),
-         newLevel: 0 === or.length ? null : Math.max(...or)
-       }
+     function hH(xx, Ex, Hx) {
+       const Kx = xx.Up(66, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint8(Kx + 0, Hx), !0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L268-L351` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L926-L929) · [Before (L268-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L268-L351)

```diff
-     function Br(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.h;
-       const or = {
-           ...(0, Zr.i)(),
-           unlocks: {
-             ...rr.unlocks
-           },
-           claims: {
-             ...rr.claims
-           },
-           counters: {
-             ...rr.counters
-           }
-         },
-         mr = (0, dr.c)(Wr, rr.releasedScopes),
-         xr = new Sr(or, Wr, void 0, mr),
- ... (68 more removed lines; see GitHub link above)
+     function PH(xx, Ex, Hx) {
+       const Kx = xx.Up(67, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint32(Kx + 0, Hx, !0), !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L353-L593` → after: `L931-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L931-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L931-L935) · [Before (L353-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L353-L593)

```diff
-     class zr {
-       constructor(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.h;
-         this.sender = rr, this.wn = Wr, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Ur, this.backfills = new Ur, this.claimed = new Ur, this.announced = new Set, this.snapshot = this.buildSnapshot(Dr())
-       }
-       getSnapshot() {
-         return this.snapshot
-       }
-       subscribe(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
-         }
-       }
-       onUnlock(rr) {
-         return this.unlocks.subscribe(rr)
-       }
- ... (225 more removed lines; see GitHub link above)
+ 
+     function ZH(xx, Ex, Hx) {
+       const Kx = xx.Up(68, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint8(Kx + 0, Hx), !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L596-L647` → after: `L938-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L938-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L938-L943) · [Before (L596-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L596-L647)

```diff
-     function pr(rr) {
-       const Wr = (0, mr.j)();
-       for (const or in rr) Wr[or] = rr[or];
-       return Wr
-     }
-     const Kr = new zr(new class {
-       constructor() {
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Nr.e.subscribe("connectedGameChanged", (() => {
-           (0, Br.c)().websocketUrl !== this.queuedFor && this.dropQueued()
-         }))
-       }
-       send(rr) {
-         if (null === (0, Br.c)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, Br.c)().websocketUrl), this.queued.push(rr);
-         try {
-           this.flush()
- ... (36 more removed lines; see GitHub link above)
+     function jH(xx, Ex, Hx, Kx) {
+       const rx = xx.Up(69, Ex, 4 + Kx.length);
+       if (rx < 0) return !1;
+       const vx = xx.view;
+       return vx.setUint8(rx + 0, Hx), pH(vx).set(Kx, vx.byteOffset + rx + 4), !0
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L649-L650` → after: `L945-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L945-L949) · [Before (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L649-L650)

```diff
-     function dr(rr) {
-       return (0, xr.g)() || mr.f.includes(rr)
+     function YH(xx, Ex, Hx, Kx, rx) {
+       const vx = xx.Up(128, Ex, 4 + rx.length);
+       if (vx < 0) return !1;
+       const Bx = xx.view;
+       return Bx.setUint8(vx + 0, Hx), Bx.setUint16(vx + 2, Kx, !0), pH(Bx).set(rx, Bx.byteOffset + vx + 4), !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L653-L655` → after: `L952-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L952-L955) · [Before (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L653-L655)

```diff
-     function Rr(rr, Wr) {
-       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       return (0, xr.g)() || (0, mr.c)(rr, Wr, or)
+     function SH(xx, Ex, Hx) {
+       const Kx = xx.Up(131, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setInt32(Kx + 0, Hx, !0), !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L658-L659` → after: `L958-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L958-L961) · [Before (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L658-L659)

```diff
-     function gr(rr, Wr) {
-       return Wr === Zr.lb || (0, Vr.j)(Wr) || ("all" === rr || rr.includes(Wr)) && dr(Wr)
+     function dH(xx, Ex, Hx) {
+       const Kx = xx.Up(132, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint32(Kx + 0, Hx, !0), !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L682-L683` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L964-L967) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L682-L683)

```diff
-     function Rr(rr) {
-       return (0, dr.jb)(rr, Number.POSITIVE_INFINITY)
+     function GH(xx, Ex, Hx) {
+       const Kx = xx.Up(133, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint32(Kx + 0, Hx, !0), !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L686-L687` → after: `L970-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L970-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L970-L987) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L686-L687)

```diff
-     function gr(rr) {
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rr(rr)).reduce(((Wr, or) => Wr + (0, dr.ib)(rr.achievements[or])), 0)
+     function uH(xx, Ex, Hx) {
+       const Kx = xx.Up(144, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint8(Kx + 0, Hx), !0
+     }
+ 
+     function aH(xx, Ex, Hx, Kx, rx) {
+       const vx = xx.Up(145, Ex, 12);
+       if (vx < 0) return !1;
+       const Bx = xx.view;
+       return Bx.setInt32(vx + 0, Hx, !0), Bx.setInt32(vx + 4, Kx, !0), Bx.setInt32(vx + 8, rx, !0), !0
+     }
+ 
+     function RH(xx, Ex, Hx, Kx) {
+       const rx = xx.Up(256, Ex, 4 + Kx.length);
+       if (rx < 0) return !1;
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L691-L694` → after: `L991-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L991-L993) · [Before (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L691-L694)

```diff
-       return Rr(rr).filter((mr => {
-         const xr = rr.achievements[mr].progress;
-         return (null === xr || void 0 === xr ? void 0 : xr.counter) === Wr && xr.target > or
-       }))
+       const Kx = xx.Up(258, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint8(Kx + 0, Hx), !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L697-L704` → after: `L996-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L996-L1003) · [Before (L697-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L697-L704)

```diff
-     function nr(rr) {
-       const Wr = Wr => (0, xr.d)(rr.scope, Wr),
-         or = Wr => (0, xr.d)(rr.scope, Wr, "counter");
-       return Object.keys(rr.achievements).every(Wr) && Object.keys(rr.counters).every(or) ? rr : {
-         ...rr,
-         achievements: (0, mr.k)(rr.achievements, Wr),
-         counters: (0, mr.k)(rr.counters, or)
-       }
+     function AH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
+       const cx = xx.Up(320, Ex, 48 + fx.length);
+       if (cx < 0) return !1;
+       const Tx = xx.view;
+       Tx.setUint32(cx + 0, Hx, !0), Tx.setUint16(cx + 4, Kx, !0), Tx.setUint16(cx + 6, rx, !0), Tx.setUint32(cx + 8, vx, !0);
+       for (let px = 0; px < 3; px++) Tx.setFloat64(cx + 12 + 8 * px, Bx[px], !0);
+       for (let px = 0; px < 3; px++) Tx.setFloat32(cx + 36 + 4 * px, ox[px], !0);
+       return pH(Tx).set(fx, Tx.byteOffset + cx + 48), !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L758-L771` → after: `L1006-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1006-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L1006-L1039) · [Before (L758-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L758-L771)

```diff
-     function Nr(rr, Wr) {
-       const or = "all" === Wr ? "*" : [...Wr].sort().join(",");
-       let mr = Er.get(rr);
-       mr || (mr = new Map, Er.set(rr, mr));
-       let xr = mr.get(or);
-       return xr || (mr.size >= Br && mr.clear(), xr = new Sr(rr, Wr), mr.set(or, xr)), xr
-     }
-   },
-   42338: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => dr
-     });
-     var mr = or(4122),
-       xr = or(4129);
+     function bH(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
+       const cx = xx.Up(321, Ex, 48 + fx.length);
+       if (cx < 0) return !1;
+       const Tx = xx.view;
+       Tx.setUint32(cx + 0, Hx, !0), Tx.setInt32(cx + 4, Kx, !0), Tx.setUint16(cx + 8, rx, !0), Tx.setUint16(cx + 10, vx, !0);
+       for (let px = 0; px < 3; px++) Tx.setFloat64(cx + 12 + 8 * px, Bx[px], !0);
+       for (let px = 0; px < 3; px++) Tx.setFloat32(cx + 36 + 4 * px, ox[px], !0);
+       return pH(Tx).set(fx, Tx.byteOffset + cx + 48), !0
+     }
+ 
+     function QH(xx, Ex, Hx, Kx, rx, vx, Bx) {
+       const ox = xx.Up(322, Ex, 44 + Bx.length);
+       if (ox < 0) return !1;
+       const fx = xx.view;
+       fx.setUint32(ox + 0, Hx, !0), fx.setUint32(ox + 4, Kx, !0);
+       for (let cx = 0; cx < 3; cx++) fx.setFloat64(ox + 8 + 8 * cx, rx[cx], !0);
+ ... (18 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L774-L778` → after: `L1042-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1042-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L1042-L1131) · [Before (L774-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L774-L778)

```diff
-       var or, Vr;
-       const Zr = (0, mr.k)(Wr),
-         dr = Zr && rr.getAchievementSet(Zr.scope),
-         Rr = null === (or = rr.getDefinition(Wr)) || void 0 === or || null === (Vr = or.progress) || void 0 === Vr ? void 0 : Vr.counter;
-       return dr && void 0 !== Rr ? (0, xr.bb)(dr, Rr).map((rr => (0, mr.f)(dr.scope, rr))) : []
+       return !(xx.Up(325, Ex, 0) < 0)
+     }
+ 
+     function FH(xx, Ex, Hx, Kx, rx, vx) {
+       const Bx = xx.Up(384, Ex, 16);
+       if (Bx < 0) return !1;
+       const ox = xx.view;
+       return ox.setUint32(Bx + 0, Hx, !0), ox.setUint32(Bx + 4, Kx, !0), ox.setFloat32(Bx + 8, rx, !0), ox.setFloat32(Bx + 12, vx, !0), !0
+     }
+ 
+     function XH(xx, Ex, Hx, Kx, rx, vx, Bx) {
+       const ox = xx.Up(385, Ex, 36 + Bx.length);
+       if (ox < 0) return !1;
+       const fx = xx.view;
+       fx.setUint32(ox + 0, Hx, !0), fx.setUint32(ox + 4, Kx, !0);
+       for (let cx = 0; cx < 3; cx++) fx.setFloat64(ox + 8 + 8 * cx, rx[cx], !0);
+ ... (74 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L782-L783` → after: `L1135-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1135-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L1135-L1144) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L782-L783)

```diff
-       const mr = rr.indexOf(Wr);
-       return mr >= 0 && mr < rr.indexOf(or) ? or : Wr
+       const Kx = xx.Up(398, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setUint32(Kx + 0, Hx, !0), !0
+     }
+ 
+     function eH(xx, Ex, Hx, Kx, rx) {
+       const vx = xx.Up(399, Ex, 12);
+       if (vx < 0) return !1;
+       const Bx = xx.view;
+       return Bx.setUint32(vx + 0, Hx, !0), Bx.setUint32(vx + 4, Kx, !0), Bx.setFloat32(vx + 8, rx, !0), !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L787-L789` → after: `L1148-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L1148-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/313.js#L1148-L1409) · [Before (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/313.js#L787-L789)

```diff
-       const mr = Vr(rr, Wr),
-         xr = or.map((rr => Zr(mr, rr, Wr)));
-       return [...new Set(xr)]
+       const Kx = xx.Up(448, Ex, 4);
+       if (Kx < 0) return !1;
+       return xx.view.setFloat32(Kx + 0, Hx, !0), !0
+     }
+ 
+     function LH(xx, Ex, Hx, Kx) {
+       const rx = xx.Up(450, Ex, 12);
+       if (rx < 0) return !1;
+       const vx = xx.view;
+       for (let Bx = 0; Bx < 2; Bx++) vx.setFloat32(rx + 0 + 4 * Bx, Hx[Bx], !0);
+       return vx.setUint8(rx + 8, Kx), !0
+     }
+ 
+     function OH(xx, Ex, Hx, Kx) {
+       const rx = xx.Up(452, Ex, 8);
+       if (rx < 0) return !1;
+ ... (246 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   42351: (rr, Wr, or) => {
+   42103: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L6)

```diff
-       e: () => lW
+       b: () => fx,
+       f: () => ox,
+       h: () => Bx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L84` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L10-L16) · [Before (L8-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L84)

```diff
-     var mr = or(68),
-       xr = or(1247),
-       Vr = or.n(xr),
-       Zr = or(40032),
-       dr = or(1329),
-       Rr = or(1644),
-       gr = or(6318),
-       Xr = or(42358),
-       nr = or(40013),
-       Sr = or(40026),
-       Er = or(1425);
- 
-     function Br(rr) {
-       let {
-         badge: Wr,
-         rarities: or,
- ... (61 more removed lines; see GitHub link above)
+     var Kx = Hx(42108),
+       rx = Hx(7155),
+       vx = Hx(42110);
+ 
+     function Bx(xx) {
+       return xx.payloadKind === rx.tc.Msgpack ? (0, Kx.b)(xx.payload) : void 0
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L87-L203` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L19) · [Before (L87-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L87-L203)

```diff
-       return null !== Wr && rr.achName.toLowerCase() === Wr.toLowerCase()
-     }
-     var Qr = or(5006),
-       Fr = or(4503),
-       ar = or(1267),
-       Cr = or(1933),
-       Ar = or(42379);
- 
-     function fr(rr) {
-       let {
-         friends: Wr,
-         achievementKey: or,
-         companion: xr
-       } = rr;
-       const {
-         t: Zr,
- ... (101 more removed lines; see GitHub link above)
+       if (Ex.payloadKind === rx.tc.Bytes || Ex.payloadKind === rx.tc.MsgpackBin) return (0, vx.d)(xx, Ex.payload)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L207-L217` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L23) · [Before (L207-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L207-L217)

```diff
-       return {
-         isError: !1,
-         name: rr.achName,
-         urlId: rr.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: pr.e,
-         location: {
-           status: "offline"
-         }
-       }
+       return null !== xx && "object" === typeof xx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L219-L683` → after: `L25-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L25-L40) · [Before (L219-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L219-L683)

```diff
-     var hr = or(42381),
-       cr = or(42386),
-       br = or(42388),
-       Gr = or(42397);
- 
-     function tr(rr) {
-       let {
-         badge: Wr,
-         snapshot: or,
-         context: xr,
-         shownKey: Zr,
-         onShowTier: Br,
-         onClose: Ur,
-         nowMs: pr
-       } = rr;
-       const {
- ... (449 more removed lines; see GitHub link above)
+   },
+   42115: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => px,
+       d: () => hx,
+       f: () => Px,
+       g: () => Tx,
+       j: () => Yx
+     });
+     var Kx = Hx(7155),
+       rx = Hx(40052);
+     const vx = new Map,
+       Bx = new Set,
+       ox = new Set;
+     let fx = 0,
+       cx = 0;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L686-L688` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L43-L45) · [Before (L686-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L686-L688)

```diff
-       return {
-         state: rr,
-         effect: Wr
+       let Hx = vx.get(xx);
+       return Hx || (Hx = new Set, vx.set(xx, Hx)), Hx.add(Ex), () => {
+         Hx.delete(Ex)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L693-L697` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L54-L56) · [Before (L693-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L693-L697)

```diff
-       return dW(VW, "dragging" === rr.phase ? {
-         type: "cancel"
-       } : "pending" === rr.phase ? {
-         type: "release"
-       } : ZW)
+       return Bx.add(xx), () => {
+         Bx.delete(xx)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L700-L701` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L59-L62) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L700-L701)

```diff
-     function gW(rr, Wr, or) {
-       return Math.hypot(Wr - rr.startX, or - rr.startY) > jr
+     function Px(xx) {
+       return ox.add(xx), () => {
+         ox.delete(xx)
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L705` → after: `L67-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L67-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L67-L72) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L705)

```diff
-       return String(rr)
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx;
+       for (const Kx of Ex) try {
+         Kx()
+       } catch (Hx) {
+         xx ? (0, rx.k)(Hx, Zx) : console.error(Zx, Hx)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L707-L709` → after: `L74-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L74-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L74-L99) · [Before (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L707-L709)

```diff
-     var nW = or(11425);
-     const SW = 600,
-       EW = 150;
+     const Yx = {
+       fire: function(xx) {
+         if ("connection" === xx.type) {
+           const Ex = xx.phase === Kx.G.Activated && xx.conn !== fx && xx.conn > cx,
+             Hx = (xx.phase === Kx.G.Left || xx.phase === Kx.G.Closed) && xx.conn === fx;
+           return void(Ex || Hx ? (fx = Ex ? xx.conn : 0, jx(!0)) : xx.phase === Kx.G.Resumed && 0 !== fx && xx.conn > cx && (fx = xx.conn, jx(!0, ox)))
+         }
+         const Ex = vx.get(xx.TT);
+         if (Ex && xx.conn === fx && 0 !== fx)
+           for (const Kx of Ex) try {
+             Kx(xx)
+           } catch (Hx) {
+             (0, rx.k)(Hx, Zx)
+           }
+       },
+       close: function(xx) {
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L711-L824` → after: `L101-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L101-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L101-L211) · [Before (L711-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L711-L824)

```diff
-     function BW(rr, Wr) {
-       var or, mr, xr;
-       return "off" === (xr = null === (or = document.elementFromPoint(rr, Wr)) || void 0 === or || null === (mr = or.closest(`[${xW}]`)) || void 0 === mr ? void 0 : mr.getAttribute(xW)) || "row" === xr ? xr : null !== xr && void 0 !== xr && /^\d+$/.test(xr) ? Number(xr) : null
-     }
- 
-     function NW(rr) {
-       const Wr = new AbortController;
-       window.addEventListener("click", (or => {
-         or.target instanceof Node && rr.contains(or.target) && (or.preventDefault(), or.stopPropagation()), Wr.abort()
-       }), {
-         capture: !0,
-         signal: Wr.signal
-       }), setTimeout((() => {
-         Wr.abort()
-       }), SW)
-     }
- ... (98 more removed lines; see GitHub link above)
+     function rx(xx) {
+       const Ex = new vx(xx),
+         Hx = Ex.value();
+       if (Ex.at !== xx.length) throw new Error(`msgpack: ${xx.length-Ex.at} bytes after the value`);
+       return Hx
+     }
+     class vx {
+       constructor(xx) {
+         this.bytes = xx, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(xx.buffer, xx.byteOffset, xx.byteLength)
+       }
+       value() {
+         const xx = this.u8();
+         if (xx <= 127) return xx;
+         if (xx >= 224) return xx - 256;
+         if (xx >= 128 && xx <= 143) return this.map(15 & xx);
+         if (xx >= 144 && xx <= 159) return this.array(15 & xx);
+ ... (95 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L826-L895` → after: `L213-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L213-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L213-L256) · [Before (L826-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L826-L895)

```diff
-         },
-         lr = rr => {
-           const Wr = function(rr, Wr) {
-             switch (Wr.type) {
-               case "press": {
-                 if ("idle" !== rr.phase) return dW(rr, ZW);
-                 const {
-                   pointerId: or,
-                   x: mr,
-                   y: xr
-                 } = Wr;
-                 return dW({
-                   phase: "pending",
-                   pointerId: or,
-                   startX: mr,
-                   startY: xr,
- ... (54 more removed lines; see GitHub link above)
+           return rx
+         }
+         return Kx.decode(Hx.subarray(Ex, Ex + xx))
+       }
+       bin(xx) {
+         const Ex = this.take(xx);
+         return this.bytes.subarray(Ex, Ex + xx)
+       }
+       enter() {
+         if (++this.depth > 512) throw new Error("msgpack: nested too deep")
+       }
+       array(xx) {
+         this.enter();
+         const Ex = [];
+         for (let Hx = 0; Hx < xx; Hx++) Ex.push(this.value());
+         return this.depth--, Ex
+ ... (28 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1005-L1025` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L259) · [Before (L1005-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1005-L1025)

```diff
-         }), [rr]);
-         const dr = (0, mr.useCallback)((rr => {
-             var Wr;
-             null !== (Wr = xr.current) && void 0 !== Wr && Wr.dragging() && rr.cancelable && rr.preventDefault()
-           }), []),
-           Rr = (0, mr.useCallback)((rr => {
-             null === rr || void 0 === rr || rr.addEventListener("touchmove", dr, {
-               passive: !1
-             })
-           }), [dr]);
-         return {
-           press: (Wr, mr, Vr) => {
-             if (!Wr.isPrimary || null !== xr.current) return;
-             if (Zr.current.swiped && performance.now() - Zr.current.lastScrollAt < EW) return;
-             const Rr = UW(Wr, mr, Vr, rr.current, dr, (() => or.current), (() => {
-               xr.current === Rr && (xr.current = null)
- ... (5 more removed lines; see GitHub link above)
+           throw new Error(`msgpack: ext type ${Ex} of ${xx} bytes`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1112-L1114` → after: `L263-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L263-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L263-L266) · [Before (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1112-L1114)

```diff
-     const DW = "(max-width: 600px)",
-       pW = .6,
-       KW = 120;
+     const Bx = new TextEncoder,
+       ox = -(2n ** 63n),
+       fx = 2n ** 63n - 1n,
+       cx = 2n ** 64n - 1n;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1116-L1163` → after: `L268-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L268-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L268-L387) · [Before (L1116-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1116-L1163)

```diff
-     function LW(rr, Wr) {
-       return Wr.offsetHeight + (parseFloat(getComputedStyle(rr).rowGap) || 0)
-     }
- 
-     function lW(rr) {
-       let {
-         snapshot: Wr,
-         context: or,
-         openOnKey: xr = null
-       } = rr;
-       const {
-         t: Nr,
-         selectedLanguage: Ur
-       } = (0, dr.v)(), [zr, Dr] = (0, mr.useState)(null), pr = (0, mr.useRef)(new Map), Kr = (0, mr.useRef)(null), Lr = (0, mr.useRef)(null), lr = (0, mr.useRef)(null), Qr = (0, mr.useRef)(null), Fr = (0, mr.useRef)(null), ar = (0, hr.s)(Wr.shown.sets), Cr = (0, mr.useMemo)((() = … [truncated]
-         const [or, xr] = (0, mr.useState)(null), Vr = Wr && !1 !== or, {
-           cabinet: Zr,
- ... (32 more removed lines; see GitHub link above)
+     function Tx(xx) {
+       const Ex = new px;
+       return Ex.value(xx, 0), Ex.bytes()
+     }
+     class px {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(xx, Ex) {
+         if (Ex > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof xx) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+ ... (104 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1165-L1188` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L389) · [Before (L1165-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1165-L1188)

```diff
-         }), [dr, Rr, gr, Vr, or]), Vr
-       }({
-         cabinet: Fr,
-         column: lr,
-         showcase: Qr,
-         shelves: Lr
-       }, fr && Wr.showcase.length > 0), Or = (0, mr.useMemo)((() => (0, hr.f)(Wr, ar)), [Wr, ar]), {
-         after: kr
-       } = (0, gr.g)(Lr, "y", `${Ar}|${wr}|${Or.length>0}`), {
-         saveShowcase: br
-       } = or, Gr = (0, cr.d)(), er = zW(Wr.showcase, br && !Gr ? rr => {
-         br(rr).catch((rr => {
-           console.warn("Couldn't save the achievement showcase", rr)
-         }))
-       } : null, Lr), Ir = (0, mr.useMemo)((() => Cr.map((rr => ({
-         set: rr,
- ... (8 more removed lines; see GitHub link above)
+           return xx
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1190-L1207` → after: `L391-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L391-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L391-L409) · [Before (L1190-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1190-L1207)

```diff
-       })), [sr, yr] = (0, mr.useState)(null !== Mr), [ir, Pr] = (0, mr.useState)((() => ({
-         withRecord: Wr.hasRecord,
-         key: null !== Mr && void 0 !== Mr ? Mr : (0, Xr.u)(Wr, Ir[0].badges)
-       })));
-       !ir.withRecord && Wr.hasRecord && Pr({
-         withRecord: !0,
-         key: null !== Mr && void 0 !== Mr ? Mr : (0, Xr.u)(Wr, Ir[0].badges)
-       }), (0, mr.useEffect)((() => {
-         if (null === Mr) return;
-         const rr = requestAnimationFrame((() => {
-           var rr;
-           const Wr = null === (rr = Lr.current) || void 0 === rr ? void 0 : rr.querySelector(".AchievementCabinetBadge.Picked");
-           null === Wr || void 0 === Wr || Wr.scrollIntoView({
-             block: window.matchMedia(DW).matches ? "start" : "nearest"
-           })
-         }));
- ... (2 more removed lines; see GitHub link above)
+         return rx.decode(this.buf.subarray(Ex, Hx))
+       }
+       bytes() {
+         return this.fixed(this.size())
+       }
+       fixed(xx) {
+         const Ex = this.take(xx);
+         return this.buf.slice(Ex, Ex + xx)
+       }
+       index(xx) {
+         const Ex = this.long();
+         if (!(Ex >= 0 && Ex < xx)) throw new RangeError(`avro: index ${Ex} of ${xx}`);
+         return Ex
+       }
+       np(xx) {
+         const Ex = [];
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1209-L1278` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L411-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L411-L418) · [Before (L1209-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1209-L1278)

```diff
-       }), []);
-       const jr = null !== zr && void 0 !== zr ? zr : ir.key,
-         rW = null === jr ? null : (0, Xr.k)(vr, jr),
-         WW = (rr, Wr) => {
-           Dr(rr), Yr(null), yr(!0), null !== Wr && window.matchMedia(DW).matches && requestAnimationFrame((() => {
-             Wr.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
-             })
-           }))
-         },
-         oW = fr && (0, Er.jsxs)("div", {
-           ...er.row(),
-           ref: Qr,
-           className: "AchievementCabinetShowcase",
-           children: [Array.from({
- ... (54 more removed lines; see GitHub link above)
+         return Ex
+       }
+       map(xx) {
+         const Ex = {};
+         for (let Hx = this.long(); 0 !== Hx; Hx = this.long()) {
+           Hx = this.block(Hx);
+           for (let Kx = 0; Kx < Hx; Kx++) {
+             Ex[this.str()] = xx(this)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1280-L1369` → after: `L420-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L420-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L420-L454) · [Before (L1280-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1280-L1369)

```diff
-         }), (0, Er.jsxs)("div", {
-           className: "AchievementCabinetPanes",
-           children: [(0, Er.jsxs)("div", {
-             ...er.off(),
-             ref: lr,
-             className: "AchievementCabinetShelvesColumn",
-             children: [wr && oW, (0, Er.jsxs)("div", {
-               ref: Lr,
-               className: Vr()("AchievementCabinetShelves", {
-                 MoreBelow: kr
-               }),
-               children: [!wr && oW, Ir.map((rr => {
-                 let {
-                   set: mr,
-                   badges: xr,
-                   mastered: Vr,
- ... (74 more removed lines; see GitHub link above)
+         }
+         return Ex
+       }
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(xx) {
+         let Ex = xx;
+         if (Ex < 0 && (Ex = -Ex, this.long()), Ex > this.buf.length - this.at) throw new RangeError(`avro: block of ${Ex} items in ${this.buf.length-this.at} bytes`);
+         return Ex
+       }
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       }
+       size() {
+         const xx = this.long();
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1372` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L457) · [Before (L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1372)

```diff
-   42370: (rr, Wr, or) => {
+   42100: (xx, Ex, Hx) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1374` → after: `L459-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L459-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L459-L470) · [Before (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1374)

```diff
-       c: () => nr,
+       $: () => Zx,
+       D: () => nx,
+       E: () => rx,
+       G: () => ox,
+       K: () => Px,
+       N: () => bx,
+       Q: () => Ax,
+       U: () => Rx,
+       V: () => Tx,
+       Y: () => px,
+       _: () => Qx,
+       b: () => ax,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1376` → after: `L472-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L472-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L472-L484) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1376)

```diff
-       e: () => gr
+       db: () => Gx,
+       f: () => Sx,
+       fb: () => jx,
+       i: () => dx,
+       ib: () => fx,
+       jb: () => wx,
+       m: () => tx,
+       o: () => Kx,
+       r: () => vx,
+       s: () => ux,
+       u: () => hx,
+       x: () => cx,
+       z: () => Bx
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1378-L1383` → after: `L486-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L486-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L486-L682) · [Before (L1378-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1378-L1383)

```diff
-     var mr = or(68),
-       xr = or(1329),
-       Vr = or(1733),
-       Zr = or(42358),
-       dr = or(40026),
-       Rr = or(1425);
+     const Kx = 2,
+       rx = 12,
+       vx = 27,
+       Bx = 40,
+       ox = 52,
+       fx = 59,
+       cx = 63,
+       Tx = 83,
+       px = 84,
+       hx = 89,
+       Px = 91,
+       Zx = 93,
+       jx = 94,
+       Yx = 95,
+       Sx = 97,
+       dx = 101,
+ ... (181 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1388-L1396` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L686) · [Before (L1388-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1388-L1396)

```diff
-         claiming: Wr === rr,
-         failed: xr === rr,
-         send: Wr => {
-           or(rr), Vr(null), Wr().catch((Wr => {
-             console.warn("Couldn't claim achievements", Wr), Vr(rr)
-           })).finally((() => {
-             or((Wr => Wr === rr ? null : Wr))
-           }))
-         }
+         entityName: xx.str()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1401-L1461` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L691-L692) · [Before (L1401-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1401-L1461)

```diff
-       let {
-         badge: Wr,
-         claims: or,
-         className: mr,
-         failedClassName: Xr
-       } = rr;
-       const {
-         t: nr,
-         selectedLanguage: Sr
-       } = (0, xr.v)(), Er = gr(Wr.key), Br = (0, Zr.m)(Wr);
-       return Br ? Br.here ? (0, Rr.jsxs)(Rr.Fragment, {
-         children: [(0, Rr.jsx)(Vr.n, {
-           className: mr,
-           disabled: Er.claiming,
-           onClick: () => {
-             Er.send((() => or.claim(Br.keys)))
- ... (45 more removed lines; see GitHub link above)
+       const Ex = xx.index(4);
+       return 0 === Ex ? xx.str() : 1 === Ex ? xx.long() : 2 === Ex ? xx.bool() : Dx(xx)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1479-L1583` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L695-L698) · [Before (L1479-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1479-L1583)

```diff
-     function nr() {
-       const {
-         t: rr
-       } = (0, Vr.v)();
-       return (0, Xr.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: rr("achievements:unverifiedHint"),
-         children: rr("achievements:unverified")
-       })
-     }
- 
-     function Sr(rr) {
-       let {
-         snapshot: Wr
-       } = rr;
-       const {
- ... (89 more removed lines; see GitHub link above)
+     function Xx(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return xx.map(Fx)
+       }(xx)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1585-L1644` → after: `L700-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L700-L705) · [Before (L1585-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1585-L1644)

```diff
-   },
-   42425: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Xr
-     });
-     var mr = or(1247),
-       xr = or.n(mr),
-       Vr = or(40043),
-       Zr = or(1329),
-       dr = or(1644),
-       Rr = or(40026),
-       gr = or(1425);
- 
-     function Xr(rr) {
-       let {
-         level: Wr,
- ... (44 more removed lines; see GitHub link above)
+ 
+     function qx(xx) {
+       return {
+         translationKey: xx.str(),
+         params: Xx(xx)
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1646-L1674` → after: `L707-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L707-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L707-L717) · [Before (L1646-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1646-L1674)

```diff
-   },
-   42433: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Rr
-     });
-     const mr = 64;
-     var xr = or(1793),
-       Vr = or(1270),
-       Zr = or(4859),
-       dr = or(40036);
-     async function Rr(rr) {
-       const Wr = await Vr.userContextManager.getCurrentUserContext(),
-         or = [];
-       try {
-         for (let Vr = 0; Vr < rr.length; Vr += mr) {
-           const dr = {
- ... (13 more removed lines; see GitHub link above)
+ 
+     function gx(xx) {
+       return 0 === xx.index(2) ? null : xx.str()
+     }
+ 
+     function Vx(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return {
+           color: gx(xx),
+           colour: gx(xx),
+           fontSize: gx(xx)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1676-L1677` → after: `L719-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L719-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L719-L736) · [Before (L1676-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1676-L1677)

```diff
-       } finally {
-         (0, dr.d)()
+       }(xx)
+     }
+ 
+     function Ix(xx) {
+       return {
+         icon: xx.str(),
+         style: Vx(xx)
+       }
+     }
+ 
+     function lx(xx) {
+       const Ex = xx.index(3);
+       return 0 === Ex ? {
+         string: xx.str()
+       } : 1 === Ex ? {
+         styledEntityName: Dx(xx)
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1695-L1696` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L741-L742) · [Before (L1695-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1695-L1696)

```diff
-       dr = rr;
-       for (const Wr of Rr) Wr()
+       const Ex = xx.index(3);
+       return 0 === Ex ? null : 1 === Ex ? xx.str() : xx.long()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1699-L1706` → after: `L745-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L745-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L745-L757) · [Before (L1699-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1699-L1706)

```diff
-     function Xr() {
-       const [rr, Wr] = (0, mr.useState)(dr > 0);
-       return (0, mr.useEffect)((() => {
-         const rr = () => {
-           Wr(dr > 0)
-         };
-         return rr(), Rr.add(rr), () => {
-           Rr.delete(rr)
+     function Ux(xx) {
+       return 0 === xx.index(2) ? null : xx.float()
+     }
+ 
+     function kx(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return {
+           color: gx(xx),
+           colour: gx(xx),
+           fontWeight: yx(xx),
+           fontStyle: gx(xx),
+           fontSize: gx(xx),
+           opacity: Ux(xx)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1708-L1721` → after: `L759-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L759-L766) · [Before (L1708-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1708-L1721)

```diff
-       }), []), rr
-     }
-     async function nr(rr) {
-       gr(dr + 1);
-       try {
-         const Wr = {
-             achKeys: [...rr]
-           },
-           or = await xr.e.makeSocialApiRequest("/social/set-achievement-showcase", await Vr.userContextManager.getCurrentUserContext(), Wr, {
-             retries: 0
-           });
-         return (0, Zr.d)(), or.achShowcase
-       } finally {
-         gr(dr - 1)
+       }(xx)
+     }
+ 
+     function Mx(xx) {
+       return {
+         str: lx(xx),
+         style: kx(xx),
+         clickableUrl: gx(xx)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1732-L1736` → after: `L770-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L770-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L770-L789) · [Before (L1732-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1732-L1736)

```diff
-     function xr(rr, Wr) {
-       let or = 0;
-       for (const Vr in rr.unlocks) {
-         var xr;
-         (null === (xr = (0, mr.k)(Vr)) || void 0 === xr ? void 0 : xr.scope) === Wr && or++
+     function Jx(xx) {
+       return xx.str()
+     }
+ 
+     function ex(xx) {
+       return xx.np(Jx)
+     }
+ 
+     function mx(xx) {
+       return 0 === xx.index(2) ? null : ex(xx)
+     }
+ 
+     function Lx(xx) {
+       return {
+         type: xx.str(),
+         progress: xx.float(),
+ ... (4 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1742-L1783` → after: `L794-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L794-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L794-L798) · [Before (L1742-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1742-L1783)

```diff
-       const {
-         creatorSet: Wr
-       } = rr, or = [];
-       if (Wr) {
-         const {
-           scope: Vr,
-           name: Zr
-         } = Wr.game, dr = Wr.achievements.map((Wr => {
-           const or = (0, mr.f)(Vr, Wr.id),
-             xr = Object.hasOwn(rr.unlocks, or) ? rr.unlocks[or] : null,
-             Zr = Object.hasOwn(rr.counters, or) ? rr.counters[or] : 0;
-           return {
-             key: or,
-             scope: Vr,
-             id: Wr.id,
-             title: Wr.title,
- ... (26 more removed lines; see GitHub link above)
+       return {
+         type: xx.str(),
+         action: xx.str(),
+         style: kx(xx)
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1786-L1793` → after: `L801-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L801-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L801-L817) · [Before (L1786-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1786-L1793)

```diff
-     function Zr(rr, Wr) {
-       const or = (0, mr.k)(Wr);
-       if (!or || !(0, mr.j)(or.scope)) return null;
-       const [xr] = Vr(rr), Zr = null !== xr && void 0 !== xr && xr.current && xr.scope === or.scope ? xr.achievements.find((rr => rr.key === Wr)) : void 0;
-       return Zr ? {
-         ...Zr,
-         gameName: xr.name
-       } : null
+     function Wx(xx) {
+       const Ex = xx.index(7);
+       return 0 === Ex ? {
+         string: xx.str()
+       } : 1 === Ex ? {
+         entityName: Dx(xx)
+       } : 2 === Ex ? {
+         translatedText: qx(xx)
+       } : 3 === Ex ? {
+         styledIcon: Ix(xx)
+       } : 4 === Ex ? {
+         Rx: Mx(xx)
+       } : 5 === Ex ? {
+         styledProgressBar: Lx(xx)
+       } : {
+         styledKeyBinding: Ox(xx)
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1807-L1835` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L820-L821) · [Before (L1807-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1807-L1835)

```diff
-     function Rr() {
-       const {
-         userContext: rr,
-         isUserContextUpdating: Wr
-       } = (0, Vr.d)(), [or, Rr] = (0, mr.useState)(null);
-       return (0, mr.useEffect)((() => {
-         if (Wr) return;
-         let or = !0;
-         return Rr(null),
-           function(rr, Wr) {
-             var or;
-             if ((null === (or = dr) || void 0 === or ? void 0 : or.userContext) === rr && Wr - dr.requestedAtMs < Zr) return dr.response;
-             const mr = xr.e.makeSocialApiRequest("/social/get-friends-achievements", rr, {}),
-               Vr = {
-                 userContext: rr,
-                 response: mr,
- ... (13 more removed lines; see GitHub link above)
+     function ix(xx) {
+       return xx.np(Wx)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1837` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L823) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1837)

```diff
-     let gr = null;
+     const zx = ["progressBar", "timedClick", "gravityBar", "precisionBar", "rhythmClick"];
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1839-L1844` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L825-L826) · [Before (L1839-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1839-L1844)

```diff
-     function Xr(rr, Wr) {
-       if (gr) return gr(Wr);
-       const or = {
-         achKey: Wr
-       };
-       return xr.e.makeSocialApiRequest("/social/get-achievement-friends", rr, or).then((rr => rr.achFriends))
+     function Nx(xx) {
+       return zx[xx.index(5)]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1867-L1913` → after: `L829-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L829-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L829-L843) · [Before (L1867-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1867-L1913)

```diff
-     function nr(rr, Wr) {
-       const [or, Zr] = (0, mr.useState)(null), dr = (0, mr.useRef)(rr);
-       (0, mr.useEffect)((() => {
-         dr.current = rr
-       }), [rr]);
-       const gr = (0, mr.useMemo)((() => {
-         var Wr;
-         if (null === rr || void 0 === rr || !rr.achView || !rr.achAll) return null;
-         const mr = (null === or || void 0 === or ? void 0 : or.over) === rr ? or : null,
-           Zr = null === (Wr = rr.achOwnClaimable) || void 0 === Wr ? void 0 : Wr.filter((rr => !(null !== mr && void 0 !== mr && mr.claimed.includes(rr))));
-         let dr;
-         if (Zr && rr.achOwnAll) dr = function(rr, Wr, or) {
-           var mr;
-           const xr = {
-             ...Wr.achClaims
-           };
- ... (31 more removed lines; see GitHub link above)
+     function Cx(xx) {
+       return 0 === xx.index(2) ? null : xx.double()
+     }
+ 
+     function sx(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return {
+           xv: Cx(xx),
+           Ev: xx.double(),
+           Hv: xx.double(),
+           Kv: xx.bool(),
+           description: ix(xx),
+           rv: xx.str(),
+           scale: Cx(xx),
+           rotation: Cx(xx)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1915-L1941` → after: `L845-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L845-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L845-L914) · [Before (L1915-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1915-L1941)

```diff
-         return null !== mr && void 0 !== mr && mr.showcase ? {
-           ...dr,
-           showcase: mr.showcase
-         } : dr
-       }), [rr, or]);
-       if (!Wr) return {
-         snapshot: gr,
-         saveShowcase: null,
-         claims: null
-       };
-       const Xr = rr => {
-           const Wr = dr.current;
-           Wr && Zr((or => rr((null === or || void 0 === or ? void 0 : or.over) === Wr ? or : {
-             over: Wr,
-             showcase: null,
-             claimed: []
- ... (11 more removed lines; see GitHub link above)
+       }(xx)
+     }
+ 
+     function xE(xx) {
+       return 0 === xx.index(2) ? null : xx.bool()
+     }
+ 
+     function EE(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return {
+           Bv: xx.double(),
+           icon: xx.str(),
+           label: ix(xx),
+           ov: xx.bool(),
+           scale: Cx(xx),
+           rotation: Cx(xx),
+ ... (54 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1943-L1956` → after: `L916-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L916-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/314.js#L916-L962) · [Before (L1943-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/314.js#L1943-L1956)

```diff
-         snapshot: gr,
-         saveShowcase: async rr => {
-           const or = await Wr.saveShowcase(rr);
-           Xr((rr => ({
-             ...rr,
-             showcase: or
-           })))
-         },
-         claims: {
-           claim: nr,
-           claimAll: () => {
-             var rr;
-             return nr(null !== (rr = null === gr || void 0 === gr ? void 0 : gr.claimable) && void 0 !== rr ? rr : [])
-           }
+         type: Nx(xx),
+         progressBar: sx(xx),
+         timedClick: EE(xx),
+         gravityBar: HE(xx),
+         precisionBar: KE(xx),
+         rhythmClick: vE(xx)
+       }
+     }
+     const oE = ["playerGone", "rateLimited"];
+ 
+     function fE(xx) {
+       return 0 === xx.index(2) ? null : function(xx) {
+         return oE[xx.index(2)]
+       }(xx)
+     }
+ 
+ ... (31 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L6)

```diff
-   42446: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       BloxdInformation: () => Er
+   42286: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => rx,
+       f: () => vx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L8-L16` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/315.js#L9) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L16)

```diff
-     var mr = or(1329),
-       xr = or(68),
-       Vr = or(103),
-       Zr = or(1733),
-       dr = or(773),
-       Rr = or(1644),
-       gr = or(1425);
-     const Xr = (0, xr.lazy)((() => Promise.all([or.e(158), or.e(681)]).then((() => or(8748))))),
-       nr = (0, xr.lazy)((() => or.e(161).then((() => or(8771)))));
+     let Kx = Number.NEGATIVE_INFINITY;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L19-L80` → after: `L12-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L12-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/315.js#L12-L99) · [Before (L19-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/315.js#L19-L80)

```diff
-       return (0, gr.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, gr.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, gr.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, gr.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, gr.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, gr.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
- ... (46 more removed lines; see GitHub link above)
+       Kx = performance.now()
+     }
+ 
+     function vx(xx, Ex) {
+       return Ex - Kx <= xx
+     }
+   },
+   42256: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Kx
+     });
+     const Kx = {
+       stop: () => Kx,
+       fade: () => Kx,
+       rate: () => Kx,
+       getVolume: () => 0,
+ ... (72 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L84-L151` → after: `L103-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L103-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/315.js#L103-L123) · [Before (L84-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/315.js#L84-L151)

```diff
-       const {
-         t: rr
-       } = (0, mr.v)(), [Wr, or] = (0, xr.useState)("partnersAndCredits"), Er = {
-         partnersAndCredits: {
-           title: Vr.featureFlags.usePartnerLinks ? rr("homePage:partnersAndCredits") : rr("homePage:credits"),
-           content: (0, gr.jsxs)(gr.Fragment, {
-             children: [(0, gr.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: Vr.featureFlags.usePartnerLinks ? rr("homePage:partnersAndCredits") : rr("homePage:credits")
-             }), Vr.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: rr("homePage:bloxdIngameRules"),
-           content: (0, gr.jsxs)(gr.Fragment, {
-             children: [(0, gr.jsx)("div", {
- ... (52 more removed lines; see GitHub link above)
+       var xx;
+       null === (xx = Kx) || void 0 === xx || xx()
+     }
+   },
+   42263: (xx, Ex, Hx) => {
+     function Kx(xx, Ex) {
+       if (!Object.prototype.hasOwnProperty.call(xx, Ex)) throw new TypeError("attempted to use private field on non-instance");
+       return xx
+     }
+     Hx.d(Ex, {
+       c: () => Kx
+     })
+   },
+   42265: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => rx
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L146) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/316.js#L4)

```diff
-   42450: (rr, Wr, or) => {
+   42407: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => hx,
+       f: () => fx,
+       g: () => Tx
+     });
+     var Kx = Hx(2440),
+       rx = Hx(1518),
+       vx = Hx(42100),
+       Bx = Hx(42103),
+       ox = Hx(42115);
+     const fx = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(xx) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L6-L7` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/316.js#L148) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/316.js#L6-L7)

```diff
-       blankPhotoCode: () => Rr,
-       reportBlankPhoto: () => gr
+       packetTapSource: () => hx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L9-L24` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L150-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/316.js#L150-L274) · [Before (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/316.js#L9-L24)

```diff
-     var mr = or(2136),
-       xr = or(1443),
-       Vr = or(103),
-       Zr = or(917),
-       dr = or(6194);
- 
-     function Rr(rr, Wr, or, mr, xr) {
-       return `${rr}-${Wr}-${null===or?"noloss":or>=mr?"loss_photo":`loss_${(0,dr.h)(mr-or)}`}-${xr}`
-     }
- 
-     function gr(rr, Wr, or, dr) {
-       var gr, Xr;
-       const nr = (0, Vr.getOperatingSystem)(),
-         Sr = "ios" === nr ? `ios_${(0,Zr.e)()}` : nr,
-         Er = Rr(null !== (gr = null === (Xr = (0, xr.Y)().gameRender()) || void 0 === Xr ? void 0 : Xr.renderer) && void 0 !== gr ? gr : "unknown", Sr, dr, or, Wr);
-       (0, mr.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${rr} times on ${(0,Vr.getBrowserName)()}, then ${Wr}`), Er)
+     var Kx = Hx(2460),
+       rx = Hx(42067),
+       vx = Hx(7143),
+       Bx = Hx(42407),
+       ox = Hx(40091),
+       fx = Hx(25),
+       cx = (Hx(1646), Hx(40679), Hx(7155));
+ 
+     function Tx(xx) {
+       const Ex = xx.host(),
+         Hx = [],
+         Kx = [NaN, NaN, NaN];
+       let vx = Number.MAX_SAFE_INTEGER,
+         Bx = !1;
+       if (null !== Ex && void 0 !== Ex && Ex.isCoreRunning)
+         if (Ex.api.readPosition(Ex.api.localId, Kx)) {
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L4)

```diff
-   42463: (rr, Wr, or) => {
+   42464: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L6)

```diff
-       LobbyManageView: () => pW
+       AchievementsMenuBody: () => bx,
+       AchievementsTabLabel: () => Gx,
+       AchievementsTabShown: () => tx,
+       default: () => ax
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L8-L14` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L11-L27) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L8-L14)

```diff
-     var mr = or(68),
-       xr = or(1776),
-       Vr = or(40804),
-       Zr = or(3967),
-       dr = or(3971),
-       Rr = or(3951),
-       gr = or(40329);
+     Hx(40204);
+     var Kx = Hx(76),
+       rx = Hx(452),
+       vx = Hx(25),
+       Bx = Hx(1391),
+       ox = Hx(1811),
+       fx = Hx(42469),
+       cx = Hx(42499),
+       Tx = Hx(42505),
+       px = Hx(42520),
+       hx = Hx(42581),
+       Px = Hx(42537),
+       Zx = Hx(42587),
+       jx = Hx(40234),
+       Yx = Hx(42605),
+       Sx = Hx(1482);
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L541-L634` → after: `L34-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L34-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L34-L44) · [Before (L541-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L541-L634)

```diff
-       } = (0, Er.v)(), Br = (0, Mr.k)(), Nr = (0, pr.j)("players"), zr = null === Nr.localId ? null : null !== (Wr = null === (or = Nr.byId[Nr.localId]) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : null, Dr = (0, mr.useMemo)((() => (0, ur.h)(Br.friends, Vr, xr.her … [truncated]
-         let {
-           refused: Wr,
-           listed: or,
-           here: mr,
-           friends: xr,
-           excluded: Vr
-         } = rr;
-         const Zr = yr(Vr),
-           dr = rr => rr.filter((rr => {
-             const Wr = rr.toLowerCase();
-             return !Zr.has(Wr) && (Zr.add(Wr), !0)
-           }));
-         return {
-           added: [],
-           refused: dr(Wr),
- ... (78 more removed lines; see GitHub link above)
+       } = (0, Bx.J)(), {
+         claimable: rx
+       } = (0, cx.f)(), ox = (0, cx.j)(), {
+         openEverythingMenuName: fx
+       } = (0, vx.j)(["openEverythingMenuName"]), Tx = (0, jx.h)(ox || null === fx ? null : Zx.h), px = (0, Zx.j)("loaded" === Tx.status ? Tx.response : null, null), hx = ox ? rx.length : null !== (xx = null === (Ex = px.snapshot) || void 0 === Ex ? void 0 : Ex.claimable.length) & … [truncated]
+       return (0, Sx.jsxs)(Sx.Fragment, {
+         children: [Hx("achievements:tab"), hx > 0 && (0, Sx.jsx)("span", {
+           className: "AchievementsTabCount",
+           role: "img",
+           "aria-label": Hx("achievements:toClaim", {
+             count: hx.toLocaleString(Px)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L636` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L46) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L636)

```diff
-           renderRow: wr
+           children: hx > dx ? `${dx.toLocaleString(Px)}+` : hx.toLocaleString(Px)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L641-L792` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L61-L65) · [Before (L641-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L641-L792)

```diff
-     function Pr(rr) {
-       let {
-         manage: Wr,
-         listing: or
-       } = rr;
-       const {
-         t: mr
-       } = (0, Er.v)(), Vr = (rr, or) => ((0, xr.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: rr
-       }), Wr.send({
-         type: "setListing",
-         field: rr,
-         value: or
-       }, `listing:${rr}`)), Zr = rr => {
-         const or = Wr.statusOf(`listing:${rr}`);
- ... (136 more removed lines; see GitHub link above)
+     function ax() {
+       const xx = (0, cx.f)(),
+         Ex = (0, cx.j)(),
+         Hx = (0, Px.f)(),
+         [rx] = (0, Kx.useState)(Yx.g);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L813-L910` → after: `L68-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L68-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L68-L81) · [Before (L813-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L813-L910)

```diff
-           id: "lobby_manage.set_mode",
-           value: rr
-         });
-         const Wr = "whitelist" === rr ? (0, ur.f)((0, ur.h)(Br.friends, Vr, zr.here.map((rr => rr.name))), Tr.g.getRecentlyInvited(Vr), Rr.whitelist) : [],
-           or = await lr({
-             setVisibility: rr
-           }, (Wr => ({
-             ...Wr,
-             visibility: rr
-           })));
-         Qr("mode", or), null === or || "error" in or || await (async rr => {
-           for (const Wr of (0, ur.l)(rr, vr.B))
-             if (!await Xr({
-                 whitelistAdd: Wr
-               }, (rr => (0, ur.s)(rr, Wr, !0)))) return !1;
-           return !0
- ... (82 more removed lines; see GitHub link above)
+           id: "achievements.open_menu"
+         }), (0, Yx.c)()
+       }), []);
+       const vx = (0, jx.h)(Ex ? null : Zx.h),
+         Bx = (0, Zx.j)("loaded" === vx.status ? vx.response : null, Zx.e);
+       return Ex || null !== Bx.snapshot ? (0, Sx.jsx)(bx, {
+         snapshot: Ex ? xx : Bx.snapshot,
+         canChange: Ex,
+         saveShowcase: Ex ? Ax : Bx.saveShowcase,
+         claims: Ex ? ux : Bx.claims,
+         friends: Hx,
+         openOnKey: rx
+       }) : (0, Sx.jsx)(Rx, {
+         failed: "loading" !== vx.status
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L990-L996` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L87) · [Before (L990-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L990-L996)

```diff
-         rule: or,
-         value: mr,
-         status: xr,
-         pending: Vr,
-         hiddenNames: Zr,
-         I6: dr,
-         onAction: Rr
+         failed: Ex
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1000-L1051` → after: `L91-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L91-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L91-L101) · [Before (L1000-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1000-L1051)

```diff
-       } = (0, Er.v)(), Xr = rr => dr(or, rr), nr = (rr, Wr) => {
-         Rr(or, rr, Wr)
-       }, Sr = Ar(gr, or.label, Zr), Br = or.info ? Ar(gr, or.info, Zr) : void 0, Nr = or.placeholder ? Ar(gr, or.placeholder, Zr) : void 0, Ur = (null !== (Wr = or.options) && void 0 !== Wr ? Wr : []).map((rr => ({
-         value: rr.value,
-         label: Ar(gr, rr.label, Zr)
-       }))), zr = Math.max(0, ...Ur.map((rr => function(rr) {
-         let Wr = 0;
-         for (const or of rr) Wr += ZW.test(or) ? 2 : 1;
-         return Wr
-       }(rr.label)))), Dr = xr && (0, kr.jsx)("div", {
-         className: "LobbyManageRuleStatus",
-         children: (0, kr.jsx)(hr, {
-           status: xr
-         })
-       }), pr = (0, kr.jsxs)("div", {
-         className: "SliderText",
- ... (36 more removed lines; see GitHub link above)
+       } = (0, Bx.J)();
+       return (0, Sx.jsx)("div", {
+         className: "AchievementsMenu",
+         children: (0, Sx.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, Sx.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: Ex && (0, Sx.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: Hx("achievements:loadFailed")
+             })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1053-L1094` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L103) · [Before (L1053-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1053-L1094)

```diff
-         }), ("number" === or.kind || "text" === or.kind) && (0, kr.jsx)(br, {
-           value: null === mr ? "" : String(mr),
-           placeholder: Nr,
-           ariaLabel: Sr,
-           onSave: rr => {
-             const Wr = rr.trim(),
-               mr = Number(Wr);
-             return Xr("number" === or.kind && "" !== Wr && Number.isFinite(mr) ? mr : Wr)
-           }
-         }), "action" === or.kind && (0, kr.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [Ur.length > 3 && (0, kr.jsx)(ar.e, {
-             options: Ur,
-             value: {
-               value: "",
-               label: null !== Nr && void 0 !== Nr ? Nr : Sr
- ... (26 more removed lines; see GitHub link above)
+         })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1096` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L105) · [Before (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1096)

```diff
-     }));
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1100-L1102` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L109) · [Before (L1100-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1100-L1102)

```diff
-         names: Wr,
-         pending: or,
-         onAction: xr
+         children: Ex
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1105-L1147` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L112-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L112-L121) · [Before (L1105-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1105-L1147)

```diff
-         t: Vr
-       } = (0, Er.v)(), Zr = (0, mr.useRef)(null), [dr, Rr] = (0, mr.useState)(""), gr = () => {
-         const rr = dr.trim();
-         "" !== rr && (xr(rr, "add"), Zr.current && (Zr.current.value = ""), Rr(""))
-       };
-       return (0, kr.jsxs)("div", {
-         className: "LobbyManageNames",
-         children: [Wr.map((rr => (0, kr.jsxs)("div", {
-           className: "LobbyManageName",
-           children: [(0, kr.jsx)("span", {
-             className: "LobbyManageNameText",
-             children: rr
-           }), (0, kr.jsx)(Kr.g, {
-             className: "LobbyManageIconButton SmallTextLight",
-             ariaLabel: Vr("lobbyManage:removeName", {
-               name: rr
- ... (27 more removed lines; see GitHub link above)
+         hidden: Hx
+       } = (0, cx.f)(), {
+         openEverythingMenuName: Bx
+       } = (0, vx.j)(["openEverythingMenuName"]), ox = !0 === Hx && Bx === rx.t;
+       return (0, Kx.useEffect)((() => {
+         ox && vx.d.set({
+           openEverythingMenuName: rx.l.SETTINGS
+         })
+       }), [ox]), !0 === Hx ? null : (0, Sx.jsx)(Sx.Fragment, {
+         children: Ex
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1150-L1191` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L124-L125) · [Before (L1150-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1150-L1191)

```diff
-     const gW = [{
-       group: "gameplay",
-       title: "lobbyManage:gameplay"
-     }, {
-       group: "world",
-       title: "lobbyManage:world"
-     }];
- 
-     function XW(rr, Wr) {
-       return gW.map((or => {
-         let {
-           group: mr,
-           title: xr
-         } = or;
-         const Vr = rr.filter((rr => rr.group === mr && void 0 === rr.parent)).map((or => {
-           const mr = !0 === Wr(or) ? rr.filter((rr => rr.parent === or.key)) : [];
- ... (26 more removed lines; see GitHub link above)
+     async function Ax(xx) {
+       if (!fx.achievementClientState.setShowcase(xx)) throw new Error("The showcase request wasn't sent")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1196-L1197` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L130-L135) · [Before (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1196-L1197)

```diff
-         manage: Wr,
-         rowsShown: or
+         snapshot: Ex,
+         canChange: Hx,
+         saveShowcase: Kx = (Hx ? Ax : null),
+         claims: rx = (Hx ? ux : null),
+         friends: vx,
+         openOnKey: ox = null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1201-L1243` → after: `L139-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L139-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L139-L143) · [Before (L1201-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1201-L1243)

```diff
-       } = (0, Er.v)(), Zr = (0, pr.j)("hiddenPlayerNames"), {
-         rules: dr
-       } = Wr.state, Rr = Xr(), gr = rr => {
-         const Wr = Rr.get(rr.key);
-         return void 0 === Wr ? rr.value : Wr
-       }, nr = XW(dr, gr), [Sr] = (0, mr.useState)((() => nW(nr).map((rr => rr.key)))), Br = or === 1 / 0 ? null : new Set(Sr.slice(0, or)), Nr = rr => null === Br || Br.has(rr.key), {
-         hold: zr
-       } = Rr, Dr = (0, mr.useCallback)(((rr, or) => {
-         (0, xr.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
-           value: rr.key
-         });
-         const mr = Wr.send({
-           type: "setRule",
-           key: rr.key,
-           value: or
- ... (27 more removed lines; see GitHub link above)
+       } = (0, Bx.J)(), Px = {
+         claims: rx,
+         saveShowcase: Kx,
+         rarities: (0, cx.d)(),
+         friends: vx
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1246-L1259` → after: `L146-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L146-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L146-L150) · [Before (L1246-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1246-L1259)

```diff
-         className: "LobbyManagePage LobbyManageRules",
-         children: nr.map((rr => {
-           let {
-             group: Wr,
-             title: or,
-             items: xr
-           } = rr;
-           const Zr = xr.filter((rr => {
-             let {
-               rule: Wr
-             } = rr;
-             return Nr(Wr)
-           }));
-           return 0 === Zr.length ? null : (0, kr.jsxs)(mr.Fragment, {
+         className: "AchievementsMenu",
+         children: (0, Sx.jsxs)("div", {
+           className: "AchievementsMenuInner",
+           children: [(0, Sx.jsxs)("div", {
+             className: "AchievementsMenuHeader",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1261-L1318` → after: `L152-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L152-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L152-L170) · [Before (L1261-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1261-L1318)

```diff
-               label: Vr(or)
-             }), Zr.map((rr => {
-               let {
-                 rule: Wr,
-                 children: or
-               } = rr;
-               return 0 === or.length ? Lr(Wr) : (0, kr.jsxs)("div", {
-                 className: "SettingBoxGroup",
-                 children: [Lr(Wr), or.filter(Nr).map(Lr)]
-               }, Wr.key)
-             }))]
-           }, Wr)
-         }))
-       })
-     }
-     const EW = {
- ... (42 more removed lines; see GitHub link above)
+               level: Ex.level,
+               wide: !0
+             }), rx && (0, Sx.jsx)(px.e, {
+               snapshot: Ex,
+               claims: rx,
+               className: "AchievementsMenuClaimAll",
+               failedClassName: "AchievementsMenuNotice"
+             }), !Ex.hasRecord && (0, Sx.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: fx("achievements:noRecordYet")
+             }), !Hx && 0 === Ex.claimable.length && Ex.unclaimed.length > 0 && (0, Sx.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: fx("achievements:readOnly")
+             })]
+           }), (0, Sx.jsx)(Tx.b, {
+             snapshot: Ex,
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1340-L1492` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L185-L188) · [Before (L1340-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1340-L1492)

```diff
-       var Wr;
-       const {
-         t: or
-       } = (0, Er.v)(), {
-         pages: Vr,
-         landing: Zr
-       } = rr, Rr = (0, mr.useRef)(null), gr = (0, mr.useRef)(null), Xr = (0, mr.useRef)(null), nr = (0, mr.useRef)(new Map), [Br, Nr] = (0, mr.useState)(null), pr = (0, mr.useRef)(Br), Kr = (0, mr.useRef)(0), [Lr, lr] = (0, mr.useState)(Vr[0]), Qr = null !== Br && void 0 !== Br ? … [truncated]
-         const Wr = nW(XW(rr.manage.state.rules, (rr => rr.value)));
-         return Math.max(1, Math.ceil(Wr.length / BW))
-       })), Ar = ar.flatMap((rr => "rules" === rr ? Array(Cr).fill(rr) : [rr])), fr = function(rr, Wr) {
-         const [or, xr] = (0, mr.useState)(rr), Vr = or >= Wr;
-         return Vr && or !== 1 / 0 && xr(1 / 0), (0, mr.useLayoutEffect)((() => {
-           if (Vr) return;
-           let rr = !0;
-           return (0, Dr.f)().then((() => {
-             rr && xr((rr => rr + 1))
- ... (137 more removed lines; see GitHub link above)
+       rx = {
+         key: xx,
+         atMs: performance.now()
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1495-L1499` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L191-L192) · [Before (L1495-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1495-L1499)

```diff
-     function DW(rr) {
-       return void 0 === (null === rr || void 0 === rr ? void 0 : rr.page) ? null : {
-         page: rr.page,
-         seq: rr.seq
-       }
+     function Bx() {
+       return rx && performance.now() - rx.atMs < Kx ? rx.key : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1502-L1556` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/317.js#L195-L196) · [Before (L1502-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/317.js#L1502-L1556)

```diff
-     function pW(rr) {
-       let {
-         leaderboard: Wr
-       } = rr;
-       const or = function() {
-           const rr = (0, Rr.n)("lobbyManage"),
-             [Wr, or] = (0, mr.useReducer)((rr => rr + 1), 0),
-             [xr] = (0, mr.useState)((() => new gr.b(or)));
-           return (0, mr.useEffect)((() => {
-             const rr = xr.nextDeadline();
-             if (null === rr) return;
-             const Wr = setTimeout((() => {
-               xr.expire(Date.now()), or()
-             }), Math.max(0, rr - Date.now()));
-             return () => {
-               clearTimeout(Wr)
- ... (39 more removed lines; see GitHub link above)
+     function ox() {
+       rx = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L4)

```diff
-   43270: (rr, Wr, or) => {
+   42471: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L6-L58` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L6-L8) · [Before (L6-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L6-L58)

```diff
-       d: () => nr,
-       g: () => mr,
-       h: () => gr,
-       j: () => xr,
-       m: () => Zr,
-       p: () => dr,
-       r: () => Rr
-     });
-     const mr = 1.001,
-       xr = .501,
-       Vr = .025,
-       Zr = .75,
-       dr = .375,
-       Rr = 1 - (1 - Zr) / (1 - dr);
-     const gr = .08,
-       Xr = 4;
- ... (37 more removed lines; see GitHub link above)
+       e: () => vx,
+       f: () => Bx,
+       h: () => rx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L60` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L10) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L60)

```diff
-     var mr = or(11934);
+     var Kx = Hx(40244);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L63-L104` → after: `L13-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L13-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L13-L16) · [Before (L63-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L63-L104)

```diff
-       return Math.floor(rr).toLocaleString("en-US")
-     }
-     const Vr = 2e3,
-       Zr = .005,
-       dr = .001,
-       Rr = 2,
-       gr = "Fluid Tank",
-       Xr = "Coolant Mixer",
-       nr = 144;
- 
-     function Sr(rr) {
-       const Wr = rr.split("|")[0];
-       return (0, mr.h)(Wr) ? Wr === mr.b ? "cryo" : "water" : null
-     }
-     const Er = [
-         [1, 0, 0],
- ... (26 more removed lines; see GitHub link above)
+       const Ex = new Map;
+       for (const Kx of xx) {
+         var Hx;
+         if (Kx) Ex.set(Kx.currency, (null !== (Hx = Ex.get(Kx.currency)) && void 0 !== Hx ? Hx : 0) + Kx.amount)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L109-L113` → after: `L28-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L28-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L28-L48) · [Before (L109-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L109-L113)

```diff
-       return "pipe" === rr || "tank" === rr || "maker" === rr
-     }
- 
-     function zr(rr, Wr, or) {
-       return 0 !== (rr.faces & 1 << or) && 0 !== (Wr.faces & 1 << (1 ^ or)) && (Ur(rr.kind) || Ur(Wr.kind))
+       let Ex = 0;
+       for (const Hx of xx.achClaims) Ex += Hx.achXp;
+       return {
+         keys: xx.achClaims.map((xx => {
+           let {
+             achKey: Ex
+           } = xx;
+           return Ex
+         })),
+         xp: Ex,
+         rewards: rx(xx.achClaims.map((xx => {
+           let {
+             achReward: Ex
+           } = xx;
+           return Ex && {
+             currency: Ex.achCurrency,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L171-L177` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L52-L58) · [Before (L171-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L171-L177)

```diff
-       return 1e3 * (null !== Wr && void 0 !== Wr ? Wr : 0) / rr.opMs
-     }
- 
-     function Lr(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const or = Kr(pr["Coolant Mixer"], nr) * Wr;
-       return rr <= 0 ? 0 : Math.ceil(rr / or - 1e-9)
+       const Hx = [xx.newLevel, Ex.newLevel].filter((xx => null !== xx));
+       return {
+         keys: [...xx.keys, ...Ex.keys],
+         xp: xx.xp + Ex.xp,
+         rewards: rx([...xx.rewards, ...Ex.rewards]),
+         newLevel: 0 === Hx.length ? null : Math.max(...Hx)
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L182` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L61) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L182)

```diff
-   43296: (rr, Wr, or) => {
+   42474: (xx, Ex, Hx) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L184-L185` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L63) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L184-L185)

```diff
-       b: () => br,
-       c: () => Gr
+       b: () => Zx
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L187-L266` → after: `L65-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L65-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L65-L78) · [Before (L187-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L187-L266)

```diff
-     var mr = or(11845),
-       xr = or(11879);
-     const Vr = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1],
-       [0, 1, 0],
-       [0, -1, 0]
-     ];
-     var Zr = or(11899),
-       dr = or(43140),
-       Rr = or(11896);
-     const gr = {
-       1: [0, -1],
-       2: [-1, 0],
- ... (64 more removed lines; see GitHub link above)
+     var Kx = Hx(4199),
+       rx = Hx(4202),
+       vx = Hx(40217),
+       Bx = Hx(40228),
+       ox = Hx(42480),
+       fx = Hx(37593),
+       cx = Hx(40244),
+       Tx = Hx(42492),
+       px = Hx(4196);
+     class hx {
+       constructor(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.e)(Ex, "all");
+         this.record = xx, this.Xp = Ex, this.isScopeUnlockable = Hx, this.releaseNow = Kx
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L268-L290` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L80-L81) · [Before (L268-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L268-L290)

```diff
-     }
- 
-     function fr(rr, Wr, or, mr) {
-       return Ar(rr(Wr, or, mr))
-     }
- 
-     function wr(rr, Wr) {
-       return null !== Wr ? (0, ar.b)(ar.i, rr, Wr) : 1 === rr ? ar.i : `${ar.i}|meta|rot${rr}`
-     }
- 
-     function Or(rr, Wr, or, mr, xr) {
-       let {
-         rot: Vr,
-         half: Zr
-       } = xr;
-       const [dr, Rr] = (0, ar.h)(Vr, Zr), gr = fr(rr, Wr + dr, or, mr + Rr);
- ... (7 more removed lines; see GitHub link above)
+       get release() {
+         return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L292-L294` → after: `L83-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L83-L87) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L292-L294)

```diff
-       handles(rr) {
-         var Wr;
-         return "Stairs" === (null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.model)
+       isUnlocked(xx) {
+         return Object.hasOwn(this.record.unlocks, xx)
+       }
+       isClaimed(xx) {
+         return Object.hasOwn(this.record.claims, xx)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L296-L297` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L89-L90) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L296-L297)

```diff
-       affects(rr) {
-         return this.handles(rr)
+       isClaimable(xx) {
+         return this.isUnlocked(xx) && !this.isClaimed(xx) && null !== this.Xp.getDefinition(xx) && this.release.isKeyShown(xx)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L299-L303` → after: `L92-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L92-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L92-L101) · [Before (L299-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L299-L303)

```diff
-       shape(rr, Wr, or, xr, Vr) {
-         const Zr = this.stairsOf(Vr),
-           dr = this.cornerAt(rr, Wr, or, xr, Zr),
-           gr = Zr.half === Rr.b.top ? "top" : "bot";
-         return (0, mr.i)(`${mr.g[Vr].meta.rootName}|meta|rot${Zr.rot}|${gr}${null===dr?"":`|${dr}`}`)
+       getClaimableKeys() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         return Object.keys(this.record.unlocks).filter((Ex => {
+           var Hx;
+           return this.isClaimable(Ex) && (null === xx || (null === (Hx = (0, Kx.i)(Ex)) || void 0 === Hx ? void 0 : Hx.scope) === xx)
+         })).sort(((xx, Ex) => this.record.unlocks[xx] - this.record.unlocks[Ex]))
+       }
+       getCounter(xx, Ex) {
+         var Hx;
+         return xx === rx.eb && rx.z.includes(Ex) ? this.getDerivedCounters()[Ex] : null !== (Hx = this.record.counters[(0, Kx.f)(xx, Ex)]) && void 0 !== Hx ? Hx : 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L305` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L103) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L305)

```diff
-       stairsOf(rr) {
+       getDerivedCounters() {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L307-L309` → after: `L105-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L105-L109) · [Before (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L307-L309)

```diff
-           rot: Wr,
-           halfblockPlacement: or
-         } = mr.g[rr].meta;
+           shown: xx
+         } = this.release;
+         let Ex = 0;
+         for (const Kx in this.record.unlocks) !Kx.startsWith(`${rx.eb}/`) && xx.getDefinition(Kx) && Ex++;
+         const Hx = xx.sets.filter((Ex => Ex !== xx.globalSet && this.isSetMastered(Ex))).length;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L311-L312` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L111-L114) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L311-L312)

```diff
-           rot: Wr,
-           half: or
+           modes_played: this.record.modesPlayed.length,
+           achievements_unlocked: Ex,
+           achievement_xp: this.getAchievementXp(),
+           games_mastered: Hx
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L315-L333` → after: `L117-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L117-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L117-L122) · [Before (L315-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L315-L333)

```diff
-       stairsAt(rr, Wr, or, mr) {
-         const xr = rr(Wr, or, mr);
-         return this.handles(xr) ? this.stairsOf(xr) : null
-       }
-       cornerAt(rr, Wr, or, mr, xr) {
-         let {
-           rot: Vr,
-           half: Zr
-         } = xr;
-         const dr = gr[Vr],
-           Rr = xr => {
-             let [dr, Rr] = xr;
-             const gr = this.stairsAt(rr, Wr + dr, or, mr + Rr);
-             return null !== gr && gr.rot === Vr && gr.half === Zr
-           },
-           Er = this.stairsAt(rr, Wr + dr[0], or, mr + dr[1]);
- ... (3 more removed lines; see GitHub link above)
+       getShownDerivedCounters() {
+         const xx = this.getDerivedCounters(),
+           Ex = {};
+         for (const Hx of rx.z) {
+           const vx = (0, Kx.f)(rx.eb, Hx);
+           this.release.isCounterShown(vx) && (Ex[vx] = xx[Hx])
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L335-L340` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L124) · [Before (L335-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L335-L340)

```diff
-         const Br = this.stairsAt(rr, Wr - dr[0], or, mr - dr[1]);
-         if (null !== Br && Br.half === Zr) {
-           const rr = gr[Br.rot];
-           if (Sr(dr, rr) && !Rr(rr)) return nr(rr, Xr(dr)) ? "innerLeft" : "innerRight"
-         }
-         return null
+         return Ex
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L342-L344` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L126-L132) · [Before (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L342-L344)

```diff
-     }, new class {
-       constructor() {
-         this.reshapeOffsets = Vr, this.rootIds = new Set(xr.d.map((rr => (0, mr.i)(rr))))
+       getAchievementXp() {
+         let xx = 0;
+         for (const Ex in this.record.claims) {
+           const Hx = this.Xp.getDefinition(Ex);
+           Hx && this.isUnlocked(Ex) && (xx += (0, rx._)(Hx))
+         }
+         return xx
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L346` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L134) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L346)

```diff
-       handles(rr) {
+       getPlayXp() {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L348-L349` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L136) · [Before (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L348-L349)

```diff
-         const or = null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta;
-         return void 0 !== or && this.rootIds.has(or.rootId)
+         return Math.floor(null !== (xx = this.record.counters[Kx.c]) && void 0 !== xx ? xx : 0) * fx.c
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L351-L352` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L138-L139) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L351-L352)

```diff
-       affects(rr) {
-         return this.handles(rr)
+       getXp() {
+         return this.getPlayXp() + this.getAchievementXp()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L354-L355` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L141-L142) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L354-L355)

```diff
-       placedBy(rr) {
-         return mr.g[rr].meta.rootName === xr.k ? null : xr.k
+       getLevel() {
+         return (0, cx.i)(this.getXp())
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L357-L369` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L144-L146) · [Before (L357-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L357-L369)

```diff
-       shape(rr, Wr, or, Vr, Zr) {
-         const {
-           rootId: dr,
-           rootName: Rr,
-           rot: gr
-         } = mr.g[Zr].meta;
-         let Xr = 0;
-         return xr.p[gr].forEach(((xr, Zr) => {
-           var Rr;
-           let [nr, Sr, Er] = xr;
-           const Br = null === (Rr = mr.g[rr(Wr + nr, or + Sr, Vr + Er)]) || void 0 === Rr ? void 0 : Rr.meta;
-           (null === Br || void 0 === Br ? void 0 : Br.rootId) === dr && Br.rot === gr && (Xr |= 1 << Zr)
-         })), (0, mr.i)((0, xr.c)(Rr, gr, Xr))
+       isSetMastered(xx) {
+         const Ex = (0, rx.bb)(xx);
+         return (0, rx.bb)(xx, Number.POSITIVE_INFINITY).length > 0 && Ex.length > 0 && Ex.every((Ex => this.isUnlocked((0, Kx.f)(xx.scope, Ex))))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L371-L373` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L148-L150) · [Before (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L371-L373)

```diff
-     }, ...Zr.b.map((rr => new dr.e(rr))), new class {
-       constructor() {
-         this.reshapeOffsets = Lr
+       applyIncrement(xx, Ex, Hx, Kx) {
+         const rx = this.addToSum(xx, Ex, Hx);
+         return rx ? this.unlockReachedTargets(rx, Ex, Kx) : []
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L375-L377` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L152-L154) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L375-L377)

```diff
-       handles(rr) {
-         const Wr = lr(rr);
-         return Dr.has(Wr) || Wr === Br.i
+       unlockCounterTargets(xx, Ex, Hx) {
+         const Kx = this.getStoredCounterSet(xx, Ex, "sum");
+         return Kx ? this.unlockReachedTargets(Kx, Ex, Hx) : []
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L379-L381` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L156-L157) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L379-L381)

```diff
-       affects(rr) {
-         const Wr = lr(rr);
-         return pr.has(Wr) || Kr.has(Wr) || Wr === Ur || Wr === Br.i || void 0 !== Br.d[Wr]
+       applyMax(xx, Ex, Hx, Kx) {
+         return this.raiseCounter(this.getStoredCounterSet(xx, Ex, "max"), xx, Ex, Hx, Kx)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L383` → after: `L159-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L159-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L159-L177) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L383)

```diff
-       shape(rr, Wr, or, xr, Vr, Zr) {
+       seedCounter(xx, Ex, Hx, Kx) {
+         var rx;
+         return this.raiseCounter(null !== (rx = this.getStoredCounterSet(xx, Ex, "sum")) && void 0 !== rx ? rx : this.getStoredCounterSet(xx, Ex, "max"), xx, Ex, Hx, Kx)
+       }
+       raiseCounter(xx, Ex, Hx, rx, vx) {
+         var Bx;
+         if (!xx || !(Number.isSafeInteger(rx) && rx >= 0)) return console.warn(`Ignored achievement counter ${Ex}/${Hx} raised to ${rx}`), [];
+         const ox = (0, Kx.f)(Ex, Hx);
+         return rx <= (null !== (Bx = this.record.counters[ox]) && void 0 !== Bx ? Bx : 0) ? [] : (this.record.counters[ox] = rx, this.unlockReachedTargets(xx, Hx, vx))
+       }
+       unlock(xx, Ex, Hx) {
+         return this.unlockWithoutMeta(xx, Ex, Hx) ? [(0, Kx.f)(xx, Ex), ...this.evaluateDerivedUnlocks(Hx)] : []
+       }
+       unlockWithoutMeta(xx, Ex, Hx) {
+         const vx = (0, Kx.f)(xx, Ex),
+           Bx = this.Xp.getDefinition(vx);
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L385-L392` → after: `L179-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L179-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L179-L204) · [Before (L385-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L385-L392)

```diff
-           rootName: dr,
-           rot: Rr
-         } = mr.g[Vr].meta;
-         return dr === Br.i ? Zr ? Vr : function(rr, Wr, or, xr, Vr) {
-           const [Zr, dr] = Br.e[Vr - 1];
-           for (let Rr = 1; Rr <= Br.H; Rr++) {
-             const [gr, Xr] = [Wr - Zr * Rr, xr - dr * Rr], nr = rr(gr, or, Xr);
-             if (lr(nr) === Br.i && mr.g[nr].meta.rot === Vr && Nr(Wr, or, xr, gr, Xr)) return (0, mr.i)((0, Br._)(Vr, !Qr(nr)))
+           announcedOutOfGame: xx
+         } = this.record, Ex = px.c.filter((Ex => this.isUnlocked(Ex) && !xx.includes(Ex)));
+         return this.record.announcedOutOfGame = (0, Bx.p)([...xx, ...Ex]), Ex
+       }
+       markModePlayed(xx, Ex) {
+         const Hx = this.Xp.getModeKey(xx);
+         return !this.record.modesPlayed.includes(Hx) && this.record.modesPlayed.length < Bx.e && this.record.modesPlayed.push(Hx), this.evaluateDerivedUnlocks(Ex)
+       }
+       evaluateDerivedUnlocks(xx) {
+         const Ex = this.release.shown.globalSet,
+           Hx = [];
+         let Kx;
+         do {
+           Kx = Hx.length;
+           const vx = this.getDerivedCounters();
+           for (const Kx of rx.z) Object.hasOwn(Ex.counters, Kx) && Hx.push(...this.unlockTargetsAt(Ex, Kx, vx[Kx], xx))
+ ... (10 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L394-L421` → after: `L206-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L206-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L206-L229) · [Before (L394-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L394-L421)

```diff
-           return (0, mr.i)((0, Br._)(Vr, !1))
-         }(rr, Wr, or, xr, Rr) : (0, mr.i)((0, Br.L)(dr, Rr, function(rr, Wr, or, xr, Vr) {
-           const [Zr, dr] = Br.e[Vr - 1], Rr = (Vr, Zr) => function(rr, Wr, or) {
-             var xr;
-             const Vr = null === (xr = mr.g[rr]) || void 0 === xr ? void 0 : xr.meta;
-             if (!Vr) return !1;
-             const Zr = Vr.rootName,
-               dr = pr.has(Zr) || Qr(rr);
-             if (!dr && !Kr.has(Zr) && Zr !== Ur) return !1;
-             const [Rr, gr] = Br.e[Vr.rot - 1];
-             if (dr && Rr === -Wr && gr === -or) return !0;
-             if (Kr.has(Zr)) return Rr === Wr && gr === or;
-             const Xr = mr.g[rr].name;
-             return (Zr === Ur ? (0, Br.Z)(Xr, Rr, gr) : Zr === zr ? [(0, Br.N)(Xr, Rr, gr)] : []).some((rr => {
-               let [mr, xr] = rr;
-               return mr === -Wr && xr === -or
- ... (12 more removed lines; see GitHub link above)
+         }))
+       }
+       claimWithoutMeta(xx, Ex) {
+         const Hx = (0, Kx.i)(xx);
+         return !!(Hx && this.isClaimable(xx) && this.isScopeUnlockable(Hx.scope)) && (this.record.claims[xx] = Ex, !0)
+       }
+       getClaimSteps(xx) {
+         const Ex = xx.map((xx => {
+           const Ex = this.Xp.getDefinition(xx);
+           return Ex ? (0, rx._)(Ex) : 0
+         }));
+         let Hx = this.getXp();
+         for (const rx of Ex) Hx -= rx;
+         let Kx = (0, cx.i)(Hx).level;
+         return xx.map(((xx, rx) => {
+           Hx += Ex[rx];
+ ... (8 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L423` → after: `L231-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L231-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L231-L244) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L423)

```diff
-       handles(rr) {
+       setShowcase(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const Hx = xx.length <= Bx.f && new Set(xx).size === xx.length && xx.every((xx => this.isUnlocked(xx) && null !== this.Xp.getDefinition(xx) && this.release.isKeyShown(xx)));
+         return Hx && (this.record.showcase = [...xx], this.record.showcaseChosenAt = Math.max(Ex, this.record.showcaseChosenAt + 1)), Hx
+       }
+       unlockStoredTargets(xx, Ex) {
+         const Hx = this.Xp.getAchievementSet(xx);
+         return Hx ? Object.keys(Hx.counters).flatMap((xx => "derived" === (0, rx.D)(Hx, xx) ? [] : this.unlockReachedTargets(Hx, xx, Ex))) : []
+       }
+       getStoredCounterSet(xx, Ex, Hx) {
+         const Kx = this.Xp.getAchievementSet(xx);
+         return Kx && Object.hasOwn(Kx.counters, Ex) && (0, rx.D)(Kx, Ex) === Hx ? Kx : null
+       }
+       addToSum(xx, Ex, Hx) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L425-L443` → after: `L246-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L246-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L246-L261) · [Before (L425-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L425-L443)

```diff
-         return (null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta.rootId) === this.rootId
-       }
-       affects(rr) {
-         return this.handles(rr)
-       }
-       shape(rr, Wr, or, xr, Vr, Zr, dr) {
-         const Rr = Ar(Vr);
-         return Zr ? (0, mr.i)(wr(Rr.rot, this.reshapedHalf(rr, Wr, or, xr, Rr))) : (0, mr.i)(wr(Rr.rot, dr ? null : this.placedHalf(rr, Wr, or, xr, Rr.rot)))
-       }
-       placedHalf(rr, Wr, or, mr, xr) {
-         const [Vr, Zr] = Fr.b[xr];
-         for (const [dr, Rr] of [
-             ["right", 1],
-             ["left", -1]
-           ]) {
-           const gr = Wr + Rr * Vr,
- ... (3 more removed lines; see GitHub link above)
+         const vx = this.getStoredCounterSet(xx, Ex, "sum");
+         if (!vx || !(Number.isSafeInteger(Hx) && Hx > 0)) return console.warn(`Ignored achievement increment of ${xx}/${Ex} by ${Hx}`), null;
+         const Bx = (0, Kx.f)(xx, Ex);
+         return this.record.counters[Bx] = (null !== (rx = this.record.counters[Bx]) && void 0 !== rx ? rx : 0) + Hx, vx
+       }
+       unlockReachedTargets(xx, Ex, Hx) {
+         const rx = this.unlockTargetsAt(xx, Ex, this.record.counters[(0, Kx.f)(xx.scope, Ex)], Hx);
+         return rx.length > 0 ? [...rx, ...this.evaluateDerivedUnlocks(Hx)] : []
+       }
+       unlockTargetsAt(xx, Ex, Hx, vx) {
+         const Bx = [];
+         if (!this.isScopeUnlockable(xx.scope)) return Bx;
+         for (const ox of (0, rx.M)(xx, Ex)) {
+           const Ex = (0, Kx.f)(xx.scope, ox),
+             fx = xx.achievements[ox];
+           !(0, rx.gb)(fx, 1e3 * vx) && !this.isUnlocked(Ex) && Hx >= fx.progress.target && (this.record.unlocks[Ex] = vx, this.record.showcase = (0, Tx.b)(this.Xp, Ex, this.record.showcase), Bx.push(Ex))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L445` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L263) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L445)

```diff
-         return null
+         return Bx
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L447-L451` → after: `L265-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L265-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L265-L307) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L447-L451)

```diff
-       reshapedHalf(rr, Wr, or, mr, xr) {
-         if (null !== xr.half && Or(rr, Wr, or, mr, xr)) return xr.half;
-         for (const Vr of ["right", "left"]) {
-           const [Zr, dr] = (0, ar.h)(xr.rot, Vr), Rr = fr(rr, Wr + Zr, or, mr + dr);
-           if (null !== Rr && Rr.rot === xr.rot && Rr.half === ar.j[Vr]) return Vr
+     }
+     const Px = (0, Kx.f)(rx.eb, "modes_played");
+ 
+     function Zx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.c;
+       const Hx = {
+           ...(0, Bx.h)(),
+           unlocks: {
+             ...xx.unlocks
+           },
+           claims: {
+             ...xx.claims
+           },
+           counters: {
+             ...xx.counters
+           }
+ ... (27 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L455` → after: `L310-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L310-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L310-L330) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L455)

```diff
-     }, new class {
+     }
+   },
+   42469: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       AchievementClientState: () => Sx,
+       achievementClientState: () => ux
+     });
+     var Kx = Hx(142),
+       rx = Hx(30),
+       vx = Hx(40217),
+       Bx = Hx(40840),
+       ox = Hx(40228),
+       fx = Hx(4199),
+       cx = Hx(42492),
+       Tx = Hx(42484),
+       px = Hx(42471),
+ ... (5 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L457` → after: `L332-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L332-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L332-L341) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L457)

```diff
-         this.reshapeOffsets = []
+         this.listeners = new Set, this.held = []
+       }
+       subscribe(xx) {
+         return this.listeners.add(xx), this.held.length > 0 && queueMicrotask((() => {
+           const xx = this.held;
+           this.held = [];
+           for (const Ex of xx) this.tell(Ex)
+         })), () => {
+           this.listeners.delete(xx)
+         }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L459-L462` → after: `L343-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L343-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L343-L403) · [Before (L459-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L459-L462)

```diff
-       handles(rr) {
-         var Wr;
-         const or = null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta.rootId;
-         return void 0 !== or && !0 === mr.g[or].connectedTexture
+       emit(xx) {
+         0 === this.listeners.size ? this.held.push(xx) : this.tell(xx)
+       }
+       dropHeld() {
+         this.held = []
+       }
+       tell(xx) {
+         for (const Ex of this.listeners) Ex(xx)
+       }
+     }
+     class Sx {
+       constructor(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.c;
+         this.sender = xx, this.Xp = Ex, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Yx, this.backfills = new Yx, this.claimed = new Yx, this.announced = new Set, this.snapshot = this.buildSnapshot(dx())
+       }
+       getSnapshot() {
+ ... (45 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L464-L465` → after: `L405-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L405-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L405-L461) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L464-L465)

```diff
-       affects() {
-         return !1
+       claimAll(xx) {
+         const Ex = this.snapshot.claimable.filter((Ex => {
+           var Hx;
+           return null === xx || (null === (Hx = (0, fx.i)(Ex)) || void 0 === Hx ? void 0 : Hx.scope) === xx
+         }));
+         return Ex.length > 0 && this.sendShown({
+           achKind: "claimAll",
+           achScope: xx
+         }, this.withClaimed(Ex))
+       }
+       sendShown(xx, Ex) {
+         const Hx = this.snapshot;
+         return this.snapshot = Ex, this.notify(), !!this.sender.send(xx) || (this.snapshot === Ex && (this.snapshot = Hx, this.notify()), !1)
+       }
+       apply(xx) {
+         switch (xx.achKind) {
+ ... (41 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L467-L468` → after: `L463-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L463-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L463-L559) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L467-L468)

```diff
-       shape(rr, Wr, or, xr, Vr, Zr, dr) {
-         if (Zr) return Vr;
+       applySnapshot(xx) {
+         var Ex;
+         const Hx = xx.achCreatorSet;
+         for (const Kx of this.announced) Object.hasOwn(xx.achUnlocks, Kx) || this.announced.delete(Kx);
+         this.snapshot = this.buildSnapshot({
+           hasRecord: !0,
+           releasedScopes: null !== (Ex = xx.achReleasedScopes) && void 0 !== Ex ? Ex : [],
+           scopes: xx.achScopes,
+           rewardScopes: xx.achRewardScopes,
+           unlocks: Gx(xx.achUnlocks),
+           claims: Gx(xx.achClaims),
+           counters: Gx(xx.achCounters),
+           companions: Gx(xx.achCompanions),
+           showcase: xx.achShowcase,
+           creatorGames: xx.achCreatorGames.map((xx => {
+             let {
+ ... (81 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L470-L473` → after: `L561-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L561-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L561-L576) · [Before (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L470-L473)

```diff
-           rootId: Rr,
-           rootName: gr
-         } = mr.g[Vr].meta;
-         return dr ? (0, mr.i)((0, kr.e)(gr)) : Rr
+           creatorGames: Kx,
+           creatorSet: rx
+         } = this.snapshot, vx = null === (Hx = (0, fx.i)(xx)) || void 0 === Hx ? void 0 : Hx.scope;
+         if (!rx || vx !== rx.game.scope) return Kx;
+         const Bx = Kx.filter((xx => xx.scope !== vx));
+         return [{
+           scope: vx,
+           name: rx.game.name,
+           playedAt: Ex
+         }, ...Bx].slice(0, ox.l)
+       }
+       buildSnapshot(xx) {
+         return (0, hx.b)(xx, this.Xp)
+       }
+       notify() {
+         for (const xx of this.listeners) xx()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L475` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L578) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L475)

```diff
-     }, new hr.c];
+     }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L477-L482` → after: `L580-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L580-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L580-L593) · [Before (L477-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L477-L482)

```diff
-     function br(rr, Wr, or, mr, xr) {
-       let Vr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Zr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-       for (const dr of cr)
-         if (dr.handles(xr)) return dr.shape(rr, Wr, or, mr, xr, Vr, Zr);
-       return xr
+     function dx() {
+       return {
+         hasRecord: !1,
+         releasedScopes: Tx.c.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, Kx.f)(),
+         claims: (0, Kx.f)(),
+         counters: (0, Kx.f)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, Kx.f)()
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L486-L490` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L597-L599) · [Before (L486-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L486-L490)

```diff
-       for (const mr of cr) {
-         var Wr, or;
-         if (mr.handles(rr)) return null !== (Wr = null === (or = mr.placedBy) || void 0 === or ? void 0 : or.call(mr, rr)) && void 0 !== Wr ? Wr : null
-       }
-       return null
+       const Ex = (0, Kx.f)();
+       for (const Hx in xx) Ex[Hx] = xx[Hx];
+       return Ex
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L493` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L638) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L493)

```diff
-   43300: (rr, Wr, or) => {
+   42484: (xx, Ex, Hx) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L496-L497` → after: `L641-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L641-L642) · [Before (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L496-L497)

```diff
-       f: () => Kr,
-       h: () => pr
+       g: () => fx,
+       j: () => cx
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L499-L507` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L644-L647) · [Before (L499-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L499-L507)

```diff
-     var mr = or(11845),
-       xr = or(11863),
-       Vr = or(11934),
-       Zr = or(43308),
-       dr = or(11927);
-     const Rr = (0, Zr.C)("pipe"),
-       gr = (0, Zr.C)("tank"),
-       Xr = (0, Zr.C)("port"),
-       nr = "Reactor Port";
+     var Kx = Hx(40221),
+       rx = Hx(4211),
+       vx = Hx(4199),
+       Bx = Hx(4202);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L509-L514` → after: `L649-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L649-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L649-L650) · [Before (L509-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L509-L514)

```diff
-     function Sr(rr, Wr, or) {
-       const mr = new Set([Vr.f, Vr.b, nr, ...Wr, ...or, ...rr ? [Zr.h] : []]);
-       return {
-         makers: new Set(Wr),
-         roots: mr
-       }
+     function ox(xx) {
+       return (0, rx.f)() || Kx.g.includes(xx)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L538-L548` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L653-L655) · [Before (L538-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L538-L548)

```diff
-     function Dr(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
-       const or = mr.g[rr],
-         xr = null === or || void 0 === or ? void 0 : or.meta.rootName,
-         Sr = Er[Wr];
-       if (!xr || !Sr.roots.has(xr)) return null;
-       if ((0, Vr.h)(xr)) return (0, Zr.B)(or.name) === Wr ? Rr : null;
-       if (xr === Zr.h) return gr;
-       if (xr === nr) return or.name.endsWith("|Water") ? Xr : null;
-       const [Br, Nr] = dr.e[(or.meta.rot || 1) - 1];
-       return (0, Zr.C)(Sr.makers.has(xr) ? "maker" : "user", [-Br, 0, -Nr])
+     function fx(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, rx.f)() || (0, Kx.e)(xx, Ex, Hx)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L551-L562` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L658-L659) · [Before (L551-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L551-L562)

```diff
-     function pr(rr, Wr, or, xr) {
-       let Vr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
-       const {
-         makers: dr
-       } = Er[Vr];
-       return Ur.some(((gr, Xr) => {
-         var nr, Sr;
-         let [Er, Br, Nr] = gr;
-         const Ur = rr(Wr + Er, or + Br, xr + Nr),
-           pr = Dr(Ur, Vr);
-         return null !== pr && dr.has(null !== (nr = null === (Sr = mr.g[Ur]) || void 0 === Sr ? void 0 : Sr.meta.rootName) && void 0 !== nr ? nr : "") && !(0, Zr.D)(Rr, pr, zr[Xr])
-       }))
+     function cx(xx, Ex) {
+       return Ex === Bx.eb || (0, vx.g)(Ex) || ("all" === xx || xx.includes(Ex)) && ox(Ex)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L566-L567` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L683) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L566-L567)

```diff
-       const Wr = mr.g[rr];
-       return Wr ? (0, Zr.B)(Wr.name) : null
+       return (0, ox.bb)(xx, Number.POSITIVE_INFINITY)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L572-L582` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L687) · [Before (L572-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L572-L582)

```diff
-       if (!Lr) {
-         Lr = new Map;
-         for (const rr of ["water", "cryo"])
-           for (let Wr = 0; Wr < 64; Wr++)
-             for (const or of [!1, !0]) Lr.set((0, Vr.k)(rr, Wr, or), {
-               ES: rr,
-               mask: Wr,
-               full: or
-             })
-       }
-       return Lr.get(rr)
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx(xx)).reduce(((Ex, Hx) => Ex + (0, ox._)(xx.achievements[Hx])), 0)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L588-L598` → after: `L690-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L690-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L690-L693) · [Before (L588-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L588-L598)

```diff
-     function Fr(rr, Wr, or, xr, Vr, Zr) {
-       return Ur.some(((dr, Rr) => {
-         var gr, Xr, nr;
-         let [Sr, Er, Br] = dr;
-         if (0 === (Zr >> Rr & 1)) return !1;
-         const Nr = null !== (gr = null === (Xr = mr.g[rr(Wr + Sr, or + Er, xr + Br)]) || void 0 === Xr ? void 0 : Xr.name) && void 0 !== gr ? gr : "",
-           Ur = lr(Nr);
-         return Ur ? Ur.ES === Vr && Ur.full : (null !== (nr = function(rr) {
-           var Wr;
-           return null !== (Wr = Qr.get(rr)) && void 0 !== Wr ? Wr : null
-         }(Nr)) && void 0 !== nr ? nr : 0) > 0
+     function Tx(xx, Ex, Hx) {
+       return fx(xx).filter((Kx => {
+         const rx = xx.achievements[Kx].progress;
+         return (null === rx || void 0 === rx ? void 0 : rx.counter) === Ex && rx.target > Hx
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L601-L610` → after: `L696-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L696-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L696-L703) · [Before (L601-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L601-L610)

```diff
-     class ar {
-       constructor() {
-         this.reshapeOffsets = Ur
-       }
-       handles(rr) {
-         return null !== Kr(rr)
-       }
-       affects(rr) {
-         var Wr, or;
-         return Br.has(null !== (Wr = null === (or = mr.g[rr]) || void 0 === or ? void 0 : or.meta.rootName) && void 0 !== Wr ? Wr : "")
+ 
+     function px(xx) {
+       const Ex = Ex => (0, rx.g)(xx.scope, Ex),
+         Hx = Ex => (0, rx.g)(xx.scope, Ex, "counter");
+       return Object.keys(xx.achievements).every(Ex) && Object.keys(xx.counters).every(Hx) ? xx : {
+         ...xx,
+         achievements: (0, Kx.h)(xx.achievements, Ex),
+         counters: (0, Kx.h)(xx.counters, Hx)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L612-L627` → after: `L705-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L705-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L705-L732) · [Before (L612-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L612-L627)

```diff
-       placedBy(rr) {
-         var Wr;
-         return (null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta.rootName) === Vr.b ? Vr.f : null
-       }
-       shape(rr, Wr, or, xr, dr, gr) {
-         var Xr, nr, Sr;
-         const Er = null !== (Xr = null === (nr = mr.g[dr]) || void 0 === nr ? void 0 : nr.name) && void 0 !== Xr ? Xr : "",
-           Br = gr || Er !== Vr.f ? null !== (Sr = (0, Zr.B)(Er)) && void 0 !== Sr ? Sr : "water" : function(rr, Wr, or, mr) {
-             return Ur.some(((xr, Vr) => {
-               let [dr, gr, Xr] = xr;
-               const nr = Dr(rr(Wr + dr, or + gr, mr + Xr), "cryo");
-               return null !== nr && "port" !== nr.kind && (0, Zr.D)(Rr, nr, zr[Vr])
-             })) ? "cryo" : "water"
-           }(rr, Wr, or, xr),
-           Nr = function(rr, Wr, or, mr) {
-             let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
+     }
+     class hx {
+       constructor(xx, Ex) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = xx => (0, vx.g)(xx) || null !== this.shown.getAchievementSet(xx), this.isKeyShown = xx => {
+           var Ex;
+           const Hx = null === (Ex = (0, vx.i)(xx)) || void 0 === Ex ? void 0 : Ex.scope;
+           return void 0 !== Hx && ((0, vx.g)(Hx) || null !== this.shown.getDefinition(xx))
+         }, this.isCounterShown = xx => {
+           const Ex = (0, vx.i)(xx);
+           if (!Ex) return !1;
+           if ((0, vx.g)(Ex.scope)) return !0;
+           const Hx = this.shown.getAchievementSet(Ex.scope);
+           return null !== Hx && Object.hasOwn(Hx.counters, Ex.name)
+         };
+         const Hx = xx.sets.filter((Hx => Hx !== xx.globalSet && (0, rx.j)(Ex, Hx.scope))).map(px),
+           Kx = function(xx, Ex) {
+ ... (12 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L629-L639` → after: `L734-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L734-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L734-L752) · [Before (L629-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L629-L639)

```diff
-             return Ur.forEach(((dr, gr) => {
-               let [Xr, nr, Sr] = dr;
-               const Er = Dr(rr(Wr + Xr, or + nr, mr + Sr), xr);
-               Er && (0, Zr.D)(Rr, Er, zr[gr]) && (Vr |= 1 << gr)
-             })), Vr
-           }(rr, Wr, or, xr, Br),
-           pr = gr ? function(rr) {
-             var Wr;
-             return !0 === (null === (Wr = lr(rr)) || void 0 === Wr ? void 0 : Wr.full)
-           }(Er) : Fr(rr, Wr, or, xr, Br, Nr);
-         return (0, mr.i)((0, Vr.k)(Br, Nr, pr))
+             for (; hx < vx.length && vx[hx].target <= px;) px += (0, ox._)(xx.achievements[vx[hx].id]), hx++;
+             if (rx.push(...vx.slice(hx).map((xx => xx.id))), 0 === rx.length) return xx;
+             const Px = {
+               ...xx.achievements
+             };
+             for (const ox of rx) delete Px[ox];
+             return {
+               ...xx,
+               achievements: Px
+             }
+           }(px(xx.globalSet), Hx),
+           hx = [Kx, ...Hx],
+           Px = hx.length === xx.sets.length && hx.every((Ex => xx.sets.includes(Ex)));
+         this.shown = Px ? xx : new Bx.b(hx), this.scopes = hx.map((xx => {
+           let {
+             scope: Ex
+ ... (3 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L643` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L766) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L643)

```diff
-   43087: (rr, Wr, or) => {
+   42492: (xx, Ex, Hx) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L645-L646` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L768) · [Before (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L645-L646)

```diff
-       e: () => mr,
-       h: () => Vr
+       b: () => ox
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L648-L667` → after: `L770-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L770-L771) · [Before (L648-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L648-L667)

```diff
-     const mr = ["Chest", "Loot Chest", "Moonstone Chest"],
-       xr = [{
-         name: "Workbench",
-         exactMatch: !0
-       }, {
-         name: "Furnace",
-         exactMatch: !0
-       }, {
-         name: "Artisan Bench",
-         exactMatch: !0
-       }, {
-         name: "Potion Table",
-         exactMatch: !0
-       }, {
-         name: "Salvaging Table",
-         exactMatch: !0
- ... (4 more removed lines; see GitHub link above)
+     var Kx = Hx(4199),
+       rx = Hx(4202);
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L669-L670` → after: `L773-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L773-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/318.js#L773-L789) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/318.js#L669-L670)

```diff
-     function Vr(rr) {
-       return xr.find((Wr => Wr.exactMatch ? rr === Wr.name : rr.includes(Wr.name)))
+     function vx(xx, Ex) {
+       var Hx, vx;
+       const Bx = (0, Kx.i)(Ex),
+         ox = Bx && xx.getAchievementSet(Bx.scope),
+         fx = null === (Hx = xx.getDefinition(Ex)) || void 0 === Hx || null === (vx = Hx.progress) || void 0 === vx ? void 0 : vx.counter;
+       return ox && void 0 !== fx ? (0, rx.W)(ox, fx).map((xx => (0, Kx.f)(ox.scope, xx))) : []
+     }
+ 
+     function Bx(xx, Ex, Hx) {
+       const Kx = xx.indexOf(Ex);
+       return Kx >= 0 && Kx < xx.indexOf(Hx) ? Hx : Ex
+     }
+ 
+     function ox(xx, Ex, Hx) {
+       const Kx = vx(xx, Ex),
+         rx = Hx.map((xx => Bx(Kx, xx, Ex)));
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L4)

```diff
-   43383: (rr, Wr, or) => {
+   42505: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L6-L7)

```diff
-       e: () => Lr,
-       h: () => pr
+       b: () => tE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L9-L19` → after: `L8-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L8-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L8-L84) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L9-L19)

```diff
-     var mr = or(41414),
-       xr = or(41421),
-       Vr = or(41203),
-       Zr = or(41374),
-       dr = or(41405),
-       Rr = or(41402),
-       gr = or(41263),
-       Xr = or(41274),
-       nr = or(41523),
-       Sr = or(41603),
-       Er = or(41474);
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(40228),
+       ox = Hx(1391),
+       fx = Hx(1700),
+       cx = Hx(6476),
+       Tx = Hx(42513),
+       px = Hx(40215),
+       hx = Hx(40225),
+       Px = Hx(1482);
+ 
+     function Zx(xx) {
+       let {
+         badge: Ex,
+         rarities: Hx,
+ ... (61 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L22-L30` → after: `L87-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L87-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L87-L121) · [Before (L22-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L22-L30)

```diff
-       let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const mr = Wr.width,
-         xr = Wr.height;
-       if (rr instanceof Float32Array) {
-         let Wr = rr.byteLength / rr.BYTES_PER_ELEMENT;
-         const or = new Uint8Array(Wr);
-         for (; --Wr >= 0;) {
-           let mr = rr[Wr];
-           mr < 0 ? mr = 0 : mr > 1 && (mr = 1), or[Wr] = 255 * mr
+       return null !== Ex && xx.achName.toLowerCase() === Ex.toLowerCase()
+     }
+     var tx = Hx(5087),
+       Ax = Hx(4567),
+       bx = Hx(1326),
+       Qx = Hx(2011),
+       nx = Hx(42537);
+ 
+     function wx(xx) {
+       let {
+         friends: Ex,
+         achievementKey: Hx,
+         companion: rx
+       } = xx;
+       const {
+         t: Bx,
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L32-L36` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L123) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L32-L36)

```diff
-         rr = or
-       }
-       const Vr = document.createElement("canvas");
-       Vr.width = mr, Vr.height = xr;
-       const Zr = Vr.getContext("2d");
+       }(Ex, Hx, rx);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L38-L45` → after: `L125-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L125-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L125-L178) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L38-L45)

```diff
-       const dr = Zr.createImageData(mr, xr);
-       if (dr.data.set(rr), Zr.putImageData(dr, 0, 0), or) {
-         const rr = document.createElement("canvas");
-         rr.width = mr, rr.height = xr;
-         const Wr = rr.getContext("2d");
-         return Wr ? (Wr.translate(0, xr), Wr.scale(1, -1), Wr.drawImage(Vr, 0, 0), rr.toDataURL("image/png")) : null
-       }
-       return Vr.toDataURL("image/png")
+       const dx = (null === px || void 0 === px ? void 0 : px.key) === Hx ? function(xx, Ex) {
+           return xx.filter((xx => !Rx(xx, Ex)))
+         }(px.friends, rx) : null,
+         Gx = dx && dx.length > 0 ? dx : null,
+         tx = null !== Gx && void 0 !== Gx ? Gx : Sx.named,
+         Ax = Gx ? 0 : Sx.count - Sx.named.length,
+         wx = Gx ? Gx.length : Sx.count;
+       return (0, Px.jsxs)("div", {
+         className: "AchievementFriendsLine",
+         children: [(0, Px.jsxs)("span", {
+           className: "AchievementFriendsLineCount",
+           children: [(0, Px.jsx)(fx.c, {
+             name: "user-group"
+           }), Dx(Bx, wx.toLocaleString(cx.code), 1 === wx, Sx.others)]
+         }), tx.length > 0 && (0, Px.jsxs)("span", {
+           className: vx()("AchievementFriendsLineNames", {
+ ... (38 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L49-L54` → after: `L182-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L182-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L182-L203) · [Before (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L49-L54)

```diff
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const mr = rr.getInternalTexture();
-       if (!mr) return null;
-       const xr = rr._readPixelsSync(Wr, or);
-       return xr ? Br(xr, rr.getSize(), mr.invertY) : null
+       let {
+         friend: Ex
+       } = xx;
+       const Hx = (0, Kx.useRef)(null);
+       return (0, Kx.useEffect)((() => () => {
+         Ax.c.release(Hx)
+       }), []), (0, Px.jsx)("button", {
+         ref: Hx,
+         type: "button",
+         className: "AchievementFriendName",
+         [Ax.g]: !0,
+         onClick: () => {
+           const xx = (0, tx.c)(Ex.achName);
+           Ax.c.toggle(Hx, {
+             playerSocialPreview: null !== xx && void 0 !== xx ? xx : Xx(Ex),
+             isFriend: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L56-L62` → after: `L205-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L205-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L205-L217) · [Before (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L56-L62)

```diff
-     async function Ur(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const mr = rr.getInternalTexture();
-       if (!mr) return null;
-       const xr = await rr.readPixels(Wr, or);
-       return xr ? Br(xr, rr.getSize(), mr.invertY) : null
+ 
+     function Xx(xx) {
+       return {
+         isError: !1,
+         name: xx.achName,
+         urlId: xx.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: Gx.b,
+         location: {
+           status: "offline"
+         }
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L64-L66` → after: `L219-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L219-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L219-L241) · [Before (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L64-L66)

```diff
-     var zr = or(41816),
-       Dr = or(41440);
-     let pr = (() => {
+     var qx = Hx(42541),
+       gx = Hx(42549),
+       Vx = Hx(42558),
+       Ix = Hx(42560),
+       lx = Hx(1475);
+ 
+     function yx(xx) {
+       let {
+         badge: Ex,
+         snapshot: Hx,
+         context: rx,
+         shownKey: Bx,
+         onShowTier: Zx,
+         onClose: Yx,
+         nowMs: Gx
+       } = xx;
+ ... (7 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L68-L150` → after: `L243-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L243-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L243-L334) · [Before (L68-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L68-L150)

```diff
-         let Wr, or, Br, pr, Kr, Lr, lr, Qr, Fr, ar, Cr, Ar, fr, wr = dr.b,
-           Or = [],
-           kr = [],
-           hr = [],
-           cr = [],
-           br = [],
-           Gr = [],
-           tr = [],
-           er = [],
-           Ir = [],
-           vr = [],
-           Mr = [],
-           Jr = [],
-           qr = [],
-           Hr = [],
-           ur = [],
- ... (67 more removed lines; see GitHub link above)
+         null === Bx || ex.current || (null === (xx = Vx.current) || void 0 === xx || xx.focus());
+         ex.current = !1
+       }), [Bx]), (0, Px.jsxs)(lx.b, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         ref: gx,
+         className: vx()("AchievementCabinetDetail", (0, dx.f)(Rx.difficulty), {
+           MoreBelow: yx
+         }),
+         children: [(0, Px.jsx)(jx.W, {
+           className: "AchievementCabinetDetailClose",
+           ariaLabel: ux("notifications:close"),
+           onClick: Yx,
+           children: (0, Px.jsx)(fx.c, {
+             name: "xmark"
+ ... (76 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L152-L157` → after: `L336-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L336-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L336-L577) · [Before (L152-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L152-L157)

```diff
-             else if (Qr && Qr.useDelayedTextureLoading) this.delayLoadState = 4, this._delayedOnLoad = ar, this._delayedOnError = Cr;
-             else {
-               try {
-                 this._texture = Fr.createTexture(this.url, dr, this._invertY, Qr, Rr, ar, Cr, this._buffer, void 0, this._format, this._forcedExtension, Nr, Ur, Dr, Kr)
-               } catch (Ar) {
-                 throw Cr("error loading", Ar), Ar
+             })
+           }, xx.key)))
+         })]
+       })
+     }
+ 
+     function Ux(xx) {
+       let {
+         view: Ex
+       } = xx;
+       const {
+         t: Hx,
+         selectedLanguage: Kx
+       } = (0, ox.J)();
+       return null !== Ex.unlockedAt ? (0, Px.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+ ... (226 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L159` → after: `L579-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L579-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L579-L825) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L159)

```diff
-               Er && (this._buffer = null)
+             }, xx.scope)
+           })), Tx.length > 0 && (0, Px.jsx)(zx, {
+             name: fx("achievements:creatorGames"),
+             count: fx("achievements:creatorUnlockedCount", {
+               count: Tx.reduce(((xx, Ex) => xx + Ex.unlocked), 0)
+             }),
+             mastered: !1,
+             onClick: Bx
+           })]
+         }), Yx && (0, Px.jsx)(ix, {
+           direction: 1,
+           onClick: Sx
+         })]
+       })
+     }
+ 
+ ... (231 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L162-L208` → after: `L832-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L832-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L832-L852) · [Before (L162-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L162-L208)

```diff
-           updateURL(rr) {
-             let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               or = arguments.length > 2 ? arguments[2] : void 0,
-               mr = arguments.length > 3 ? arguments[3] : void 0;
-             this.url && (this.releaseInternalTexture(), this.U_().markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = rr), this.url = rr, this._buffer = Wr, this._forcedExtension = mr, this.delayLoadState = 4;
-             const xr = this._delayedOnLoad;
-             this._delayedOnLoad = () => {
-               xr ? xr() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), or && or()
-             }, this.delayLoad()
-           }
-           delayLoad() {
-             if (4 !== this.delayLoadState) return;
-             const rr = this.U_();
-             if (!rr) return;
-             let Wr = this.url;
-             !Wr && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Wr = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Wr, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
- ... (31 more removed lines; see GitHub link above)
+         },
+         Rx = xx => {
+           const Ex = function(xx, Ex) {
+             switch (Ex.type) {
+               case "press": {
+                 if ("idle" !== xx.phase) return fE(xx, oE);
+                 const {
+                   pointerId: Hx,
+                   x: Kx,
+                   y: rx
+                 } = Ex;
+                 return fE({
+                   phase: "pending",
+                   pointerId: Hx,
+                   startX: Kx,
+                   startY: rx,
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L210-L211` → after: `L854-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L854-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L854-L901) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L210-L211)

```diff
-               default:
-                 Zr.b.IdentityToRef(this._cachedReflectionTextureMatrix)
+               case "pointerDown":
+                 return "idle" === xx.phase || Ex.pointerId === xx.pointerId ? fE(xx, oE) : cE(xx);
+               case "move": {
+                 if ("idle" === xx.phase || Ex.pointerId !== xx.pointerId) return fE(xx, oE);
+                 const {
+                   x: Hx,
+                   y: Kx
+                 } = Ex;
+                 if ("pending" === xx.phase) return TE(xx, Hx, Kx) ? cE(xx) : fE({
+                   ...xx,
+                   x: Hx,
+                   y: Kx
+                 }, oE);
+                 const rx = xx.moved || TE(xx, Hx, Kx);
+                 return fE({
+                   ...xx,
+ ... (32 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L213-L243` → after: `L903-L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L903-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L903-L1009) · [Before (L213-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L213-L243)

```diff
-             return or && Wr.markAllMaterialsAsDirty(1, (rr => rr.hasTexture(this))), this._cachedReflectionTextureMatrix
-           }
-           clone() {
-             const Wr = {
-               noMipmap: this._noMipmap,
-               invertY: this._invertY,
-               samplingMode: this.samplingMode,
-               onLoad: void 0,
-               onError: void 0,
-               buffer: this._texture ? this._texture._buffer : void 0,
-               deleteBuffer: this._deleteBuffer,
-               format: this.textureFormat,
-               mimeType: this.mimeType,
-               loaderOptions: this._loaderOptions,
-               creationFlags: this._creationFlags,
-               useSRGBBuffer: this._useSRGBBuffer
- ... (15 more removed lines; see GitHub link above)
+           }(fx, xx);
+           fx = Ex.state, ax(Ex.effect)
+         },
+         {
+           signal: tx
+         } = jx;
+       return window.addEventListener("pointerdown", (xx => {
+         Rx({
+           type: "pointerDown",
+           pointerId: xx.pointerId
+         })
+       }), {
+         capture: !0,
+         signal: tx
+       }), window.addEventListener("pointermove", (xx => {
+         Rx({
+ ... (91 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L245-L246` → after: `L1011-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1011-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/319.js#L1011-L1071) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/319.js#L245-L246)

```diff
-           getClassName() {
-             return "Texture"
+         }), [xx]);
+         const ox = (0, Kx.useCallback)((xx => {
+             var Ex;
+             null !== (Ex = rx.current) && void 0 !== Ex && Ex.dragging() && xx.cancelable && xx.preventDefault()
+           }), []),
+           fx = (0, Kx.useCallback)((xx => {
+             null === xx || void 0 === xx || xx.addEventListener("touchmove", ox, {
+               passive: !1
+             })
+           }), [ox]);
+         return {
+           press: (Ex, Kx, vx) => {
+             if (!Ex.isPrimary || null !== rx.current) return;
+             if (Bx.current.swiped && performance.now() - Bx.current.lastScrollAt < ZE) return;
+             const fx = SE(Ex, Kx, vx, xx.current, ox, (() => Hx.current), (() => {
+               rx.current === fx && (rx.current = null)
+ ... (45 more added lines; see GitHub link above)
```
