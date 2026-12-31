# Changed — Bundle Modifications Report (Part 038 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `38 / 104` (**260** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 037](part-037.md) · [Part 039 →](part-039.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/340.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/340.js` (551 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a)

#### 140. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3190-L3212` → after: `L2463-L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2463-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2463-L2469) · [Before (L3190-L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3190-L3212)

```diff
-     function km(mm, xm, Qm, am) {
-       xm.processor?.preProcessShaderCode && (mm = xm.processor.preProcessShaderCode(mm, xm.isFragment)), fm(mm, xm, (mm => {
-         xm.processCodeAfterIncludes && (mm = xm.processCodeAfterIncludes(xm.isFragment ? "fragment" : "vertex", mm, xm.defines));
-         const Xm = function(mm, xm, Qm) {
-           let am = function(mm, xm) {
-             if (xm.processor?.noPrecision) return mm;
-             const Qm = xm.shouldUseHighPrecisionShader; - 1 === mm.indexOf("precision highp float") ? mm = Qm ? "precision highp float;\n" + mm : "precision mediump float;\n" + mm : Qm || (mm = mm.replace("precision highp float", "precision mediump float"));
-             return mm
-           }(mm, xm);
-           if (!xm.processor) return am;
-           if (0 === xm.processor.shaderLanguage && -1 !== am.indexOf("#version 3") && (am = am.replace("#version 300 es", ""), !xm.processor.parseGLES3)) return am;
-           const Xm = xm.defines,
-             Om = Gm(xm, Qm);
-           xm.processor.preProcessor && (am = xm.processor.preProcessor(am, Xm, Om, xm.isFragment, xm.processingContext));
-           const nm = {};
-           am = sm(am, Om, xm, nm), xm.processor.postProcessor && (am = xm.processor.postProcessor(am, Xm, xm.isFragment, xm.processingContext, Qm ? {
- ... (7 more removed lines; see GitHub link above)
+     function md(UU) {
+       const pU = null == UU ? void 0 : UU.hostname;
+       if (!Ra(pU)) return !1;
+       const aU = pU.split(".").slice(-2).join(".");
+       for (const EU of gd)
+         if (aU === EU) return !1;
+       return !0
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3215-L3219` → after: `L2472-L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2472-L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2472-L2480) · [Before (L3215-L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3215-L3219)

```diff
-     function om(mm, xm, Qm) {
-       return Qm.processor && Qm.processor.finalizeShaders ? Qm.processor.finalizeShaders(mm, xm, Qm.processingContext) : {
-         vertexCode: mm,
-         fragmentCode: xm
-       }
+     function wd(UU, pU, aU, EU) {
+       const {
+         capture: cU = !1,
+         passive: XU = !0
+       } = null != EU ? EU : {};
+       null == UU || UU.addEventListener(pU, aU, {
+         capture: cU,
+         passive: XU
+       })
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3223-L3255` → after: `L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2484) · [Before (L3223-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3223-L3255)

```diff
-       const xm = /defined\((.+)\)/.exec(mm);
-       if (xm && xm.length) return new Ym(xm[1].trim(), "!" === mm[0]);
-       const Qm = ["==", "!=", ">=", "<=", "<", ">"];
-       let am = "",
-         Xm = 0;
-       for (am of Qm)
-         if (Xm = mm.indexOf(am), Xm > -1) break;
-       if (-1 === Xm) return new Ym(mm);
-       const Om = mm.substring(0, Xm).trim(),
-         nm = mm.substring(Xm + am.length).trim();
-       return new ym(Om, am, nm)
-     }
- 
-     function Tm(mm, xm) {
-       const Qm = new nm,
-         am = mm.substring(0, xm);
- ... (17 more removed lines; see GitHub link above)
+       return "ph_toolbar_internal" === UU.name
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3257-L3265` → after: `L2486-L2532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2486-L2532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2486-L2532) · [Before (L3257-L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3257-L3265)

```diff
- 
-     function rm(mm, xm, Qm, Xm) {
-       let Om;
-       for (; dm(mm, Qm, Xm);) {
-         Om = mm.currentLine;
-         const nm = Om.substring(0, 5).toLowerCase();
-         if ("#else" === nm) {
-           const Qm = new am;
-           return xm.children.push(Qm), void dm(mm, Qm, Xm)
+     const UH = UU => {
+       if (Ua) {
+         try {
+           const pU = UU + "=",
+             aU = Ua.cookie.split(";").filter((UU => UU.length));
+           for (let UU = 0; aU.length > UU; UU++) {
+             let EU = aU[UU];
+             for (;
+               " " == EU.charAt(0);) EU = EU.substring(1, EU.length);
+             if (0 === EU.indexOf(pU)) return decodeURIComponent(EU.substring(pU.length, EU.length))
+           }
+         } catch (UU) {}
+         return null
+       }
+     };
+     Math.trunc || (Math.trunc = function(UU) {
+ ... (31 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3267-L3269` → after: `L2534-L2559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2534-L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2534-L2559) · [Before (L3267-L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3267-L3269)

```diff
-         if ("#elif" === nm) {
-           const mm = Tm(Om, 5);
-           xm.children.push(mm), Qm = mm
+       },
+       aH = class {
+         generate() {
+           const UU = this.generateOrAbort();
+           if (!la(UU)) return UU;
+           {
+             this._timestamp = 0;
+             const UU = this.generateOrAbort();
+             if (la(UU)) throw new Error("Could not generate UUID after timestamp reset");
+             return UU
+           }
+         }
+         generateOrAbort() {
+           const UU = (() => {
+             const UU = Date.now();
+             return Za(UU) && isFinite(UU) ? Math.min(Math.max(Math.floor(UU), 0), 0xffffffffffff) : 0
+ ... (10 more added lines; see GitHub link above)
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3272-L3305` → after: `L2575-L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2575-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2575-L2634) · [Before (L3272-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3272-L3305)

```diff
-     }
- 
-     function dm(mm, xm, Qm) {
-       for (; mm.canRead;) {
-         mm.lineIndex++;
-         const Xm = mm.currentLine;
-         if (Xm.indexOf("#") >= 0) {
-           const am = Am.exec(Xm);
-           if (am && am.length) {
-             switch (am[0]) {
-               case "#ifdef": {
-                 const am = new Om;
-                 xm.children.push(am);
-                 const nm = Tm(Xm, 6);
-                 am.children.push(nm), rm(mm, am, nm, Qm);
-                 break
- ... (18 more removed lines; see GitHub link above)
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
+       }
+     };
+     let XH;
+     const dH = () => HH().toString(),
+       HH = () => (XH || (XH = new aH)).generate();
+     let sH = "";
+     const hH = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let DH = null;
+     const vH = {
+       _is_supported() {
+         if (!Pa(DH)) return DH;
+         if (DH = !1, Ua) try {
+           const UU = `__ph_cookie_support_${dH()}`;
+           vH._set(UU, "xyz"), DH = '"xyz"' === UH(UU), vH._remove(UU)
+ ... (44 more added lines; see GitHub link above)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3308` → after: `L2638-L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2638-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2638-L2642) · [Before (L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3308)

```diff
-             continue
+             return ""
+           }(Ua.location.hostname, EU);
+           if (aU) {
+             const UU = new Date;
+             UU.setTime(UU.getTime() + 864e5 * aU), XU = "; expires=" + UU.toUTCString()
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3311-L3314` → after: `L2650-L2655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2650-L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2650-L2655) · [Before (L3311-L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3311-L3314)

```diff
-         const nm = new am;
-         if (nm.line = Xm, xm.children.push(nm), "#" === Xm[0] && "d" === Xm[1]) {
-           const mm = Xm.replace(";", "").split(" ");
-           nm.additionalDefineKey = mm[1], 3 === mm.length && (nm.additionalDefineValue = mm[2])
+       },
+       _remove(UU, pU) {
+         if ((null == Ua ? void 0 : Ua.cookie) && (!pU || !Pa(UH(UU)))) try {
+           vH._set(UU, "", -1, pU)
+         } catch (UU) {
+           return
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3317-L3356` → after: `L2658-L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2658-L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2658-L2669) · [Before (L3317-L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3317-L3356)

```diff
-       return !1
-     }
- 
-     function sm(mm, xm, Qm, Om) {
-       const nm = new am,
-         gm = new Xm;
-       return gm.lineIndex = -1, gm.lines = mm.split("\n"), dm(gm, nm, Om), nm.process(xm, Qm, Om)
-     }
- 
-     function Gm(mm, xm) {
-       const Qm = mm.defines,
-         am = {};
-       for (const Xm of Qm) {
-         const mm = Xm.replace("#define", "").replace(";", "").trim().split(" ");
-         am[mm[0]] = mm.length > 1 ? mm[1] : ""
-       }
- ... (24 more removed lines; see GitHub link above)
+     };
+     let AH = null;
+     const nH = {
+         _is_supported() {
+           if (!Pa(AH)) return AH;
+           let UU = !0;
+           if (la(mp)) UU = !1;
+           else try {
+             const pU = "__mplssupport__";
+             nH._set(pU, "xyz"), '"xyz"' !== nH._get(pU) && (UU = !1), nH._remove(pU)
+           } catch (cU) {
+             UU = !1
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3358-L3367` → after: `L2671-L2680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2671-L2680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2671-L2680) · [Before (L3358-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3358-L3367)

```diff
-           if (gm[4]) {
-             const mm = gm[5];
-             if (-1 !== mm.indexOf("..")) {
-               const am = mm.split(".."),
-                 Xm = parseInt(am[0]);
-               let Om = parseInt(am[1]),
-                 nm = Qm.slice(0);
-               Qm = "", isNaN(Om) && (Om = xm.indexParameters[am[1]]);
-               for (let mm = Xm; mm < Om; mm++) xm.supportsUniformBuffers || (nm = nm.replace(Pm, ((mm, xm) => xm + "{X}"))), Qm += nm.replace(tm, mm.toString()) + "\n"
-             } else xm.supportsUniformBuffers || (Qm = Qm.replace(Pm, ((mm, xm) => xm + "{X}"))), Qm = Qm.replace(tm, mm)
+           return UU || Sd.error("localStorage unsupported; falling back to cookie store"), AH = UU, UU
+         },
+         _error(UU) {
+           Sd.error("localStorage error: " + UU)
+         },
+         _get(UU) {
+           try {
+             return null == mp ? void 0 : mp.localStorage.getItem(UU)
+           } catch (UU) {
+             nH._error(UU)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3369-L3373` → after: `L2682-L2702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2682-L2702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2682-L2702) · [Before (L3369-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3369-L3373)

```diff
-           const am = [];
-           for (const mm of Xm) {
-             const xm = mm.split(gm[0]);
-             for (let mm = 0; mm < xm.length - 1; mm++) am.push(xm[mm]), am.push(Qm);
-             am.push(xm[xm.length - 1])
+           return null
+         },
+         _parse(UU) {
+           try {
+             return JSON.parse(nH._get(UU)) || {}
+           } catch (UU) {}
+           return null
+         },
+         _set(UU, pU) {
+           try {
+             return null == mp || mp.localStorage.setItem(UU, JSON.stringify(pU)), !0
+           } catch (UU) {
+             nH._error(UU)
+           }
+           return !1
+         },
+ ... (5 more added lines; see GitHub link above)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3377-L3381` → after: `L2705-L2771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2705-L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2705-L2771) · [Before (L3377-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3377-L3381)

```diff
-       }
-       Jm.length = 0;
-       const nm = Xm.join("");
-       Om ? fm(nm.toString(), xm, Qm) : Qm(nm)
-     }
+       },
+       MH = [KU, HU, nU, sU, CU, vU, DU, hU, VU],
+       KH = [lU, qU, wU, OU, lp, qp, ZU, Cp],
+       VH = UU => UU + "_cpm",
+       bH = ["__proto__", "constructor", "prototype"],
+       CH = UU => {
+         if (!Wa(UU)) return {};
+         const pU = {};
+         return Object.keys(UU).forEach((aU => {
+           -1 === bH.indexOf(aU) && (pU[aU] = UU[aU])
+         })), pU
+       },
+       rH = function(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         const aU = {};
+         return [...KH, ...pU].forEach((pU => {
+ ... (51 more added lines; see GitHub link above)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3383-L3384` → after: `L2773-L2814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2773-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2773-L2814) · [Before (L3383-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3383-L3384)

```diff
-       loadFile: (mm, xm, Qm, am, Xm, Om) => {
-         throw (0, em.j)("FileTools")
+       _is_supported() {
+         if (!Pa(FH)) return FH;
+         if (FH = !0, la(mp)) FH = !1;
+         else try {
+           const UU = "__support__";
+           PH._set(UU, "xyz"), '"xyz"' !== PH._get(UU) && (FH = !1), PH._remove(UU)
+         } catch (EU) {
+           FH = !1
+         }
+         return FH
+       },
+       _error(UU) {
+         Sd.error("sessionStorage error: ", UU)
+       },
+       _get(UU) {
+         try {
+ ... (26 more added lines; see GitHub link above)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3386-L3394` → after: `L2816-L2819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2816-L2819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2816-L2819) · [Before (L3386-L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3386-L3394)

```diff
-     }
-   },
-   43844: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => am
-     });
-     class am {
-       get underlyingResource() {
-         return this._webGLTexture
+     };
+     var IH = class {
+       constructor(UU) {
+         this._instance = UU
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3396-L3400` → after: `L2821-L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2821-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2821-L2822) · [Before (L3396-L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3396-L3400)

```diff
-       constructor() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           xm = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = xm, !mm && (mm = xm.createTexture(), !mm)) throw new Error("Unable to create webGL texture");
-         this.set(mm)
+       get _config() {
+         return this._instance.config
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3402-L3404` → after: `L2824-L2825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2824-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2824-L2825) · [Before (L3402-L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3402-L3404)

```diff
-       setUsage() {}
-       set(mm) {
-         this._webGLTexture = mm
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3406-L3407` → after: `L2827-L2828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2827-L2828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2827-L2828) · [Before (L3406-L3407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3406-L3407)

```diff
-       reset() {
-         this._webGLTexture = null, this._MSAARenderBuffers = null
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3409-L3410` → after: `L2830-L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2830-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2830-L2831) · [Before (L3409-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3409-L3410)

```diff
-       addMSAARenderBuffer(mm) {
-         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(mm)
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3412-L3416` → after: `L2833-L2834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2833-L2834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2833-L2834) · [Before (L3412-L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3412-L3416)

```diff
-       releaseMSAARenderBuffers() {
-         if (this._MSAARenderBuffers) {
-           for (const mm of this._MSAARenderBuffers) this._context.deleteRenderbuffer(mm);
-           this._MSAARenderBuffers = null
-         }
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3418-L3420` → after: `L2836-L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2836-L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2836-L2837) · [Before (L3418-L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3418-L3420)

```diff
-       getMSAARenderBuffer() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._MSAARenderBuffers?.[mm] ?? null
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3422-L3423` → after: `L2839-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2839-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2839-L2881) · [Before (L3422-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3422-L3423)

```diff
-       release() {
-         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
+       optInOut(UU) {
+         this.ZpU._set(this._storageKey, UU ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
+       }
+       reset() {
+         this.ZpU._remove(this._storageKey, this._config.cross_subdomain_cookie)
+       }
+       get _storageKey() {
+         const {
+           token: UU,
+           opt_out_capturing_cookie_prefix: pU,
+           consent_persistence_name: aU
+         } = this._instance.config;
+         return aU || (pU ? pU + UU : "__ph_opt_in_out_" + UU)
+       }
+       get _storedConsent() {
+         const UU = this.ZpU._get(this._storageKey);
+ ... (27 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3426-L3436` → after: `L2884-L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2884-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2884-L2892) · [Before (L3426-L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3426-L3436)

```diff
-   },
-   43782: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Xm,
-       e: () => Om,
-       h: () => gm,
-       j: () => nm,
-       k: () => Ym
-     });
-     var am = Qm(43785);
-     const Xm = {};
+ 
+     function xH(UU) {
+       var pU;
+       return UU instanceof Element && ("__POSTHOG_TOOLBAR__" === UU.id || !!(null === (pU = UU.closest) || void 0 === pU ? void 0 : pU.call(UU, ".toolbar-global-fade-container")))
+     }
+ 
+     function zH(UU) {
+       return !!UU && 1 === UU.nodeType
+     }
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3439` → after: `L2895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2895) · [Before (L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3439)

```diff
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (xm ? xm + "\n" : "") + mm
+       return !!UU && !!UU.tagName && UU.tagName.toLowerCase() === pU.toLowerCase()
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3442-L3445` → after: `L2898-L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2898-L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2898-L2899) · [Before (L3442-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3442-L3445)

```diff
-     function nm(mm, xm, Qm, Om, nm, gm, Ym) {
-       const cm = Ym || Xm.loadFile;
-       if (!cm) throw (0, am.j)("FileTools");
-       return cm(mm, xm, Qm, Om, nm, gm)
+     function uH(UU) {
+       return !!UU && 3 === UU.nodeType
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3448-L3453` → after: `L2902-L2907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2902-L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2902-L2907) · [Before (L3448-L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3448-L3453)

```diff
-     function gm(mm, xm, Qm, am) {
-       if (mm) return xm ? mm.IS_NDC_HALF_ZRANGE = "" : delete mm.IS_NDC_HALF_ZRANGE, Qm ? mm.USE_REVERSE_DEPTHBUFFER = "" : delete mm.USE_REVERSE_DEPTHBUFFER, void(am ? mm.USE_EXACT_SRGB_CONVERSIONS = "" : delete mm.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let mm = "";
-         return xm && (mm += "#define IS_NDC_HALF_ZRANGE"), Qm && (mm && (mm += "\n"), mm += "#define USE_REVERSE_DEPTHBUFFER"), am && (mm && (mm += "\n"), mm += "#define USE_EXACT_SRGB_CONVERSIONS"), mm
-       }
+     function YH(UU) {
+       return !!UU && 11 === UU.nodeType && zH(UU.host)
+     }
+ 
+     function NH(UU) {
+       return UU ? Ma(UU).split(/\s+/) : []
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3457-L3499` → after: `L2911-L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2911-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2911-L2916) · [Before (L3457-L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3457-L3499)

```diff
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         am = arguments.length > 3 ? arguments[3] : void 0;
-       switch (mm) {
-         case 3: {
-           const mm = new Int8Array(xm);
-           return am && mm.set(new Int8Array(am)), mm
-         }
-         case 0: {
-           const mm = new Uint8Array(xm);
-           return am && mm.set(new Uint8Array(am)), mm
-         }
-         case 4: {
-           const mm = "number" !== typeof xm ? new Int16Array(xm) : new Int16Array(Qm ? xm / 2 : xm);
-           return am && mm.set(new Int16Array(am)), mm
-         }
-         case 5:
- ... (27 more removed lines; see GitHub link above)
+       const aU = function(UU) {
+         var pU;
+         const aU = null == mp || null === (pU = mp.location) || void 0 === pU ? void 0 : pU.href;
+         return la(aU) ? void 0 : ZH(UU, aU)
+       }(pU);
+       return !!(aU && UU && UU.some((UU => aU.match(UU))))
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3501-L3572` → after: `L2918-L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2918-L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2918-L2929) · [Before (L3501-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3501-L3572)

```diff
-   },
-   43796: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Pm
-     });
-     var am = Qm(43736),
-       Xm = Qm(43753),
-       Om = Qm(43742),
-       nm = Qm(43756),
-       gm = Qm(43803),
-       Ym = Qm(43812);
-     class cm {
-       constructor() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, mm && this.reset()
-       }
- ... (56 more removed lines; see GitHub link above)
+ 
+     function GH(UU) {
+       let pU = "";
+       switch (typeof UU.className) {
+         case "string":
+           pU = UU.className;
+           break;
+         case "object":
+           pU = (UU.className && "baseVal" in UU.className ? UU.className.baseVal : null) || UU.getAttribute("class") || "";
+           break;
+         default:
+           pU = ""
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3575-L3662` → after: `L2933-L2935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2933-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2933-L2935) · [Before (L3575-L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3575-L3662)

```diff
-     class Km {
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(mm) {
-         this._func !== mm && (this._func = mm, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(mm) {
-         this._backFunc !== mm && (this._backFunc = mm, this._isStencilFuncDirty = !0)
-       }
- ... (72 more removed lines; see GitHub link above)
+ 
+     function SH(UU) {
+       return Ia(UU) ? null : Ma(UU).split(/(\s+)/).filter((UU => Vs(UU))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3664-L3738` → after: `L2937-L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2937-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2937-L2957) · [Before (L3664-L3738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3664-L3738)

```diff
-     class ym {
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = ym.ALWAYS, this.opStencilFail = ym.KEEP, this.opDepthFail = ym.KEEP, this.opStencilDepthPass = ym.REPLACE, this.backFunc = ym.ALWAYS, this.backOpStencilFail = ym.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(mm) {
-         this.func = mm
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
- ... (59 more removed lines; see GitHub link above)
+ 
+     function iH(UU) {
+       let pU = "";
+       return Hs(UU) && !ss(UU) && UU.childNodes && UU.childNodes.length && Qd(UU.childNodes, (function(UU) {
+         var aU;
+         uH(UU) && UU.textContent && (pU += null !== (aU = SH(UU.textContent)) && void 0 !== aU ? aU : "")
+       })), Ma(pU)
+     }
+ 
+     function jH(UU) {
+       var pU;
+       return la(UU.target) ? UU.srcElement || null : (null === (pU = UU.target) || void 0 === pU ? void 0 : pU.shadowRoot) ? UU.composedPath()[0] || null : UU.target || null
+     }
+     const eH = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function QH(UU, pU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3740-L3741` → after: `L2959-L2992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2959-L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2959-L2992) · [Before (L3740-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3740-L3741)

```diff
-       set stencilTest(mm) {
-         this.enabled = mm
+     }
+ 
+     function tH(UU, pU) {
+       if (la(pU)) return !0;
+       for (const aU of UU)
+         if (pU.some((UU => QH(aU, UU)))) return !0;
+       return !1
+     }
+ 
+     function JH(UU) {
+       const pU = UU.parentNode;
+       return !(!pU || !zH(pU)) && pU
+     }
+     const yH = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
+       kH = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
+       oH = [...kH, "+", "-", "\u2212", "\u2013"],
+ ... (18 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3744-L3749` → after: `L2995-L2996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2995-L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2995-L2996) · [Before (L3744-L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3744-L3749)

```diff
-     ym.ALWAYS = 519, ym.KEEP = 7680, ym.REPLACE = 7681;
-     var em = Qm(43820),
-       Fm = Qm(43785),
-       bm = Qm(43734),
-       Vm = Qm(43769),
-       Dm = Qm(43782);
+     const as = [".ph-no-rageclick", ".ph-no-capture"],
+       Es = ["", "text", "search", "email", "password", "url", "tel", "number"];
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3752-L3754` → after: `L2999-L3017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L2999-L3017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L2999-L3017) · [Before (L3752-L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3752-L3754)

```diff
-       if (xm) {
-         const {
-           requestAnimationFrame: Qm
+       if (!mp || Xs(UU)) return !1;
+       let aU, EU, cU;
+       var XU, dU;
+       if (za(pU) ? (aU = !!pU && as, EU = void 0, cU = !1) : (aU = null !== (XU = null == pU ? void 0 : pU.css_selector_ignorelist) && void 0 !== XU ? XU : as, EU = null == pU ? void 0 : pU.content_ignorelist, cU = null !== (dU = null == pU ? void 0 : pU.ignore_text_selection) && … [truncated]
+       if (cU && function(UU) {
+           return !(!UU || !zH(UU)) && (!!BH(UU, "textarea") || (BH(UU, "input") ? na(Es, (UU.getAttribute("type") || "").toLowerCase()) : function(UU) {
+             var pU;
+             if (UU.isContentEditable) return !0;
+             const aU = null === (pU = UU.getAttribute) || void 0 === pU ? void 0 : pU.call(UU, "contenteditable");
+             return "true" === aU || "" === aU
+           }(UU)))
+         }(UU)) return !1;
+       const {
+         targetElementList: HU
+       } = ds(UU, !1);
+       return !(EU && function(UU, pU) {
+ ... (3 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3756-L3764` → after: `L3019-L3039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3019-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3019-L3039) · [Before (L3756-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3756-L3764)

```diff
-         if ("function" === typeof Qm) return Qm(mm)
-       }
-       if ((0, Vm.m)()) {
-         const {
-           requestAnimationFrame: Qm
-         } = xm || window;
-         if ("function" === typeof Qm) return Qm(mm)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(mm);
-       return setTimeout(mm, 16)
+         if (!0 === UU) aU = kH;
+         else {
+           if (!Ta(UU)) return !1;
+           if (UU.length > gH) return Sd.error(`[PostHog] content_ignorelist array cannot exceed ${gH} items. Use css_selector_ignorelist for more complex matching.`), !1;
+           aU = UU.map((UU => UU.toLowerCase()))
+         }
+         return aU.some((UU => OH(EU, UU) || OH(cU, UU)))
+       }(EU, function(UU, pU) {
+         for (const aU of pU)
+           if (Us(aU)) return ps(aU);
+         for (const aU of pU) {
+           try {
+             if ("pointer" !== (null == mp ? void 0 : mp.getComputedStyle(aU).getPropertyValue("cursor"))) break
+           } catch (UU) {
+             break
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3766-L3813` → after: `L3041-L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3041-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3041-L3062) · [Before (L3766-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3766-L3813)

```diff
-     class Pm {
-       get frameId() {
-         return this._frameId
-       }
-       get isWebGPU() {
-         return this._isWebGPU
-       }
-       _getShaderProcessor(mm) {
-         return this._shaderProcessor
-       }
-       _resetAlphaMode() {
-         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
-       }
-       get shaderPlatformName() {
-         return this._shaderPlatformName
-       }
- ... (32 more removed lines; see GitHub link above)
+     const Xs = UU => !UU || BH(UU, "html") || !zH(UU),
+       ds = (UU, pU) => {
+         if (!mp || Xs(UU)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
+         let aU = !1;
+         const EU = [UU];
+         let cU = UU;
+         for (; cU.parentNode && !BH(cU, "body");) {
+           if (YH(cU.parentNode)) {
+             EU.push(cU.parentNode.host), cU = cU.parentNode.host;
+             continue
+           }
+           const XU = JH(cU);
+           if (!XU) break;
+ ... (6 more added lines; see GitHub link above)
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3815-L3827` → after: `L3064-L3066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3064-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3064-L3066) · [Before (L3815-L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3815-L3827)

```diff
-       }
-       _rebuildInternalTextures() {
-         const mm = this._internalTexturesCache.slice();
-         for (const xm of mm) xm._rebuild()
-       }
-       _rebuildRenderTargetWrappers() {
-         const mm = this._renderTargetWrapperCache.slice();
-         for (const xm of mm) xm.textures?.some((mm => 15 === mm.source)) || xm._rebuild()
-       }
-       _rebuildEffects() {
-         for (const mm in this._compiledEffects) {
-           const xm = this._compiledEffects[mm];
-           xm._pipelineContext = null, xm._prepareEffect()
+         return {
+           parentIsUsefulElement: aU,
+           targetElementList: EU
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3829-L3862` → after: `L3068-L3084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3068-L3084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3068-L3084) · [Before (L3829-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3829-L3862)

```diff
-         Xm.b.ResetCache()
-       }
-       _rebuildGraphicsResources() {
-         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
-       }
-       _flagContextRestored() {
-         nm.c.Warn(this.name + " context successfully restored."), this.onContextRestoredObservable.notifyObservers(this), this._contextWasLost = !1
-       }
-       _restoreEngineAfterContextLost(mm) {
-         setTimeout((() => {
-           this._clearEmptyResources();
-           const xm = this._depthCullingState.depthTest,
-             Qm = this._depthCullingState.depthFunc,
-             am = this._depthCullingState.depthMask,
-             Xm = this._stencilState.stencilTest;
-           mm(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = xm, this._depthCullingState.depthFunc = Qm, this._depthCullingState.depthMask = am, this._stencilState.stencilTest = Xm, this._flagContextRestored()
- ... (18 more removed lines; see GitHub link above)
+       };
+ 
+     function Hs(UU) {
+       const pU = new Set;
+       let aU = 0;
+       for (let XU = UU; XU.parentNode && !BH(XU, "body"); XU = XU.parentNode) {
+         if (aU++ >= 1e3 || pU.has(XU)) return !1;
+         pU.add(XU);
+         const UU = GH(XU);
+         if (na(UU, "ph-sensitive") || na(UU, "ph-no-capture")) return !1
+       }
+       if (na(GH(UU), "ph-include")) return !0;
+       const EU = UU.type || "";
+       if (Ra(EU)) switch (EU.toLowerCase()) {
+         case "hidden":
+         case "password":
+ ... (1 more added lines; see GitHub link above)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3864-L3865` → after: `L3086-L3105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3086-L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3086-L3105) · [Before (L3864-L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3864-L3865)

```diff
-       get emptyTexture3D() {
-         return this._emptyTexture3D || (this._emptyTexture3D = this.createRawTexture3D(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture3D
+       const cU = UU.name || UU.id || "";
+       return !Ra(cU) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(cU.replace(/[^a-zA-Z0-9]/g, ""))
+     }
+ 
+     function ss(UU) {
+       return !!(BH(UU, "input") && !["button", "checkbox", "submit", "reset"].includes(UU.type) || BH(UU, "select") || BH(UU, "textarea") || "true" === UU.getAttribute("contenteditable"))
+     }
+     const hs = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       Ds = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       vs = [16, 15, 14, 13],
+       As = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       ns = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       Ms = /[0-9A-Za-z_]/;
+ 
+     function Ks(UU) {
+       let pU = 0,
+ ... (4 more added lines; see GitHub link above)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3867-L3868` → after: `L3107-L3139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3107-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3107-L3139) · [Before (L3867-L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3867-L3868)

```diff
-       get emptyTexture2DArray() {
-         return this._emptyTexture2DArray || (this._emptyTexture2DArray = this.createRawTexture2DArray(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture2DArray
+       return pU % 10 == 0
+     }
+ 
+     function Vs(UU) {
+       let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (Ia(UU)) return !1;
+       if (Ra(UU)) {
+         if (UU = Ma(UU), pU ? hs.test((UU || "").replace(/[- ]/g, "")) : function(UU) {
+             let pU;
+             for (Ds.lastIndex = 0; pU = Ds.exec(UU);) {
+               const UU = pU[2];
+               if (!UU) continue;
+               const aU = UU.replace(/[- ]/g, "");
+               for (let pU = 0; aU.length > pU; pU++)
+                 for (const UU of vs) {
+                   const EU = pU + UU;
+ ... (17 more added lines; see GitHub link above)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3870-L3874` → after: `L3141-L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3141-L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3141-L3157) · [Before (L3870-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3870-L3874)

```diff
-       get emptyCubeTexture() {
-         if (!this._emptyCubeTexture) {
-           const mm = new Uint8Array(4),
-             xm = [mm, mm, mm, mm, mm, mm];
-           this._emptyCubeTexture = this.createRawCubeTexture(xm, 1, 5, 0, !1, !1, 1)
+       return !0
+     }
+ 
+     function bs(UU) {
+       let pU = iH(UU);
+       return pU = `${pU} ${Cs(UU)}`.trim(), Vs(pU) ? pU : ""
+     }
+ 
+     function Cs(UU) {
+       let pU = "";
+       return UU && UU.childNodes && UU.childNodes.length && Qd(UU.childNodes, (function(UU) {
+         var aU;
+         if (UU && "span" === (null === (aU = UU.tagName) || void 0 === aU ? void 0 : aU.toLowerCase())) try {
+           const aU = iH(UU);
+           pU = `${pU} ${aU}`.trim(), UU.childNodes && UU.childNodes.length && (pU = `${pU} ${Cs(UU)}`.trim())
+         } catch (UU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3876` → after: `L3159-L3180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3159-L3180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3159-L3180) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3876)

```diff
-         return this._emptyCubeTexture
+       })), pU
+     }
+ 
+     function rs(UU) {
+       return UU.replace(/"|\\"/g, '\\"')
+     }
+ 
+     function Ts(UU) {
+       const pU = UU.attr__class;
+       if (pU) return Ta(pU) ? pU : NH(pU)
+     }
+     const fs = jd("[Dead Clicks]"),
+       Ws = () => !0,
+       qs = UU => {
+         var pU;
+         const aU = !!(null === (pU = UU.instance.persistence) || void 0 === pU ? void 0 : pU.get_property(iU)),
+ ... (6 more added lines; see GitHub link above)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3878-L3879` → after: `L3182-L3201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3182-L3201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3182-L3201) · [Before (L3878-L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3878-L3879)

```diff
-       set framebufferDimensionsObject(mm) {
-         this._framebufferDimensionsObject = mm
+       constructor(UU, pU, aU) {
+         this.instance = UU, this.isEnabled = pU, this.onCapture = aU, this.startIfEnabledOrStop()
+       }
+       onRemoteConfig(UU) {
+         if (!UU.ok) return;
+         const pU = UU.config;
+         "captureDeadClicks" in pU && (this.instance.persistence && this.instance.persistence.register({
+           [iU]: pU.captureDeadClicks
+         }), this.startIfEnabledOrStop())
+       }
+       startIfEnabledOrStop() {
+         this.isEnabled(this) ? this._loadScript((() => {
+           this._start()
+         })) : this.stop()
+       }
+       _loadScript(UU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3881-L3882` → after: `L3203-L3210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3203-L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3203-L3210) · [Before (L3881-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3881-L3882)

```diff
-       get activeRenderLoops() {
-         return this._activeRenderLoops
+       _start() {
+         var UU;
+         if (Ua) {
+           if (!this._lazyLoadedDeadClicksAutocapture && (null === (UU = sa.__PosthogExtensions__) || void 0 === UU ? void 0 : UU.initDeadClicksAutocapture)) {
+             const UU = Wa(this.instance.config.capture_dead_clicks) ? rc({}, this.instance.config.capture_dead_clicks) : {};
+             UU.__onCapture = this.onCapture, this.onCapture && (UU.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = sa.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, UU), this._lazyLoadedDeadClicksAutocapture.start(Ua), fs.info("starting...")
+           }
+         } else fs.error("`document` not found. Cannot start.")
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3884-L3887` → after: `L3212-L3213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3212-L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3212-L3213) · [Before (L3884-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3884-L3887)

```diff
-       stopRenderLoop(mm) {
-         if (!mm) return this._activeRenderLoops.length = 0, void this._cancelFrame();
-         const xm = this._activeRenderLoops.indexOf(mm);
-         xm >= 0 && (this._activeRenderLoops.splice(xm, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       stop() {
+         this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, fs.info("stopping..."))
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3889-L3896` → after: `L3215-L3340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3215-L3340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3215-L3340) · [Before (L3889-L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3889-L3896)

```diff
-       _cancelFrame() {
-         if (this.customAnimationFrameRequester) {
-           if (0 !== this._frameHandler) {
-             this._frameHandler = 0;
-             const {
-               cancelAnimationFrame: mm
-             } = this.customAnimationFrameRequester;
-             mm && mm(this.customAnimationFrameRequester.Gxm), delete this.customAnimationFrameRequester.Gxm
+     };
+     const Rs = jd("[SegmentIntegration]");
+ 
+     function Fs(UU, pU) {
+       let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const EU = UU.config.segment;
+       if (!EU) return pU();
+       const {
+         analytics: cU,
+         filterProperties: XU
+       } = (UU => fa(UU.register))(dU = EU) ? {
+         analytics: dU
+       } : dU;
+       var dU;
+       ! function(UU, pU, aU, EU) {
+         const cU = pU => {
+ ... (110 more added lines; see GitHub link above)
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3908-L3929` → after: `L3343-L3355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3343-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3343-L3355) · [Before (L3908-L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3908-L3929)

```diff
-       }
-       beginFrame() {
-         this.onBeginFrameObservable.notifyObservers(this)
-       }
-       endFrame() {
-         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
-       }
-       get maxFPS() {
-         return this._maxFPS
-       }
-       set maxFPS(mm) {
-         this._maxFPS = mm, void 0 !== mm && (this._minFrameTime = mm <= 0 ? Number.MAX_VALUE : 1e3 / mm)
-       }
-       _isOverFrameTime(mm) {
-         if (!mm || void 0 === this._maxFPS) return !1;
-         const xm = mm - this._lastFrameTime;
- ... (6 more removed lines; see GitHub link above)
+       },
+       xs = class {
+         constructor(UU) {
+           this._onSessionIdChange = (UU, pU, aU) => {
+             aU && (aU.noSessionId || aU.activityTimeout || aU.sessionPastMaximumLength || aU.crossTabAdoption) && (Sd.info("[PageViewManager] Session rotated, clearing pageview state", {
+               sessionId: UU,
+               changeReason: aU
+             }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
+           }, this._instance = UU, this._setupSessionRotationHandler()
+         }
+         _setupSessionRotationHandler() {
+           var UU;
+           this._unsubscribeSessionId = null === (UU = this._instance.sessionManager) || void 0 === UU ? void 0 : UU.onSessionId(this._onSessionIdChange)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3931-L3937` → after: `L3357-L3359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3357-L3359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3357-L3359) · [Before (L3931-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3931-L3937)

```diff
-       }
-       _renderLoop(mm) {
-         this._processFrame(mm), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
-       }
-       _renderFrame() {
-         for (let mm = 0; mm < this._activeRenderLoops.length; mm++) {
-           (0, this._activeRenderLoops[mm])()
+         destroy() {
+           var UU;
+           null === (UU = this._unsubscribeSessionId) || void 0 === UU || UU.call(this), this._unsubscribeSessionId = void 0
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L3939-L4048` → after: `L3361-L3383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3361-L3383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3361-L3383) · [Before (L3939-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L3939-L4048)

```diff
-       }
-       _renderViews() {
-         return !1
-       }
-       _queueNewFrame(mm, xm) {
-         return um(mm, xm)
-       }
-       _queueNewFrameForRenderLoop() {
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.Gxm = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
-       }
-       runRenderLoop(mm) {
-         -1 === this._activeRenderLoops.indexOf(mm) && (this._activeRenderLoops.push(mm), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
-       }
-       getDepthBuffer() {
-         return this._depthCullingState.depthTest
-       }
- ... (94 more removed lines; see GitHub link above)
+         doPageView(UU, pU) {
+           var aU;
+           const EU = this._previousPageViewProperties(UU, pU);
+           return this._currentPageview = {
+             pathname: null !== (aU = null == mp ? void 0 : mp.location.pathname) && void 0 !== aU ? aU : "",
+             pageViewId: pU,
+             timestamp: UU
+           }, this._instance.scrollManager.resetContext(), EU
+         }
+         doPageLeave(UU) {
+           var pU;
+           return this._previousPageViewProperties(UU, null === (pU = this._currentPageview) || void 0 === pU ? void 0 : pU.pageViewId)
+         }
+         doEvent() {
+           var UU;
+           return {
+ ... (7 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4050-L4070` → after: `L3385-L3387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3385-L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3385-L3387) · [Before (L4050-L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4050-L4070)

```diff
-           if (ym) {
-             const mm = async mm => {
-               try {
-                 await xm(mm)
-               } catch (Qm) {
-                 sm("Failed to parse texture data", Qm)
-               }
-             };
-             ym instanceof ArrayBuffer ? mm(new Uint8Array(ym)) : ArrayBuffer.isView(ym) ? mm(ym) : Ym && Ym("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
-           } else this._loadFile(mm, (async mm => {
-             try {
-               await xm(new Uint8Array(mm))
-             } catch (Qm) {
-               sm("Failed to parse texture data", Qm)
-             }
-           }), void 0, am ? am.offlineProvider : void 0, !0, ((mm, xm) => {
- ... (5 more removed lines; see GitHub link above)
+           let EU = {
+             $pageview_id: pU,
+             $prev_pageview_id: aU.pageViewId
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4072-L4076` → after: `L3389-L3417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3389-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3389-L3417) · [Before (L4072-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4072-L4076)

```diff
-           !Jm || Zm ? ym && ("string" === typeof ym.decoding || ym.close) ? Qm(ym) : Pm._FileToolsLoadImage(mm || "", Qm, sm, am ? am.offlineProvider : null, Dm, km.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : "string" === typeof ym || ym instanceof ArrayBuffer || ArrayBuffer.isView(ym) || ym instanceof Blob ? Pm._FileToolsLoadImage(ym, Qm, sm, am ? am.offlineProvider : null, Dm, km.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : ym && Qm(ym)
+           const cU = this._instance.scrollManager.getContext();
+           if (cU && !this._instance.config.disable_scroll_properties) {
+             let {
+               maxScrollHeight: UU,
+               lastScrollY: pU,
+               maxScrollY: aU,
+               maxContentHeight: XU,
+               lastContentY: dU,
+               maxContentY: HU
+             } = cU;
+             if (!(la(UU) || la(pU) || la(aU) || la(XU) || la(dU) || la(HU))) {
+               UU = Math.ceil(UU), pU = Math.ceil(pU), aU = Math.ceil(aU), XU = Math.ceil(XU), dU = Math.ceil(dU), HU = Math.ceil(HU);
+               const cU = UU > 1 ? oa(pU / UU, 0, 1, Sd) : 1,
+                 sU = UU > 1 ? oa(aU / UU, 0, 1, Sd) : 1,
+                 hU = XU > 1 ? oa(dU / XU, 0, 1, Sd) : 1,
+                 DU = XU > 1 ? oa(HU / XU, 0, 1, Sd) : 1;
+ ... (13 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4078-L4115` → after: `L3419-L3689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3419-L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3419-L3689) · [Before (L4078-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4078-L4115)

```diff
-         return km
-       }
-       _rebuildBuffers() {
-         for (const mm of this._uniformBuffers) mm._rebuildAfterContextLost()
-       }
-       get _shouldUseHighPrecisionShader() {
-         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
-       }
-       getHostDocument() {
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Vm.h)() ? document : null
-       }
-       getLoadedTexturesCache() {
-         return this._internalTexturesCache
-       }
-       clearInternalTexturesCache() {
-         this._internalTexturesCache.length = 0
- ... (22 more removed lines; see GitHub link above)
+       };
+     const zs = ["flags", "surveys"],
+       Bs = {
+         [WU]: {
+           exposure: "hidden"
+         },
+         [FU]: {
+           exposure: "hidden"
+         },
+         [PU]: {
+           exposure: "hidden"
+         },
+         [BU]: {
+           exposure: "hidden"
+         },
+         [ZU]: {
+ ... (255 more added lines; see GitHub link above)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4117-L4118` → after: `L3691-L3803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3691-L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3691-L3803) · [Before (L4117-L4118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4117-L4118)

```diff
-       getAudioContext() {
-         return this._audioContext
+     }
+     const Ls = () => {
+         try {
+           return "u" > typeof window && !1 !== window.navigator.onLine
+         } catch (EU) {
+           return !1
+         }
+       },
+       Gs = (UU, pU) => UU >= pU && Ls(),
+       Ss = (UU, pU, aU, EU) => {
+         if (0 === UU) {
+           if (Ls()) {
+             const UU = pU + 1;
+             return UU === aU && EU(), UU
+           }
+           return pU
+ ... (97 more added lines; see GitHub link above)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4120-L4121` → after: `L3805-L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3805-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3805-L3829) · [Before (L4120-L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4120-L4121)

```diff
-       getAudioDestination() {
-         return this._audioDestination
+       return EU
+     }
+ 
+     function ah() {
+       return navigator.language || navigator.userLanguage
+     }
+ 
+     function Eh() {
+       const UU = ah();
+       return "string" == typeof UU ? UU.split("-")[0] : void 0
+     }
+     const ch = "$direct";
+ 
+     function Xh() {
+       return (null == Ua ? void 0 : Ua.referrer) || ch
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4123-L4124` → after: `L3831-L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3831-L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3831-L3848) · [Before (L4123-L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4123-L4124)

```diff
-       setHardwareScalingLevel(mm) {
-         this._hardwareScalingLevel = mm, this.resize()
+     }
+ 
+     function Hh(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       var aU;
+       const {
+         r: EU,
+         u: cU
+       } = UU, XU = pU ? vc(cU) : cU, dU = {
+         $referrer: EU,
+         $referring_domain: null == EU ? void 0 : EU == ch ? ch : null === (aU = Qs(EU)) || void 0 === aU ? void 0 : aU.host
+       };
+       if (XU) {
+         dU.$current_url = XU;
+         const UU = Qs(XU);
+         dU.$host = null == UU ? void 0 : UU.host, dU.$pathname = null == UU ? void 0 : UU.pathname;
+ ... (2 more added lines; see GitHub link above)
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4126-L4127` → after: `L3850-L3852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3850-L3852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3850-L3852) · [Before (L4126-L4127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4126-L4127)

```diff
-       getHardwareScalingLevel() {
-         return this._hardwareScalingLevel
+       if (EU) {
+         const UU = ph(EU);
+         td(dU, UU)
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4129-L4130` → after: `L3854-L3861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3854-L3861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3854-L3861) · [Before (L4129-L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4129-L4130)

```diff
-       get doNotHandleContextLost() {
-         return this._doNotHandleContextLost
+       return dU
+     }
+ 
+     function sh() {
+       try {
+         return (new Date).getTimezoneOffset()
+       } catch (EU) {
+         return
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4132-L4133` → after: `L3863-L3935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3863-L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3863-L3935) · [Before (L4132-L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4132-L4133)

```diff
-       set doNotHandleContextLost(mm) {
-         this._doNotHandleContextLost = mm
+     }
+     const hh = {
+         flags: DU,
+         surveys: Hp
+       },
+       Dh = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
+       vh = UU => `${UU}_cookie_identity_change_pending`,
+       Ah = UU => {
+         let pU = "",
+           aU = 0;
+         for (const EU of UU) {
+           const UU = encodeURIComponent(JSON.stringify(EU).slice(1, -1)).length;
+           if (aU + UU > 1e3) break;
+           pU += EU, aU += UU
+         }
+         return pU
+ ... (57 more added lines; see GitHub link above)
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4135-L4136` → after: `L3937-L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3937-L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3937-L3938) · [Before (L4135-L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4135-L4136)

```diff
-       get isStencilEnable() {
-         return this._isStencilEnable
+       onCrossTabFeatureFlagChange(UU) {
+         return this._crossTabFeatureFlagHandlers.add(UU), () => this._crossTabFeatureFlagHandlers.delete(UU)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4138-L4139` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3940-L3941) · [Before (L4138-L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4138-L4139)

```diff
-       getCreationOptions() {
-         return this._creationOptions
+       destroy() {
+         this._onStorage && mp && (mp.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4141-L4178` → after: `L3943-L3949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3943-L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3943-L3949) · [Before (L4141-L4178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4141-L4178)

```diff
-       constructor(mm, xm, Qm) {
-         this._colorWrite = !0, this._colorWriteChanged = !0, this._depthCullingState = new cm, this._stencilStateComposer = new Km, this._stencilState = new ym, this._alphaState = new em.c(!1), this._alphaMode = Array(8).fill(-1), this._alphaEquation = Array(8).fill(-1), this._ac … [truncated]
-           x: 0,
-           y: 0,
-           z: 0,
-           w: 0
-         }, this._isWebGPU = !1, this._enableGPUDebugMarkers = !1, this.onCanvasBlurObservable = new am.b, this.onCanvasFocusObservable = new am.b, this.onNewSceneAddedObservable = new am.b, this.onResizeObservable = new am.b, this.onCanvasPointerOutObservable = new am.b, this.onE … [truncated]
-           isMobile: !1
-         }, this.isFullscreen = !1, this.enableOfflineSupport = !1, this.disableManifestCheck = !1, this.disableContextMenu = !0, this.currentRenderPassId = 0, this.isPointerLock = !1, this.postProcesses = [], this.canvasTabIndex = 1, this._contextWasLost = !1, this._useReverseDep … [truncated]
-         const Xm = (0, Vm.m)() && window.devicePixelRatio || 1,
-           nm = xm.limitDeviceRatio || Xm;
-         Qm = Qm || xm.adaptToDeviceRatio || !1, this.adaptToDeviceRatio = Qm, this._hardwareScalingLevel = Qm ? 1 / Math.min(nm, Xm) : 1, this._lastDevicePixelRatio = Xm, this._creationOptions = xm
-       }
-       resize() {
-         let mm, xm, Qm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (this.adaptToDeviceRatio) {
- ... (22 more removed lines; see GitHub link above)
+       _syncCrossTabFeatureFlagProperties(UU, pU) {
+         let aU, EU, cU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this._disabled) return !1;
+         try {
+           if (EU = nH._get(UU), Pa(EU)) {
+             const UU = this._slotWriteState(pU);
+             return UU.storageValue = null, pU !== nh && (UU.persisted = !1), !1
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4180` → after: `L3951-L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3951-L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3951-L3953) · [Before (L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4180)

```diff
-           this.onResizeObservable.hasObservers() && this.onResizeObservable.notifyObservers(this)
+           aU = rh(EU)
+         } catch (UU) {
+           return !1
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4182-L4197` → after: `L3955-L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3955-L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3955-L3958) · [Before (L4182-L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4182-L4197)

```diff
-         return !0
-       }
-       createRawTexture(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym) {
-         throw (0, Fm.j)("engine.rawTexture")
-       }
-       createRawCubeTexture(mm, xm, Qm, am, Xm, Om, nm, gm) {
-         throw (0, Fm.j)("engine.rawTexture")
-       }
-       createRawTexture3D(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km) {
-         throw (0, Fm.j)("engine.rawTexture")
-       }
-       createRawTexture2DArray(mm, xm, Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym) {
-         throw (0, Fm.j)("engine.rawTexture")
-       }
-       _sharedInit(mm) {
-         this._renderingCanvas = mm
+         const XU = pU === nh ? aU : nH._parse(this._name);
+         if (XU && this._hasCrossTabFeatureFlagIdentityMismatch(XU)) return !1;
+         const dU = this._mergeCrossTabFeatureFlagProperties(aU, pU, cU);
+         return pU === nh && this._splitStorage && !Ch(this._partitionProps().main, aU) || this._rememberCrossTabStorageFingerprint(aU, pU, !0, EU), dU
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4199-L4203` → after: `L3960-L3963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3960-L3963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3960-L3963) · [Before (L4199-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4199-L4203)

```diff
-       _setupMobileChecks() {
-         navigator && navigator.userAgent && (this._checkForMobile = () => {
-           const mm = navigator.userAgent;
-           this.hostInformation.isMobile = -1 !== mm.indexOf("Mobile") || -1 !== mm.indexOf("Mac") && (0, Vm.h)() && "ontouchend" in document
-         }, this._checkForMobile(), (0, Vm.m)() && window.addEventListener("resize", this._checkForMobile))
+       _hasCrossTabFeatureFlagIdentityMismatch(UU) {
+         const pU = this.props[qU],
+           aU = UU[qU];
+         return !la(pU) && !la(aU) && pU !== aU
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4205-L4210` → after: `L3965-L3972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3965-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3965-L3972) · [Before (L4205-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4205-L4210)

```diff
-       createVideoElement(mm) {
-         return document.createElement("video")
-       }
-       _reportDrawCall() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-         this._drawCalls?.addCount(mm, !1)
+       _rememberCrossTabStorageFingerprint(UU, pU, aU, EU) {
+         const cU = this._slotWriteState(pU);
+         cU.storageValue = EU, pU !== nh && (cU.persisted = aU);
+         try {
+           cU.fingerprint = this._entryFingerprint(UU, pU)
+         } catch (UU) {
+           cU.fingerprint = void 0
+         }
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4212-L4213` → after: `L3974-L4014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L3974-L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L3974-L4014) · [Before (L4212-L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4212-L4213)

```diff
-       getFps() {
-         return this._fps
+       _mergeCrossTabFeatureFlagProperties(UU, pU, aU) {
+         let EU = !1;
+         return Mh.forEach((aU => {
+           var cU;
+           const XU = null === (cU = Ys(aU)) || void 0 === cU ? void 0 : cU.storageGroup;
+           if (pU === nh && this._splitStorage && XU || pU !== nh && XU !== pU) return;
+           const dU = aU in UU,
+             HU = this._mergePendingCrossTabFeatureFlagChanges(aU, dU ? UU[aU] : void 0),
+             sU = this._pendingCrossTabFeatureFlagChanges.has(aU) ? aU in this.props : dU;
+           sU === aU in this.props && Ch(HU, this.props[aU]) || (sU ? this._setProp(aU, HU, !1) : this._deleteProp(aU, !1), EU = !0)
+         })), EU && aU && this._crossTabFeatureFlagHandlers.forEach((UU => UU())), EU
+       }
+       _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
+         if (!this._splitStorageEligible) return !1;
+         try {
+           this._crossTabFeatureFlagIdentityMismatch = !1;
+ ... (25 more added lines; see GitHub link above)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4215-L4216` → after: `L4016-L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4016-L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4016-L4019) · [Before (L4215-L4216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4215-L4216)

```diff
-       getDeltaTime() {
-         return this._deltaTime
+       _setCrossTabFeatureFlagChangesPending(UU, pU) {
+         this._pendingCrossTabFeatureFlagChanges.set(UU, pU);
+         const aU = Ys(UU);
+         (null == aU ? void 0 : aU.volatile) || (this._slotWriteState((this._splitStorage ? null == aU ? void 0 : aU.storageGroup : void 0) || nh).fingerprint = void 0, this._markGroupDirty(UU))
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4218-L4219` → after: `L4021-L4022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4021-L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4021-L4022) · [Before (L4218-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4218-L4219)

```diff
-       isDeterministicLockStep() {
-         return this._deterministicLockstep
+       _markAllCrossTabFeatureFlagChangesPending() {
+         Mh.forEach((UU => this._pendingCrossTabFeatureFlagChanges.set(UU, !0)))
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4221-L4222` → after: `L4024-L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4024-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4024-L4039) · [Before (L4221-L4222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4221-L4222)

```diff
-       getLockstepMaxSteps() {
-         return this._lockstepMaxSteps
+       _markLoadedCrossTabFeatureFlagChangesPending() {
+         if (this._splitStorageEligible) try {
+           const UU = nH._get(this._name),
+             pU = rh(UU);
+           this._slotWriteState(nh).storageValue = UU, Mh.forEach((UU => {
+             var aU;
+             const EU = this._splitStorage ? null === (aU = Ys(UU)) || void 0 === aU ? void 0 : aU.storageGroup : void 0,
+               cU = EU ? nH._get(this._groupEntryName(EU)) : null;
+             if (EU) {
+               const UU = this._slotWriteState(EU);
+               UU.storageValue = cU, UU.persisted = !Pa(cU)
+             }
+             const XU = EU && !Pa(cU) ? rh(cU) : pU;
+             UU in this.props ? this._markPendingCrossTabFeatureFlagChanges(UU, XU[UU], this.props[UU]) : UU in XU && this._setCrossTabFeatureFlagChangesPending(UU, !0)
+           }))
+         } catch (EU) {}
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4224-L4225` → after: `L4041-L4054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4041-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4041-L4054) · [Before (L4224-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4224-L4225)

```diff
-       getTimeStep() {
-         return 1e3 * this._timeStep
+       _mergePendingCrossTabFeatureFlagChanges(UU, pU) {
+         const aU = this._pendingCrossTabFeatureFlagChanges.get(UU);
+         if (!aU) return pU;
+         if (!0 === aU) return this.props[UU];
+         if ("$active_feature_flags" === UU) {
+           const EU = new Set(Ta(pU) ? pU : []),
+             cU = new Set(Ta(this.props[UU]) ? this.props[UU] : []);
+           return aU.forEach((UU => cU.has(UU) ? EU.add(UU) : EU.delete(UU))), Array.from(EU)
+         }
+         const EU = Wa(pU) ? rc({}, pU) : {},
+           cU = Wa(this.props[UU]) ? this.props[UU] : {};
+         return aU.forEach((UU => {
+           UU in cU ? EU[UU] = cU[UU] : delete EU[UU]
+         })), EU
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4227-L4228` → after: `L4056-L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4056-L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4056-L4091) · [Before (L4227-L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4227-L4228)

```diff
-       _createImageBitmapFromSource(mm, xm) {
-         throw new Error("createImageBitmapFromSource is not implemented")
+       _markPendingCrossTabFeatureFlagChanges(UU, pU, aU) {
+         if (!Kh(UU)) return;
+         const EU = this._pendingCrossTabFeatureFlagChanges.get(UU);
+         if (!0 === EU) return;
+         let cU = pU;
+         if (this._splitStorageEligible) try {
+           var XU;
+           const pU = this._splitStorage ? null === (XU = Ys(UU)) || void 0 === XU ? void 0 : XU.storageGroup : void 0,
+             aU = pU ? this._groupEntryName(pU) : this._name;
+           cU = rh(nH._get(aU))[UU]
+         } catch (UU) {}
+         const dU = new Set(EU || []);
+         if ("$active_feature_flags" === UU) {
+           if (!la(pU) && !Ta(pU) || !la(cU) && !Ta(cU) || !Ta(aU)) return void this._setCrossTabFeatureFlagChangesPending(UU, !0);
+           const EU = new Set(pU || []),
+             XU = new Set(cU || []),
+ ... (20 more added lines; see GitHub link above)
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4230-L4231` → after: `L4093-L4109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4093-L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4093-L4109) · [Before (L4230-L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4230-L4231)

```diff
-       createImageBitmap(mm, xm) {
-         return createImageBitmap(mm, xm)
+       _saveDebounceMs() {
+         var UU;
+         const pU = null === (UU = this._config) || void 0 === UU ? void 0 : UU.persistence_save_debounce_ms;
+         return Za(pU) && pU > 0 ? pU : 0
+       }
+       _rememberCurrentCookieProperties(UU) {
+         if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
+           if (UU) try {
+             const pU = rH(UU, this._config.cookie_persisted_properties || []),
+               aU = fH(pU, this._config.cookie_persisted_properties || []),
+               EU = JSON.stringify(pU) + "|" + JSON.stringify(aU),
+               cU = vH._get(this._name) || void 0;
+             cU && qH(this._name, cU) === EU && (this._lastSeenCookiePropertiesFingerprint = EU, this._lastSeenMainCookieValue = cU)
+           } catch (UU) {} else try {
+             const UU = vH._get(this._name) || void 0;
+             this._lastSeenCookiePropertiesFingerprint = UU ? qH(this._name, UU) : void 0, this._lastSeenMainCookieValue = UU
+ ... (1 more added lines; see GitHub link above)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4233-L4234` → after: `L4111-L4112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4111-L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4111-L4112) · [Before (L4233-L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4233-L4234)

```diff
-       resizeImageBitmap(mm, xm, Qm) {
-         throw new Error("resizeImageBitmap is not implemented")
+       syncCookieProperties() {
+         return this._syncCookieProperties(this._config)
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4236-L4237` → after: `L4114-L4162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4114-L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4114-L4162) · [Before (L4236-L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4236-L4237)

```diff
-       getFontOffset(mm) {
-         throw new Error("getFontOffset is not implemented")
+       _syncCookieProperties(UU) {
+         let pU, aU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this._disabled && !aU || this._cookieSyncSuppressed || !UU.cookieWinsOnConflict || "localstorage+cookie" !== UU.persistence.toLowerCase()) return !1;
+         try {
+           pU = vH._get(this._name) || void 0
+         } catch (UU) {}
+         if (!pU || pU === this._lastSeenMainCookieValue) return !1;
+         const EU = qH(this._name, pU);
+         let cU;
+         try {
+           cU = CH(JSON.parse(pU))
+         } catch (UU) {
+           return !1
+         }
+         if ((vH._get(this._name) || void 0) !== pU) return !1;
+         this._lastSeenCookiePropertiesFingerprint = EU, this._lastSeenMainCookieValue = pU;
+ ... (33 more added lines; see GitHub link above)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4239-L4242` → after: `L4164-L4165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4164-L4165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4164-L4165) · [Before (L4239-L4242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4239-L4242)

```diff
-       static _CreateCanvas(mm, xm) {
-         if ("undefined" === typeof document) return new OffscreenCanvas(mm, xm);
-         const Qm = document.createElement("canvas");
-         return Qm.width = mm, Qm.height = xm, Qm
+       _publishSuppressedCookieSnapshot() {
+         this._cookieSyncSuppressed && (la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[nh], this._writeNow(!0))
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4244-L4245` → after: `L4167-L4173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4167-L4173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4167-L4173) · [Before (L4244-L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4244-L4245)

```diff
-       createCanvas(mm, xm) {
-         return Pm._CreateCanvas(mm, xm)
+       _endCookieSyncSuppression() {
+         let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this._cookieSyncSuppressed) try {
+           UU ? this._publishSuppressedCookieSnapshot() : la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
+         } finally {
+           this._cookieSyncSuppressed = !1
+         }
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4247-L4249` → after: `L4175-L4176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4175-L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4175-L4176) · [Before (L4247-L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4247-L4249)

```diff
-       static _FileToolsLoadImage(mm, xm, Qm, am, Xm, Om, nm) {
-         if (!Dm.d.loadImage) throw (0, Fm.j)("FileTools");
-         return Dm.d.loadImage(mm, xm, Qm, am, Xm, Om, nm)
+       isDisabled() {
+         return !!this._disabled
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4251-L4255` → after: `L4178-L4253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4178-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4178-L4253) · [Before (L4251-L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4251-L4255)

```diff
-       _loadFile(mm, xm, Qm, am, Xm, Om) {
-         const nm = (0, Dm.j)(mm, xm, Qm, am, Xm, Om);
-         return this._activeRequests.push(nm), nm.onCompleteObservable.add((() => {
-           const mm = this._activeRequests.indexOf(nm); - 1 !== mm && this._activeRequests.splice(mm, 1)
-         })), nm
+       _buildStorage(UU) {
+         -1 === Dh.indexOf(UU.persistence.toLowerCase()) && (Sd.critical("Unknown persistence type " + UU.persistence + "; falling back to localStorage+cookie"), UU.persistence = "localStorage+cookie");
+         const pU = function() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
+             pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
+           const EU = [...KH, ...UU];
+           return rc(rc({}, nH), {}, {
+             _parse(UU) {
+               try {
+                 let XU, dU = {};
+                 try {
+                   XU = vH._get(UU) || void 0, dU = XU ? CH(JSON.parse(XU)) : {}
+                 } catch (UU) {}
+                 const HU = JSON.parse(nH._get(UU) || "{}");
+                 let sU;
+ ... (60 more added lines; see GitHub link above)
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4257-L4259` → after: `L4255-L4256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4255-L4256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4255-L4256) · [Before (L4257-L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4257-L4259)

```diff
-       static _FileToolsLoadFile(mm, xm, Qm, am, Xm, Om) {
-         if (Dm.d.loadFile) return Dm.d.loadFile(mm, xm, Qm, am, Xm, Om);
-         throw (0, Fm.j)("FileTools")
+       _groupEntryName(UU) {
+         return `${this._name}__${UU}`
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4261-L4269` → after: `L4258-L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4258-L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4258-L4259) · [Before (L4261-L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4261-L4269)

```diff
-       dispose() {
-         for (this.releaseEffects(), this._isDisposed = !0, this.stopRenderLoop(), this._emptyTexture && (this._releaseTexture(this._emptyTexture), this._emptyTexture = null), this._emptyCubeTexture && (this._releaseTexture(this._emptyCubeTexture), this._emptyCubeTexture = null),  … [truncated]
-         for (; this.scenes.length;) this.scenes[0].dispose();
-         for (; this._virtualScenes.length;) this._virtualScenes[0].dispose();
-         this.releaseComputeEffects?.(), Xm.b.ResetCache();
-         for (const xm of this._activeRequests) xm.abort();
-         this._boundRenderFunction = null, this.Dxm.notifyObservers(this), this.Dxm.clear(), this.onResizeObservable.clear(), this.onCanvasBlurObservable.clear(), this.onCanvasFocusObservable.clear(), this.onCanvasPointerOutObservable.clear(), this.onNewSceneAddedObservable.clear( … [truncated]
-         const mm = Om.b.Instances.indexOf(this);
-         mm >= 0 && Om.b.Instances.splice(mm, 1), Om.b.Instances.length || (Om.b.OnEnginesDisposedObservable.notifyObservers(this), Om.b.OnEnginesDisposedObservable.clear()), this.onBeginFrameObservable.clear(), this.onEndFrameObservable.clear(), this._onReleaseRenderPassObservabl … [truncated]
+       _resolveSplitStorage(UU) {
+         return this._splitStorageEligible && !!UU.split_storage
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4271-L4272` → after: `L4261-L4270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4261-L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4261-L4270) · [Before (L4271-L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4271-L4272)

```diff
-       static DefaultLoadingScreenFactory(mm) {
-         throw (0, Fm.j)("LoadingScreen")
+       properties() {
+         const UU = {};
+         return Qd(this.props, ((pU, aU) => {
+           const EU = Ys(aU);
+           if (!EU || "event" === EU.exposure) {
+             var cU;
+             if (null == EU || null === (cU = EU.shouldSkipFromEventProperties) || void 0 === cU ? void 0 : cU.call(EU, pU)) return;
+             UU[aU] = pU
+           }
+         })), UU
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4274-L4277` → after: `L4272-L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4272-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4272-L4310) · [Before (L4274-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4274-L4277)

```diff
-       static MarkAllMaterialsAsDirty(mm, xm) {
-         for (let Qm = 0; Qm < Om.b.Instances.length; Qm++) {
-           const am = Om.b.Instances[Qm];
-           for (let Qm = 0; Qm < am.scenes.length; Qm++) am.scenes[Qm].markAllMaterialsAsDirty(mm, xm)
+       load() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled && !UU) return;
+         const pU = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
+           aU = pU ? nH._parse(this._name) : null;
+         let EU = {};
+         if (pU) try {
+           EU = CH(vH._parse(this._name)), Qd(EU, ((UU, pU) => {
+             (la(UU) || Pa(UU) || "" === UU) && delete EU[pU]
+           }))
+         } catch (UU) {}
+         const cU = this.ZpU._parse(this._name);
+         if (cU && (this.props = td({}, cU)), this._splitStorage && this._loadGroupEntries(), pU && cU) {
+           var XU, dU;
+           const UU = null == aU ? void 0 : aU[qU],
+             pU = null !== (XU = null == aU ? void 0 : aU.$user_state) && void 0 !== XU ? XU : ep,
+ ... (23 more added lines; see GitHub link above)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4280-L4304` → after: `L4314-L4319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4314-L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4314-L4319) · [Before (L4280-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4280-L4304)

```diff
-       static GetCompatibleTextureLoader(mm, xm) {
-         return null
-       }
-     }
-     Pm._RenderPassIdCounter = 0, Pm._RescalePostProcessFactory = null, Pm.CollisionsEpsilon = .001, Pm.QueueNewFrame = um
-   },
-   43725: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Zm
-     });
-     var am = Qm(43734),
-       Xm = Qm(43742),
-       Om = Qm(43745),
-       nm = Qm(43812);
-     class gm {
-       constructor() {
- ... (9 more removed lines; see GitHub link above)
+       _loadGroupEntries() {
+         for (const UU of zs) {
+           const pU = nH._parse(this._groupEntryName(UU));
+           if (pU && !qa(pU)) {
+             const aU = this._slotWriteState(UU);
+             aU.persisted = !0, this._mainCarriesGroupKey(UU) || (aU.fingerprint = this._entryFingerprint(pU, UU)), this._groupEntryIsStale(UU, pU) || td(this.props, pU)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4309-L4319` → after: `L4323-L4327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4323-L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4323-L4327) · [Before (L4309-L4319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4309-L4319)

```diff
-       get averageFrameTime() {
-         return this._rollingFrameTime.average
-       }
-       get averageFrameTimeVariance() {
-         return this._rollingFrameTime.variance
-       }
-       get instantaneousFrameTime() {
-         return this._rollingFrameTime.history(0)
-       }
-       get averageFPS() {
-         return 1e3 / this._rollingFrameTime.average
+       _mainCarriesGroupKey(UU) {
+         return Object.keys(this.props).some((pU => {
+           var aU;
+           return (null === (aU = Ys(pU)) || void 0 === aU ? void 0 : aU.storageGroup) === UU
+         }))
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4321-L4323` → after: `L4329-L4334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4329-L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4329-L4334) · [Before (L4321-L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4321-L4323)

```diff
-       get instantaneousFPS() {
-         const mm = this._rollingFrameTime.history(0);
-         return 0 === mm ? 0 : 1e3 / mm
+       _groupEntryIsStale(UU, pU) {
+         const aU = hh[UU];
+         if (!aU) return !1;
+         const EU = pU[aU],
+           cU = this.props[aU];
+         return Za(EU) && Za(cU) && cU > EU
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4325-L4326` → after: `L4336-L4349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4336-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4336-L4349) · [Before (L4325-L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4325-L4326)

```diff
-       get isSaturated() {
-         return this._rollingFrameTime.isSaturated()
+       refreshKey(UU) {
+         var pU;
+         if (this._disabled) return;
+         if (this._metaIdentifierChangePending.has(UU)) return;
+         const aU = this._splitStorage ? null === (pU = Ys(UU)) || void 0 === pU ? void 0 : pU.storageGroup : void 0,
+           EU = aU ? nH._parse(this._groupEntryName(aU)) : this.ZpU._parse(this._name);
+         if (EU && UU in EU) this._setProp(UU, EU[UU], !1);
+         else {
+           if (aU) {
+             const pU = this.ZpU._parse(this._name);
+             if (pU && UU in pU) return void this._setProp(UU, pU[UU], !1)
+           }
+           this._deleteProp(UU, !1)
+         }
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4328-L4329` → after: `L4351-L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4351-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4351-L4356) · [Before (L4328-L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4328-L4329)

```diff
-       enable() {
-         this._enabled = !0
+       save() {
+         if (this._disabled) return;
+         const UU = this._saveDebounceMs();
+         UU > 0 ? la(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
+           this._pendingSaveTimer = void 0, this._writeNow()
+         }), UU)) : this._writeNow()
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4331-L4332` → after: `L4358-L4359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4358-L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4358-L4359) · [Before (L4331-L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4331-L4332)

```diff
-       disable() {
-         this._enabled = !1, this._lastFrameTimeMs = null
+       flush() {
+         la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4334-L4335` → after: `L4361-L4397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4361-L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4361-L4397) · [Before (L4334-L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4334-L4335)

```diff
-       get isEnabled() {
-         return this._enabled
+       _writeNow() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled || this._cookieSyncSuppressed && !UU) return;
+         UU || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Vh.forEach((UU => this.refreshKey(UU))));
+         const pU = !UU && !this._storageMigrationInProgress;
+         pU || (this._crossTabFeatureFlagIdentityMismatch = !1);
+         const aU = !!pU && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
+         if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Sd.warn("skipping persistence write because storage belongs to a different distinct ID"));
+         if (this._splitStorage) return this._writeNowSplit(), void(aU && this._crossTabFeatureFlagHandlers.forEach((UU => UU())));
+         const EU = this._writeEntry(this.ZpU, this._name, this.props, nh);
+         "written" === EU && this._rememberCurrentCookieProperties(this.props), "failed" !== EU && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), aU && this._crossTabFeatureFlagHandlers.forEach(( … [truncated]
+       }
+       _writeNowSplit() {
+         const {
+           main: UU,
+           groups: pU
+ ... (21 more added lines; see GitHub link above)
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4337-L4338` → after: `L4399-L4412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4399-L4412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4399-L4412) · [Before (L4337-L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4337-L4338)

```diff
-       reset() {
-         this._lastFrameTimeMs = null, this._rollingFrameTime.reset()
+       _partitionProps() {
+         const UU = {},
+           pU = {
+             flags: {},
+             surveys: {}
+           };
+         return Qd(this.props, ((aU, EU) => {
+           var cU;
+           const XU = null === (cU = Ys(EU)) || void 0 === cU ? void 0 : cU.storageGroup;
+           XU ? pU[XU][EU] = aU : UU[EU] = aU
+         })), {
+           main: UU,
+           groups: pU
+         }
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4340-L4343` → after: `L4414-L4420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4414-L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4414-L4420) · [Before (L4340-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4340-L4343)

```diff
-     }
-     class Ym {
-       constructor(mm) {
-         this._samples = new Array(mm), this.reset()
+       _entryFingerprint(UU, pU) {
+         if (pU === nh) return JSON.stringify(UU) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
+         const aU = {};
+         return Qd(UU, ((UU, pU) => {
+           var EU;
+           aU[pU] = (null === (EU = Ys(pU)) || void 0 === EU ? void 0 : EU.volatile) ? "__volatile__" : UU
+         })), JSON.stringify(aU)
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4345` → after: `L4422-L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4422-L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4422-L4424) · [Before (L4345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4345)

```diff
-       add(mm) {
+       _writeEntry(UU, pU, aU, EU) {
+         const cU = this._slotWriteState(EU);
+         if (EU !== nh && !cU.kF && !la(cU.fingerprint)) return "skipped";
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4347-L4351` → after: `L4426-L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4426-L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4426-L4431) · [Before (L4347-L4351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4347-L4351)

```diff
-         if (this.isSaturated()) {
-           const mm = this._samples[this._pos];
-           xm = mm - this.average, this.average -= xm / (this._sampleCount - 1), this._m2 -= xm * (mm - this.average)
-         } else this._sampleCount++;
-         xm = mm - this.average, this.average += xm / this._sampleCount, this._m2 += xm * (mm - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = mm, this._pos++, this._pos %= this._samples.length
+         try {
+           if (XU = this._entryFingerprint(aU, EU), XU === cU.fingerprint) return cU.kF = !1, "skipped"
+         } catch (UU) {
+           XU = void 0
+         }
+         return UU._set(pU, aU, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (cU.kF = !1, EU !== nh && (cU.persisted = !0), la(XU) || (cU.fingerprint = XU), this._splitStorageEligible && (cU.storageValue = nH._get(pU)), "written") : (this._config.d … [truncated]
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4353-L4356` → after: `L4433-L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4433-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4433-L4439) · [Before (L4353-L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4353-L4356)

```diff
-       history(mm) {
-         if (mm >= this._sampleCount || mm >= this._samples.length) return 0;
-         const xm = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(xm - mm)]
+       remove() {
+         let {
+           keepGroupEntries: UU = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (this._markAllCrossTabFeatureFlagChangesPending(), la(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.ZpU._remove(this._name, !1), this.ZpU._remove(this._name, !0), !UU && this._ownsSplitStorage)
+           for (const pU of zs) nH._remove(this._groupEntryName(pU));
+         UU ? delete this._slotState[nh] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4358-L4359` → after: `L4441-L4442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4441-L4442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4441-L4442) · [Before (L4358-L4359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4358-L4359)

```diff
-       isSaturated() {
-         return this._sampleCount >= this._samples.length
+       clear() {
+         this.remove(), this.props = {}
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4361-L4362` → after: `L4444-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4444-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4444-L4452) · [Before (L4361-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4361-L4362)

```diff
-       reset() {
-         this.average = 0, this.variance = 0, this._sampleCount = 0, this._pos = 0, this._m2 = 0
+       register_once(UU, pU, aU) {
+         if (Wa(UU)) {
+           this.syncCookieProperties(), la(pU) && (pU = "None"), this._expire_days = la(aU) ? this._default_expiry : aU;
+           let EU = !1;
+           if (Qd(UU, ((UU, aU) => {
+               this.props.hasOwnProperty(aU) && this.props[aU] !== pU || (this._setProp(aU, UU), EU = !0)
+             })), EU) return this.save(), !0
+         }
+         return !1
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4364-L4366` → after: `L4454-L4462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4454-L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4454-L4462) · [Before (L4364-L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4364-L4366)

```diff
-       _wrapPosition(mm) {
-         const xm = this._samples.length;
-         return (mm % xm + xm) % xm
+       register(UU, pU) {
+         if (Wa(UU)) {
+           this.syncCookieProperties(), this._expire_days = la(pU) ? this._default_expiry : pU;
+           let aU = !1;
+           if (Qd(UU, ((pU, EU) => {
+               UU.hasOwnProperty(EU) && (this.props[EU] !== pU || Wa(pU) || Ta(pU)) && (this._setProp(EU, pU), aU = !0)
+             })), aU) return this.save(), !0
+         }
+         return !1
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4368-L4388` → after: `L4464-L4518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4464-L4518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4464-L4518) · [Before (L4368-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4368-L4388)

```diff
-     }
-     var cm = Qm(43826),
-       Km = Qm(43756),
-       ym = Qm(43844),
-       em = Qm(43796),
-       Fm = Qm(43769);
- 
-     function bm(mm) {
-       const xm = function(mm) {
-         if (!(0, Fm.h)() || !document.body) return null;
-         const xm = document.createElement("span");
-         xm.textContent = "Hg", xm.style.font = mm;
-         const Qm = document.createElement("div");
-         Qm.style.display = "inline-block", Qm.style.width = "1px", Qm.style.height = "0px", Qm.style.verticalAlign = "bottom";
-         const am = document.createElement("div");
-         let Xm, Om;
- ... (5 more removed lines; see GitHub link above)
+       unregister(UU) {
+         this.syncCookieProperties();
+         const pU = "string" == typeof UU ? [UU] : UU;
+         let aU = !1;
+         for (const EU of pU) EU in this.props && (this._deleteProp(EU), aU = !0);
+         aU && this.save()
+       }
+       update_campaign_params() {
+         const UU = null == Ua ? void 0 : Ua.URL;
+         if (UU === this._campaign_params_url) return;
+         const pU = Os(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
+           aU = !qa(kd(pU));
+         return aU && this.register(pU), this._campaign_params_url = UU, aU ? pU : void 0
+       }
+       update_search_keyword() {
+         this.register(function() {
+ ... (39 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4390-L4399` → after: `L4520-L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4520-L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4520-L4547) · [Before (L4390-L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4390-L4399)

```diff
-         const nm = {
-           ascent: Xm,
-           height: Om,
-           descent: Om - Xm
-         };
-         return Vm(nm) ? nm : null
-       }(mm);
-       if (xm) return xm;
-       const Qm = function(mm) {
-         let xm = null;
+         return UU
+       }
+       safe_merge(UU) {
+         return Qd(this.props, (function(pU, aU) {
+           aU in UU || (UU[aU] = pU)
+         })), UU
+       }
+       update_config(UU, pU, aU) {
+         const EU = UU.persistence !== pU.persistence,
+           cU = !((UU, pU) => {
+             if (UU.length !== pU.length) return !1;
+             const aU = [...UU].sort(),
+               EU = [...pU].sort();
+             return aU.every(((UU, pU) => UU === EU[pU]))
+           })(UU.cookie_persisted_properties || [], pU.cookie_persisted_properties || []),
+           XU = EU || cU,
+ ... (12 more added lines; see GitHub link above)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4401-L4415` → after: `L4549-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4549-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4549-L4552) · [Before (L4401-L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4401-L4415)

```diff
-           "undefined" !== typeof OffscreenCanvas ? xm = new OffscreenCanvas(64, 64) : (0, Fm.h)() && "function" === typeof document.createElement && (xm = document.createElement("canvas"), xm.width = 64, xm.height = 64);
-           const Qm = xm?.getContext("2d");
-           if (!Qm) return null;
-           Qm.font = mm;
-           const am = Qm.measureText("Hg"),
-             Xm = Number(am.actualBoundingBoxAscent ?? am.fontBoundingBoxAscent),
-             Om = Number(am.actualBoundingBoxDescent ?? am.fontBoundingBoxDescent),
-             nm = {
-               ascent: Xm,
-               height: Xm + Om,
-               descent: Om
-             };
-           return Vm(nm) ? nm : null
-         } catch {
-           return null
+           if (this._default_expiry = this._expire_days = UU.cookie_expiration, this.set_disabled(HU), this.set_cross_subdomain(UU.cross_subdomain_cookie), this.set_secure(UU.secure_cookie), vU) {
+             const UU = this.props;
+             this.clear(), this.ZpU = hU, this._splitStorage = DU, this.props = UU, this.save()
+           } else dU && (this.ZpU = hU, HU || (delete this._slotState[nh], this._writeNow()))
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4417-L4431` → after: `L4554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4554) · [Before (L4417-L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4417-L4431)

```diff
-           const mm = xm;
-           "function" === typeof mm?.dispose && mm.dispose()
-         }
-       }(mm);
-       return Qm || function(mm) {
-         const xm = Math.max(1, function(mm) {
-             const xm = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(mm || ""));
-             return xm ? Number(xm[1]) : 16
-           }(mm)),
-           Qm = .8 * xm,
-           am = .2 * xm;
-         return {
-           ascent: Qm,
-           height: Qm + am,
-           descent: am
+           this._storageMigrationInProgress = !1, AU && this._endCookieSyncSuppression()
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4447-L4472` → after: `L4557-L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4557-L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4557-L4565) · [Before (L4447-L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4447-L4472)

```diff
-     }
-     var um = Qm(43855),
-       Pm = Qm(43791);
-     let tm = !1;
- 
-     function Jm() {
-       tm || (tm = !0, em.d.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, em.d.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, em.d.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, em.d.prototype.getAspectRatio = function(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const Qm = mm.viewport;
-         return this.getRenderWidth(xm) * Qm.width / (this.getRenderHeight(xm) * Qm.height)
- ... (10 more removed lines; see GitHub link above)
+       _truncateExistingPersonInfoForCookie() {
+         const UU = this.props[qp];
+         if (!this._storesIdentityInCookie || !Wa(UU) || "string" != typeof UU.r) return;
+         const pU = Ah(UU.r),
+           aU = "string" == typeof UU.u ? Ah(UU.u) : UU.u;
+         pU === UU.r && aU === UU.u || this._setProp(qp, rc(rc({}, UU), {}, {
+           r: pU,
+           u: aU
+         }))
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4474-L4475` → after: `L4567-L4568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4567-L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4567-L4568) · [Before (L4474-L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4474-L4475)

```diff
-       static get Version() {
-         return em.d.Version
+       set_disabled(UU) {
+         this._disabled = UU, this._disabled ? this.remove() : this.save()
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4477-L4478` → after: `L4570-L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4570-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4570-L4573) · [Before (L4477-L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4477-L4478)

```diff
-       static get Instances() {
-         return Xm.b.Instances
+       set_cross_subdomain(UU) {
+         UU !== this._cross_subdomain && (this._cross_subdomain = UU, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4480-L4481` → after: `L4575-L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4575-L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4575-L4578) · [Before (L4480-L4481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4480-L4481)

```diff
-       static get LastCreatedEngine() {
-         return Xm.b.LastCreatedEngine
+       set_secure(UU) {
+         UU !== this._secure && (this._secure = UU, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4483-L4484` → after: `L4580-L4582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4580-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4580-L4582) · [Before (L4483-L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4483-L4484)

```diff
-       static get LastCreatedScene() {
-         return Xm.b.LastCreatedScene
+       set_event_timer(UU, pU) {
+         const aU = this.props.__timers || {};
+         aU[UU] = pU, this._setProp(BU, aU), this.save()
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4486-L4487` → after: `L4584-L4587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4584-L4587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4584-L4587) · [Before (L4486-L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4486-L4487)

```diff
-       static DefaultLoadingScreenFactory(mm) {
-         return em.d.DefaultLoadingScreenFactory(mm)
+       remove_event_timer(UU) {
+         const pU = this.props.__timers || {},
+           aU = pU[UU];
+         return la(aU) || (delete pU[UU], this._setProp(BU, pU), this.save()), aU
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4489-L4490` → after: `L4589-L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4589-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4589-L4590) · [Before (L4489-L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4489-L4490)

```diff
-       get _supportsHardwareTextureRescaling() {
-         return !!Zm._RescalePostProcessFactory
+       get_property(UU) {
+         return this.props[UU]
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4492-L4493` → after: `L4592-L4593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4592-L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4592-L4593) · [Before (L4492-L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4492-L4493)

```diff
-       _measureFps() {
-         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
+       set_property(UU, pU) {
+         this._setProp(UU, pU), this.save()
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4495-L4496` → after: `L4595-L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4595-L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4595-L4599) · [Before (L4495-L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4495-L4496)

```diff
-       get performanceMonitor() {
-         return this._performanceMonitor
+       _setProp(UU, pU) {
+         let aU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var EU;
+         const cU = this.props[UU];
+         this.props[UU] = pU, aU && ("distinct_id" !== UU && "$user_state" !== UU || cU === pU || (this._localIdentityChangePending = !0), bh(UU) && !Ch(cU, pU) && this._metaIdentifierChangePending.add(UU), this._markPendingCrossTabFeatureFlagChanges(UU, cU, pU), (null === (EU = Y … [truncated]
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4498-L4552` → after: `L4601-L4603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4601-L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4601-L4603) · [Before (L4498-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4498-L4552)

```diff
-       constructor(mm, xm, Qm) {
-         let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         Jm(), (0, Am.c)(), super(mm, xm, Qm, am), this._performanceMonitor = new gm, this._drawCalls = new um.e, mm && (this._features.supportRenderPasses = !0)
-       }
-       _initGLContext() {
-         super._initGLContext(), this._rescalePostProcess = null
-       }
-       _sharedInit(mm) {
-         super._sharedInit(mm),
-           function(mm, xm, Qm) {
-             mm._onCanvasFocus = () => {
-               mm.onCanvasFocusObservable.notifyObservers(mm)
-             }, mm._onCanvasBlur = () => {
-               mm.onCanvasBlurObservable.notifyObservers(mm)
-             }, mm._onCanvasContextMenu = xm => {
-               mm.disableContextMenu && xm.preventDefault()
- ... (39 more removed lines; see GitHub link above)
+       _deleteProp(UU) {
+         let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         delete this.props[UU], pU && (Kh(UU) && this._setCrossTabFeatureFlagChangesPending(UU, !0), bh(UU) && this._metaIdentifierChangePending.add(UU), this._markGroupDirty(UU))
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4554-L4555` → after: `L4605-L4608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4605-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4605-L4608) · [Before (L4554-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4554-L4555)

```diff
-       switchFullscreen(mm) {
-         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(mm)
+       _markGroupDirty(UU) {
+         var pU;
+         const aU = null === (pU = Ys(UU)) || void 0 === pU ? void 0 : pU.storageGroup;
+         aU && (this._slotWriteState(aU).kF = !0)
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4557-L4561` → after: `L4610-L4611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4610-L4611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4610-L4611) · [Before (L4557-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4557-L4561)

```diff
-       enterFullscreen(mm) {
-         this.isFullscreen || (this._pointerLockRequested = mm, this._renderingCanvas && function(mm) {
-           const xm = mm.requestFullscreen || mm.webkitRequestFullscreen;
-           xm && xm.call(mm)
-         }(this._renderingCanvas))
+       _slotWriteState(UU) {
+         return this._slotState[UU] || (this._slotState[UU] = {})
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4563-L4567` → after: `L4613-L4641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4613-L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4613-L4641) · [Before (L4563-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4563-L4567)

```diff
-       exitFullscreen() {
-         this.isFullscreen && function() {
-           const mm = document;
-           document.exitFullscreen ? document.exitFullscreen() : mm.webkitCancelFullScreen && mm.webkitCancelFullScreen()
-         }()
+     };
+     const Wh = {
+         GZipJS: "gzip-js",
+         Base64: "base64"
+       },
+       qh = "events",
+       lh = "cancelEvents",
+       Rh = "popover",
+       Fh = "api",
+       Ph = "widget",
+       Ih = "survey shown",
+       Zh = "survey dismissed",
+       xh = "survey sent",
+       zh = "$survey_id",
+       Bh = "$survey_iteration",
+       uh = "$survey_last_seen_date",
+ ... (13 more added lines; see GitHub link above)
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4569-L4570` → after: `L4643-L4661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4643-L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4643-L4661) · [Before (L4569-L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4569-L4570)

```diff
-       setDitheringState(mm) {
-         mm ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
+     }
+     const Gh = "product tour shown",
+       Sh = "$product_tour_last_seen_date",
+       ih = "$product_tour_type",
+       jh = jd("[RateLimiter]");
+     var eh = class {
+       constructor(UU) {
+         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = UU => {
+           const pU = UU.text;
+           if (pU && pU.length) try {
+             (JSON.parse(pU).quota_limited || []).forEach((UU => {
+               jh.info(`${UU||"events"} is quota limited.`), this.serverLimits[UU] = (new Date).getTime() + 6e4
+             }))
+           } catch (UU) {
+             return void jh.warn(`could not rate limit - continuing. Error: "${null==UU?void 0:UU.message}"`, {
+               text: pU
+ ... (3 more added lines; see GitHub link above)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4572-L4573` → after: `L4663-L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4663-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4663-L4665) · [Before (L4572-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4572-L4573)

```diff
-       setRasterizerState(mm) {
-         mm ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
+       get captureEventsPerSecond() {
+         var UU;
+         return (null === (UU = this.instance.config.rate_limiting) || void 0 === UU ? void 0 : UU.events_per_second) || 10
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4575-L4577` → after: `L4667-L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4667-L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4667-L4669) · [Before (L4575-L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4575-L4577)

```diff
-       setDirectViewport(mm, xm, Qm, am) {
-         const Xm = this._cachedViewport;
-         return this._cachedViewport = null, this._viewport(mm, xm, Qm, am), Xm
+       get captureEventsBurstLimit() {
+         var UU;
+         return Math.max((null === (UU = this.instance.config.rate_limiting) || void 0 === UU ? void 0 : UU.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4579-L4580` → after: `L4671-L4690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4671-L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4671-L4690) · [Before (L4579-L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4579-L4580)

```diff
-       scissorClear(mm, xm, Qm, am, Xm) {
-         this.enableScissor(mm, xm, Qm, am), this.clear(Xm, !0, !0, !0), this.disableScissor()
+       clientRateLimitContext() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         var pU, aU, EU;
+         const {
+           captureEventsBurstLimit: cU,
+           captureEventsPerSecond: XU
+         } = this, dU = (new Date).getTime(), HU = null !== (pU = null === (aU = this.instance.persistence) || void 0 === aU ? void 0 : aU.get_property("$capture_rate_limit")) && void 0 !== pU ? pU : {
+           tokens: cU,
+           last: dU
+         };
+         HU.tokens += (dU - HU.last) / 1e3 * XU, HU.last = dU, HU.tokens > cU && (HU.tokens = cU);
+         const sU = 1 > HU.tokens;
+         if (sU || UU || (HU.tokens = Math.max(0, HU.tokens - 1)), sU && !UU) {
+           const UU = (Za(HU.dropped) ? HU.dropped : 0) + 1;
+           HU.dropped = UU, !this.lastEventRateLimited && this._captureWarning(UU) && (HU.dropped = 0)
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4582-L4584` → after: `L4692-L4694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4692-L4694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4692-L4694) · [Before (L4582-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4582-L4584)

```diff
-       getVertexShaderSource(mm) {
-         const xm = this._gl.getAttachedShaders(mm);
-         return xm ? this._gl.getShaderSource(xm[0]) : null
+       _isPropertyAllowed(UU) {
+         const pU = this.instance.config.property_denylist;
+         return !Ta(pU) || !pU.includes(UU)
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4586-L4588` → after: `L4696-L4698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4696-L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4696-L4698) · [Before (L4586-L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4586-L4588)

```diff
-       getFragmentShaderSource(mm) {
-         const xm = this._gl.getAttachedShaders(mm);
-         return xm ? this._gl.getShaderSource(xm[1]) : null
+       _triggeringPage() {
+         var UU;
+         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == pa ? void 0 : pa.pathname)) return `${null!==(UU=pa.origin)&&void 0!==UU?UU:""}${pa.pathname}`
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4590-L4591` → after: `L4700-L4710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4700-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4700-L4710) · [Before (L4590-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4590-L4591)

```diff
-       set framebufferDimensionsObject(mm) {
-         this._framebufferDimensionsObject = mm, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
+       _captureWarning(UU) {
+         var pU, aU;
+         const {
+           captureEventsBurstLimit: EU,
+           captureEventsPerSecond: cU
+         } = this, XU = this._triggeringPage(), dU = this._isPropertyAllowed("$session_id") ? null === (pU = (aU = this.instance).get_session_id) || void 0 === pU ? void 0 : pU.call(aU) : void 0, HU = [`${UU} event(s) dropped since the last warning`, XU ? `triggered on ${XU}` : vo … [truncated]
+         return !!this.instance.capture("$$client_ingestion_warning", {
+           $$client_ingestion_warning_message: `posthog-js client rate limited: ${HU}. Config is set to ${cU} events per second and ${EU} events burst limit.`
+         }, {
+           skip_client_rate_limiting: !0
+         })
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4593-L4596` → after: `L4712-L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4712-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4712-L4714) · [Before (L4593-L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4593-L4596)

```diff
-       _rebuildBuffers() {
-         for (const mm of this.scenes) mm.resetCachedMaterial(), mm._rebuildGeometries();
-         for (const mm of this._virtualScenes) mm.resetCachedMaterial(), mm._rebuildGeometries();
-         super._rebuildBuffers()
+       isServerRateLimited(UU) {
+         const pU = this.serverLimits[UU || "events"] || !1;
+         return !1 !== pU && (new Date).getTime() < pU
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4598-L4599` → after: `L4716-L4720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4716-L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4716-L4720) · [Before (L4598-L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4598-L4599)

```diff
-       getFontOffset(mm) {
-         return bm(mm)
+     };
+     const Qh = jd("[RemoteConfig]");
+     var th = class {
+       constructor(UU) {
+         this._instance = UU
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4601-L4602` → after: `L4722-L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4722-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4722-L4724) · [Before (L4601-L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4601-L4602)

```diff
-       enterPointerlock() {
-         this._renderingCanvas && Dm(this._renderingCanvas)
+       get remoteConfig() {
+         var UU;
+         return null === (UU = sa._POSTHOG_REMOTE_CONFIG) || void 0 === UU || null === (UU = UU[this._instance.config.token]) || void 0 === UU ? void 0 : UU.config
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4604-L4605` → after: `L4726-L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4726-L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4726-L4728) · [Before (L4604-L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4604-L4605)

```diff
-       exitPointerlock() {
-         document.exitPointerLock && document.exitPointerLock()
+       _loadRemoteConfigJs(UU) {
+         var pU, aU, EU;
+         (null === (pU = sa.__PosthogExtensions__) || void 0 === pU ? void 0 : pU.loadExternalDependency) ? null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this._instance, "remote-config", (() = … [truncated]
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4607-L4608` → after: `L4730-L4735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4730-L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4730-L4735) · [Before (L4607-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4607-L4608)

```diff
-       beginFrame() {
-         this._measureFps(), super.beginFrame()
+       _loadRemoteConfigJSON(UU) {
+         this._instance._send_request({
+           method: "GET",
+           url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
+           callback: UU
+         })
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4610-L4664` → after: `L4737-L4745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4737-L4745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4737-L4745) · [Before (L4610-L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4610-L4664)

```diff
-       _deletePipelineContext(mm) {
-         const xm = mm;
-         xm && xm.program && xm.transformFeedback && (this.deleteTransformFeedback(xm.transformFeedback), xm.transformFeedback = null), super._deletePipelineContext(mm)
-       }
-       createShaderProgram(mm, xm, Qm, am, Xm) {
-         let Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         Xm = Xm || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const nm = super.createShaderProgram(mm, xm, Qm, am, Xm, Om);
-         return this.onAfterShaderCompilationObservable.notifyObservers(this), nm
-       }
-       _createShaderProgram(mm, xm, Qm, am) {
-         let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const Om = am.createProgram();
-         if (mm.program = Om, !Om) throw new Error("Unable to create program");
-         if (am.attachShader(Om, xm), am.attachShader(Om, Qm), this.webGLVersion > 1 && Xm) {
-           const xm = this.createTransformFeedback();
- ... (39 more removed lines; see GitHub link above)
+       load() {
+         try {
+           if (this.remoteConfig) return Qh.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
+           if (this._instance._shouldDisableFlags()) return void Qh.warn("Remote config is disabled. Falling back to local config.");
+           this._loadRemoteConfigJs((UU => {
+             if (!UU) return Qh.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((UU => {
+               this._onRemoteConfig(UU.json, UU)
+             }));
+             this._onRemoteConfig(UU)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4668-L4695` → after: `L4751-L4761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4751-L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4751-L4761) · [Before (L4668-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4668-L4695)

```diff
-       wrapWebGLTexture(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-           Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const nm = new ym.e(mm, this._gl),
-           gm = new am.c(this, 15, !0);
-         return gm._hardwareTexture = nm, gm.baseWidth = Xm, gm.baseHeight = Om, gm.width = Xm, gm.height = Om, gm.isReady = !0, gm.useMipMaps = xm, this.updateTextureSamplingMode(Qm, gm), gm
-       }
-       updateWrappedWebGLTexture(mm, xm) {
-         if (15 !== mm.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
-         for (const am of this._renderTargetWrapperCache)
-           if (am.textures?.includes(mm)) {
-             if (am.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
-             if (am._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
-           } mm._hardwareTexture = new ym.e(xm, this._gl), mm.isReady = !0, mm._cachedCoordinatesMode = null, mm._cachedWrapU = null, mm._cachedWrapV = null, mm._cachedWrapR = null, mm._cachedAnisotropicFilteringLevel = null;
- ... (12 more removed lines; see GitHub link above)
+       _onRemoteConfig(UU, pU) {
+         !UU && pU && (0 === pU.statusCode ? pU.error || Qh.warn("Failed to fetch remote config from PostHog.") : Qh.error("Failed to fetch remote config from PostHog."));
+         try {
+           this._instance._onRemoteConfig(UU ? {
+             ok: !0,
+             config: UU
+           } : {
+             ok: !1
+           })
+         } catch (UU) {
+           Qh.error("Error applying remote config", UU)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4697-L4761` → after: `L4763-L4767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4763-L4767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4763-L4767) · [Before (L4697-L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4697-L4761)

```diff
-       }
-       _uploadImageToTexture(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const Xm = this._gl,
-           Om = this._getWebGLTextureType(mm.type),
-           nm = this._getInternalFormat(mm.format),
-           gm = this._getRGBABufferInternalSizedFormat(mm.type, nm),
-           Ym = mm.isCube ? Xm.TEXTURE_CUBE_MAP : Xm.TEXTURE_2D;
-         this._bindTextureDirectly(Ym, mm, !0), this._unpackFlipY(mm.invertY);
-         let cm = Xm.TEXTURE_2D;
-         mm.isCube && (cm = Xm.TEXTURE_CUBE_MAP_POSITIVE_X + Qm), Xm.texImage2D(cm, am, gm, nm, Om, xm), this._bindTextureDirectly(Ym, null, !0)
-       }
-       updateTextureComparisonFunction(mm, xm) {
-         if (1 === this.webGLVersion) return void Km.c.Error("WebGL 1 does not support texture comparison.");
-         const Qm = this._gl;
- ... (49 more removed lines; see GitHub link above)
+         if (!1 !== (null == UU ? void 0 : UU.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
+           var aU;
+           null === (aU = this._instance.featureFlags) || void 0 === aU || aU.ensureFlagsLoaded()
+         } catch (UU) {
+           Qh.error("Error loading feature flags", UU)
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4765-L4799` → after: `L4770-L4802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4770-L4802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4770-L4802) · [Before (L4765-L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4765-L4799)

```diff
-       const am = 0 === mm;
-       this._alphaState.setAlphaBlend(!am, Qm), this._alphaState.setAlphaMode(mm, Qm), xm || (this.depthCullingState.depthMask = am), this._alphaMode[Qm] = mm
-     });
-     let om = !1;
-     ! function() {
-       if (om) return;
-       om = !0;
-       const mm = new WeakMap,
-         xm = new WeakMap,
-         Qm = new WeakMap,
-         am = new WeakMap;
-       Om.ThinEngine.prototype.getAlphaToCoverage = function() {
-         return mm.get(this) ?? !1
-       }, Om.ThinEngine.prototype.setAlphaToCoverage = function(Qm) {
-         (mm.get(this) !== Qm || this._gl && xm.get(this) !== this._gl) && (mm.set(this, Qm), this._gl && (Qm ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), xm.set(this, this._gl)))
-       }, Object.defineProperty(Om.ThinEngine.prototype, "currentSampleCount", {
- ... (19 more removed lines; see GitHub link above)
+     };
+     var Jh = Uint8Array,
+       yh = Uint16Array,
+       kh = Uint32Array,
+       oh = new Jh([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
+       gh = new Jh([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
+       mh = new Jh([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       wh = function(UU, pU) {
+         for (var aU = new yh(31), EU = 0; 31 > EU; ++EU) aU[EU] = pU += 1 << UU[EU - 1];
+         var cU = new kh(aU[30]);
+         for (EU = 1; 30 > EU; ++EU)
+           for (var XU = aU[EU]; aU[EU + 1] > XU; ++XU) cU[XU] = XU - aU[EU] << 5 | EU;
+         return [aU, cU]
+       },
+       Oh = wh(oh, 2),
+       UD = Oh[1];
+ ... (17 more added lines; see GitHub link above)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4801-L4812` → after: `L4804-L4888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4804-L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4804-L4888) · [Before (L4801-L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4801-L4812)

```diff
-       }
- 
-       function xm(mm) {
-         return function(xm, Qm, Xm, Om, nm, gm, Ym, cm) {
-           let Km = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             ym = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const em = mm ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             Fm = mm ? 10 : 11,
-             bm = new am.c(this, Fm);
-           bm.baseWidth = Qm, bm.baseHeight = Xm, bm.baseDepth = Om, bm.width = Qm, bm.height = Xm, bm.depth = Om, bm.format = nm, bm.type = ym, bm.generateMipMaps = gm, bm.samplingMode = cm, mm ? bm.is3D = !0 : bm.is2DArray = !0, this._doNotHandleContextLost || (bm._bufferView =  … [truncated]
-           const Vm = this._getSamplingParameters(cm, gm);
-           return this._gl.texParameteri(em, this._gl.TEXTURE_MAG_FILTER, Vm.mag), this._gl.texParameteri(em, this._gl.TEXTURE_MIN_FILTER, Vm.min), gm && this._gl.generateMipmap(em), this._bindTextureDirectly(em, null), this._internalTexturesCache.push(bm), bm
+       },
+       dD = new Jh(288);
+     for (ED = 0; 144 > ED; ++ED) dD[ED] = 8;
+     for (ED = 144; 256 > ED; ++ED) dD[ED] = 9;
+     for (ED = 256; 280 > ED; ++ED) dD[ED] = 7;
+     for (ED = 280; 288 > ED; ++ED) dD[ED] = 8;
+     var HD = new Jh(32);
+     for (ED = 0; 32 > ED; ++ED) HD[ED] = 5;
+     var sD = XD(dD, 9, 0),
+       hD = XD(HD, 5, 0),
+       DD = function(UU) {
+         return (UU / 8 | 0) + (7 & UU && 1)
+       },
+       vD = function(UU, pU, aU) {
+         (null == pU || 0 > pU) && (pU = 0), (null == aU || aU > UU.length) && (aU = UU.length);
+         var EU = new(UU instanceof yh ? yh : UU instanceof kh ? kh : Jh)(aU - pU);
+ ... (69 more added lines; see GitHub link above)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4814-L4857` → after: `L4890-L4981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4890-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4890-L4981) · [Before (L4814-L4857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4814-L4857)

```diff
-       }
- 
-       function Qm(mm) {
-         return function(xm, Qm, am, Xm) {
-           let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const gm = mm ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             Ym = this._getWebGLTextureType(nm),
-             cm = this._getInternalFormat(am),
-             Km = this._getRGBABufferInternalSizedFormat(nm, am);
-           this._bindTextureDirectly(gm, xm, !0), this._unpackFlipY(void 0 === Xm || !!Xm), this._doNotHandleContextLost || (xm._bufferView = Qm, xm.format = am, xm.invertY = Xm, xm._compression = Om), xm.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Om && … [truncated]
-         }
-       }
-       Tm || (Tm = !0, Om.ThinEngine.prototype.updateRawTexture = function(mm, xm, Qm, am) {
-         let Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
- ... (28 more removed lines; see GitHub link above)
+         return [new Jh(nU), MU]
+       },
+       KD = function(UU, pU, aU) {
+         return -1 == UU.s ? Math.max(KD(UU.l, pU, aU + 1), KD(UU.r, pU, aU + 1)) : pU[UU.s] = aU
+       },
+       VD = function(UU) {
+         for (var pU = UU.length; pU && !UU[--pU];);
+         for (var aU = new yh(++pU), EU = 0, cU = UU[0], XU = 1, dU = function(UU) {
+             aU[EU++] = UU
+           }, HU = 1; pU >= HU; ++HU)
+           if (UU[HU] == cU && HU != pU) ++XU;
+           else {
+             if (!cU && XU > 2) {
+               for (; XU > 138; XU -= 138) dU(32754);
+               XU > 2 && (dU(XU > 10 ? XU - 11 << 5 | 28690 : XU - 3 << 5 | 12305), XU = 0)
+             } else if (XU > 3) {
+ ... (76 more added lines; see GitHub link above)
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4859-L4908` → after: `L4983-L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L4983-L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L4983-L5027) · [Before (L4859-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4859-L4908)

```diff
-           this._bindTextureDirectly(cm.TEXTURE_CUBE_MAP, ym, !0);
-           for (let Qm = 0; Qm < 6; Qm++) Ym ? cm.compressedTexImage2D(cm.TEXTURE_CUBE_MAP_POSITIVE_X + Qm, xm, this.getCaps().s3tc[Ym], ym.width, ym.height, 0, void 0) : cm.texImage2D(cm.TEXTURE_CUBE_MAP_POSITIVE_X + Qm, xm, mm, ym.width, ym.height, 0, Fm, em, null);
-           this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null)
-         }
-         this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, ym, !0), mm && Om && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP);
-         const Dm = this._getSamplingParameters(gm, Om);
-         return cm.texParameteri(cm.TEXTURE_CUBE_MAP, cm.TEXTURE_MAG_FILTER, Dm.mag), cm.texParameteri(cm.TEXTURE_CUBE_MAP, cm.TEXTURE_MIN_FILTER, Dm.min), cm.texParameteri(cm.TEXTURE_CUBE_MAP, cm.TEXTURE_WRAP_S, cm.CLAMP_TO_EDGE), cm.texParameteri(cm.TEXTURE_CUBE_MAP, cm.TEXTURE_ … [truncated]
-       }, Om.ThinEngine.prototype.updateRawCubeTexture = function(xm, Qm, am, Xm, Om) {
-         let nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           gm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         xm._bufferViewArray = Qm, xm.format = am, xm.type = Xm, xm.invertY = Om, xm._compression = nm;
-         const Ym = this._gl,
-           cm = this._getWebGLTextureType(Xm);
-         let Km = this._getInternalFormat(am);
-         const ym = this._getRGBABufferInternalSizedFormat(Xm);
-         let em = !1;
- ... (34 more removed lines; see GitHub link above)
+           if (!pU || 8 > dU)
+             for (var DU = 0; dU >= DU; DU += 65535) {
+               var vU = DU + 65535;
+               dU > vU ? hU = CD(sU, hU, UU.subarray(DU, vU)) : (sU[DU] = XU, hU = CD(sU, hU, UU.subarray(DU, dU)))
+             } else {
+               for (var AU = TD[pU - 1], nU = AU >>> 13, MU = 8191 & AU, KU = (1 << aU) - 1, VU = new yh(32768), bU = new yh(KU + 1), CU = Math.ceil(aU / 3), rU = 2 * CU, TU = function(pU) {
+                   return (UU[pU] ^ UU[pU + 1] << CU ^ UU[pU + 2] << rU) & KU
+                 }, fU = new kh(25e3), WU = new yh(288), qU = new yh(32), lU = 0, RU = 0, FU = (DU = 0, 0), PU = 0, IU = 0; dU > DU; ++DU) {
+                 var ZU = TU(DU),
+                   xU = 32767 & DU,
+                   zU = bU[ZU];
+                 if (VU[xU] = zU, bU[ZU] = xU, DU >= PU) {
+                   var BU = dU - DU;
+                   if ((lU > 7e3 || FU > 24576) && BU > 423) {
+                     hU = rD(UU, sU, 0, fU, WU, qU, RU, FU, IU, DU - IU, hU), FU = lU = RU = 0, IU = DU;
+                     for (var uU = 0; 286 > uU; ++uU) WU[uU] = 0;
+ ... (29 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L4911-L5143` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5030) · [Before (L4911-L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L4911-L5143)

```diff
-               this._bindTextureDirectly(Fm.TEXTURE_CUBE_MAP, null)
-             } else this.updateRawCubeTexture(bm, nm, Xm, Om, em);
-             bm.isReady = !0, Qm?.removePendingData(bm), bm.onLoadedObservable.notifyObservers(bm), bm.onLoadedObservable.clear(), cm && cm()
-           };
-         return this._loadFile(xm, (mm => {
-           Dm(mm).catch((mm => {
-             Vm(void 0, mm)
-           }))
-         }), void 0, Qm?.offlineProvider, !0, Vm), bm
-       }, Om.ThinEngine.prototype.createRawTexture2DArray = xm(!1), Om.ThinEngine.prototype.createRawTexture3D = xm(!0), Om.ThinEngine.prototype.updateRawTexture2DArray = Qm(!1), Om.ThinEngine.prototype.updateRawTexture3D = Qm(!0))
-     }();
-     var rm = Qm(43782);
-     let dm = !1;
-     dm || (dm = !0, Om.ThinEngine.prototype._readTexturePixelsSync = function(mm, xm, Qm) {
-       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
- ... (217 more removed lines; see GitHub link above)
+               hU = rD(UU, sU, XU, fU, WU, qU, RU, FU, IU, DU - IU, hU)
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5145-L5170` → after: `L5032-L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5032-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5032-L5089) · [Before (L5145-L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5145-L5170)

```diff
-             const bm = {
-                 samplingModes: nm,
-                 generateMipMaps: xm[0].generateMipMaps,
-                 generateDepthBuffer: this._generateDepthBuffer,
-                 generateStencilBuffer: this._generateStencilBuffer,
-                 generateDepthTexture: Qm,
-                 depthTextureFormat: Xm,
-                 types: gm,
-                 formats: Ym,
-                 textureCount: am,
-                 targetTypes: cm,
-                 faceIndex: Km,
-                 layerIndex: ym,
-                 layerCounts: em,
-                 label: this.label
-               },
- ... (10 more removed lines; see GitHub link above)
+           return vD(HU, 0, EU + DD(hU) + 8)
+         }(XU = UU, null == (dU = pU).level ? 6 : dU.level, null == dU.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(XU.length)))) : 12 + dU.mem, HU, 0, !0)),
+         hU = sU.length;
+       return function(UU, pU) {
+         var aU = pU.filename;
+         if (UU[0] = 31, UU[1] = 139, UU[2] = 8, UU[8] = 2 > pU.level ? 4 : 9 == pU.level ? 2 : 0, UU[9] = 3, 0 != pU.mtime && WD(UU, 4, Math.floor(new Date(pU.mtime || Date.now()) / 1e3)), aU) {
+           UU[3] = 8;
+           for (var EU = 0; aU.length >= EU; ++EU) UU[EU + 10] = aU.charCodeAt(EU)
+         }
+       }(sU, pU), WD(sU, hU - 8, aU.d()), WD(sU, hU - 4, EU), sU
+     }
+     const lD = !!Ea || !!aa,
+       RD = new WeakMap,
+       FD = "text/plain";
+     let PD = 0,
+       ID = !1;
+ ... (42 more added lines; see GitHub link above)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5173-L5176` → after: `L5100-L5221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5100-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5100-L5221) · [Before (L5173-L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5173-L5176)

```diff
-         } else {
-           const xm = {};
-           if (xm.generateDepthBuffer = this._generateDepthBuffer, xm.generateMipMaps = this.texture?.generateMipMaps ?? !1, xm.generateStencilBuffer = this._generateStencilBuffer, xm.samplingMode = this.texture?.samplingMode, xm.type = this.texture?.type, xm.format = this.texture … [truncated]
-           else {
+         }
+         if (aU === Wh.Base64) {
+           const UU = function(UU) {
+               return UU ? btoa(encodeURIComponent(UU).replace(/%([0-9A-F]{2})/g, ((UU, pU) => String.fromCharCode(parseInt(pU, 16))))) : UU
+             }(es(pU)),
+             aU = (UU => "data=" + encodeURIComponent("string" == typeof UU ? UU : es(UU)))(UU);
+           return {
+             contentType: "application/x-www-form-urlencoded",
+             body: aU,
+             estimatedSize: new Blob([aU]).size
+           }
+         }
+         const EU = es(pU);
+         return {
+           contentType: "application/json",
+           body: EU,
+ ... (106 more added lines; see GitHub link above)
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5178-L5180` → after: `L5223-L5224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5223-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5223-L5224) · [Before (L5178-L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5178-L5180)

```diff
-               width: this.width,
-               height: this.height,
-               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
+               statusCode: aU.status,
+               text: aU.responseText
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5182` → after: `L5226-L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5226-L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5226-L5229) · [Before (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5182)

```diff
-             mm = this._engine.createRenderTargetTexture(Qm, xm)
+             if (200 === aU.status) try {
+               EU.json = JSON.parse(aU.responseText)
+             } catch (UU) {}
+             null === (pU = UU.callback) || void 0 === pU || pU.call(UU, EU, GD((() => aU.getResponseHeader("Retry-After"))))
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5184-L5194` → after: `L5231-L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5231-L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5231-L5248) · [Before (L5184-L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5184-L5194)

```diff
-           mm.texture && (mm.texture.isReady = !0)
-         }
-         return mm
-       }
-       _swapRenderTargetWrapper(mm) {
-         if (this._textures && mm._textures)
-           for (let xm = 0; xm < this._textures.length; ++xm) this._textures[xm]._swapAndDie(mm._textures[xm], !1), mm._textures[xm].isReady = !0;
-         this._depthStencilTexture && mm._depthStencilTexture && (this._depthStencilTexture._swapAndDie(mm._depthStencilTexture), mm._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
-       }
-       _rebuild() {
-         const mm = this._cloneRenderTargetWrapper();
+         }, aU.send(dU)
+       },
+       iD = UU => {
+         const pU = uD(UU);
+         if (!pU) return;
+         const {
+           url: aU,
+           encodedBody: EU
+         } = pU, {
+           contentType: cU,
+           body: XU,
+           estimatedSize: dU
+         } = null != EU ? EU : {}, HU = new Headers;
+         Qd(UU.headers, (function(UU, pU) {
+           HU.append(pU, UU)
+         })), cU && HU.append("Content-Type", cU);
+ ... (2 more added lines; see GitHub link above)
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5196-L5200` → after: `L5250-L5331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5250-L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5250-L5331) · [Before (L5196-L5200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5196-L5200)

```diff
-           if (this._depthStencilTexture) {
-             const xm = this._depthStencilTexture.samplingMode,
-               Qm = this._depthStencilTexture.format,
-               am = 2 === xm || 3 === xm || 11 === xm;
-             mm.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, am, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Qm, this._depthStencilTextureLabel)
+           const pU = new ca;
+           sU = {
+             signal: pU.signal,
+             timeout: setTimeout((() => {
+               hU = !0;
+               try {
+                 pU.abort(Dc("AbortError", "PostHog request timed out" + ((aU = UU.timeout) ? ` after ${aU}ms` : "")))
+               } catch (UU) {
+                 vU(UU)
+               }
+               var aU
+             }), UU.timeout)
+           }
+         }
+         let DU = !1;
+         const vU = pU => {
+ ... (66 more added lines; see GitHub link above)
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5202` → after: `L5333-L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5333-L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5333-L5337) · [Before (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5202)

```diff
-           this.samples > 1 && mm.setSamples(this.samples), mm._swapRenderTargetWrapper(this), mm.dispose()
+           Sd.warn(`Beacon of ~${null!=dU?dU:0} bytes was rejected by the browser, falling back to ${aa?"fetch":"XHR"}`), aa ? iD(rc(rc({}, UU), {}, {
+             _keepaliveDisabled: !0
+           })) : SD(UU)
+         } catch (UU) {
+           Sd.warn("Beacon send failed", UU)
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5205-L5208` → after: `L5452-L5453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5452-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5452-L5453) · [Before (L5205-L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5205-L5208)

```diff
-       releaseTextures() {
-         if (this._textures)
-           for (let mm = 0; mm < this._textures.length; ++mm) this._textures[mm].dispose();
-         this._textures = null
+       enable() {
+         this._isPaused = !1, this._setFlushTimeout()
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5210-L5211` → after: `L5455-L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5455-L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5455-L5458) · [Before (L5210-L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5210-L5211)

```diff
-       dispose() {
-         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       _setFlushTimeout() {
+         this._isPaused || (this._flushTimeout = setTimeout((() => {
+           this._clearFlushTimeout(), this._flush()
+         }), this._flushTimeoutMs))
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5213-L5223` → after: `L5460-L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5460-L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5460-L5463) · [Before (L5213-L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5213-L5223)

```diff
-     }
-     class hm extends fm {
-       setDepthStencilTexture(mm) {
-         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(mm, xm), !mm) return;
-         const Qm = this._engine,
-           am = this._context,
-           Xm = mm._hardwareTexture;
-         if (Xm && mm._autoMSAAManagement && this._MSAAFramebuffer) {
-           const xm = Qm._currentFramebuffer;
-           Qm._bindUnboundFramebuffer(this._MSAAFramebuffer), am.framebufferRenderbuffer(am.FRAMEBUFFER, (0, Gm.c)(mm.format) ? am.DEPTH_STENCIL_ATTACHMENT : am.DEPTH_ATTACHMENT, am.RENDERBUFFER, Xm.getMSAARenderBuffer()), Qm._bindUnboundFramebuffer(xm)
+       _flush() {
+         if (this._queue.length > 0) {
+           const UU = this._formatQueue();
+           for (const pU in UU) this._sendRequestSafely(UU[pU])
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5226-L5282` → after: `L5466-L5470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5466-L5470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5466-L5470) · [Before (L5226-L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5226-L5282)

```diff
-       constructor(mm, xm, Qm, am, Xm) {
-         super(mm, xm, Qm, am), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = Xm
-       }
-       _cloneRenderTargetWrapper() {
-         let mm;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (mm = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), mm.texture.isReady = !0) : mm = super._cloneRenderTargetWrapper(), mm
-       }
-       _swapRenderTargetWrapper(mm) {
-         super._swapRenderTargetWrapper(mm), mm._framebuffer = this._framebuffer, mm._depthStencilBuffer = this._depthStencilBuffer, mm._MSAAFramebuffer = this._MSAAFramebuffer, mm._colorTextureArray = this._colorTextureArray, mm._depthStencilTextureArray = this._depthStencilTextu … [truncated]
-       }
-       createDepthStencilTexture() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
- ... (41 more removed lines; see GitHub link above)
+       _sendRequestSafely(UU, pU) {
+         try {
+           this._sendRequest(UU, pU)
+         } catch (UU) {
+           Sd.error(UU)
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5286-L5289` → after: `L5473-L5474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5473-L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5473-L5474) · [Before (L5286-L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5286-L5289)

```diff
-       setTexture(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(mm, xm, Qm), this._bindTextureRenderTarget(mm, xm)
+       _clearFlushTimeout() {
+         clearTimeout(this._flushTimeout), this._flushTimeout = void 0
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5291-L5296` → after: `L5476-L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5476-L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5476-L5493) · [Before (L5291-L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5291-L5296)

```diff
-       setLayerAndFaceIndices(mm, xm) {
-         if (super.setLayerAndFaceIndices(mm, xm), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const Qm = this._attachments?.length ?? this.textures.length;
-         for (let am = 0; am < Qm; am++) {
-           const mm = this.textures[am];
-           mm && (mm.is2DArray || mm.is3D ? this._bindTextureRenderTarget(mm, am, this.layerIndices[am]) : mm.isCube ? this._bindTextureRenderTarget(mm, am, this.faceIndices[am]) : this._bindTextureRenderTarget(mm, am))
+       _formatQueue() {
+         const UU = {},
+           pU = {};
+         Qd(this._queue, (aU => {
+           var EU;
+           const cU = aU,
+             XU = ((cU ? cU.batchKey : null) || cU.url) + (cU.batchGroup ? `:${cU.batchGroup}` : "");
+           la(UU[XU]) && (UU[XU] = rc(rc({}, cU), {}, {
+             data: [],
+             callback: void 0,
+             fireCallbackOnDrop: void 0
+           }), pU[XU] = []), null === (EU = UU[XU].data) || void 0 === EU || EU.push(cU.data), cU.callback && pU[XU].push(cU.callback)
+         }));
+         for (const aU in pU) {
+           const EU = pU[aU];
+           EU.length && (UU[aU].callback = UU => {
+ ... (2 more added lines; see GitHub link above)
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5299-L5501` → after: `L5497-L5583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5497-L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5497-L5583) · [Before (L5299-L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5299-L5501)

```diff
-       setLayerAndFaceIndex() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           xm = arguments.length > 1 ? arguments[1] : void 0,
-           Qm = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(mm, xm, Qm), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const am = this.textures[mm];
-         am.is2DArray || am.is3D ? this._bindTextureRenderTarget(this.textures[mm], mm, this.layerIndices[mm]) : am.isCube && this._bindTextureRenderTarget(this.textures[mm], mm, this.faceIndices[mm])
-       }
-       resolveMSAATextures() {
-         const mm = this._engine,
-           xm = mm._currentFramebuffer;
-         mm._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), mm._bindUnboundFramebuffer(xm)
-       }
-       dispose() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const xm = this._context;
- ... (187 more removed lines; see GitHub link above)
+     };
+     const kD = ["retriesPerformedSoFar"];
+     var oD = class {
+         constructor(UU) {
+           this._instance = UU, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
+         }
+         resume() {
+           if (!la(mp) && "onLine" in mp.navigator) {
+             if (this._areWeOnline = mp.navigator.onLine, this._onlineListener) return;
+             this._onlineListener = () => {
+               this._areWeOnline = !0, this._flush()
+             }, this._offlineListener = () => {
+               this._areWeOnline = !1
+             }, wd(mp, "online", this._onlineListener), wd(mp, "offline", this._offlineListener)
+           }
+         }
+ ... (71 more added lines; see GitHub link above)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5503-L5507` → after: `L5585-L5679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5585-L5679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5585-L5679) · [Before (L5503-L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5503-L5507)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(em.d.prototype, "loadingUIBackgroundColor", {
-       set: function(mm) {
-         this.loadingScreen.loadingUIBackgroundColor = mm
+       gD = class {
+         constructor(UU) {
+           this._instance = UU, this._updateScrollData = () => {
+             var UU, pU, aU, EU;
+             this._context || (this._context = {});
+             const cU = this.scrollElement(),
+               XU = this.scrollY(),
+               dU = cU ? Math.max(0, cU.scrollHeight - cU.clientHeight) : 0,
+               HU = XU + ((null == cU ? void 0 : cU.clientHeight) || 0),
+               sU = (null == cU ? void 0 : cU.scrollHeight) || 0;
+             this._context.lastScrollY = Math.ceil(XU), this._context.maxScrollY = Math.max(XU, null !== (UU = this._context.maxScrollY) && void 0 !== UU ? UU : 0), this._context.maxScrollHeight = Math.max(dU, null !== (pU = this._context.maxScrollHeight) && void 0 !== pU ? pU : 0 … [truncated]
+           }
+         }
+         get _scrollRoot() {
+           return this._instance.config.scroll_root_selector
+         }
+ ... (79 more added lines; see GitHub link above)
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5509-L5663` → after: `L5681-L5684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5681-L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5681-L5684) · [Before (L5509-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5509-L5663)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), Jm();
-     let Mm = !1;
-     Mm || (Mm = !0, em.d.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, em.d.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, em.d.prototype.setDepthFunction = function(mm) {
-       this._depthCullingState.depthFunc = mm
-     }, em.d.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, em.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, em.d.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (139 more removed lines; see GitHub link above)
+       OD = class {
+         on(UU, pU) {
+           return this._events[UU] || (this._events[UU] = []), this._events[UU].push(pU), () => {
+             this._events[UU] = this._events[UU].filter((UU => UU !== pU))
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5727-L5747` → after: `L5687-L5689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5687-L5689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5687-L5689) · [Before (L5727-L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5727-L5747)

```diff
-         Xm.forEach(((mm, xm) => {
-           Om[mm] = xm
-         }));
-         for (const Km of Ym.getAttributes(this, nm)) gm.push(Km)
-       }
-       dispose() {
-         this._uniforms = {}, this._isDisposed = !0
-       }
-       _cacheMatrix(mm, xm) {
-         const Qm = this._valueCache[mm],
-           am = xm.updateFlag;
-         if (void 0 !== Qm && Qm === am) return !1;
-         const Xm = xm.bxm();
-         let Om = this._matrixValueCache[mm];
-         if (void 0 !== Qm && null !== Qm && void 0 !== Om) {
-           let xm = !0;
- ... (5 more removed lines; see GitHub link above)
+         emit(UU, pU) {
+           for (const aU of this._events[UU] || []) aU(pU);
+           for (const aU of this._events["*"] || []) aU(UU, pU)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5749-L5854` → after: `L5691-L5699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5691-L5699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5691-L5699) · [Before (L5749-L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5749-L5854)

```diff
-         return void 0 === Om && (Om = this._matrixValueCache[mm] = new Float32Array(16)), Om.set(Xm), this._valueCache[mm] = am, !0
-       }
-       _cacheFloat2(mm, xm, Qm) {
-         let am = this._valueCache[mm];
-         if (!am || 2 !== am.length) return am = [xm, Qm], this._valueCache[mm] = am, !0;
-         let Xm = !1;
-         return am[0] !== xm && (am[0] = xm, Xm = !0), am[1] !== Qm && (am[1] = Qm, Xm = !0), Xm
-       }
-       _cacheFloat3(mm, xm, Qm, am) {
-         let Xm = this._valueCache[mm];
-         if (!Xm || 3 !== Xm.length) return Xm = [xm, Qm, am], this._valueCache[mm] = Xm, !0;
-         let Om = !1;
-         return Xm[0] !== xm && (Xm[0] = xm, Om = !0), Xm[1] !== Qm && (Xm[1] = Qm, Om = !0), Xm[2] !== am && (Xm[2] = am, Om = !0), Om
-       }
-       _cacheFloat4(mm, xm, Qm, am, Xm) {
-         let Om = this._valueCache[mm];
- ... (90 more removed lines; see GitHub link above)
+         constructor() {
+           this._events = {}
+         }
+       };
+     const Uv = jd("[SessionId]"),
+       pv = 864e5;
+     var av = class {
+       on(UU, pU) {
+         return this._eventEmitter.on(UU, pU)
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5856-L5857` → after: `L5701-L5741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5701-L5741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5701-L5741) · [Before (L5856-L5857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5856-L5857)

```diff
-       setFloat3(mm, xm, Qm, am) {
-         this._cacheFloat3(mm, xm, Qm, am) && (this.engine.setFloat3(this._uniforms[mm], xm, Qm, am) || (this._valueCache[mm] = null))
+       constructor(UU, pU, aU) {
+         var EU;
+         if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new OD, this._sessionHasBeenIdleTooLong = (UU, pU) => !(!xa(UU) || ! … [truncated]
+         if ("always" === UU.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
+         this._config = UU.config, this._persistence = UU.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = pU || dH, this._w … [truncated]
+         const cU = this._config.persistence_name || this._config.token;
+         if (this._sessionTimeoutMs = 1e3 * oa(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Uv.createLogger("session_idle_timeout_seconds"), 1800), UU.register({
+             $configured_session_timeout_ms: this._sessionTimeoutMs
+           }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + cU + "_window_id", this._primary_window_exists_storage_key = "ph_" + cU + "_primary_window_exists", this._canUseSessionStorage()) {
+           const UU = PH._parse(this._window_id_storage_key),
+             pU = PH._parse(this._primary_window_exists_storage_key);
+           UU && !pU ? this._windowId = UU : PH._remove(this._window_id_storage_key), PH._set(this._primary_window_exists_storage_key, !0)
+         }(null === (EU = this._config.bootstrap) || void 0 === EU ? void 0 : EU.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
+       }
+       get sessionTimeoutMs() {
+         return this._sessionTimeoutMs
+ ... (25 more added lines; see GitHub link above)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5859-L5860` → after: `L5743-L5746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5743-L5746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5743-L5746) · [Before (L5859-L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5859-L5860)

```diff
-       setVector4(mm, xm) {
-         this._cacheFloat4(mm, xm.x, xm.y, xm.z, xm.w) && (this.engine.setFloat4(this._uniforms[mm], xm.x, xm.y, xm.z, xm.w) || (this._valueCache[mm] = null))
+       _useCrossTabRefreshHardening() {
+         var UU;
+         const pU = null === (UU = this._config) || void 0 === UU ? void 0 : UU.persistence_save_debounce_ms;
+         return xa(pU) && pU > 0
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5862-L5863` → after: `L5748-L5749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5748-L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5748-L5749) · [Before (L5862-L5863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5862-L5863)

```diff
-       setQuaternion(mm, xm) {
-         this._cacheFloat4(mm, xm.x, xm.y, xm.z, xm.w) && (this.engine.setFloat4(this._uniforms[mm], xm.x, xm.y, xm.z, xm.w) || (this._valueCache[mm] = null))
+       _refreshSessionIdFromStorage() {
+         this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(wU) : (this._persistence.flush(), this._persistence.load())
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5865-L5866` → after: `L5751-L5758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5751-L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5751-L5758) · [Before (L5865-L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5865-L5866)

```diff
-       setFloat4(mm, xm, Qm, am, Xm) {
-         this._cacheFloat4(mm, xm, Qm, am, Xm) && (this.engine.setFloat4(this._uniforms[mm], xm, Qm, am, Xm) || (this._valueCache[mm] = null))
+       _flushPendingActivityTimestamp() {
+         var UU;
+         if (Pa(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
+         this._refreshSessionIdFromStorage();
+         const [, pU, aU] = this._getSessionId();
+         pU === this._sessionId && aU === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
+           [wU]: [this._sessionActivityTimestamp, null !== (UU = this._sessionId) && void 0 !== UU ? UU : null, this._sessionStartTimestamp]
+         }), this._persistence.flush())
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5868-L5869` → after: `L5760-L5762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5760-L5762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5760-L5762) · [Before (L5868-L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5868-L5869)

```diff
-       setColor3(mm, xm) {
-         this._cacheFloat3(mm, xm.r, xm.g, xm.b) && (this.engine.setFloat3(this._uniforms[mm], xm.r, xm.g, xm.b) || (this._valueCache[mm] = null))
+       _freshestActivityTimestamp() {
+         const [UU] = this._getSessionId(), pU = xa(UU) ? UU : 0, aU = xa(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
+         return Math.max(pU, aU)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5871-L5872` → after: `L5764-L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5764-L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5764-L5765) · [Before (L5871-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5871-L5872)

```diff
-       setColor4(mm, xm, Qm) {
-         this._cacheFloat4(mm, xm.r, xm.g, xm.b, Qm) && (this.engine.setFloat4(this._uniforms[mm], xm.r, xm.g, xm.b, Qm) || (this._valueCache[mm] = null))
+       _isSessionIdleAfterCrossTabRefresh(UU) {
+         return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(UU, this._freshestActivityTimestamp())
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5874-L5875` → after: `L5767-L5769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5767-L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5767-L5769) · [Before (L5874-L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5874-L5875)

```diff
-       setDirectColor4(mm, xm) {
-         this._cacheFloat4(mm, xm.r, xm.g, xm.b, xm.a) && (this.engine.setFloat4(this._uniforms[mm], xm.r, xm.g, xm.b, xm.a) || (this._valueCache[mm] = null))
+       _getSessionId() {
+         const UU = this._persistence.props[wU];
+         return Ta(UU) && 2 === UU.length && UU.push(UU[0]), UU || [0, null, 0]
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5877-L5878` → after: `L5771-L5772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5771-L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5771-L5772) · [Before (L5877-L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5877-L5878)

```diff
-       _getVertexShaderCode() {
-         return this.vertexShader ? this.engine._getShaderSource(this.vertexShader) : null
+       resetSessionId() {
+         this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5880-L5881` → after: `L5774-L5805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5774-L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5774-L5805) · [Before (L5880-L5881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5880-L5881)

```diff
-       _getFragmentShaderCode() {
-         return this.fragmentShader ? this.engine._getShaderSource(this.fragmentShader) : null
+       setBootstrapSessionId(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const aU = function(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
+           try {
+             const aU = (UU => {
+               const pU = UU.replace(/-/g, "");
+               if (32 !== pU.length) throw new Error("Not a valid UUID");
+               if ("7" !== pU[12]) throw new Error("Not a UUIDv7");
+               return parseInt(pU.substring(0, 12), 16)
+             })(UU);
+             return aU > pU + 6e4 ? void Uv.error("Bootstrap sessionID cannot be in the future") : aU
+           } catch (UU) {
+             return void Uv.error("Invalid sessionID in bootstrap", UU)
+           }
+         }(UU);
+ ... (16 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5883-L5900` → after: `L5807-L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5807-L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5807-L5876) · [Before (L5883-L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5883-L5900)

```diff
-     }
-     var Xm = Qm(43782);
-     const Om = new WeakMap,
-       nm = {
-         _webGLVersion: 2,
-         cachedPipelines: {}
-       };
- 
-     function gm(mm) {
-       let xm = Om.get(mm);
-       if (!xm) {
-         if (!mm) return nm;
-         xm = {
-           _webGLVersion: mm.TEXTURE_BINDING_3D ? 2 : 1,
-           _context: mm,
-           parallelShaderCompile: mm.getExtension("KHR_parallel_shader_compile") || void 0,
- ... (2 more removed lines; see GitHub link above)
+       checkAndGetSessionAndWindowId() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
+         const EU = pU || (new Date).getTime(),
+           cU = this._sessionId;
+         if (aU) this._lastCookieSyncTimestamp = EU;
+         else if (Pa(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > EU || EU - this._lastCookieSyncTimestamp >= 1e3) {
+           var XU, dU;
+           null === (XU = (dU = this._persistence).syncCookieProperties) || void 0 === XU || XU.call(dU), this._lastCookieSyncTimestamp = EU
+         }
+         let [, HU, sU] = this._getSessionId();
+         const hU = !la(cU) && HU !== cU,
+           DU = this._freshestActivityTimestamp();
+         let vU = this._getWindowId();
+ ... (54 more added lines; see GitHub link above)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5902-L5913` → after: `L5878-L5888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5878-L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5878-L5888) · [Before (L5902-L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5902-L5913)

```diff
-       return xm
-     }
- 
-     function Ym(mm) {
-       Om.delete(mm)
-     }
- 
-     function cm(mm, xm, Qm, am, Xm, Om) {
-       const nm = gm(am);
-       Om || (Om = nm._createShaderProgramInjection ?? em);
-       return Om(mm, um(xm, "vertex", am, nm._contextWasLost), um(Qm, "fragment", am, nm._contextWasLost), am, Xm, nm.validateShaderPrograms)
-     }
+     };
+     const Ev = function(UU, pU) {
+       if (!UU) return !1;
+       const aU = UU.userAgent;
+       if (aU && ka(aU, pU)) return !0;
+       try {
+         const aU = null == UU ? void 0 : UU.userAgentData;
+         if ((null == aU ? void 0 : aU.brands) && aU.brands.some((UU => ka(null == UU ? void 0 : UU.brand, pU)))) return !0
+       } catch (UU) {}
+       return !!UU.webdriver
+     };
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5915-L5921` → after: `L5890-L5899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5890-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5890-L5899) · [Before (L5915-L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5915-L5921)

```diff
-     function Km(mm, xm, Qm, am, Xm) {
-       let Om = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         nm = arguments.length > 6 ? arguments[6] : void 0;
-       const Ym = gm(Xm);
-       nm || (nm = Ym._createShaderProgramInjection ?? em);
-       const cm = Ym._webGLVersion > 1 ? "#version 300 es\n#define WEBGL2 \n" : "";
-       return nm(mm, Dm(xm, "vertex", am, cm, Xm, Ym._contextWasLost), Dm(Qm, "fragment", am, cm, Xm, Ym._contextWasLost), Xm, Om, Ym.validateShaderPrograms)
+     function cv() {
+       return (cv = ta((function*() {
+         const UU = null == Op ? void 0 : Op.userAgentData;
+         if (null == UU ? void 0 : UU.getHighEntropyValues) try {
+           const pU = yield UU.getHighEntropyValues(["model"]), aU = null == pU ? void 0 : pU.model;
+           return Ra(aU) && aU.length > 0 ? aU : void 0
+         } catch (UU) {
+           return void Sd.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", UU)
+         }
+       }))).apply(this, arguments)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5925-L5927` → after: `L5903-L5904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5903-L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5903-L5904) · [Before (L5925-L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5925-L5927)

```diff
-       const Qm = new am,
-         Xm = gm(mm);
-       return Xm.parallelShaderCompile && !Xm.disableParallelShaderCompile && (Qm.isParallelCompiled = !0), Qm.context = Xm._context, Qm
+       let aU = `$survey_${pU}/${UU.id}`;
+       return UU.current_iteration && UU.current_iteration > 0 && (aU = `$survey_${pU}/${UU.id}/${UU.current_iteration}`), aU
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5930-L5941` → after: `L5907-L5909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5907-L5909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5907-L5909) · [Before (L5930-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5930-L5941)

```diff
-     function em(mm, xm, Qm, am) {
-       let Xm = arguments.length > 5 ? arguments[5] : void 0;
-       const Om = am.createProgram();
-       if (mm.program = Om, !Om) throw new Error("Unable to create program");
-       return am.attachShader(Om, xm), am.attachShader(Om, Qm), am.linkProgram(Om), mm.context = am, mm.vertexShader = xm, mm.fragmentShader = Qm, mm.isParallelCompiled || bm(mm, am, Xm), Om
-     }
- 
-     function Fm(mm, xm, Qm) {
-       const am = mm;
-       if (am._isDisposed) return !1;
-       const Xm = gm(xm);
-       return !!(Xm && Xm.parallelShaderCompile && Xm.parallelShaderCompile.COMPLETION_STATUS_KHR && am.program && xm.getProgramParameter(am.program, Xm.parallelShaderCompile.COMPLETION_STATUS_KHR)) && (bm(am, xm, Qm), !0)
+     function dv(UU) {
+       var pU;
+       return !!(null === (pU = UU.conditions) || void 0 === pU || null === (pU = pU.events) || void 0 === pU || null === (pU = pU.values) || void 0 === pU ? void 0 : pU.length)
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5943-L5965` → after: `L5911-L5923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5911-L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5911-L5923) · [Before (L5943-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5943-L5965)

```diff
- 
-     function bm(mm, xm, Qm) {
-       const am = mm.context,
-         Xm = mm.vertexShader,
-         Om = mm.fragmentShader,
-         nm = mm.program;
-       if (!am.getProgramParameter(nm, am.LINK_STATUS)) {
-         if (!xm.getShaderParameter(Xm, xm.COMPILE_STATUS)) {
-           const Qm = xm.getShaderInfoLog(Xm);
-           if (Qm) throw mm.vertexCompilationError = Qm, new Error("VERTEX SHADER " + Qm)
-         }
-         if (!xm.getShaderParameter(Om, xm.COMPILE_STATUS)) {
-           const Qm = xm.getShaderInfoLog(Om);
-           if (Qm) throw mm.fragmentCompilationError = Qm, new Error("FRAGMENT SHADER " + Qm)
-         }
-         const Qm = am.getProgramInfoLog(nm);
- ... (7 more removed lines; see GitHub link above)
+     const Hv = (UU, pU) => {
+         if (!(UU => {
+             try {
+               new RegExp(UU)
+             } catch (UU) {
+               return !1
+             }
+             return !0
+           })(pU)) return !1;
+         try {
+           return new RegExp(pU).test(UU)
+         } catch (UU) {
+           return !1
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5967-L5994` → after: `L5925-L5942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5925-L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5925-L5942) · [Before (L5967-L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5967-L5994)

```diff
-       }
-       am.deleteShader(Xm), am.deleteShader(Om), mm.vertexShader = void 0, mm.fragmentShader = void 0, mm.onCompiled && (mm.onCompiled(), mm.onCompiled = void 0)
-     }
- 
-     function Vm(mm, xm, Qm, am, Xm, Om, nm, Ym, ym) {
-       let em = arguments.length > 10 ? arguments[10] : void 0,
-         Fm = arguments.length > 11 ? arguments[11] : void 0,
-         bm = arguments.length > 12 ? arguments[12] : void 0;
-       const Vm = gm(mm.context);
-       Fm || (Fm = Vm.createRawShaderProgramInjection ?? cm), bm || (bm = Vm.createShaderProgramInjection ?? Km);
-       const Dm = mm;
-       Dm.program = am ? Fm(Dm, xm, Qm, Dm.context, ym) : bm(Dm, xm, Qm, Ym, Dm.context, ym), Dm.program.__SPECTOR_rebuildProgram = nm, em()
-     }
- 
-     function Dm(mm, xm, Qm, am, Om, nm) {
-       return um((0, Xm.e)(mm, Qm, am), xm, Om, nm)
- ... (12 more removed lines; see GitHub link above)
+       },
+       sv = UU => UU.toLowerCase(),
+       hv = {
+         exact: (UU, pU) => pU.some((pU => UU.some((UU => pU === UU)))),
+         is_not: (UU, pU) => pU.every((pU => UU.every((UU => pU !== UU)))),
+         regex: (UU, pU) => pU.some((pU => UU.some((UU => Hv(pU, UU))))),
+         not_regex: (UU, pU) => pU.every((pU => UU.every((UU => !Hv(pU, UU))))),
+         icontains: (UU, pU) => pU.map(sv).some((pU => UU.map(sv).some((UU => pU.includes(UU))))),
+         not_icontains: (UU, pU) => pU.map(sv).every((pU => UU.map(sv).every((UU => !pU.includes(UU))))),
+         gt: (UU, pU) => pU.some((pU => {
+           const aU = parseFloat(pU);
+           return !isNaN(aU) && UU.some((UU => aU > parseFloat(UU)))
+         })),
+         lt: (UU, pU) => pU.some((pU => {
+           const aU = parseFloat(pU);
+           return !isNaN(aU) && UU.some((UU => aU < parseFloat(UU)))
+ ... (2 more added lines; see GitHub link above)
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L5997` → after: `L5945-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5945-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5945-L5951) · [Before (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L5997)

```diff
-       xm.useProgram(mm)
+       return !UU || Object.entries(UU).every((UU => {
+         let [aU, EU] = UU;
+         const cU = null == pU ? void 0 : pU[aU];
+         if (null == cU) return !1;
+         const XU = hv[EU.operator];
+         return !!XU && XU(EU.values.map(String), [String(cU)])
+       }))
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6000-L6006` → after: `L5954-L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5954-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5954-L5959) · [Before (L6000-L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6000-L6006)

```diff
-     function tm(mm, xm) {
-       const Qm = mm;
-       if (!Qm.isParallelCompiled) return void xm(mm);
-       const am = Qm.onCompiled;
-       Qm.onCompiled = () => {
-         am?.(), xm(mm)
-       }
+     function vv(UU, pU, aU) {
+       return es({
+         distinct_id: UU,
+         userPropertiesToSet: pU,
+         userPropertiesToSetOnce: aU
+       })
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6008-L6021` → after: `L5961-L5967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5961-L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5961-L5967) · [Before (L6008-L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6008-L6021)

```diff
-   },
-   43745: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       ThinEngine: () => Am
-     });
-     var am = Qm(43753),
-       Xm = Qm(43776),
-       Om = Qm(43796),
-       nm = Qm(43822),
-       gm = Qm(43756),
-       Ym = Qm(43769);
-     class cm {
-       constructor() {
-         this.shaderLanguage = 0
+     const Av = "custom",
+       nv = "i.posthog.com",
+       Mv = /^\/static\//,
+       Kv = ["/s/", "/e/", "/i/"];
+     var Vv = class {
+       constructor(UU) {
+         this._regionCache = {}, this.instance = UU
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6023-L6028` → after: `L5969-L5971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5969-L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5969-L5971) · [Before (L6023-L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6023-L6028)

```diff
-       postProcessor(mm, xm, Qm, am, Xm) {
-         if (Xm.drawBuffersExtensionDisabled) {
-           const xm = /#extension.+GL_EXT_draw_buffers.+(enable|require)/g;
-           mm = mm.replace(xm, "")
-         }
-         return mm
+       get apiHost() {
+         const UU = this.instance.config.api_host.trim().replace(/\/$/, "");
+         return "https://app.posthog.com" === UU ? "https://us.i.posthog.com" : UU
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6030-L6034` → after: `L5973-L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5973-L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5973-L5980) · [Before (L6030-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6030-L6034)

```diff
-     }
-     const Km = /(flat\s)?\s*varying\s*.*/;
-     class ym {
-       constructor() {
-         this.shaderLanguage = 0
+       get flagsApiHost() {
+         const UU = this.instance.config.flags_api_host;
+         return UU ? UU.trim().replace(/\/$/, "") : this.apiHost
+       }
+       get uiHost() {
+         var UU;
+         let pU = null === (UU = this.instance.config.ui_host) || void 0 === UU ? void 0 : UU.replace(/\/$/, "");
+         return pU || (pU = this.apiHost.replace(`.${nv}`, ".posthog.com")), "https://app.posthog.com" === pU ? "https://us.posthog.com" : pU
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6036-L6037` → after: `L5982-L5983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5982-L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5982-L5983) · [Before (L6036-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6036-L6037)

```diff
-       attributeProcessor(mm) {
-         return mm.replace("attribute", "in")
+       get region() {
+         return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Av), this._regionCache[this.apiHost]
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6039-L6040` → after: `L5985-L5988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5985-L5988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5985-L5988) · [Before (L6039-L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6039-L6040)

```diff
-       varyingCheck(mm, xm) {
-         return Km.test(mm)
+       _staticAssetHostOverride(UU) {
+         if (!Mv.test(UU)) return;
+         const pU = this.instance.config.asset_host;
+         return "string" == typeof pU && pU.trim().replace(/\/$/, "") || void 0
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6042-L6043` → after: `L5990-L5992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5990-L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5990-L5992) · [Before (L6042-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6042-L6043)

```diff
-       varyingProcessor(mm, xm) {
-         return mm.replace("varying", xm ? "in" : "out")
+       _urlKey(UU) {
+         const pU = Qs(UU);
+         return pU ? pU.protocol + "//" + pU.host + pU.pathname : void 0
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6045-L6054` → after: `L5994-L6013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR5994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L5994-L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L5994-L6013) · [Before (L6045-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6045-L6054)

```diff
-       postProcessor(mm, xm, Qm) {
-         const am = -1 !== mm.search(/#extension.+GL_EXT_draw_buffers.+require/);
-         if (mm = (mm = mm.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), Qm) {
-           const Qm = -1 !== mm.search(/layout *\(location *= *0\) *out/g),
-             Xm = -1 !== xm.indexOf("#define DUAL_SOURCE_BLENDING"),
-             Om = Xm ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
-           Xm && (mm = "#extension GL_EXT_blend_func_extended : require\n" + mm), mm = (mm = (mm = (mm = (mm = (mm = (mm = mm.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
-         } else {
-           xm.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (mm = "invariant gl_Position;\n" + mm);
-           if (-1 !== xm.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + mm
+       _prepareEndpoint(UU, pU, aU) {
+         if ("ui" === UU) return aU;
+         let EU = aU;
+         const cU = this.instance.config.rewriteRequestPath;
+         if (cU) {
+           var XU;
+           const UU = (null === (XU = Qs(aU)) || void 0 === XU ? void 0 : XU.href) || aU;
+           EU = cU(new URL(UU)).toString()
+         }
+         if (cU && "api" === UU && Kv.some((UU => 0 === pU.indexOf(UU)))) {
+           const UU = this._urlKey(EU);
+           if (UU) {
+             const pU = this.apiHost;
+             let aU = this._ingestionEndpoints;
+             (null == aU ? void 0 : aU.apiHost) === pU && aU.rewriteRequestPath === cU || (aU = {
+               apiHost: pU,
+ ... (4 more added lines; see GitHub link above)
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6058-L6091` → after: `L6017-L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6017-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6017-L6037) · [Before (L6058-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6058-L6091)

```diff
-     }
-     var em = Qm(43826),
-       Fm = Qm(43837),
-       bm = Qm(43844),
-       Vm = Qm(43734),
-       Dm = Qm(43782),
-       um = Qm(43761),
-       Pm = Qm(43846),
-       tm = Qm(43820);
-     class Jm {}
-     class Am extends Om.d {
-       get name() {
-         return this._name
-       }
-       set name(mm) {
-         this._name = mm
- ... (18 more removed lines; see GitHub link above)
+       isIngestionEndpoint(UU) {
+         const pU = this._ingestionEndpoints,
+           aU = this._urlKey(UU);
+         return (null == pU ? void 0 : pU.apiHost) === this.apiHost && pU.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!aU && pU.urls.has(aU)
+       }
+       endpointFor(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         if (pU && (pU = "/" === pU[0] ? pU : `/${pU}`), "ui" === UU) return this._prepareEndpoint(UU, pU, this.uiHost + pU);
+         if ("flags" === UU) return this._prepareEndpoint(UU, pU, this.flagsApiHost + pU);
+         if ("assets" === UU) {
+           const aU = this._staticAssetHostOverride(pU);
+           if (aU) return this._prepareEndpoint(UU, pU, `${aU}${pU}`)
+         }
+         if (this.region === Av) return this._prepareEndpoint(UU, pU, this.apiHost + pU);
+         const aU = nv + pU;
+         switch (UU) {
+ ... (5 more added lines; see GitHub link above)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6093-L6094` → after: `L6039-L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6039-L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6039-L6063) · [Before (L6093-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6093-L6094)

```diff
-       snapshotRenderingReset() {
-         this.snapshotRendering = !1
+     };
+     const bv = jd("[Surveys]"),
+       Cv = UU => {
+         try {
+           const pU = (UU => ((UU, pU) => `seenSurvey_${function(UU){return UU.current_iteration&&UU.current_iteration>0?`${UU.id}_${UU.current_iteration}`:UU.id}(pU)}`)(0, UU))(UU);
+           if (localStorage.getItem(pU)) return;
+           localStorage.setItem(pU, "true")
+         } catch (UU) {
+           bv.error("Failed to persist survey seen state", UU)
+         }
+       },
+       rv = [Rh, Ph, Fh],
+       Tv = {
+         ignoreConditions: !1,
+         ignoreDelay: !1,
+         displayType: Yh
+ ... (9 more added lines; see GitHub link above)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6096-L6129` → after: `L6065-L6098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6065-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6065-L6098) · [Before (L6096-L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6096-L6129)

```diff
-       constructor(mm, xm, Qm, am) {
-         if (Qm = Qm || {}, super(xm ?? Qm.antialias, Qm, am), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], th … [truncated]
-         let Om;
-         if (mm.getContext) {
-           if (Om = mm, void 0 === Qm.preserveDrawingBuffer && (Qm.preserveDrawingBuffer = !1), void 0 === Qm.xrCompatible && (Qm.xrCompatible = !1), navigator && navigator.userAgent) {
-             this._setupMobileChecks();
-             const mm = navigator.userAgent;
-             for (const xm of Am.ExceptionList) {
-               const am = xm.key,
-                 Xm = xm.targets;
-               if (new RegExp(am).test(mm)) {
-                 if (xm.capture && xm.captureConstraint) {
-                   const Qm = xm.capture,
-                     am = xm.captureConstraint,
-                     Xm = new RegExp(Qm).exec(mm);
-                   if (Xm && Xm.length > 0) {
- ... (18 more removed lines; see GitHub link above)
+       _loadScript(UU, pU) {
+         var aU, EU;
+         null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (EU = aU.loadExternalDependency) || void 0 === EU || EU.call(aU, this._instance, UU, (UU => {
+           if (UU) return fv.error("failed to load script", UU);
+           pU()
+         }))
+       }
+       startIfEnabledOrStop() {
+         var UU;
+         for (const [cU, XU] of Object.entries(null !== (UU = this._instance.config.integrations) && void 0 !== UU ? UU : {})) {
+           var pU, aU, EU;
+           XU && !(null === (pU = sa.__PosthogExtensions__) || void 0 === pU || null === (pU = pU.integrations) || void 0 === pU ? void 0 : pU[cU]) && this._loadScript(Wv[cU], (() => {
+             var UU;
+             null === (UU = sa.__PosthogExtensions__) || void 0 === UU || null === (UU = UU.integrations) || void 0 === UU || null === (UU = UU[cU]) || void 0 === UU || UU.start(this._instance)
+           })), !XU && (null === (aU = sa.__PosthogExtensions__) || void 0 === aU || null === (aU = aU.integrations) || void 0 === aU ? void 0 : aU[cU]) && (null === (EU = sa.__PosthogExtensions__) || void 0 === EU || null === (EU = EU.integrations) || void 0 === EU || null === (E … [truncated]
+         }
+ ... (18 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6131-L6146` → after: `L6100-L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6100-L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6100-L6119) · [Before (L6131-L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6131-L6146)

```diff
-           if (this._doNotHandleContextLost ? this._onContextLost = () => {
-               (0, Xm.A)(this._gl)
-             } : (this._onContextLost = mm => {
-               mm.preventDefault(), this._contextWasLost = !0, (0, Xm.A)(this._gl), gm.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
-             }, this._onContextRestored = () => {
-               this._restoreEngineAfterContextLost((() => this._initGLContext()))
-             }, Om.addEventListener("webglcontextrestored", this._onContextRestored, !1), Qm.powerPreference = Qm.powerPreference || "high-performance"), Om.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Qm.xrCompatible = !1), !Qm.disableWebG … [truncated]
-             this._gl = Om.getContext("webgl2", Qm) || Om.getContext("experimental-webgl2", Qm), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
-           } catch (Km) {}
-           if (!this._gl) {
-             if (!Om) throw new Error("The provided canvas is null or undefined.");
-             try {
-               this._gl = Om.getContext("webgl", Qm) || Om.getContext("experimental-webgl", Qm)
-             } catch (Km) {
-               throw new Error("WebGL not supported", {
-                 cause: Km
+           return aU
+         }
+         set(UU, pU) {
+           var aU;
+           null === (aU = this._instance.persistence) || void 0 === aU || aU.register("string" == typeof UU ? {
+             [UU]: pU
+           } : UU)
+         }
+         remove(UU) {
+           var pU;
+           null === (pU = this._instance.persistence) || void 0 === pU || pU.unregister(UU)
+         }
+       },
+       Zv = class {
+         constructor(UU) {
+           this.instance = UU, this._logger = Sd, this.kv = new Iv(UU), this.onEvent = UU => Lh(this.instance._addCaptureHook(((pU, aU) => {
+ ... (4 more added lines; see GitHub link above)
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6174-L6249` → after: `L6136-L6153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6136-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6136-L6153) · [Before (L6174-L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6174-L6249)

```diff
-         return !0
-       }
-       _initGLContext() {
-         this._caps = {
-           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
-           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
-           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
-           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
-           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
-           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
-           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
-           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
-           maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
-           maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
-           maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
-           shaderFloatPrecision: 0,
- ... (60 more removed lines; see GitHub link above)
+         get logger() {
+           return this._logger
+         }
+         get distinctId() {
+           return this.instance.get_distinct_id()
+         }
+         get anonymousId() {
+           var UU;
+           return null !== (UU = this.instance.get_property("$device_id")) && void 0 !== UU ? UU : this.distinctId
+         }
+         get deviceId() {
+           const UU = this.instance.get_property(lU);
+           return "string" == typeof UU ? UU : void 0
+         }
+         get library() {
+           return {
+ ... (2 more added lines; see GitHub link above)
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6252-L6255` → after: `L6156-L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6156-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6156-L6158) · [Before (L6252-L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6252-L6255)

```diff
-         if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
-         else {
-           const mm = this._gl.getExtension("WEBGL_depth_texture");
-           null != mm && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = mm.UNSIGNED_INT_24_8_WEBGL)
+         get initialPersonProperties() {
+           var UU, pU;
+           return null !== (UU = null === (pU = this.instance.persistence) || void 0 === pU ? void 0 : pU.get_initial_props()) && void 0 !== UU ? UU : {}
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6257-L6261` → after: `L6160-L6161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6160-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6160-L6161) · [Before (L6257-L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6257-L6261)

```diff
-         if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
-         else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
-         else {
-           const mm = this._gl.getExtension("OES_vertex_array_object");
-           null != mm && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = mm.createVertexArrayOES.bind(mm), this._gl.bindVertexArray = mm.bindVertexArrayOES.bind(mm), this._gl.deleteVertexArray = mm.deleteVertexArrayOES.bind(mm))
+         get groups() {
+           return this.instance.getGroups()
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6263-L6266` → after: `L6163-L6180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6163-L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6163-L6180) · [Before (L6263-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6263-L6266)

```diff
-         if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
-         else {
-           const mm = this._gl.getExtension("ANGLE_instanced_arrays");
-           null != mm ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = mm.drawArraysInstancedANGLE.bind(mm), this._gl.drawElementsInstanced = mm.drawElementsInstancedANGLE.bind(mm), this._gl.vertexAttribDivisor = mm.vertexAttribDivisorANGLE.bind(mm)) : this._caps … [truncated]
+         get session() {
+           try {
+             var UU, pU, aU, EU, cU;
+             const XU = null === (UU = this.instance.sessionManager) || void 0 === UU ? void 0 : UU.checkAndGetSessionAndWindowId(!0);
+             return {
+               sessionId: null !== (pU = null == XU ? void 0 : XU.sessionId) && void 0 !== pU ? pU : "",
+               windowId: null !== (aU = null == XU ? void 0 : XU.windowId) && void 0 !== aU ? aU : "",
+               sessionStartTimestamp: null !== (EU = null == XU ? void 0 : XU.sessionStartTimestamp) && void 0 !== EU ? EU : 0,
+               lastActivityTimestamp: null !== (cU = null == XU ? void 0 : XU.lastActivityTimestamp) && void 0 !== cU ? cU : 0
+             }
+           } catch (UU) {
+             return {
+               sessionId: "",
+               windowId: "",
+               sessionStartTimestamp: 0,
+               lastActivityTimestamp: 0
+ ... (2 more added lines; see GitHub link above)
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6268-L6274` → after: `L6182-L6205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6182-L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6182-L6205) · [Before (L6268-L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6268-L6274)

```diff
-         if (this._gl.getShaderPrecisionFormat) {
-           const mm = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
-             xm = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
-           if (mm && xm && (this._caps.highPrecisionShaderSupported = 0 !== mm.precision && 0 !== xm.precision, this._caps.shaderFloatPrecision = Math.min(mm.precision, xm.precision)), !this._shouldUseHighPrecisionShader) {
-             const mm = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
-               xm = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
-             mm && xm && (this._caps.shaderFloatPrecision = Math.min(mm.precision, xm.precision))
+         get isOptedOut() {
+           return this.instance.has_opted_out_capturing()
+         }
+         get canCapture() {
+           return fa(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
+         }
+         get projectToken() {
+           return this.instance.config.token
+         }
+         getExtension(UU) {
+           let pU;
+           switch (UU) {
+             case Rv:
+             case "featureFlagsCommon":
+               pU = this.instance.featureFlags;
+               break;
+ ... (8 more added lines; see GitHub link above)
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6276` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6207) · [Before (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6276)

```diff
-           this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
+           return pU
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6278-L6295` → after: `L6209-L6477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6209-L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6209-L6477) · [Before (L6278-L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6278-L6295)

```diff
-         if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
-         else {
-           const mm = this._gl.getExtension("EXT_blend_minmax");
-           null != mm && (this._caps.blendMinMax = !0, this._gl.MAX = mm.MAX_EXT, this._gl.MIN = mm.MIN_EXT)
-         }
-         if (!this._caps.supportSRGBBuffers) {
-           if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-             SRGB: WebGL2RenderingContext.SRGB,
-             SRGB8: WebGL2RenderingContext.SRGB8,
-             SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
-           };
-           else {
-             const mm = this._gl.getExtension("EXT_sRGB");
-             null != mm && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-               SRGB: mm.SRGB_EXT,
-               SRGB8: mm.SRGB_ALPHA_EXT,
- ... (2 more removed lines; see GitHub link above)
+         capture(UU, pU, aU) {
+           aU ? this.instance.capture(UU, pU, {
+             timestamp: aU.timestamp,
+             uuid: aU.uuid,
+             $set: aU.set,
+             $set_once: aU.setOnce
+           }) : this.instance.capture(UU, pU)
+         }
+         registerDynamicEventProperties(UU) {
+           return Lh(this.instance._registerExtensionEventProperties(UU))
+         }
+         sendRequest(UU) {
+           var pU = this;
+           return ta((function*(UU) {
+             let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+             var EU;
+ ... (253 more added lines; see GitHub link above)
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6297-L6355` → after: `L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6479) · [Before (L6297-L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6297-L6355)

```diff
-           if (this._creationOptions) {
-             const mm = this._creationOptions.forceSRGBBufferSupportState;
-             void 0 !== mm && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && mm)
-           }
-         }
-         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
-         for (let Qm = 0; Qm < this._maxSimultaneousTextures; Qm++) this._nextFreeTextureSlots.push(Qm);
-         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
-       }
-       _initFeatures() {
-         this._features = {
-           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
-           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
-           supportDepthStencilTexture: 1 !== this._webGLVersion,
-           supportShadowSamplers: 1 !== this._webGLVersion,
-           uniformBufferHardCheckMatrix: !1,
- ... (43 more removed lines; see GitHub link above)
+           return this._init(pU, aU, EU)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6357-L6380` → after: `L6481-L6540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6481-L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6481-L6540) · [Before (L6357-L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6357-L6380)

```diff
-       }
-       extractDriverInfo() {
-         const mm = this.getGlInfo();
-         return mm && mm.renderer ? mm.renderer : ""
-       }
-       getRenderWidth() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
-       }
-       getRenderHeight() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
-       }
-       clear(mm, xm, Qm) {
-         let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const Om = this.stencilStateComposer.useStencilGlobalOnly;
-         this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Om;
- ... (8 more removed lines; see GitHub link above)
+         _init(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             aU = arguments.length > 2 ? arguments[2] : void 0;
+           var EU, cU, dU;
+           const HU = Ra(UU) ? UU.trim() : "";
+           if (!HU) return Sd.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
+           var sU;
+           if (this.__loaded) return HU !== (null === (sU = this.config) || void 0 === sU ? void 0 : sU.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           this.__loaded = !0, this.config = kv(pU.defaults), pU.debug = this._checkLocalStorageForDebug(pU.debug), this._originalUserConfig = pU, this._triggered_notifs = [], pU.person_profiles ? this._initialPersonProfilesConfig = pU.person_profiles : pU.process_person && (this. … [truncated]
+           const hU = kv(pU.defaults),
+             DU = gv(pU),
+             vU = td({}, hU, DU, {
+               name: aU,
+               token: HU
+             });
+           Wa(hU.rageclick) && Wa(DU.rageclick) && (vU.rageclick = td({}, hU.rageclick, DU.rageclick)), Wa(hU.session_recording) && Wa(DU.session_recording) && (vU.session_recording = td({}, hU.session_recording, DU.session_recording)), this.set_config(vU), this.config.on_xhr_erro … [truncated]
+ ... (44 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6383` → after: `L6543-L6565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6543-L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6543-L6565) · [Before (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6383)

```diff
-           xm && (this._gl.clearColor(mm.r, mm.g, mm.b, void 0 !== mm.a ? mm.a : 1), nm |= this._gl.COLOR_BUFFER_BIT)
+           if (VU) this.register_once({
+             distinct_id: Rp,
+             $device_id: null
+           }, "");
+           else if (!this.get_distinct_id()) {
+             const UU = this.config.get_device_id(dH());
+             this.register_once({
+               distinct_id: UU,
+               $device_id: UU
+             }, ""), this.persistence.set_property(Cp, ep)
+           }
+           return wd(mp, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
+             passive: !1
+           }), wd(mp, "pageshow", (() => {
+             var UU;
+             this._isPageUnloading = !1, this._isShutdown || null === (UU = this._retryQueue) || void 0 === UU || UU.resume()
+ ... (7 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6385-L6391` → after: `L6567-L6569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6567-L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6567-L6569) · [Before (L6385-L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6385-L6391)

```diff
-         Qm && (this.useReverseDepthBuffer ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), nm |= this._gl.DEPTH_BUFFER_BIT), am && (this._gl.clearStencil(Xm), nm |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(nm)
-       }
-       _clearColorAttachment(mm, xm, Qm, am) {
-         if ((0, Pm.f)(Qm)) {
-           const Qm = (0, Pm.h)(am),
-             Xm = Qm ? Am._TempClearColorUint32 : Am._TempClearColorInt32;
-           return Xm[0] = xm.r, Xm[1] = xm.g, Xm[2] = xm.b, Xm[3] = xm.a, void(Qm ? this._gl.clearBufferuiv(this._gl.COLOR, mm, Xm) : this._gl.clearBufferiv(this._gl.COLOR, mm, Xm))
+         _isSharedExtension(UU) {
+           const pU = UU;
+           return Ra(pU.name) && fa(pU.setup)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6393-L6504` → after: `L6571-L6585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6571-L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6571-L6585) · [Before (L6393-L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6393-L6504)

```diff
-         Am._TempClearColorFloat32[0] = xm.r, Am._TempClearColorFloat32[1] = xm.g, Am._TempClearColorFloat32[2] = xm.b, Am._TempClearColorFloat32[3] = xm.a, this._gl.clearBufferfv(this._gl.COLOR, mm, Am._TempClearColorFloat32)
-       }
-       _viewport(mm, xm, Qm, am) {
-         mm === this._viewportCached.x && xm === this._viewportCached.y && Qm === this._viewportCached.z && am === this._viewportCached.w || (this._viewportCached.x = mm, this._viewportCached.y = xm, this._viewportCached.z = Qm, this._viewportCached.w = am, this._gl.viewport(mm, x … [truncated]
-       }
-       endFrame() {
-         super.endFrame(), this._badOS && this.flushFramebuffer()
-       }
-       get performanceMonitor() {
-         throw new Error("Not Supported by ThinEngine")
-       }
-       bindFramebuffer(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Qm = arguments.length > 2 ? arguments[2] : void 0,
-           am = arguments.length > 3 ? arguments[3] : void 0,
-           Xm = arguments.length > 4 ? arguments[4] : void 0,
- ... (96 more removed lines; see GitHub link above)
+         _enrollExtension(UU, pU) {
+           var aU = this;
+           this._isSharedExtension(UU) ? pU.push(ta((function*() {
+             try {
+               yield UU.setup(aU._getBrowserClientAdapter())
+             } catch (aU) {
+               Sd.error(`Failed to set up extension "${UU.name}"`, aU);
+               try {
+                 var pU;
+                 yield null === (pU = UU.dispose) || void 0 === pU ? void 0 : pU.call(UU)
+               } catch (pU) {
+                 Sd.error(`Failed to dispose extension "${UU.name}"`, pU)
+               }
+             }
+           }))) : this._extensions.push(UU)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6506-L6546` → after: `L6587-L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6587-L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6587-L6618) · [Before (L6506-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6506-L6546)

```diff
-         return new Uint16Array(mm)
-       }
-       bindArrayBuffer(mm) {
-         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(mm, this._gl.ARRAY_BUFFER)
-       }
-       bindUniformBlock(mm, xm, Qm) {
-         const am = mm.program,
-           Xm = this._gl.getUniformBlockIndex(am, xm);
-         this._gl.uniformBlockBinding(am, Xm, Qm)
-       }
-       bindIndexBuffer(mm) {
-         this._vaoRecordInProgress || this._unbindVertexArrayObject(), this._bindBuffer(mm, this._gl.ELEMENT_ARRAY_BUFFER)
-       }
-       _bindBuffer(mm, xm) {
-         (this._vaoRecordInProgress || this._currentBoundBuffer[xm] !== mm) && (this._gl.bindBuffer(xm, mm ? mm.underlyingResource : null), this._currentBoundBuffer[xm] = mm)
-       }
- ... (25 more removed lines; see GitHub link above)
+         _enrollFeatureFlags() {
+           var pU, aU, EU, cU = this;
+           const XU = null !== (pU = null === (aU = this.config.__extensionClasses) || void 0 === aU ? void 0 : aU.featureFlags) && void 0 !== pU ? pU : null === (EU = UU.__defaultExtensionClasses) || void 0 === EU ? void 0 : EU.featureFlags;
+           var dU, HU, sU;
+           if (XU)
+             if (this.featureFlags && this.featureFlags instanceof XU || (null === (dU = this._featureFlagsReloadingUnsubscribe) || void 0 === dU || dU.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new XU(this)), fa(this.featureFlags.onReloading) … [truncated]
+               if (!this._featureFlagsReloadingUnsubscribe) {
+                 this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
+                   this._internalEventEmitter.emit("featureFlagsReloading", !0)
+                 }));
+                 const UU = this.featureFlags;
+                 ta((function*() {
+                   try {
+                     yield UU.setup(cU._getBrowserClientAdapter())
+                   } catch (pU) {
+                     Sd.error("Failed to set up feature flags", pU);
+ ... (16 more added lines; see GitHub link above)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6548-L6566` → after: `L6620-L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6620-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6620-L6638) · [Before (L6548-L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6548-L6566)

```diff
-       }
-       recordVertexArrayObject(mm, xm, Qm, am) {
-         const Xm = this._gl.createVertexArray();
-         if (!Xm) throw new Error("Unable to create VAO");
-         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(Xm), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(mm, Qm, am), this.bindIndexBuffer(xm), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), Xm
-       }
-       bindVertexArrayObject(mm, xm) {
-         this._cachedVertexArrayObject !== mm && (this._cachedVertexArrayObject = mm, this._gl.bindVertexArray(mm), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != xm && xm.is32Bits, this._mustWipeVertexAttributes = !0)
-       }
-       bindBuffersDirectly(mm, xm, Qm, am, Xm) {
-         if (this._cachedVertexBuffers !== mm || this._cachedEffectForVertexBuffers !== Xm) {
-           this._cachedVertexBuffers = mm, this._cachedEffectForVertexBuffers = Xm;
-           const xm = Xm.getAttributesCount();
-           this._unbindVertexArrayObject(), this.unbindAllAttributes();
-           let Om = 0;
-           for (let nm = 0; nm < xm; nm++)
- ... (3 more removed lines; see GitHub link above)
+         _initExtensions(pU) {
+           const aU = performance.now(),
+             EU = rc(rc({}, UU.__defaultExtensionClasses), this.config.__extensionClasses),
+             cU = [];
+           var XU, dU, HU, sU, hU, DU, vU, AU;
+           EU.exceptions && this._extensions.push(this.exceptions = null !== (XU = this.exceptions) && void 0 !== XU ? XU : new EU.exceptions(this)), EU.historyAutocapture && this._extensions.push(this.historyAutocapture = new EU.historyAutocapture(this)), EU.tracingHeaders && thi … [truncated]
+             this.scrollManager.startMeasuringScrollPosition()
+           })), EU.autocapture && this._enrollExtension(this.autocapture = new EU.autocapture(this), cU), EU.surveys && this._enrollExtension(this.surveys = null !== (dU = this.surveys) && void 0 !== dU ? dU : new EU.surveys(this), cU), EU.logs && this._enrollExtension(this.logs = … [truncated]
+             UU.initialize && cU.push((() => {
+               var pU;
+               null === (pU = UU.initialize) || void 0 === pU || pU.call(UU)
+             }))
+           })), cU.push((() => {
+             if (this._pendingRemoteConfig) {
+               const UU = this._pendingRemoteConfig;
+               this._pendingRemoteConfig = void 0, this._extensions.forEach((pU => {
+ ... (3 more added lines; see GitHub link above)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6569-L6583` → after: `L6642-L6658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6642-L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6642-L6658) · [Before (L6569-L6583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6569-L6583)

```diff
-         this._bindIndexBufferWithCache(xm)
-       }
-       _unbindVertexArrayObject() {
-         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
-       }
-       bindBuffers(mm, xm, Qm, am) {
-         this._cachedVertexBuffers === mm && this._cachedEffectForVertexBuffers === Qm || (this._cachedVertexBuffers = mm, this._cachedEffectForVertexBuffers = Qm, this._bindVertexBuffersAttributes(mm, Qm, am)), this._bindIndexBufferWithCache(xm)
-       }
-       unbindInstanceAttributes() {
-         let mm;
-         for (let xm = 0, Qm = this._currentInstanceLocations.length; xm < Qm; xm++) {
-           const Qm = this._currentInstanceBuffers[xm];
-           mm != Qm && Qm.references && (mm = Qm, this.bindArrayBuffer(Qm));
-           const am = this._currentInstanceLocations[xm];
-           this._gl.vertexAttribDivisor(am, 0)
+         _processInitTaskQueue(UU, pU) {
+           for (; UU.length > 0;) {
+             if (this.config.__preview_deferred_init_extensions && performance.now() - pU >= 30 && UU.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
+               this._extensionInitTimeout = void 0, this._processInitTaskQueue(UU, pU)
+             }), 0));
+             const aU = UU.shift();
+             if (aU) try {
+               aU()
+             } catch (UU) {
+               Sd.error("Error initializing extension:", UU)
+             }
+           }
+           const aU = Math.round(performance.now() - pU);
+           this.register_for_session({
+             [Pp]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
+             [Ip]: aU
+ ... (1 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6585-L6601` → after: `L6660-L6667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6660-L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6660-L6667) · [Before (L6585-L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6585-L6601)

```diff
-         this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
-       }
-       releaseVertexArrayObject(mm) {
-         this._gl.deleteVertexArray(mm)
-       }
-       _releaseBuffer(mm) {
-         return mm.references--, 0 === mm.references && (this._deleteBuffer(mm), !0)
-       }
-       _deleteBuffer(mm) {
-         this._gl.deleteBuffer(mm.underlyingResource)
-       }
-       updateAndBindInstancesBuffer(mm, xm, Qm) {
-         if (this.bindArrayBuffer(mm), xm && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, xm), void 0 !== Qm[0].index) this.bindInstancesBuffer(mm, Qm, !0);
-         else
-           for (let am = 0; am < 4; am++) {
-             const xm = Qm[am];
- ... (1 more removed lines; see GitHub link above)
+         _onRemoteConfig(UU) {
+           if (!Ua || !Ua.body) return Sd.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
+             this._onRemoteConfig(UU)
+           }), 500);
+           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = UU), this._lastRemoteConfig = UU, this.compression = void 0, UU.ok) {
+             var pU;
+             const aU = UU.config;
+             aU.supportedCompression && !this.config.disable_compression && (this.compression = na(aU.supportedCompression, Wh.GZipJS) ? Wh.GZipJS : na(aU.supportedCompression, Wh.Base64) ? Wh.Base64 : void 0), (null === (pU = aU.analytics) || void 0 === pU ? void 0 : pU.endpoint) … [truncated]
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6603-L6610` → after: `L6669-L6680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6669-L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6669-L6680) · [Before (L6603-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6603-L6610)

```diff
-       }
-       bindInstancesBuffer(mm, xm) {
-         let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this.bindArrayBuffer(mm);
-         let am = 0;
-         if (Qm)
-           for (let Xm = 0; Xm < xm.length; Xm++) {
-             am += 4 * xm[Xm].attributeSize
+           this.set_config({
+             person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : tp
+           }), this._internalEventEmitter.emit("extensionsRemoteConfig", UU), this._extensions.forEach((pU => {
+             var aU;
+             return null === (aU = pU.onRemoteConfig) || void 0 === aU ? void 0 : aU.call(pU, UU)
+           }))
+         }
+         _loaded() {
+           try {
+             this.config.loaded(this)
+           } catch (UU) {
+             Sd.critical("`loaded` function failed", UU)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6612-L6614` → after: `L6682-L6689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6682-L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6682-L6689) · [Before (L6612-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6612-L6614)

```diff
-         for (let Xm = 0; Xm < xm.length; Xm++) {
-           const Qm = xm[Xm];
-           void 0 === Qm.index && (Qm.index = this._currentEffect.getAttributeLocationByName(Qm.attributeName)), Qm.index < 0 || (this._vertexAttribArraysEnabled[Qm.index] || (this._gl.enableVertexAttribArray(Qm.index), this._vertexAttribArraysEnabled[Qm.index] = !0), this._vertex … [truncated]
+           if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == pa ? void 0 : pa.hostname)) {
+             const UU = pa.hostname,
+               pU = this.config.internal_or_test_user_hostname;
+             ("string" == typeof pU ? UU === pU : pU.test(UU)) && this.setInternalOrTestUser()
+           }
+           this.config.capture_pageview && setTimeout((() => {
+             (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
+           }), 1), this._remoteConfigLoader = new th(this), this._remoteConfigLoader.load()
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6616-L6720` → after: `L6691-L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6691-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6691-L6693) · [Before (L6616-L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6616-L6720)

```diff
-       }
-       disableInstanceAttributeByName(mm) {
-         if (!this._currentEffect) return;
-         const xm = this._currentEffect.getAttributeLocationByName(mm);
-         this.disableInstanceAttribute(xm)
-       }
-       disableInstanceAttribute(mm) {
-         let xm, Qm = !1;
-         for (; - 1 !== (xm = this._currentInstanceLocations.indexOf(mm));) this._currentInstanceLocations.splice(xm, 1), this._currentInstanceBuffers.splice(xm, 1), Qm = !0;
-         Qm && (this._gl.vertexAttribDivisor(mm, 0), this.disableAttributeByIndex(mm))
-       }
-       disableAttributeByIndex(mm) {
-         this._gl.disableVertexAttribArray(mm), this._vertexAttribArraysEnabled[mm] = !1, this._currentBufferPointers[mm].active = !1
-       }
-       draw(mm, xm, Qm, am) {
-         this.drawElementsType(mm ? 0 : 1, xm, Qm, am)
- ... (89 more removed lines; see GitHub link above)
+         _start_queue_if_opted_in() {
+           var UU;
+           this.is_capturing() && this.config.request_batching && (null === (UU = this._requestQueue) || void 0 === UU || UU.enable())
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6722-L6756` → after: `L6695-L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6695-L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6695-L6696) · [Before (L6722-L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6722-L6756)

```diff
-         const xm = (0, Xm.t)(this._gl, mm);
-         return xm.engine = this, xm
-       }
-       createMaterialContext() {}
-       createDrawContext() {}
-       _finalizePipelineContext(mm) {
-         return (0, Xm.g)(mm, this._gl, this.validateShaderPrograms)
-       }
-       _preparePipelineContextAsync(mm, xm, Qm, am, Om, nm, gm, Ym, cm, Km, ym) {
-         const em = (0, Xm.D)(this._gl);
-         return em._contextWasLost = this._contextWasLost, em.validateShaderPrograms = this.validateShaderPrograms, em._createShaderProgramInjection = this._createShaderProgram.bind(this), em.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), em.createShader … [truncated]
-       }
-       _createShaderProgram(mm, xm, Qm, am) {
-         let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         return (0, Xm.d)(mm, xm, Qm, am, Om)
-       }
- ... (19 more removed lines; see GitHub link above)
+         _dom_loaded() {
+           this.is_capturing() && ed(this.__request_queue, (UU => this._send_retriable_request(UU))), this.__request_queue = [], this._start_queue_if_opted_in()
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6758-L6848` → after: `L6698-L6702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6698-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6698-L6702) · [Before (L6758-L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6758-L6848)

```diff
-         return Qm
-       }
-       enableEffect(mm) {
-         (mm = null !== mm && (0, nm.b)(mm) ? mm.effect : mm) && mm !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(mm), this._currentEffect = mm, mm.onBind && mm.onBind(mm), mm._onBindObservable && mm._onBindObservable.notifyObse … [truncated]
-       }
-       setInt(mm, xm) {
-         return !!mm && (this._gl.uniform1i(mm, xm), !0)
-       }
-       setInt2(mm, xm, Qm) {
-         return !!mm && (this._gl.uniform2i(mm, xm, Qm), !0)
-       }
-       setInt3(mm, xm, Qm, am) {
-         return !!mm && (this._gl.uniform3i(mm, xm, Qm, am), !0)
-       }
-       setInt4(mm, xm, Qm, am, Xm) {
-         return !!mm && (this._gl.uniform4i(mm, xm, Qm, am, Xm), !0)
- ... (75 more removed lines; see GitHub link above)
+         _handle_unload() {
+           var UU, pU, aU, EU, cU, XU;
+           this._isPageUnloading = !0, null === (UU = this.surveys) || void 0 === UU || null === (pU = UU.handlePageUnload) || void 0 === pU || pU.call(UU), null === (aU = this.metrics) || void 0 === aU || aU.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapture … [truncated]
+             transport: "sendBeacon"
+           })
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6850-L6902` → after: `L6704-L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6704-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6704-L6705) · [Before (L6850-L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6850-L6902)

```diff
-       }
-       applyStates() {
-         this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._a … [truncated]
-       }
-       wipeCaches(mm) {
-         this.preventCacheWipeBetweenFrames && !mm || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), mm && (this._currentProgram = null, this.resetTexture … [truncated]
-       }
-       _getSamplingParameters(mm, xm) {
-         const Qm = this._gl;
-         let am = Qm.NEAREST,
-           Xm = Qm.NEAREST,
-           Om = !1;
-         switch (mm) {
-           case 11:
-             am = Qm.LINEAR, Xm = xm ? Qm.LINEAR_MIPMAP_NEAREST : Qm.LINEAR;
-             break;
- ... (37 more removed lines; see GitHub link above)
+         _send_request(UU) {
+           JD(this, UU)
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6904-L6949` → after: `L6707-L6710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6707-L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6707-L6710) · [Before (L6904-L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6904-L6949)

```diff
-       }
-       _createTexture() {
-         const mm = this._gl.createTexture();
-         if (!mm) throw new Error("Unable to create texture");
-         return mm
-       }
-       _createHardwareTexture() {
-         return new bm.e(this._createTexture(), this._gl)
-       }
-       _createInternalTexture(mm, xm) {
-         let Qm, am, Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Om = !1,
-           nm = 0,
-           Ym = 3,
-           cm = 5,
-           Km = !1,
- ... (30 more removed lines; see GitHub link above)
+         _send_retriable_request(UU, pU) {
+           this._retryQueue ? this._retryQueue.retriableRequest(UU, pU) : this._send_request(pU ? rc(rc({}, UU), {}, {
+             transport: pU
+           }) : UU)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L6951-L6984` → after: `L6712-L6744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6712-L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6712-L6744) · [Before (L6951-L6984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L6951-L6984)

```diff
-         return Jm
-       }
-       _getUseSRGBBuffer(mm, xm) {
-         return mm && this._caps.supportSRGBBuffers && (this.webGLVersion > 1 || xm)
-       }
-       createTexture(mm, xm, Qm, am) {
-         var Xm = this;
-         let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           nm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           gm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-           Ym = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-           cm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-           Km = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-           ym = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
-           em = arguments.length > 11 ? arguments[11] : void 0,
-           Fm = arguments.length > 12 ? arguments[12] : void 0,
- ... (18 more removed lines; see GitHub link above)
+         _execute_array(UU) {
+           zv++;
+           try {
+             let pU;
+             const aU = [],
+               EU = [],
+               cU = [];
+             ed(UU, (UU => {
+               if (UU)
+                 if (pU = UU[0], Ta(pU)) cU.push(UU);
+                 else if (fa(UU)) try {
+                 UU.call(this)
+               } catch (pU) {
+                 Sd.error("Error executing queued PostHog call", UU, pU)
+               } else Ta(UU) && "alias" === pU ? aU.push(UU) : Ta(UU) && -1 !== pU.indexOf("capture") && fa(this[pU]) ? cU.push(UU) : EU.push(UU)
+             }));
+ ... (17 more added lines; see GitHub link above)
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7090-L7258` → after: `L6747-L6751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6747-L6751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6747-L6751) · [Before (L7090-L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7090-L7258)

```diff
-         if (mm.generateMipMaps) {
-           const Om = mm._hardwareTexture;
-           Om.memoryAllocated || (gm.texStorage2D(mm.isCube ? gm.TEXTURE_CUBE_MAP : gm.TEXTURE_2D, Math.floor(Math.log2(Math.max(Qm, am))) + 1, xm, mm.width, mm.height), Om.memoryAllocated = !0), this._gl.compressedTexSubImage2D(Ym, nm, 0, 0, Qm, am, xm, Xm)
-         } else this._gl.compressedTexImage2D(Ym, nm, xm, Qm, am, 0, Xm)
-       }
-       _uploadDataToTextureDirectly(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Xm = arguments.length > 4 ? arguments[4] : void 0,
-           Om = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const nm = this._gl,
-           gm = this._getWebGLTextureType(mm.type),
-           Ym = this._getInternalFormat(mm.format),
-           cm = void 0 === Xm ? this._getRGBABufferInternalSizedFormat(mm.type, mm.format, mm._useSRGBBuffer) : this._getInternalFormat(Xm, mm._useSRGBBuffer);
-         this._unpackFlipY(mm.invertY);
-         let Km = nm.TEXTURE_2D;
- ... (153 more removed lines; see GitHub link above)
+         push(pU) {
+           if (zv > 0 && Ta(pU) && Ra(pU[0])) {
+             const aU = UU.prototype[pU[0]];
+             fa(aU) && aU.apply(this, pU.slice(1))
+           } else this._execute_array([pU])
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7260-L7267` → after: `L6753-L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6753-L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6753-L6771) · [Before (L7260-L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7260-L7267)

```diff
-         return !0
-       }
-       setTextureArray(mm, xm, Qm, am) {
-         if (void 0 !== mm && xm) {
-           this._textureUnits && this._textureUnits.length === Qm.length || (this._textureUnits = new Int32Array(Qm.length));
-           for (let xm = 0; xm < Qm.length; xm++) {
-             const am = Qm[xm].getInternalTexture();
-             am ? (this._textureUnits[xm] = mm + xm, am._associatedChannel = mm + xm) : this._textureUnits[xm] = -1
+         get _facebookClickIdChannel() {
+           return {
+             property: IU,
+             persistenceKey: ZU,
+             cookieName: "_fbc",
+             pattern: ev,
+             register: (UU, pU) => {
+               var aU;
+               return null === (aU = this.persistence) || void 0 === aU ? void 0 : aU.register({
+                 [ZU]: {
+                   value: UU,
+                   delivered: pU
+                 }
+               })
+             },
+             unregister: () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7272-L7346` → after: `L6774-L6793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6774-L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6774-L6793) · [Before (L7272-L7346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7272-L7346)

```diff
-       }
-       _setAnisotropicLevel(mm, xm, Qm) {
-         const am = this._caps.textureAnisotropicFilterExtension;
-         11 !== xm.samplingMode && 3 !== xm.samplingMode && 2 !== xm.samplingMode && (Qm = 1), am && xm._cachedAnisotropicFilteringLevel !== Qm && (this._setTextureParameterFloat(mm, am.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(Qm, this._caps.maxAnisotropy), xm), xm._cachedAnisotropicF … [truncated]
-       }
-       _setTextureParameterFloat(mm, xm, Qm, am) {
-         this._bindTextureDirectly(mm, am, !0, !0), this._gl.texParameterf(mm, xm, Qm)
-       }
-       _setTextureParameterInteger(mm, xm, Qm, am) {
-         am && this._bindTextureDirectly(mm, am, !0, !0), this._gl.texParameteri(mm, xm, Qm)
-       }
-       unbindAllAttributes() {
-         if (this._mustWipeVertexAttributes) {
-           this._mustWipeVertexAttributes = !1;
-           for (let mm = 0; mm < this._caps.maxVertexAttribs; mm++) this.disableAttributeByIndex(mm)
-         } else
- ... (59 more removed lines; see GitHub link above)
+         get _facebookBrowserIdChannel() {
+           return {
+             property: xU,
+             persistenceKey: zU,
+             cookieName: "_fbp",
+             pattern: Qv,
+             register: (UU, pU) => {
+               var aU;
+               return null === (aU = this.persistence) || void 0 === aU ? void 0 : aU.register({
+                 [zU]: {
+                   value: UU,
+                   delivered: pU
+                 }
+               })
+             },
+             unregister: () => {
+ ... (4 more added lines; see GitHub link above)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7348-L7428` → after: `L6795-L6813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6795-L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6795-L6813) · [Before (L7348-L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7348-L7428)

```diff
-         switch (mm) {
-           case 3:
-             return this._gl.BYTE;
-           case 0:
-             return this._gl.UNSIGNED_BYTE;
-           case 4:
-             return this._gl.SHORT;
-           case 5:
-             return this._gl.UNSIGNED_SHORT;
-           case 6:
-             return this._gl.INT;
-           case 7:
-             return this._gl.UNSIGNED_INT;
-           case 1:
-             return this._gl.FLOAT;
-           case 2:
- ... (65 more removed lines; see GitHub link above)
+         _getPersistedMetaIdentifier(UU) {
+           var pU;
+           const aU = null === (pU = this.persistence) || void 0 === pU ? void 0 : pU.get_property(UU.persistenceKey);
+           return Ra(aU) && UU.pattern.test(aU) ? {
+             value: aU,
+             delivered: !1
+           } : Wa(aU) && Ra(aU.value) && UU.pattern.test(aU.value) ? {
+             value: aU.value,
+             delivered: !0 === aU.delivered
+           } : void 0
+         }
+         _storeMetaIdentifier(UU, pU, aU) {
+           return pU === (null == aU ? void 0 : aU.value) ? {
+             value: pU,
+             pending: !aU.delivered
+           } : (UU.register(pU, !1), {
+ ... (3 more added lines; see GitHub link above)
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7430-L7445` → after: `L6815-L7012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L6815-L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L6815-L7012) · [Before (L7430-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7430-L7445)

```diff
-         return Qm
-       }
-       _getRGBABufferInternalSizedFormat(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (1 === this._webGLVersion) {
-           if (void 0 !== xm) switch (xm) {
-             case 0:
-               return this._gl.ALPHA;
-             case 1:
-               return this._gl.LUMINANCE;
-             case 2:
-               return this._gl.LUMINANCE_ALPHA;
-             case 4:
-               return Qm ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
-           }
-           return this._gl.RGBA
+         _readMetaCookie(UU) {
+           if (!this.config.save_campaign_params || this._inCookielessMode()) return;
+           const pU = UH(UU.cookieName);
+           return Ra(pU) && UU.pattern.test(pU) ? pU : void 0
+         }
+         _updateFacebookClickId(UU, pU, aU, EU) {
+           if (!this.persistence) return;
+           const cU = this._facebookClickIdChannel;
+           this.persistence.refreshKey(cU.persistenceKey);
+           const XU = this._getPersistedMetaIdentifier(cU);
+           if (EU) return void cU.unregister();
+           if (aU) return Ra(pU) && ev.test(pU) ? this._storeMetaIdentifier(cU, pU, XU) : void cU.unregister();
+           const dU = Ra(UU) && jv.test(UU) ? UU : void 0,
+             HU = this._readMetaCookie(cU);
+           return HU && ((UU, pU, aU) => {
+             const EU = UU.split(".");
+ ... (182 more added lines; see GitHub link above)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7447-L7593` → after: `L7014-L7015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7014-L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7014-L7015) · [Before (L7447-L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7447-L7593)

```diff
-         switch (mm) {
-           case 3:
-             switch (xm) {
-               case 6:
-                 return this._gl.R8_SNORM;
-               case 7:
-                 return this._gl.RG8_SNORM;
-               case 4:
-                 return this._gl.RGB8_SNORM;
-               case 8:
-                 return this._gl.R8I;
-               case 9:
-                 return this._gl.RG8I;
-               case 10:
-                 return this._gl.RGB8I;
-               case 11:
- ... (131 more removed lines; see GitHub link above)
+         _addCaptureHook(UU) {
+           return this.on("eventCaptured", (pU => UU(pU.event, pU)))
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7595-L7622` → after: `L7017-L7019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7017-L7019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7017-L7019) · [Before (L7595-L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7595-L7622)

```diff
-         return Qm ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
-       }
-       readPixels(mm, xm, Qm, am) {
-         let Xm = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           Om = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           nm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
-         const Ym = Xm ? 4 : 3,
-           cm = Xm ? this._gl.RGBA : this._gl.RGB,
-           Km = Qm * am * Ym;
-         if (nm) {
-           if (nm.length < Km) return gm.c.Error(`Data buffer is too small to store the read pixels (${nm.length} should be more than ${Km})`), Promise.resolve(nm)
-         } else nm = new Uint8Array(Km);
-         return Om && this.flushFramebuffer(), this._gl.readPixels(mm, xm, Qm, am, cm, this._gl.UNSIGNED_BYTE, nm), Promise.resolve(nm)
-       }
-       static get IsSupportedAsync() {
-         return Promise.resolve(this.isSupported())
- ... (12 more removed lines; see GitHub link above)
+         getExtension(UU) {
+           var pU;
+           return null === (pU = this._browserClientAdapter) || void 0 === pU ? void 0 : pU.getExtension(UU)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7624-L7636` → after: `L7021-L7023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7021-L7023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7021-L7023) · [Before (L7624-L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7624-L7636)

```diff
-         return this._IsSupported
-       }
-       static get HasMajorPerformanceCaveat() {
-         if (null === this._HasMajorPerformanceCaveat) try {
-           const mm = Om.d._CreateCanvas(1, 1),
-             xm = mm.getContext("webgl", {
-               failIfMajorPerformanceCaveat: !0
-             }) || mm.getContext("experimental-webgl", {
-               failIfMajorPerformanceCaveat: !0
-             });
-           this._HasMajorPerformanceCaveat = !xm
-         } catch (mm) {
-           this._HasMajorPerformanceCaveat = !1
+         _getBrowserClientAdapter() {
+           var UU;
+           return null !== (UU = this._browserClientAdapter) && void 0 !== UU ? UU : this._browserClientAdapter = new Zv(this)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7638-L7876` → after: `L7025-L7031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7025-L7031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7025-L7031) · [Before (L7638-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7638-L7876)

```diff
-         return this._HasMajorPerformanceCaveat
-       }
-     }
-     Am._TempClearColorUint32 = new Uint32Array(4), Am._TempClearColorInt32 = new Int32Array(4), Am._TempClearColorFloat32 = new Float32Array(4), Am.ExceptionList = [{
-       key: "Chrome/63.0",
-       capture: "63\\.0\\.3239\\.(\\d+)",
-       captureConstraint: 108,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/58",
-       capture: null,
-       captureConstraint: null,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/59",
-       capture: null,
- ... (223 more removed lines; see GitHub link above)
+         _registerExtensionEventProperties(UU) {
+           this._extensionEventPropertyProducers.push(UU);
+           let pU = !0;
+           return () => {
+             if (!pU) return;
+             pU = !1;
+             const aU = this._extensionEventPropertyProducers.indexOf(UU); - 1 !== aU && this._extensionEventPropertyProducers.splice(aU, 1)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7878-L7879` → after: `L7033-L7113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7033-L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7033-L7113) · [Before (L7878-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7878-L7879)

```diff
-           transferTexturesToEffect(mm, xm) {
-             return this
+         }
+         _processCookieIdentityChange() {
+           let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var pU, aU, EU;
+           return !!(null === (pU = this.persistence) || void 0 === pU ? void 0 : pU.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (EU = this.sessionPersistence) || void 0 === EU || … [truncated]
+         }
+         calculateEventProperties(UU, pU, aU, EU, XU) {
+           if (aU = aU || new Date, !this.persistence || !this.sessionPersistence) return pU;
+           this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
+           const dU = XU ? void 0 : this.persistence.remove_event_timer(UU);
+           let HU = rc({}, pU);
+           if (HU.token = this.config.token, HU.$config_defaults = this.config.defaults, this._inCookielessMode() && (HU[Fp] = !0), "$snapshot" === UU) {
+             const UU = rc(rc({}, this.persistence.properties()), this.sessionPersistence.properties());
+             return HU.distinct_id = UU.distinct_id, (!Ra(HU.distinct_id) && !Za(HU.distinct_id) || Fa(HU.distinct_id)) && Sd.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), HU
+           }
+           const sU = function(UU, pU, aU) {
+ ... (65 more added lines; see GitHub link above)
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7881-L7888` → after: `L7115-L7121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7115-L7121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7115-L7121) · [Before (L7881-L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7881-L7888)

```diff
-           _bindLight(mm, xm, Qm, am) {
-             let Xm = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-             const Om = mm.toString();
-             let gm = !1;
-             if (this._uniformBuffer.bindToEffect(Qm, "Light" + Om), this._renderId !== xm.getRenderId() || this._lastUseSpecular !== am || !this._uniformBuffer.useUbo) {
-               this._renderId = xm.getRenderId(), this._lastUseSpecular = am;
-               const mm = this.getScaledIntensity();
-               this.transferToEffect(Qm, Om), this.diffuse.scaleToRef(mm, nm.o.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", nm.o.Color3[0], this.range, Om), am && (this.specular.scaleToRef(mm, nm.o.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", nm. … [truncated]
+           this.sessionPropsManager && td(HU, this.sessionPropsManager.getSessionProps());
+           try {
+             var hU;
+             if (this.sessionRecording) {
+               const pU = this.sessionRecording.sdkDebugProperties,
+                 aU = !this._replayDebugPropertiesPaused && iv(UU);
+               for (const UU in pU)(aU || na(Gv, UU)) && (HU[UU] = pU[UU])
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L7890-L8072` → after: `L7123-L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7123-L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7123-L7125) · [Before (L7890-L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L7890-L8072)

```diff
-             if (this.transferTexturesToEffect(Qm, Om), xm.shadowsEnabled && this.shadowEnabled && Xm) {
-               const mm = this.getShadowGenerator(xm.activeCamera) ?? this.getShadowGenerator();
-               mm && (mm.bindShadowLight(Om, Qm), gm = !0)
-             }
-             gm ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
-           }
-           getClassName() {
-             return "Light"
-           }
-           toString(mm) {
-             let xm = "Name: " + this.name;
-             if (xm += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
-               for (let Qm = 0; Qm < this.animations.length; Qm++) xm += ", animation[0]: " + this.animations[Qm].toString(mm);
-             return xm
-           }
-           _syncParentEnabledState() {
- ... (167 more removed lines; see GitHub link above)
+             HU.$sdk_debug_retry_queue_size = null === (hU = this._retryQueue) || void 0 === hU ? void 0 : hU.length
+           } catch (UU) {
+             HU.$sdk_debug_error_capturing_properties = String(UU)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8074-L8450` → after: `L7127-L7169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7127-L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7127-L7169) · [Before (L8074-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8074-L8450)

```diff
-         }, xm = new WeakMap, (() => {
-           const xm = "function" === typeof Symbol && Symbol.metadata ? Object.create(om[Symbol.metadata] ?? null) : void 0;
-           Qm = [(0, Xm.i)()], em = [(0, Xm.i)()], Fm = [(0, Xm.D)()], bm = [(0, Xm.D)()], Vm = [(0, Xm.D)()], Dm = [(0, Xm.D)()], um = [(0, Xm.D)()], Pm = [(0, Xm.D)()], tm = [(0, Xm.d)("_reorderLightsInScene")], Jm = [(0, Xm.D)("shadowEnabled")], Am = [(0, Xm.D)("excludeWithLaye … [truncated]
-             kind: "getter",
-             name: "range",
-             static: !1,
-             private: !1,
-             access: {
-               has: mm => "range" in mm,
-               get: mm => mm.range
-             },
-             metadata: xm
-           }, null, Sm), (0, am.i)(mm, null, Dm, {
-             kind: "getter",
-             name: "intensityMode",
-             static: !1,
- ... (361 more removed lines; see GitHub link above)
+           let DU;
+           if (this.requestRouter.region === Av && (HU.$lib_custom_api_host = this.config.api_host), DU = "$pageview" !== UU || XU ? "$pageleave" !== UU || XU ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(aU) : this.pageViewManager.doPageView(aU, EU), HU = td … [truncated]
+             const UU = aU.getTime() - dU;
+             HU.$duration = parseFloat((UU / 1e3).toFixed(3))
+           }
+           da && this.config.opt_out_useragent_filter && (HU.$browser_type = this._is_bot() ? "bot" : "browser");
+           const vU = this.persistence.properties(),
+             AU = this.sessionPersistence.properties(),
+             nU = HU.$groups,
+             MU = vU.$groups;
+           Wa(nU) && !qa(nU) && (HU.$groups = rc(rc({}, Wa(MU) ? MU : {}), nU)), Qd(["$referrer", "$referring_domain"], (UU => {
+             UU in vU && delete AU[UU]
+           }));
+           const KU = {};
+           if (this._extensionEventPropertyProducers.length > 0)
+             for (const cU of this._extensionEventPropertyProducers.slice()) try {
+ ... (27 more added lines; see GitHub link above)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8452-L8582` → after: `L7171-L7177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7171-L7177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7171-L7177) · [Before (L8452-L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8452-L8582)

```diff
-         return this._cachedSize
-       }
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
-       }
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
-       }
-       updateSamplingMode(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(mm, this._texture, this._texture.generateMipMaps && xm)
-       }
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
-       }
-       dispose() {
- ... (115 more removed lines; see GitHub link above)
+         register_once(UU, pU, aU) {
+           var EU;
+           null === (EU = this.persistence) || void 0 === EU || EU.register_once(UU, pU, aU)
+         }
+         register_for_session(UU) {
+           var pU, aU;
+           null === (pU = this.persistence) || void 0 === pU || pU.syncCookieProperties(), this._processCookieIdentityChange(), null === (aU = this.sessionPersistence) || void 0 === aU || aU.register(UU), Object.keys(UU).forEach((UU => this._sessionRegisteredPropKeys.add(UU))), th … [truncated]
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8584-L8585` → after: `L7179-L7181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7179-L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7179-L7181) · [Before (L8584-L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8584-L8585)

```diff
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
+         unregister(UU) {
+           var pU;
+           null === (pU = this.persistence) || void 0 === pU || pU.unregister(UU)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8587-L8588` → after: `L7183-L7185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7183-L7185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7183-L7185) · [Before (L8587-L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8587-L8588)

```diff
-         set lodGenerationOffset(mm) {
-           this._texture && (this._texture._lodGenerationOffset = mm)
+         unregister_for_session(UU) {
+           var pU;
+           null === (pU = this.sessionPersistence) || void 0 === pU || pU.unregister(UU), this._sessionRegisteredPropKeys.delete(UU), this._persistSessionRegisteredPropKeys()
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8590-L8591` → after: `L7187-L7190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7187-L7190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7187-L7190) · [Before (L8590-L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8590-L8591)

```diff
-         get lodGenerationScale() {
-           return this._texture ? this._texture._lodGenerationScale : 0
+         _register_single(UU, pU) {
+           this.register({
+             [UU]: pU
+           })
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8593-L8594` → after: `L7192-L7196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7192-L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7192-L7196) · [Before (L8593-L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8593-L8594)

```diff
-         set lodGenerationScale(mm) {
-           this._texture && (this._texture._lodGenerationScale = mm)
+         _clearSessionRegisteredProps() {
+           this._sessionRegisteredPropKeys.forEach((UU => {
+             var pU;
+             null === (pU = this.sessionPersistence) || void 0 === pU || pU.unregister(UU)
+           })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8596-L8597` → after: `L7198-L7203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7198-L7203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7198-L7203) · [Before (L8596-L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8596-L8597)

```diff
-         get linearSpecularLOD() {
-           return !!this._texture && this._texture._linearSpecularLOD
+         _persistSessionRegisteredPropKeys() {
+           var UU;
+           if (!this._sessionRegisteredPropertiesStorageKey) return;
+           if ("memory" === this.config.persistence || (null === (UU = this.sessionPersistence) || void 0 === UU ? void 0 : UU._disabled) || !PH._is_supported()) return void PH._remove(this._sessionRegisteredPropertiesStorageKey);
+           const pU = [];
+           this._sessionRegisteredPropKeys.forEach((UU => pU.push(UU))), pU.length > 0 ? PH._set(this._sessionRegisteredPropertiesStorageKey, pU) : PH._remove(this._sessionRegisteredPropertiesStorageKey)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8599-L8600` → after: `L7205-L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7205-L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7205-L7207) · [Before (L8599-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8599-L8600)

```diff
-         set linearSpecularLOD(mm) {
-           this._texture && (this._texture._linearSpecularLOD = mm)
+         getFeatureFlag(UU, pU) {
+           var aU;
+           return null === (aU = this.featureFlags) || void 0 === aU ? void 0 : aU.getFeatureFlag(UU, pU)
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8602-L8603` → after: `L7209-L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7209-L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7209-L7211) · [Before (L8602-L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8602-L8603)

```diff
-         get irradianceTexture() {
-           return this._texture ? this._texture._irradianceTexture : null
+         getFeatureFlagPayload(UU) {
+           var pU;
+           return null === (pU = this.featureFlags) || void 0 === pU ? void 0 : pU.getFeatureFlagPayload(UU)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8605-L8606` → after: `L7213-L7215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7213-L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7213-L7215) · [Before (L8605-L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8605-L8606)

```diff
-         set irradianceTexture(mm) {
-           this._texture && (this._texture._irradianceTexture = mm)
+         getFeatureFlagResult(UU, pU) {
+           var aU;
+           return null === (aU = this.featureFlags) || void 0 === aU ? void 0 : aU.getFeatureFlagResult(UU, pU)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8608-L8609` → after: `L7217-L7219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7217-L7219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7217-L7219) · [Before (L8608-L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8608-L8609)

```diff
-         get uid() {
-           return this._uid || (this._uid = (0, Ym.e)()), this._uid
+         getAllFeatureFlags() {
+           var UU, pU;
+           return null !== (UU = null === (pU = this.featureFlags) || void 0 === pU ? void 0 : pU.getAllFeatureFlags()) && void 0 !== UU ? UU : []
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8611-L8612` → after: `L7221-L7223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7221-L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7221-L7223) · [Before (L8611-L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8611-L8612)

```diff
-         toString() {
-           return this.name
+         isFeatureEnabled(UU, pU) {
+           var aU, EU;
+           return null !== (aU = null === (EU = this.featureFlags) || void 0 === EU ? void 0 : EU.isFeatureEnabled(UU, pU)) && void 0 !== aU ? aU : null == pU ? void 0 : pU.defaultValue
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8614-L8615` → after: `L7225-L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7225-L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7225-L7227) · [Before (L8614-L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8614-L8615)

```diff
-         getClassName() {
-           return "BaseTexture"
+         reloadFeatureFlags() {
+           var UU;
+           null === (UU = this.featureFlags) || void 0 === UU || UU.reloadFeatureFlags()
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8617-L8618` → after: `L7229-L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7229-L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7229-L7231) · [Before (L8617-L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8617-L8618)

```diff
-         set onDispose(mm) {
-           this._onDisposeObserver && this.Dxm.remove(this._onDisposeObserver), this._onDisposeObserver = this.Dxm.add(mm)
+         updateFlags(UU, pU, aU) {
+           var EU;
+           null === (EU = this.featureFlags) || void 0 === EU || EU.updateFlags(UU, pU, aU)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8620-L8621` → after: `L7233-L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7233-L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7233-L7235) · [Before (L8620-L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8620-L8621)

```diff
-         get isBlocking() {
-           return !0
+         updateEarlyAccessFeatureEnrollment(UU, pU, aU) {
+           var EU;
+           null === (EU = this.featureFlags) || void 0 === EU || EU.updateEarlyAccessFeatureEnrollment(UU, pU, aU)
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8623-L8624` → after: `L7237-L7241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7237-L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7237-L7241) · [Before (L8623-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8623-L8624)

```diff
-         get loadingError() {
-           return this._loadingError
+         getEarlyAccessFeatures(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             aU = arguments.length > 2 ? arguments[2] : void 0;
+           var EU;
+           return null === (EU = this.featureFlags) || void 0 === EU ? void 0 : EU.getEarlyAccessFeatures(UU, pU, aU)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8626-L8627` → after: `L7243-L7244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7243-L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7243-L7244) · [Before (L8626-L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8626-L8627)

```diff
-         get errorObject() {
-           return this._errorObject
+         on(UU, pU) {
+           return this._internalEventEmitter.on(UU, pU)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8629-L8631` → after: `L7246-L7249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7246-L7249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7246-L7249) · [Before (L8629-L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8629-L8631)

```diff
-         constructor(xm) {
-           let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, am.j)(this, wm), (0, am.j)(this, Im, void 0)), this.name = ((0, am.j)(this, Em), (0, am.j)(this, Bm, void 0)), this.displayName = ((0, am.j)(this, pm), (0, am.j)(this, lm, void 0)), this.metadata = ((0, am.j)(this, Mm), (0, am.j)(this,  … [truncated]
+         onFeatureFlags(UU) {
+           return this.featureFlags ? this.featureFlags.onFeatureFlags(UU) : (UU([], {}, {
+             errorsLoading: !0
+           }), () => {})
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8633-L8634` → after: `L7251-L7255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7251-L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7251-L7255) · [Before (L8633-L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8633-L8634)

```diff
-         Vxm() {
-           return this._scene
+         onSurveysLoaded(UU) {
+           return this.surveys ? this.surveys.onSurveysLoaded(UU) : (UU([], {
+             isLoaded: !1,
+             error: Yv
+           }), () => {})
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8636-L8637` → after: `L7257-L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7257-L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7257-L7259) · [Before (L8636-L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8636-L8637)

```diff
-         _getEngine() {
-           return this._engine
+         onSessionId(UU) {
+           var pU, aU;
+           return null !== (pU = null === (aU = this.sessionManager) || void 0 === aU ? void 0 : aU.onSessionId(UU)) && void 0 !== pU ? pU : () => {}
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8639-L8640` → after: `L7261-L7273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7261-L7273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7261-L7273) · [Before (L8639-L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8639-L8640)

```diff
-         getTextureMatrix() {
-           return nm.b.IdentityReadOnly
+         getSurveys(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getSurveys(UU, pU) : UU([], {
+             isLoaded: !1,
+             error: Yv
+           })
+         }
+         getActiveMatchingSurveys(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getActiveMatchingSurveys(UU, pU) : UU([], {
+             isLoaded: !1,
+             error: Yv
+           })
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8642-L8643` → after: `L7275-L7279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7275-L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7275-L7279) · [Before (L8642-L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8642-L8643)

```diff
-         getReflectionTextureMatrix() {
-           return nm.b.IdentityReadOnly
+         onActiveMatchingSurveysChanged(UU) {
+           return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(UU) : (UU([], {
+             isLoaded: !1,
+             error: Yv
+           }), () => {})
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8645-L8646` → after: `L7281-L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7281-L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7281-L7283) · [Before (L8645-L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8645-L8646)

```diff
-         getRefractionTextureMatrix() {
-           return this.getReflectionTextureMatrix()
+         renderSurvey(UU, pU) {
+           var aU;
+           null === (aU = this.surveys) || void 0 === aU || aU.renderSurvey(UU, pU)
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8648-L8649` → after: `L7285-L7288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7285-L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7285-L7288) · [Before (L8648-L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8648-L8649)

```diff
-         isReadyOrNotBlocking() {
-           return !this.isBlocking || this.isReady() || this.loadingError
+         displaySurvey(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tv;
+           var aU;
+           null === (aU = this.surveys) || void 0 === aU || aU.displaySurvey(UU, pU)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8651-L8653` → after: `L7290-L7292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7290-L7292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7290-L7292) · [Before (L8651-L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8651-L8653)

```diff
-         scale(mm) {}
-         get canRescale() {
-           return !1
+         cancelPendingSurvey(UU) {
+           var pU;
+           null === (pU = this.surveys) || void 0 === pU || pU.cancelPendingSurvey(UU)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8655-L8662` → after: `L7294-L7298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7294-L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7294-L7298) · [Before (L8655-L8662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8655-L8662)

```diff
-         _getFromCache(mm, xm, Qm, am, Xm, Om) {
-           const nm = this._getEngine();
-           if (!nm) return null;
-           const gm = nm._getUseSRGBBuffer(!!Xm, xm),
-             Ym = nm.getLoadedTexturesCache();
-           for (let cm = 0; cm < Ym.length; cm++) {
-             const nm = Ym[cm];
-             if ((void 0 === Xm || gm === nm._useSRGBBuffer) && (void 0 === am || am === nm.invertY) && nm.url === mm && nm.generateMipMaps === !xm && (!Qm || Qm === nm.samplingMode) && (void 0 === Om || Om === nm.isCube)) return nm.incrementReferences(), nm
+         canRenderSurvey(UU) {
+           var pU, aU;
+           return null !== (pU = null === (aU = this.surveys) || void 0 === aU ? void 0 : aU.canRenderSurvey(UU)) && void 0 !== pU ? pU : {
+             visible: !1,
+             disabledReason: Yv
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8666-L8668` → after: `L7301-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7301-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7301-L7307) · [Before (L8666-L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8666-L8668)

```diff
-         _rebuild() {}
-         clone() {
-           return null
+         canRenderSurveyAsync(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           var aU, EU;
+           return null !== (aU = null === (EU = this.surveys) || void 0 === EU ? void 0 : EU.canRenderSurveyAsync(UU, pU)) && void 0 !== aU ? aU : Promise.resolve({
+             visible: !1,
+             disabledReason: Yv
+           })
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8670-L8715` → after: `L7309-L7321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7309-L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7309-L7321) · [Before (L8670-L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8670-L8715)

```diff
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const mm = this.Vxm();
-           mm && mm.markAllMaterialsAsDirty(1)
-         }
-         readPixels() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             Xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (30 more removed lines; see GitHub link above)
+         _validateIdentifyId(UU) {
+           return !UU || Fa(UU) ? (Sd.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === UU ? (Sd.critical(`The string "${UU}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
+         }
+         identify(UU, pU, aU) {
+           if (!this.__loaded || !this.persistence) return Sd.uninitializedWarning("posthog.identify");
+           if (Za(UU) && (UU = UU.toString(), Sd.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(UU)) return;
+           if (!this._requirePersonProcessing("posthog.identify")) return;
+           this._syncCookielessIdentity();
+           const EU = this.get_distinct_id(),
+             cU = this.persistence.syncCookieProperties() && this.get_distinct_id() !== EU,
+             XU = this._processCookieIdentityChange(!1),
+             dU = this.persistence._beginCookieSyncSuppression();
+           let HU = !1;
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8717-L8719` → after: `L7323-L7401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7323-L7401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7323-L7401) · [Before (L8717-L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8717-L8719)

```diff
-             return this._texture.isCube ? Ym._readTexturePixelsSync(this._texture, nm, gm, mm, xm, Qm, am, Xm) : Ym._readTexturePixelsSync(this._texture, nm, gm, -1, xm, Qm, am, Xm)
-           } catch (cm) {
-             return null
+             const EU = this.get_distinct_id();
+             this.register({
+               $user_id: UU
+             }), this.get_property("$device_id") || this.register_once({
+               $had_persisted_distinct_id: !0,
+               $device_id: EU
+             }, ""), UU !== EU && UU !== this.get_property("__alias") && (this.unregister(FU), this.register({
+               distinct_id: UU
+             }));
+             const dU = (this.persistence.get_property("$user_state") || "anonymous") === ep,
+               hU = UU !== EU,
+               DU = !hU && dU;
+             if (hU && dU) {
+               var sU;
+               const cU = this.config.reuseAnonymousId ? {
+                 distinct_id: UU
+ ... (63 more added lines; see GitHub link above)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8722-L8723` → after: `L7407-L7410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7407-L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7407-L7410) · [Before (L8722-L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8722-L8723)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
+         resetGroups() {
+           this.register({
+             $groups: {}
+           }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8725-L8726` → after: `L7412-L7415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7412-L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7412-L7415) · [Before (L8725-L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8725-L8726)

```diff
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+         setPersonPropertiesForFlags(UU) {
+           let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var aU;
+           null === (aU = this.featureFlags) || void 0 === aU || aU.setPersonPropertiesForFlags(UU, pU)
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8728-L8729` → after: `L7417-L7420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7417-L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7417-L7420) · [Before (L8728-L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8728-L8729)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+         resetPersonPropertiesForFlags() {
+           let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var pU;
+           null === (pU = this.featureFlags) || void 0 === pU || pU.resetPersonPropertiesForFlags(UU)
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8731-L8740` → after: `L7422-L7425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7422-L7425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7422-L7425) · [Before (L8731-L8740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8731-L8740)

```diff
-         dispose() {
-           if (this._scene) {
-             this._scene.stopAnimation && this._scene.stopAnimation(this), this._scene.removePendingData(this);
-             const mm = this._scene.textures.indexOf(this);
-             if (mm >= 0 && this._scene.textures.splice(mm, 1), this._scene.onTextureRemovedObservable.notifyObservers(this), this._scene = null, this._parentContainer) {
-               const mm = this._parentContainer.textures.indexOf(this);
-               mm > -1 && this._parentContainer.textures.splice(mm, 1), this._parentContainer = null
-             }
-           }
-           this.Dxm.notifyObservers(this), this.Dxm.clear(), this.metadata = null, super.dispose()
+         setGroupPropertiesForFlags(UU) {
+           let pU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var aU;
+           this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (aU = this.featureFlags) || void 0 === aU || aU.setGroupPropertiesForFlags(UU, pU))
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8742-L8746` → after: `L7427-L7429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7427-L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7427-L7429) · [Before (L8742-L8746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8742-L8746)

```diff
-         serialize() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           if (!this.name && !mm) return null;
-           const xm = em.d.Serialize(this);
-           return em.d.AppendSerializedAnimations(this, xm), xm
+         resetGroupPropertiesForFlags(UU) {
+           var pU;
+           null === (pU = this.featureFlags) || void 0 === pU || pU.resetGroupPropertiesForFlags(UU)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8748-L8954` → after: `L7431-L7468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7431-L7468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7431-L7468) · [Before (L8748-L8954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8748-L8954)

```diff
-         static WhenAllReady(mm, xm) {
-           let Qm = mm.length;
-           if (0 !== Qm)
-             for (let am = 0; am < mm.length; am++) {
-               const Xm = mm[am];
-               if (Xm.isReady()) 0 === --Qm && xm();
-               else {
-                 const mm = Xm.onLoadObservable;
-                 mm ? mm.addOnce((() => {
-                   0 === --Qm && xm()
-                 })) : 0 === --Qm && xm()
-               }
-             } else xm()
-         }
-         static _IsScene(mm) {
-           return "Scene" === mm.getClassName()
- ... (191 more removed lines; see GitHub link above)
+         reset(UU) {
+           const pU = za(UU) ? UU : null == UU ? void 0 : UU.resetDeviceID,
+             aU = za(UU) || null == UU ? void 0 : UU.bootstrap;
+           this._reset(pU, !1, aU)
+         }
+         _reset(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             aU = arguments.length > 2 ? arguments[2] : void 0;
+           var EU, cU, XU, dU, HU, sU;
+           if (Sd.info("reset"), !this.__loaded) return Sd.uninitializedWarning("posthog.reset");
+           const hU = null == aU ? void 0 : aU.sessionID;
+           this.config.bootstrap = aU || (null === (EU = this._originalUserConfig) || void 0 === EU ? void 0 : EU.bootstrap) || {}, null === (cU = this.featureFlags) || void 0 === cU || null === (XU = cU.updateConfig) || void 0 === XU || XU.call(cU, this.config, this._shouldDisabl … [truncated]
+           const DU = this.get_property(lU),
+             vU = this.get_property(RU),
+             AU = this.get_property(tU);
+           null === (dU = this.sessionRecording) || void 0 === dU || dU.flushBeforeIdentityReset();
+ ... (22 more added lines; see GitHub link above)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8956-L8967` → after: `L7470-L7476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7470-L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7470-L7476) · [Before (L8956-L8967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8956-L8967)

```diff
-           },
-           metadata: Om
-         }, Cm, Rm), (0, am.i)(null, null, Dm, {
-           kind: "field",
-           name: "_coordinatesIndex",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "_coordinatesIndex" in mm,
-             get: mm => mm._coordinatesIndex,
-             set: (mm, xm) => {
-               mm._coordinatesIndex = xm
+             if (this.register({
+                 $last_posthog_reset: (new Date).toISOString()
+               }, 1), aU && (aU.distinctID && !this._inCookielessMode() && (null === (zU = this.persistence) || void 0 === zU || zU.set_property("$user_state", aU.isIdentifiedID ? "identified" : "anonymous"), this.register({
+                 distinct_id: aU.distinctID
+               })), null === (ZU = this.featureFlags) || void 0 === ZU || ZU.initialize(), !Ia(hU) && !(null === (xU = this.sessionManager) || void 0 === xU ? void 0 : xU.setBootstrapSessionId(hU, !0)))) {
+               const UU = rc({}, aU);
+               delete UU.sessionID, this.config.bootstrap = UU
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8969-L8980` → after: `L7478-L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7478-L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7478-L7534) · [Before (L8969-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8969-L8980)

```diff
-           },
-           metadata: Om
-         }, Hm, mx), (0, am.i)(null, null, um, {
-           kind: "field",
-           name: "optimizeUVAllocation",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "optimizeUVAllocation" in mm,
-             get: mm => mm.optimizeUVAllocation,
-             set: (mm, xm) => {
-               mm.optimizeUVAllocation = xm
+             delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, VU = !0
+           } finally {
+             var BU, uU;
+             this._isConsentTransition = KU, MU && (null === (BU = this.persistence) || void 0 === BU || null === (uU = BU._endCookieSyncSuppression) || void 0 === uU || uU.call(BU, VU))
+           }
+           this.reloadFeatureFlags()
+         }
+         shutdown(UU) {
+           var pU = this;
+           return ta((function*() {
+             if (!pU.__loaded) return void Sd.uninitializedWarning("posthog.shutdown");
+             pU._isShutdown = !0, clearTimeout(pU._extensionInitTimeout), pU._extensionInitTimeout = void 0;
+             const UU = pU._featureFlagsReloadingUnsubscribe;
+             pU._featureFlagsReloadingUnsubscribe = void 0;
+             for (const aU of [() => {
+                 var UU;
+ ... (41 more added lines; see GitHub link above)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8982-L8993` → after: `L7536-L7597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7536-L7597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7536-L7597) · [Before (L8982-L8993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8982-L8993)

```diff
-           },
-           metadata: Om
-         }, xx, Qx), (0, am.i)(null, null, Pm, {
-           kind: "field",
-           name: "_coordinatesMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "_coordinatesMode" in mm,
-             get: mm => mm._coordinatesMode,
-             set: (mm, xm) => {
-               mm._coordinatesMode = xm
+           }))()
+         }
+         setIdentity(UU, pU) {
+           var aU;
+           delete this.config.identity_claims, this.config.identity_distinct_id = UU, this.config.identity_hash = pU, this.alias(UU), null === (aU = this.conversations) || void 0 === aU || aU._onIdentityChanged()
+         }
+         clearIdentity() {
+           var UU;
+           delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (UU = this.conversations) || void 0 === UU || UU._onIdentityCleared()
+         }
+         get_distinct_id() {
+           return this.get_property("distinct_id")
+         }
+         getGroups() {
+           return this.get_property("$groups") || {}
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L8995-L9085` → after: `L7599-L7865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7599-L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7599-L7865) · [Before (L8995-L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L8995-L9085)

```diff
-           },
-           metadata: Om
-         }, ax, Xx), (0, am.i)(null, null, Am, {
-           kind: "field",
-           name: "wrapR",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wrapR" in mm,
-             get: mm => mm.wrapR,
-             set: (mm, xm) => {
-               mm.wrapR = xm
-             }
-           },
-           metadata: Om
-         }, Ox, nx), (0, am.i)(null, null, Zm, {
- ... (75 more removed lines; see GitHub link above)
+             const WU = this._checkLocalStorageForDebug(this.config.debug);
+             var TU;
+             za(WU) && (this.config.debug = WU), za(this.config.debug) && (this.config.debug ? (XU.DEBUG = !0, nH._is_supported() && nH._set("ph_debug", !0), Sd.info("set_config", {
+               config: UU,
+               oldConfig: pU,
+               newConfig: rc({}, this.config)
+             })) : (XU.DEBUG = !1, nH._is_supported() && nH._remove("ph_debug"))), null === (aU = this.featureFlags) || void 0 === aU || null === (EU = aU.updateConfig) || void 0 === EU || EU.call(aU, this.config, this._shouldDisableFlags()), null === (cU = this.exceptionObserver) … [truncated]
+           }
+         }
+         _overrideSDKInfo(UU, pU) {
+           XU.LIB_NAME = UU, XU.LIB_VERSION = pU
+         }
+         startSessionRecording(UU) {
+           const pU = !0 === UU,
+             aU = {
+               sampling: pU || !!(null == UU ? void 0 : UU.sampling),
+ ... (251 more added lines; see GitHub link above)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9087-L9088` → after: `L7867-L7965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7867-L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7867-L7965) · [Before (L9087-L9088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9087-L9088)

```diff
-       set wrapV(mm) {
-         this._cachedWrapV = mm
+     };
+     const UA = "$copy_autocapture",
+       pA = jd("[AutoCapture]");
+ 
+     function aA(UU, pU) {
+       return pU.length > UU ? pU.slice(0, UU) + "..." : pU
+     }
+ 
+     function EA(UU) {
+       if (UU.previousElementSibling) return UU.previousElementSibling;
+       let pU = UU;
+       do {
+         pU = pU.previousSibling
+       } while (pU && !zH(pU));
+       return pU
+     }
+ ... (83 more added lines; see GitHub link above)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9090-L9091` → after: `L7967-L8346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR7967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L7967-L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L7967-L8346) · [Before (L9090-L9091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9090-L9091)

```diff
-       get wrapR() {
-         return this._cachedWrapR
+       return {
+         props: td((WU = aU.type, {
+           $event_type: WU,
+           $ce_version: 1
+         }), dU ? {} : {
+           $elements: MU
+         }, {
+           $elements_chain: (fU = MU, Ta(fU) ? function(UU) {
+             return UU.map((UU => {
+               var pU, aU;
+               let EU = "";
+               if (UU.tag_name && (EU += UU.tag_name), UU.attr_class) {
+                 UU.attr_class.sort();
+                 for (const pU of UU.attr_class) EU += `.${pU.replace(/"/g,"")}`
+               }
+               const cU = rc(rc(rc(rc({}, UU.text ? {
+ ... (364 more added lines; see GitHub link above)
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9093-L9094` → after: `L8348-L8397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8348-L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8348-L8397) · [Before (L9093-L9094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9093-L9094)

```diff
-       set wrapR(mm) {
-         this._cachedWrapR = mm
+     }
+     const vA = jd("[TracingHeaders]"),
+       AA = jd("[Web Vitals]"),
+       nA = 9e5,
+       MA = ["CLS", "FCP", "INP", "LCP"],
+       KA = ["INP", "LCP"],
+       VA = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShift … [truncated]
+       bA = "disabled",
+       CA = "lazy_loading",
+       rA = jd("[SessionRecording]"),
+       TA = [Zp, xp, zp, Bp, Yp, Np, Lp, Gp, Sp],
+       fA = jd("[Heatmaps]");
+ 
+     function WA(UU) {
+       return Wa(UU) && "clientX" in UU && "clientY" in UU && Za(UU.clientX) && Za(UU.clientY)
+     }
+ ... (34 more added lines; see GitHub link above)
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9096-L9097` → after: `L8399-L8403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8399-L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8399-L8403) · [Before (L9096-L9097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9096-L9097)

```diff
-       get anisotropicFilteringLevel() {
-         return this._cachedAnisotropicFilteringLevel
+       dispose() {
+         var UU, pU, aU, EU, cU;
+         this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (UU = this._remoteConfigSubscription) || void 0 === UU || UU.dispose(), this._remoteConfigSubscription = void 0, null === (pU = this._surveyEventReceiver) || void 0  … [truncated]
+           UU.active = !1
+         })), this._activeMatchingSurveyCallbacks = [], null === (cU = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === cU || cU.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach … [truncated]
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9099-L9100` → after: `L8405-L8406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8405-L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8405-L8406) · [Before (L9099-L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9099-L9100)

```diff
-       set anisotropicFilteringLevel(mm) {
-         this._cachedAnisotropicFilteringLevel = mm
+       get _config() {
+         return this._configSource.get()
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/340.js` (Changed code · before: `L9102-L9103` → after: `L8408-L8409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814aR8408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-f1018ac8fb998298af1c9ab80fa551ac7e9f327cd5f9ff2d518c2d98a351814a) · [After (L8408-L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/340.js#L8408-L8409) · [Before (L9102-L9103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/340.js#L9102-L9103)

```diff
-       get comparisonFunction() {
-         return this._comparisonFunction
+       initialize() {
+         this.loadIfEnabled()
```
