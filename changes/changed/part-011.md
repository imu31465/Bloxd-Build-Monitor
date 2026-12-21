# Changed — Bundle Modifications Report (Part 011 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `11 / 77` (**255** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 010](part-010.md) · [Part 012 →](part-012.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/200.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/200.js` (246 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c)

#### 229. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4052-L4053` → after: `L5985-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5985-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5985-L5989) · [Before (L4052-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4052-L4053)

```diff
-     function je(ee) {
-       return Number(ee.strict) * Me.e.length + Me.e.indexOf(ee.program)
+     function ql(EE, mE, XE) {
+       var uE, OE = Xl(EE),
+         pE = tp(EE.d),
+         lE = pE.length;
+       return mE ? (XE && (uE = XE - lE) > 0 ? pE = pE.charAt(0) + "." + pE.slice(1) + Ol(uE) : lE > 1 && (pE = pE.charAt(0) + "." + pE.slice(1)), pE = pE + (OE < 0 ? "e" : "e+") + OE) : OE < 0 ? (pE = "0." + Ol(-OE - 1) + pE, XE && (uE = XE - lE) > 0 && (pE += Ol(uE))) : OE >= lE … [truncated]
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4056-L4057` → after: `L5992-L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5992-L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5992-L5993) · [Before (L4056-L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4056-L4057)

```diff
-     function Ke(ee) {
-       return "" === ee ? [] : ee.split(" ")
+     function Cl(EE, mE) {
+       if (EE.length > mE) return EE.length = mE, !0
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4061-L4065` → after: `L5997-L6288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR5997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L5997-L6288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L5997-L6288) · [Before (L4061-L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4061-L4065)

```diff
-       if (null === ee) return 0;
-       if (ee === Me.k) return me;
-       if (ee === Me.j) return he;
-       throw new Error(`"${ee}" is not what bloxdSky calls`)
-     }
+       if (!EE || "object" !== typeof EE) throw Error(Fp + "Object expected");
+       var mE, XE, uE, OE = ["precision", 1, xp, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
+       for (mE = 0; mE < OE.length; mE += 3)
+         if (void 0 !== (uE = EE[XE = OE[mE]])) {
+           if (!(vp(uE) === uE && uE >= OE[mE + 1] && uE <= OE[mE + 2])) throw Error(wp + XE + ": " + uE);
+           this[XE] = uE
+         } if (void 0 !== (uE = EE[XE = "LN10"])) {
+         if (uE != Math.LN10) throw Error(wp + XE + ": " + uE);
+         this[XE] = new this(uE)
+       }
+       return this
+     }
+     var cl = function EE(mE) {
+       var XE, uE, OE;
+ 
+       function pE(EE) {
+ ... (276 more added lines; see GitHub link above)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4067-L4072` → after: `L6290-L6489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6290-L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6290-L6489) · [Before (L4067-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4067-L4072)

```diff
-     function We(ee) {
-       const Pe = {
-         variantFlags: new Uint16Array(qe),
-         hooks: new Uint8Array(qe * ye),
-         moduleCodes: Array(qe).fill(""),
-         reads: Array(2 * qe).fill("")
+       function NE(EE, mE) {
+         for (var XE = -1, uE = EE ? EE.length : 0; ++XE < uE && !1 !== mE(EE[XE], XE, EE););
+         return EE
+       }
+ 
+       function FE(EE, mE) {
+         for (var XE = -1, uE = EE ? EE.length : 0; ++XE < uE;)
+           if (mE(EE[XE], XE, EE)) return !0;
+         return !1
+       }
+ 
+       function wE(EE) {
+         var mE = !1;
+         if (null != EE && "function" != typeof EE.toString) try {
+           mE = !!(EE + "")
+         } catch (XE) {}
+ ... (184 more added lines; see GitHub link above)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4074-L4077` → after: `L6491-L6587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6491-L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6491-L6587) · [Before (L4074-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4074-L4077)

```diff
-       for (const Ne of ee) {
-         const ee = je(Ne.key),
-           Me = (ee, Pe) => null === Ne.hooks.surface || Ne.reads.fragment.includes(ee) ? 0 : Pe;
-         Pe.variantFlags[ee] = (Ne.sceneDepth ? Ye : 0) | (Ne.movesVertices ? te : 0) | (Ne.sunShadow ? le : 0) | (Ne.airShadow ? se : 0) | (Ne.discards ? Qe : 0) | Me("localPosition", xe) | Me("enchantSpeed", Re) | Me("enchantTier", Le) | ze(Ne.sky) | (Ne.noise ? ue : 0) | (Ne.st … [truncated]
+ 
+       function sm(EE, mE) {
+         return EE && im(EE, mE, CX)
+       }
+ 
+       function Rm(EE, mE) {
+         for (var XE = 0, uE = (mE = Vm(mE, EE) ? [mE] : xm(mE)).length; null != EE && XE < uE;) EE = EE[Zm(mE[XE++])];
+         return XE && XE == uE ? EE : void 0
+       }
+ 
+       function Bm(EE, mE) {
+         return null != EE && mE in Object(EE)
+       }
+ 
+       function fm(EE, mE, XE, uE, OE) {
+         return EE === mE || (null == EE || null == mE || !pX(EE) && !lX(mE) ? EE !== EE && mE !== mE : function(EE, mE, XE, uE, OE, CE) {
+ ... (81 more added lines; see GitHub link above)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4079-L4082` → after: `L6589-L6592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6589-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6589-L6592) · [Before (L4079-L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4079-L4082)

```diff
-       if (ee.some((ee => void 0 !== ee.retryModuleCode))) {
-         const Ne = Array(qe).fill("");
-         for (const Pe of ee) Ne[je(Pe.key)] = Pe.retryModuleCode ?? "";
-         Pe.moduleCodes.push(...Ne)
+ 
+       function Km(EE) {
+         return !(!pX(EE) || (mE = EE, ZE && ZE in mE)) && (uX(EE) || wE(EE) ? Em : QE).test(dm(EE));
+         var mE
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4087-L4121` → after: `L6595-L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6595-L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6595-L6698) · [Before (L4087-L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4087-L4121)

```diff
-     function ke(ee) {
-       const {
-         hooks: Pe,
-         moduleCodes: Ne,
-         reads: xe
-       } = ee;
-       return Array.from(ee.variantFlags, ((ee, Re) => {
-         const Le = Re * ye,
-           Ve = Ne[qe + Re];
-         return {
-           key: Ze(Re),
-           hooks: {
-             vertex: Se(Pe[Le]),
-             surface: Se(Pe[Le + 1]),
-             light: Se(Pe[Le + 2])
-           },
- ... (19 more removed lines; see GitHub link above)
+       function gm(EE) {
+         return "function" == typeof EE ? EE : null == EE ? IX : "object" == typeof EE ? mX(EE) ? (mE = EE[0], XE = EE[1], Vm(mE) && Ym(XE) ? km(Zm(mE), XE) : function(EE) {
+           var uE = function(EE, mE, XE) {
+             var uE = null == EE ? void 0 : Rm(EE, mE);
+             return void 0 === uE ? XE : uE
+           }(EE, mE);
+           return void 0 === uE && uE === XE ? function(EE, mE) {
+             return null != EE && function(EE, mE, XE) {
+               mE = Vm(mE, EE) ? [mE] : xm(mE);
+               for (var uE, OE = -1, pE = mE.length; ++OE < pE;) {
+                 var lE = Zm(mE[OE]);
+                 if (!(uE = null != EE && XE(EE, lE))) break;
+                 EE = EE[lE]
+               }
+               return uE || !!(pE = EE ? EE.length : 0) && OX(pE) && nm(lE, pE) && (mX(EE) || EX(EE))
+             }(EE, mE, Bm)
+ ... (88 more added lines; see GitHub link above)
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4123-L4198` → after: `L6700-L6701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6700-L6701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6700-L6701) · [Before (L4123-L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4123-L4198)

```diff
-       }))
-     }
-   },
-   41532: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       C: () => te,
-       D: () => le,
-       E: () => Ye,
-       I: () => de,
-       M: () => ue,
-       Q: () => He,
-       U: () => Xe,
-       e: () => qe,
-       g: () => Me,
-       i: () => he,
-       j: () => Le,
- ... (60 more removed lines; see GitHub link above)
+         return pE.delete(EE), pE.delete(mE), IE
+       }
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4200-L4211` → after: `L6703-L6709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6703-L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6703-L6709) · [Before (L4200-L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4200-L4211)

```diff
-     function ue() {
-       const ee = me.map((ee => {
-           let {
-             name: Pe,
-             type: Ne
-           } = ee;
-           return `    ${Pe}: ${Ne},\n`
-         })).join(""),
-         Pe = `@group(${Me})`,
-         Ne = Qe;
-       return `struct ${Re} {\n${ee}}\n${Pe} @binding(${qe}) var<uniform> ${Le}: ${Re};\n${Pe} @binding(${Ne.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Pe} @binding(${Ne.sampler}) var bloxdNoiseSampler: sampler;\n`
-     }
+       function Fm(EE, mE) {
+         var XE = EE.__data__;
+         return function(EE) {
+           var mE = typeof EE;
+           return "string" == mE || "number" == mE || "symbol" == mE || "boolean" == mE ? "__proto__" !== EE : null === EE
+         }(mE) ? XE["string" == typeof mE ? "string" : "hash"] : XE.map
+       }
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4213-L4217` → after: `L6711-L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6711-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6711-L6715) · [Before (L4213-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4213-L4217)

```diff
-     function He() {
-       const ee = new Uint8Array(xe * xe * 4);
-       for (let Pe = 0; Pe < ee.length; Pe++) {
-         let Ne = Pe ^ Pe >>> 16;
-         Ne = Math.imul(Ne, 2146121005), Ne ^= Ne >>> 15, Ne = Math.imul(Ne, 2221713035), ee[Pe] = (Ne ^ Ne >>> 16) >>> 24
+       function wm(EE, mE) {
+         var XE = function(EE, mE) {
+           return null == EE ? void 0 : EE[mE]
+         }(EE, mE);
+         return Km(XE) ? XE : void 0
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4219-L4220` → after: `L6717-L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6717-L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6717-L6719) · [Before (L4219-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4219-L4220)

```diff
-       return ee
-     }
+       var Gm = function(EE) {
+         return tE.call(EE)
+       };
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4222-L4227` → after: `L6721-L6723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6721-L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6721-L6723) · [Before (L4222-L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4222-L4227)

```diff
-     function Xe(ee, Pe) {
-       const Ne = new DataView(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, he),
-         [Me, qe, ye, Ye, te, le] = me;
-       Ne.setFloat32(Me.offset, Pe.seconds, !0), Ne.setUint32(qe.offset, Pe.lit ? 1 : 0, !0);
-       for (let se = 0; se < 3; se++) Ne.setInt32(ye.offset + 4 * se, Pe.renderOffset[se], !0), Ne.setFloat32(Ye.offset + 4 * se, Pe.sunDirection[se], !0), Ne.setFloat32(te.offset + 4 * se, Pe.eyePosition[se], !0), Ne.setFloat32(le.offset + 4 * se, Pe.shadowDirection[se], !0)
-     }
+       function nm(EE, mE) {
+         return !!(mE = null == mE ? uE : mE) && ("number" == typeof EE || SE.test(EE)) && EE > -1 && EE % 1 == 0 && EE < mE
+       }
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4229-L4253` → after: `L6725-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6725-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6725-L6729) · [Before (L4229-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4229-L4253)

```diff
-     function de(ee) {
-       const Pe = new Uint32Array(Math.max(1, ee.length));
-       return ee.forEach(((ee, Ne) => {
-         let {
-           id: Me,
-           rotation: qe
-         } = ee;
-         Pe[Ne] = 65535 & Me | (3 & qe) << 16
-       })), Pe
-     }
-     const Ve = {
-       off: 0,
-       strict: 1,
-       allow: 2
-     }
-   },
- ... (9 more removed lines; see GitHub link above)
+       function Vm(EE, mE) {
+         if (mX(EE)) return !1;
+         var XE = typeof EE;
+         return !("number" != XE && "symbol" != XE && "boolean" != XE && null != EE && !UX(EE)) || HE.test(EE) || !bE.test(EE) || null != mE && EE in Object(mE)
+       }
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4255-L4257` → after: `L6731-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6731-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6731-L6733) · [Before (L4255-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4255-L4257)

```diff
-     function qe(ee, Pe) {
-       return ye(ee, Pe) ? `trap=alloc_failed ${Pe} bytes` : `trap=${ee}`
-     }
+       function Ym(EE) {
+         return EE === EE && !pX(EE)
+       }
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4259-L4261` → after: `L6735-L6769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6735-L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6735-L6769) · [Before (L4259-L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4259-L4261)

```diff
-     function ye(ee, Pe) {
-       return "unreachable" === ee && Pe > 0
-     }
+       function km(EE, mE) {
+         return function(XE) {
+           return null != XE && XE[EE] === mE && (void 0 !== mE || EE in Object(XE))
+         }
+       }(Dm && Gm(new Dm(new ArrayBuffer(1))) != yE || qm && Gm(new qm) != IE || Cm && Gm(Cm.resolve()) != ME || Im && Gm(new Im) != AE || cm && Gm(new cm) != JE) && (Gm = function(EE) {
+         var mE = tE.call(EE),
+           XE = mE == LE ? EE.constructor : void 0,
+           uE = XE ? dm(XE) : void 0;
+         if (uE) switch (uE) {
+           case Mm:
+             return yE;
+           case em:
+             return IE;
+           case Am:
+             return ME;
+           case Pm:
+ ... (19 more added lines; see GitHub link above)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4263-L4270` → after: `L6771-L6842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6771-L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6771-L6842) · [Before (L4263-L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4263-L4270)

```diff
-     function Ye(ee, Pe, Ne) {
-       const Me = function(ee) {
-         return ee instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ee.message) ? "unreachable" : /out of bounds/i.test(ee.message) ? "out_of_bounds" : "runtime_error" : (ee instanceof RangeError || ee instanceof Error && "InternalError" === ee.name) && /call stack|recurs … [truncated]
-       }(ee);
-       if ("unreachable" !== Me) return {
-         kind: Me,
-         panic: null,
-         refusedBytes: 0
+       function Zm(EE) {
+         if ("string" == typeof EE || UX(EE)) return EE;
+         var mE = EE + "";
+         return "0" == mE && 1 / EE == -1 / 0 ? "-0" : mE
+       }
+ 
+       function dm(EE) {
+         if (null != EE) {
+           try {
+             return dE.call(EE)
+           } catch (mE) {}
+           try {
+             return EE + ""
+           } catch (mE) {}
+         }
+         return ""
+ ... (56 more added lines; see GitHub link above)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4272-L4277` → after: `L6844-L6846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6844-L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6844-L6846) · [Before (L4272-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4272-L4277)

```diff
-       const qe = Pe(),
-         ye = Ne();
-       return {
-         kind: Me,
-         panic: ye > 0 ? null : qe,
-         refusedBytes: ye
+ 
+       function CX(EE) {
+         return XX(EE) ? Qm(EE) : Wm(EE)
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4282-L4284` → after: `L6849-L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR6849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L6849-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/200.js#L6849-L6867) · [Before (L4282-L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/200.js#L4282-L4284)

```diff
-     function le(ee) {
-       return ee.replace(/\s*\n\s*/g, " / ").slice(0, te)
-     }
+       function IX(EE) {
+         return EE
+       }
+       EE.exports = function(EE, mE, XE) {
+         var uE, OE = mX(EE) || qX(EE);
+         if (mE = gm(mE), null == XE)
+           if (OE || pX(EE)) {
+             var pE = EE.constructor;
+             XE = OE ? mX(EE) ? new pE : [] : uX(pE) && pX(uE = um(EE)) ? Om(uE) : {}
+           } else XE = {};
+         return (OE ? NE : sm)(EE, (function(EE, uE, OE) {
+           return mE(XE, EE, uE, OE)
+         })), XE
+       }
+     }(ol, ol.exports));
+     "function" === typeof SuppressedError && SuppressedError;
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/201.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/201.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L9)

```diff
-   10236: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => We,
-       d: () => ke,
-       g: () => je,
-       k: () => Ze
+   10260: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       BloxdMsnAccountSdk: () => IE,
+       MsnSdkAdaptor: () => eE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L11-L28` → after: `L9-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L9-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/201.js#L9-L191) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/201.js#L11-L28)

```diff
-     var Me = Ne(5792);
-     const qe = 8,
-       ye = 3,
-       Ye = 1,
-       te = 2,
-       le = 4,
-       se = 8,
-       Qe = 16,
-       xe = 32,
-       Re = 64,
-       Le = 128,
-       me = 256,
-       he = 512,
-       ue = 1024,
-       He = 2048,
-       Xe = 16384,
- ... (2 more removed lines; see GitHub link above)
+     var uE = XE(1810),
+       OE = XE(1502),
+       pE = XE(6513),
+       lE = XE(756),
+       UE = XE(2364);
+     const DE = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let qE = null;
+ 
+     function CE() {
+       return qE ??= async function() {
+         await (0, OE.e)(DE, {}, !1);
+         for (let EE = 0; EE < 50 && !window.$msstart; EE++) await (0, lE.N)(100)
+       }(), qE
+     }
+     class IE {
+       constructor() {}
+ ... (167 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L31-L45` → after: `L194-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L194-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/201.js#L194-L204) · [Before (L31-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/201.js#L31-L45)

```diff
-       if (!ee) return 0;
-       const Pe = Ve.indexOf(ee);
-       if (Pe <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
-       return Pe
-     }
- 
-     function Se(ee) {
-       if (0 === ee) return null;
-       const Pe = Ve[ee];
-       if (void 0 === Pe) throw new Error(`${ee} is not a shader pack hook function id`);
-       return Pe
-     }
- 
-     function Ze(ee) {
-       const Pe = Me.e.length;
+       let mE, XE;
+       switch (EE.placement) {
+         case "top":
+           mE = (window.innerWidth - EE.width) / 2, XE = cE;
+           break;
+         case "right":
+           mE = window.innerWidth - EE.width - cE, XE = window.innerHeight / 2 - EE.height / 2 - 10;
+           break;
+         case "left":
+           mE = cE, XE = window.innerHeight / 2 - EE.height / 2 - 10
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L47-L219` → after: `L206-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/201.js#L206-L210) · [Before (L47-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/201.js#L47-L219)

```diff
-         strict: ee >= Pe,
-         program: Me.e[ee % Pe]
-       }
-     }
- 
-     function je(ee) {
-       return Number(ee.strict) * Me.e.length + Me.e.indexOf(ee.program)
-     }
- 
-     function Ke(ee) {
-       return "" === ee ? [] : ee.split(" ")
-     }
- 
-     function ze(ee) {
-       if (null === ee) return 0;
-       if (ee === Me.k) return me;
- ... (157 more removed lines; see GitHub link above)
+         x1: mE,
+         y1: XE,
+         x2: mE + EE.width,
+         y2: XE + EE.height
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L223-L283` → after: `L214-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/201.js#L214-L217) · [Before (L223-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/201.js#L223-L283)

```diff
-       const Ne = new DataView(ee, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, he),
-         [Me, qe, ye, Ye, te, le] = me;
-       Ne.setFloat32(Me.offset, Pe.seconds, !0), Ne.setUint32(qe.offset, Pe.lit ? 1 : 0, !0);
-       for (let se = 0; se < 3; se++) Ne.setInt32(ye.offset + 4 * se, Pe.renderOffset[se], !0), Ne.setFloat32(Ye.offset + 4 * se, Pe.sunDirection[se], !0), Ne.setFloat32(te.offset + 4 * se, Pe.eyePosition[se], !0), Ne.setFloat32(le.offset + 4 * se, Pe.shadowDirection[se], !0)
-     }
- 
-     function de(ee) {
-       const Pe = new Uint32Array(Math.max(1, ee.length));
-       return ee.forEach(((ee, Ne) => {
-         let {
-           id: Me,
-           rotation: qe
-         } = ee;
-         Pe[Ne] = 65535 & Me | (3 & qe) << 16
-       })), Pe
-     }
- ... (45 more removed lines; see GitHub link above)
+       const XE = AE(EE),
+         uE = AE(mE);
+       return !(XE.x2 <= uE.x1 || uE.x2 <= XE.x1 || XE.y2 <= uE.y1 || uE.y2 <= XE.y1)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/202.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/202.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783)

#### 1. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/202.js#L4)

```diff
-   38553: (ee, Pe, Ne) => {
+   10266: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/202.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/202.js#L6-L8)

```diff
-       compilePagePack: () => Qe,
-       prefetchCompiler: () => le,
-       reconcileHint: () => se
+       GameDistributionSdkAdaptor: () => pE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L10-L58` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/202.js#L8-L47) · [Before (L10-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/202.js#L10-L58)

```diff
-     var Me = Ne(10217),
-       qe = Ne(10258),
-       ye = Ne(5842),
-       Ye = Ne(10244),
-       te = Ne(10251);
- 
-     function le() {
-       (0, Me.loadPageShaderPackCompiler)()
-     }
-     async function se() {
-       const ee = await (0, Me.loadPageShaderPackCompiler)();
-       await (ee ? (0, qe.reconcileStoredShaderPackHint)(ee) : (0, qe.forgetShaderPackActiveHint)())
-     }
-     async function Qe(ee) {
-       var Pe;
-       const Ne = await (0, Me.loadPageShaderPackCompiler)();
- ... (33 more removed lines; see GitHub link above)
+     var uE = XE(1810),
+       OE = XE(1502);
+     class pE extends uE.b {
+       constructor(EE) {
+         super(), this.setOnEndCb = EE, this.name = "gamedistribution"
+       }
+       static async setup() {
+         let EE;
+         let mE;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: XE => {
+             const uE = () => {
+               mE && (window.adCompleteSoResume(), mE = !1), EE && (EE(), EE = null)
+             };
+             switch (XE.name) {
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L60` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/202.js#L49-L53) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/202.js#L60)

```diff
-         }
+         }, await (0, OE.e)("https://html5.api.gamedistribution.com/main.min.js", {
+           id: "gamedistribution-jssdk"
+         }), new pE((mE => {
+           EE = mE
+         }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L62-L89` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/202.js#L55-L56) · [Before (L62-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/202.js#L62-L89)

```diff
-     }
-   },
-   10244: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Qe,
-       h: () => Le,
-       l: () => xe
-     });
-     var Me = Ne(5773),
-       qe = Ne(10251),
-       ye = Ne(10258),
-       Ye = Ne(5842),
-       te = Ne(806);
-     const le = 100,
-       se = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
- ... (12 more removed lines; see GitHub link above)
+       playVideoAd(EE, mE) {
+         this.setOnEndCb(EE), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L91-L141` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/202.js#L58-L59) · [Before (L91-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/202.js#L91-L141)

```diff
-     }
- 
-     function xe(ee, Pe, Ne) {
-       let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, te.y)();
-       return Re(ee, ee.fn(Pe, (0, Ye.shaderPackTextures)()), Ne, Me)
-     }
-     async function Re(ee, Pe, Ne, qe) {
-       if (Pe.errors.length > 0) return me(ee, Pe.errors, Pe);
-       const ye = await
-       function(ee) {
-         return (0, te.c)(ee, "validate the shader pack")
-       }(qe);
-       if (!ye) return null;
-       if (void 0 !== Ne && (0, Me.v)(Ne)) return me(ee, [], Pe);
-       const Ye = await async function(ee) {
-         try {
- ... (35 more removed lines; see GitHub link above)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L143-L168` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/202.js#L61-L64) · [Before (L143-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/202.js#L143-L168)

```diff
-     }
-     async function Le(ee, Pe) {
-       var Ne, Me;
-       let le = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Pe.fn((0, ye.storedShaderPackFiles)(ee), (0, Ye.shaderPackTextures)());
-       if (!(0, ye.shaderPackNeedsCheck)(ee, Pe) || (0, ye.isOtherApiVersion)(ee) || null !== (Ne = ee.validation) && void 0 !== Ne && Ne.failedInGame) return ee;
-       const se = await Re(Pe, le(), (0, qe.shippedPresetOf)(ee), (0, te.y)());
-       if (!se) return ee;
-       const Qe = !1 === (null === (Me = ee.validation) || void 0 === Me ? void 0 : Me.ok) && !ee.validation.fromRecheck,
-         xe = {
-           ...ee,
-           validation: Qe ? se : {
-             ...se,
-             fromRecheck: !0
-           }
-         };
-       return await (0, ye.replaceShaderPack)(ee, xe, Pe) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), xe
- ... (10 more removed lines; see GitHub link above)
+       renderBanner(EE) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(EE.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, EE.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: EE.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((EE => console.info(EE)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/203.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/203.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L7)

```diff
-   43607: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Le,
-       installListedShaderPack: () => Re
+   10272: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       CoolMathGamesSdkAdaptor: () => pE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L9-L27` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/203.js#L8-L16) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/203.js#L9-L27)

```diff
-     var Me = Ne(7942),
-       qe = Ne(5816),
-       ye = Ne(1541),
-       Ye = Ne(10217),
-       te = Ne(5808),
-       le = Ne(5800),
-       se = Ne(5839),
-       Qe = Ne(10258),
-       xe = Ne(10244);
-     async function Re(ee) {
-       const Pe = await (0, Ye.loadPageShaderPackCompiler)();
-       if (null === Pe) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const Ne = await Le(ee, Pe);
- ... (3 more removed lines; see GitHub link above)
+     var uE = XE(1810),
+       OE = XE(1502);
+     class pE extends uE.b {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L29-L35` → after: `L18-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L18-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/203.js#L18-L38) · [Before (L29-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/203.js#L29-L35)

```diff
-     }
-     async function Le(ee, Pe) {
-       const Ne = await async function(ee) {
-         let {
-           packId: Pe,
-           sourceHash: Ne
-         } = ee;
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const EE = document.getElementsByClassName("ads-popup");
+         for (const mE of EE) mE instanceof HTMLElement && (mE.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
+       }
+       static async setup() {
+         return await (0, OE.e)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, OE.e)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new pE
+       }
+       playVideoAd(EE, mE) {
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L37-L46` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/203.js#L40-L42) · [Before (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/203.js#L37-L46)

```diff
-           const ee = await fetch(`${ye.clientSideServerUrls.s3Url}/${(0,Me.Q)(Pe,Ne)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!ee.ok) return console.error(`Failed to download shader pack ${Pe} (${ee.status})`), null;
-           const qe = await ee.json();
-           return "object" !== typeof qe || null === qe ? (console.error(`Shader pack ${Pe}'s source isn't an object`), null) : qe
-         } catch (qe) {
-           return console.error(`Failed to download shader pack ${Pe}`, qe), null
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L85-L112` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/203.js#L45-L51) · [Before (L85-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/203.js#L85-L112)

```diff
-     }
-   },
-   10244: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Qe,
-       h: () => Le,
-       l: () => xe
-     });
-     var Me = Ne(5773),
-       qe = Ne(10251),
-       ye = Ne(10258),
-       Ye = Ne(5842),
-       te = Ne(806);
-     const le = 100,
-       se = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
- ... (12 more removed lines; see GitHub link above)
+       onGameplayStop() {}
+       onGameEntered() {
+         try {
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L114-L192` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/203.js#L53) · [Before (L114-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/203.js#L114-L192)

```diff
-     }
- 
-     function xe(ee, Pe, Ne) {
-       let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, te.y)();
-       return Re(ee, ee.fn(Pe, (0, Ye.shaderPackTextures)()), Ne, Me)
-     }
-     async function Re(ee, Pe, Ne, qe) {
-       if (Pe.errors.length > 0) return me(ee, Pe.errors, Pe);
-       const ye = await
-       function(ee) {
-         return (0, te.c)(ee, "validate the shader pack")
-       }(qe);
-       if (!ye) return null;
-       if (void 0 !== Ne && (0, Me.v)(Ne)) return me(ee, [], Pe);
-       const Ye = await async function(ee) {
-         try {
- ... (63 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/204.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/204.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/204.js#L4)

```diff
-   10258: (ee, Pe, Ne) => {
+   10278: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L6-L22` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/204.js#L6) · [Before (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/204.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => Fe,
-       forgetShaderPackActiveHint: () => Ae,
-       isOtherApiVersion: () => De,
-       isShaderPackActive: () => We,
-       loadOwnShaderPack: () => Ve,
-       pageShaderPackValidationVersion: () => Je,
-       reconcileStoredShaderPackHint: () => pe,
-       removeShaderPack: () => Ke,
-       removeShaderPackIf: () => ze,
-       replaceShaderPack: () => Se,
-       restoreOwnShaderPack: () => de,
-       saveShaderPack: () => He,
-       shaderPackNeedsCheck: () => ve,
-       storedPackOutcome: () => ke,
-       storedShaderPackFiles: () => me,
-       switchShaderPack: () => Xe,
- ... (1 more removed lines; see GitHub link above)
+       AdMobSdkAdaptor: () => fE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L24-L32` → after: `L8-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L8-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/204.js#L8-L378) · [Before (L24-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/204.js#L24-L32)

```diff
-     var Me = Ne(5816),
-       qe = Ne(5808),
-       ye = Ne(37),
-       Ye = Ne(5773),
-       te = Ne(1091),
-       le = Ne(5829),
-       se = Ne(5822),
-       Qe = Ne(5842);
-     const xe = "shaderPackOwn";
+     var uE = XE(1810),
+       OE = XE(25),
+       pE = XE(7222),
+       lE = XE(2322),
+       UE = XE(2356),
+       DE = XE(937),
+       qE = XE(10281),
+       CE = XE(2021),
+       IE = XE(2030),
+       cE = XE(2027);
+ 
+     function LE(EE, mE, XE) {
+       try {
+         (0, IE.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: EE,
+ ... (355 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L47-L52` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/204.js#L382-L383) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/204.js#L47-L52)

```diff
-       return Object.keys(ee.files).map((Pe => ({
-         path: Pe,
-         source: ee.files[Pe]
-       })))
-     }
-     let he = Promise.resolve();
+       uE = EE
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L55-L177` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/204.js#L386) · [Before (L55-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/204.js#L55-L177)

```diff
-       const Pe = he.then(ee);
-       return he = Pe.catch((() => {})), Pe
-     }
- 
-     function He(ee, Pe) {
-       return ue((async () => {
-         const Ne = await Ze(ee, Pe);
-         return Ne && void 0 === ee.preset && await ye.i.removeItem(xe), Ne
-       }))
-     }
- 
-     function Xe(ee, Pe) {
-       return ue((async () => {
-         const Ne = await (0, se.f)(!0);
-         return !(null !== Ne && void 0 === Ne.preset && !await ye.i.setItem(xe, Ne)) && (null === ee ? (await je(), !0) : Ze(ee, Pe))
-       }))
- ... (107 more removed lines; see GitHub link above)
+       return null !== uE && uE(EE)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/205.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/205.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4-L3061` → after: `L4-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/205.js#L4-L36) · [Before (L4-L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/205.js#L4-L3061)

```diff
-   12669: (ee, Pe, Ne) => {
-     function Me(ee) {
-       return !(!ee.lobbyLeaderboardInfo && !ee.lobbyManage)
-     }
- 
-     function qe(ee, Pe) {
-       return "inGame" === ee && Me(Pe)
-     }
-     Ne.d(Pe, {
-       e: () => Me,
-       g: () => qe
-     })
-   },
-   12878: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => te
- ... (3042 more removed lines; see GitHub link above)
+   10288: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       AdsenseForGamesSdkAdaptor: () => pE
+     });
+     var uE = XE(1810),
+       OE = XE(1502);
+     class pE extends uE.b {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(EE) {
+           window.adsbygoogle.push(EE)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+ ... (17 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L3063-L3193` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/205.js#L38-L40) · [Before (L3063-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/205.js#L3063-L3193)

```diff
-           className: "FeaturedSettingsEntryIcon"
-         }), (0, ye.jsxs)("span", {
-           className: "FeaturedSettingsEntryText",
-           children: [(0, ye.jsx)("span", {
-             className: "FeaturedSettingsEntryTitle",
-             children: Me
-           }), (0, ye.jsx)("span", {
-             className: "FeaturedSettingsEntrySub",
-             children: Ye
-           })]
-         }), (0, ye.jsx)("span", {
-           className: "FeaturedSettingsEntryChevron",
-           children: "\u25be"
-         })]
-       })
-     }))
- ... (115 more removed lines; see GitHub link above)
+           beforeAd: () => {
+             console.log("beforeAd called"), clearTimeout(uE), window.adStartSoPause(null, {
+               preventMovement: !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L3358-L3398` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/205.js#L43-L44) · [Before (L3358-L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/205.js#L3358-L3398)

```diff
-           Ye = ee => {
-             Ne || ee.buttons !== 1 << [0, 2, 1][ee.button] || Me()
-           };
-         return Pe.addEventListener("touchstart", qe, !0), Pe.addEventListener("touchend", qe, !0), Pe.addEventListener("touchcancel", qe, !0), window.addEventListener("blur", ye), document.addEventListener("mousedown", Ye, !0), () => {
-           Pe.removeEventListener("touchstart", qe, !0), Pe.removeEventListener("touchend", qe, !0), Pe.removeEventListener("touchcancel", qe, !0), window.removeEventListener("blur", ye), document.removeEventListener("mousedown", Ye, !0), document.removeEventListener("mousemove",  … [truncated]
-         }
-       }), []);
-       const ve = (0, Me.useRef)(!1);
-       return (0, me.f)(Ke, {
-         adjust: ee => {
-           if (Ze) return;
-           const Me = null !== Se && void 0 !== Se ? Se : Math.max(Ye, Math.round((ye - Ne) / 20 / Ye) * Ye),
-             qe = We(Pe + ee * Me * (se ? -1 : 1));
-           qe !== Pe && (null === Xe || void 0 === Xe || Xe(), te(qe), null === Fe || void 0 === Fe || Fe())
-         },
-         setFraction: ee => {
- ... (25 more removed lines; see GitHub link above)
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L3400-L3410` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/205.js#L46-L47) · [Before (L3400-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/205.js#L3400-L3410)

```diff
-           orientation: le,
-           reverse: se,
-           tooltip: xe,
-           labels: Re,
-           handleLabel: Le,
-           format: He,
-           onChangeStart: () => {
-             null === Xe || void 0 === Xe || Xe(), null === Qe || void 0 === Qe || Qe(!0)
-           },
-           onChangeComplete: () => {
-             Je.current()
+           adBreakDone: mE => {
+             console.log("adBreakDone called", mE), clearTimeout(uE), XE || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), EE())
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/206.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/206.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/206.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/206.js#L2)

```diff
- export const ids = [206, 303];
+ export const ids = [206];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/206.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/206.js#L4-L8)

```diff
-   41610: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => ue,
-       g: () => Le,
-       i: () => he
+   10291: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       AditudeSdkAdaptor: () => lE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L10-L126` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/206.js#L8-L35) · [Before (L10-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/206.js#L10-L126)

```diff
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(4450),
-       Ye = Ne(38434),
-       te = Ne(41616),
-       le = Ne(1535),
-       se = Ne(38421),
-       Qe = Ne(41614),
-       xe = Ne(1411);
- 
-     function Re(ee) {
-       let {
-         achievementKey: Pe,
-         unlockedAt: Ne
-       } = ee;
-       const {
- ... (101 more removed lines; see GitHub link above)
+     var uE = XE(1810),
+       OE = XE(1502);
+     const pE = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class lE extends uE.b {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, OE.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new lE
+       }
+       playVideoAd(EE, mE) {
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L236-L242` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/206.js#L38-L45) · [Before (L236-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/206.js#L236-L242)

```diff
-       return (0, me.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
-         children: [le > 0 && (0, me.jsx)(Se.m, {
-           className: "PlayerProfileAchievementsClaimButton",
-           disabled: te.claiming,
-           onClick: () => {
-             te.send((() => Ne(Pe.keys)))
+       getBaseDivId(EE, mE, XE) {
+         return `pb-slot-bloxdio-${mE}-${XE}${EE>1?`-${EE}`:""}`
+       }
+       playVideoOrRewarded(EE, mE, XE) {
+         var uE;
+         let OE = !1;
+         const lE = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", OE = !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L244-L435` → after: `L47-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L47-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/206.js#L47-L78) · [Before (L244-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/206.js#L244-L435)

```diff
-           children: [1 === le ? Me("achievements:profileClaimOne") : Me("achievements:profileClaimMany", {
-             count: le.toLocaleString(Ye)
-           }), ...null === Qe ? [] : [Qe]].join(" \xb7 ")
-         }), te.failed && (0, me.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: Me("achievements:claimFailed")
-         }), null !== xe && (0, me.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: xe
-         })]
-       })
-     }
- 
-     function Ke(ee) {
-       let {
-         player: Pe,
- ... (176 more removed lines; see GitHub link above)
+           UE = (EE, mE) => {
+             console.error(`AD: Error while playing Aditude video ad: ${EE}:`, mE), lE(), XE()
+           };
+         if (console.log(`AD: Requesting Aditude ${EE} ad`), void 0 === (null === (uE = window.tude) || void 0 === uE ? void 0 : uE.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${EE} ad playing`), void UE("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: pE[EE],
+               divId: "GenericVideoInner",
+               mode: "adOnly"
+             }).then((XE => {
+               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), XE.on("playerClose", ((XE, uE) => {
+                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${EE} ad`), lE(), mE()
+               })).on("adPrefetchError", ((EE, mE) => {
+                 console.log("AD: Inside Aditude player.on adPrefetchError"), UE("Prefetch error", mE)
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/207.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/207.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L5-L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L5-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/207.js#L5-L3008) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/207.js#L4)

```diff
-   10325: (ee, Pe, Ne) => {
+   10318: (EE, mE, XE) => {
+     var uE = XE(10325);
+     mE.b = {
+       prefix: uE.prefix,
+       iconName: uE.iconName,
+       icon: [uE.width, uE.height, uE.aliases, uE.unicode, uE.svgPathData]
+     }, mE.d = mE.b, uE.prefix, uE.iconName, uE.width, uE.height, uE.aliases, uE.unicode, uE.svgPathData, uE.aliases
+   },
+   10333: (EE, mE) => {
+     var XE = "alarm-clock",
+       uE = [9200],
+       OE = "f34e",
+       pE = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     mE.d = {
+       prefix: "fas",
+       iconName: XE,
+ ... (2988 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L6` → after: `L3010-L3011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR3010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L3010-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/207.js#L3010-L3011) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/207.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => qe
+       e: () => OE,
+       i: () => pE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L8-L12` → after: `L3013-L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L3013-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/207.js#L3013-L3019) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/207.js#L8-L12)

```diff
-     var Me = Ne(3472);
- 
-     function qe(ee) {
-       return Me.i.toBuffer(ee)
-     }
+     var uE = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       OE = uE,
+       pE = uE
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/208.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/208.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L4-L8` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/208.js#L4-L28) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/208.js#L4-L8)

```diff
-   10358: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       BloxdDiscordSDK: () => ue,
-       DiscordLoginCancelledError: () => he,
-       discordPopupTimeoutMs: () => me
+   11954: (EE, mE) => {
+     var XE = "youtube",
+       uE = [61802],
+       OE = "f167",
+       pE = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     mE.c = {
+       prefix: "fab",
+       iconName: XE,
+       icon: [576, 512, uE, OE, pE]
+     }, mE.d = mE.c
+   },
+   41179: (EE, mE) => {
+     var XE = "anchor",
+       uE = [9875],
+       OE = "f13d",
+       pE = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L10-L145` → after: `L30-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L30-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/208.js#L30-L281) · [Before (L10-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/208.js#L10-L145)

```diff
-     var Me = Ne(742),
-       qe = Ne(445),
-       ye = Ne(1464),
-       Ye = Ne(1484),
-       te = Ne.n(Ye),
-       le = Ne(1541),
-       se = Ne(37),
-       Qe = Ne(755),
-       xe = Ne(2538),
-       Re = Ne(1834),
-       Le = Ne(1550);
-     const me = 6e5;
-     class he extends Error {
-       constructor() {
-         super(...arguments), this.name = ye.discordLoginCancelledErrorName
-       }
- ... (120 more removed lines; see GitHub link above)
+     var XE = "bolt",
+       uE = [9889, "zap"],
+       OE = "f0e7",
+       pE = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     mE.definition = {
+       prefix: "fas",
+       iconName: XE,
+       icon: [448, 512, uE, OE, pE]
+     }, mE.faBolt = mE.definition, mE.prefix = "fas", mE.iconName = XE, mE.width = 448, mE.height = 512, mE.ligatures = uE, mE.unicode = OE, mE.svgPathData = pE, mE.aliases = uE
+   },
+   10548: (EE, mE) => {
+     var XE = "circle",
+       uE = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       OE = "f111",
+       pE = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     mE.c = {
+ ... (236 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/209.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/209.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L4)

```diff
-   10365: (ee, Pe, Ne) => {
+   12639: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L7` → after: `L7-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L7-L11) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L7)

```diff
-       e: () => te
+       d: () => eE,
+       e: () => AE,
+       g: () => ME,
+       i: () => LE,
+       j: () => cE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L9-L11` → after: `L13-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L13-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L13-L161) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L9-L11)

```diff
-     var Me = Ne(99);
-     const qe = "AW-16469618203",
-       ye = !(0, Me.isMobileApp)();
+     XE(86);
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(787),
+       lE = XE(3291),
+       UE = XE(1530),
+       DE = XE(4976),
+       qE = XE(12642),
+       CE = XE(1412);
+ 
+     function IE(EE) {
+       return (0, qE.u)(EE, pE.o, qE.d, qE.g, qE.i)
+     }
+ 
+     function cE(EE) {
+       const mE = [];
+ ... (133 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L14` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L164) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L14)

```diff
-       ye && window.gtag("config", qe)
+       return null !== jE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L18-L50` → after: `L168-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L168-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L168-L263) · [Before (L18-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L18-L50)

```diff
-       ye && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${qe}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   10363: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       BloxdFirebaseSdk: () => Le
-     });
-     var Me = Ne(1199),
-       qe = Ne(5928),
-       ye = Ne(10365),
-       Ye = Ne(114),
-       te = Ne(99),
-       le = Ne(2351),
-       se = Ne(2870);
- ... (17 more removed lines; see GitHub link above)
+       return "pad" === jE
+     }
+ 
+     function SE() {
+       return "inGame" === ME.e.get("gameState") && !(0, eE.v)()
+     }
+     const iE = (0, uE.memo)((function() {
+       const {
+         t: EE
+       } = (0, LE.F)(), {
+         userContext: mE
+       } = (0, pE.d)(), [XE, ME] = (0, uE.useState)(null), [QE, iE] = (0, uE.useState)(null), sE = (0, uE.useRef)(null), RE = (0, uE.useCallback)((EE => {
+         sE.current = EE, iE(EE)
+       }), []), BE = (0, uE.useRef)(0), fE = (0, uE.useRef)(null), KE = (0, uE.useRef)({
+         x: 0,
+         y: 0
+ ... (80 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L52-L65` → after: `L265-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L265-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L265-L289) · [Before (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L52-L65)

```diff
-       }
-       static async setupInternal() {
-         const ee = await Promise.all([Ne.e(347), Ne.e(346)]).then((() => Ne(43615))),
-           Pe = await Promise.all([Ne.e(347), Ne.e(348)]).then((() => Ne(43646))),
-           me = await Promise.all([Ne.e(347), Ne.e(349)]).then((() => Ne(43649))),
-           he = ee.initializeApp({
-             ...Qe,
-             measurementId: qe.bloxdGa4MeasurementId
-           });
-         (0, qe.setUpGtag)(), window.gtag("config", qe.bloxdGa4MeasurementId), (0, qe.markBloxdGa4Configured)(), (0, ye.b)();
-         const ue = Pe.getAnalytics(he),
-           He = {
-             portal: Ye.currentUrl.getSearchParam("portal") || "root",
-             loggedIn: !1
+       }), [XE, rE]), (0, OE.c)(!0, "click" === XE, "EmoteWheelOverlay"), (0, uE.useEffect)((() => {
+         if ("hold" === XE) return IE.gameBridge.send("holdEmoteWheel", !0), () => {
+           IE.gameBridge.send("holdEmoteWheel", !1)
+         }
+       }), [XE]), (0, uE.useEffect)((() => {
+         if ("hold" !== XE) return;
+         const EE = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
+           mE = oE.q * EE,
+           uE = oE.n * EE,
+           OE = EE => {
+             let XE = KE.current.x + EE.movementX,
+               OE = KE.current.y + EE.movementY;
+             const pE = Math.hypot(XE, OE);
+             if (pE > mE) {
+               const EE = mE / pE;
+               XE *= EE, OE *= EE
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L67-L98` → after: `L291-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L291-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L291-L297) · [Before (L67-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L67-L98)

```diff
-         Pe.setUserProperties(ue, He);
-         const Xe = me.initializeAuth(he, {
-           persistence: [me.indexedDBLocalPersistence, me.browserLocalPersistence, me.browserSessionPersistence],
-           popupRedirectResolver: (0, te.isMobileApp)() ? void 0 : me.browserPopupRedirectResolver
-         });
-         me.useDeviceLanguage(Xe);
-         const de = new me.GoogleAuthProvider;
-         de.setCustomParameters({
-           prompt: "select_account"
-         });
-         const Ve = new me.OAuthProvider(Me.l[Me.d.APPLE]),
-           Fe = new me.OAuthProvider(Me.l[Me.d.MICROSOFT]);
-         Fe.setCustomParameters({
-           prompt: "select_account",
-           tenant: "consumers"
-         });
- ... (16 more removed lines; see GitHub link above)
+         return document.addEventListener("mousemove", OE), () => {
+           document.removeEventListener("mousemove", OE)
+         }
+       }), [XE, NE, RE]);
+       const aE = null === XE,
+         tE = !aE || FE;
+       if ((0, uE.useLayoutEffect)((() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L100-L107` → after: `L299-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L299-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L299-L320) · [Before (L100-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L100-L107)

```diff
-           const Ne = await Ze(ee);
-           if (null === Ne) return null;
-           const qe = Ne.providerData.find((Pe => Pe.providerId === Me.l[ee]));
-           return null !== (Pe = null === qe || void 0 === qe ? void 0 : qe.email) && void 0 !== Pe ? Pe : Ne.email
-         };
-         class Ke extends Le {
-           setUserProperties(ee) {
-             Pe.setUserProperties(ue, ee)
+           null === (EE = gE.current) || void 0 === EE || EE.toggleAttribute("inert", aE)
+         }), [aE, tE]), !tE) return null;
+       const Em = aE ? GE : "hold" === XE || "pad" === XE ? QE : null,
+         mm = (0, AE.e)(NE, aE ? GE : QE, EE);
+       return (0, hE.jsx)("div", {
+         ref: gE,
+         className: (0, AE.g)({
+           closed: aE,
+           closedDrawing: wE,
+           closedHighlight: null !== GE,
+           pad: "pad" === XE
+         }),
+         "aria-hidden": !!aE || void 0,
+         onMouseDown: aE ? void 0 : EE => {
+           EE.target === EE.currentTarget && rE()
+         },
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L109-L115` → after: `L322-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L322-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L322-L462) · [Before (L109-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L109-L115)

```diff
-           onIdTokenChanged(ee) {
-             me.onIdTokenChanged(Xe, ee)
-           }
-           canSignIn() {
-             return !0
-           }
-           async signInWithPopup(ee) {
+         }, vE)
+       })
+     }))
+   },
+   12572: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE,
+       g: () => pE
+     });
+     var uE = XE(2614);
+     const OE = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       pE = EE => "string" === typeof EE.icon && "" !== EE.icon && "string" === typeof EE.keycode && OE.test(EE.keycode),
+       lE = EE => "Space" === EE ? "_" : uE.h[EE]
+   },
+   12650: (EE, mE, XE) => {
+     XE.d(mE, {
+ ... (125 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L117-L128` → after: `L464-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L464-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L464-L898) · [Before (L117-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L117-L128)

```diff
-             const Ne = await me.signInWithPopup(Xe, Se[ee]);
-             return null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.user) && void 0 !== Pe ? Pe : null
-           }
-           async getCurrentUser(ee) {
-             return await Ze(ee)
-           }
-           async getCurrentUserEmail(ee) {
-             return await je(ee)
-           }
-           async signOut(ee) {
-             null !== await this.getCurrentUser(ee) && await me.signOut(Xe)
-           }
+             hE(), null === (EE = HE) || void 0 === EE || EE.stop(), HE = null
+           },
+           zE = mE => {
+             uE || (uE = !0, jE(), LE(!0), (0, UE.y)(EE, mE, performance.now() - ME))
+           },
+           QE = CE ? () => {} : IE.whenShown((() => {
+             zE("cut short as the in-game UI showed")
+           })),
+           SE = pE.n.subscribe("appManagerUpdated|isAppSkipped", (mE => {
+             if (mE && JE && qE && null !== yE) XE = yE, JE = !1, bE = !0, OE(), OE = () => {}, jE(), hE = () => {}, AE(!0), TE = XE, (0, UE.y)(EE, "paused by a full-screen prompt", performance.now() - ME);
+             else if (mE && JE) zE("cut short by a full-screen prompt");
+             else if (!mE && null !== TE) {
+               const EE = TE;
+               TE = null, EE()
+             }
+             var XE
+ ... (419 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L130-L134` → after: `L900-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L900-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L900-L924) · [Before (L130-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L130-L134)

```diff
-         async function ze(ee, Pe) {
-           const Ne = await le.appBridge.request(`${ee}.${Pe}`, {});
-           if (null === Ne) return null;
-           const Me = "google" === ee ? me.GoogleAuthProvider.credential(Ne.idToken) : Ve.credential({
-             idToken: Ne.idToken
+       },
+       lE = ((EE, mE) => {
+         const XE = uE(EE, "index"),
+           pE = uE(EE, "id"),
+           lE = uE(EE, "connected"),
+           UE = uE(EE, "mapping"),
+           DE = uE(EE, "buttons"),
+           qE = uE(EE, "axes"),
+           CE = uE(mE, "pressed"),
+           IE = uE(mE, "value");
+         return XE && pE && lE && UE && DE && qE && CE && IE ? EE => {
+           const mE = DE.call(EE),
+             uE = qE.call(EE),
+             cE = {
+               index: Number(XE.call(EE)),
+               id: String(pE.call(EE)),
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L136` → after: `L926-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L926-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L926-L1012) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L136)

```diff
-           return (await me.signInWithCredential(Xe, Me)).user
+           for (let XE = 0; XE < uE.length; XE++) cE.axes.push(Number(uE[XE]));
+           return cE
+         } : null
+       })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
+       UE = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
+       DE = () => UE ? UE.call(navigator) : []
+   },
+   11977: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE,
+       h: () => uE,
+       l: () => pE,
+       n: () => OE
+     });
+     const uE = {
+         min: .1,
+ ... (71 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L138-L150` → after: `L1014-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L1014-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L1014-L1300) · [Before (L138-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L138-L150)

```diff
-         class We extends Le {
-           setUserProperties(ee) {
-             Pe.setUserProperties(ue, ee)
-           }
-           onIdTokenChanged(ee) {
-             me.onIdTokenChanged(Xe, ee)
-           }
-           canSignIn(ee) {
-             return null !== (0, se.e)(ee)
-           }
-           async signInWithPopup(ee) {
-             const Pe = (0, se.e)(ee);
-             if (null === Pe) return console.warn(`The app can't sign in with ${ee}; check canSignIn first`), null;
+       }
+   },
+   12529: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => pE,
+       h: () => OE
+     });
+     let uE = null;
+     const OE = function(EE) {
+         const mE = {
+           cycle: EE,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return uE = mE, () => {
+           uE === mE && (uE = null)
+         }
+ ... (271 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L152-L155` → after: `L1302-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L1302-L1304) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L152-L155)

```diff
-               return await ze(Pe, "signIn")
-             } catch (Ne) {
-               if (Ne instanceof Re.b && "timeout" === Ne.code) return null;
-               throw (0, xe.reportClientError)("login_failed", Ne, `app_${Pe}`), Ne
+               mE = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
+             } catch {
+               return !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L157-L166` → after: `L1306-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L1306-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L1306-L1312) · [Before (L157-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L157-L166)

```diff
-           }
-           async getCurrentUser(ee) {
-             const Pe = await Ze(ee);
-             if (null !== Pe) return Pe;
-             const Ne = (0, se.e)(ee);
-             if (null === Ne) return null;
-             try {
-               return await ze(Ne, "getCurrentUser")
-             } catch (Me) {
-               return console.error(`Failed to get the current ${ee} user from the app:`, Me), null
+             const XE = performance.now();
+             for (const [uE, OE] of Array.from(mE).entries()) {
+               if (!OE) continue;
+               const mE = (0, pE.i)(OE),
+                 lE = (0, DE.g)(mE) ? (0, qE.d)(mE) : mE,
+                 UE = EE(lE, uE, XE);
+               if (lE.buttons.some((EE => EE.pressed)) || UE.some((EE => Math.abs(EE) > LE))) return !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L168-L177` → after: `L1314-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L1314-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L1314-L1340) · [Before (L168-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L168-L177)

```diff
-           }
-           async getCurrentUserEmail(ee) {
-             return await je(ee)
-           }
-           async signOut(ee) {
-             const Pe = (0, se.e)(ee);
-             null !== Pe && le.appBridge.request(`${Pe}.signOut`, {}).catch((Pe => {
-               console.error(`Failed to sign out of ${ee} in the app:`, Pe)
-             })), null !== await Ze(ee) && await me.signOut(Xe)
-           }
+             return !1
+           }(XE)
+         }((0, lE.f)()),
+         XE = new Set,
+         AE = new Set,
+         PE = mE => {
+           EE = performance.now(), mE instanceof KeyboardEvent ? "keyup" === mE.type ? ("Meta" === mE.key && XE.clear(), XE.delete(mE.code)) : mE.metaKey || XE.add(mE.code) : "pointerdown" === mE.type ? AE.add(mE.pointerId) : "pointerup" !== mE.type && "pointercancel" !== mE.type  … [truncated]
+         },
+         oE = () => {
+           XE.clear(), AE.clear()
+         };
+       for (const uE of ME) window.addEventListener(uE, PE, {
+         capture: !0,
+         passive: !0
+       });
+       const JE = eE.map((EE => (0, CE.b)(EE, PE)));
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L182` → after: `L1344-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L1344-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/209.js#L1344-L1366) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/209.js#L182)

```diff
-   }
+   },
+   12604: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(12613),
+       OE = XE(756),
+       pE = XE(848);
+ 
+     function lE(EE) {
+       var mE, XE;
+       if ((0, OE.H)(EE)) return !0;
+       const lE = null !== (mE = null === (XE = pE.siteUsedData[pE.siteUsed]) || void 0 === XE ? void 0 : XE.adConfig.showRewardedAds) && void 0 !== mE && mE;
+       for (const OE in EE) {
+         const mE = EE[OE];
+         if (null !== mE && void 0 !== mE && mE.items)
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/210.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/210.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L4-L18` → after: `L4-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L4-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/210.js#L4-L210) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/210.js#L4-L18)

```diff
-   10369: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       BloxdDiscordActivitySdk: () => Ze
-     });
-     var Me = Ne(10378),
-       qe = Ne(445),
-       ye = Ne(755),
-       Ye = Ne(2398),
-       te = Ne(1818),
-       le = Ne(23),
-       se = Ne(1550),
-       Qe = Ne(124),
-       xe = Ne(1535),
-       Re = Ne(1590),
-       Le = Ne(3123);
+   41932: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => AE,
+       g: () => oE,
+       i: () => LE,
+       k: () => TE,
+       m: () => cE,
+       q: () => JE,
+       t: () => PE
+     });
+     var uE = XE(38813),
+       OE = XE(4274),
+       pE = XE(4277),
+       lE = XE(12529),
+       UE = XE(1979),
+       DE = XE(6676),
+ ... (191 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L20-L49` → after: `L212-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L212-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/210.js#L212-L296) · [Before (L20-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/210.js#L20-L49)

```diff
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
-         "Cool Parkour": "Parkouring",
-         "Two Player Parkour": "Parkouring",
-         "Clutch Parkour": "Parkouring",
-         "Challenging Parkour": "Parkouring",
-         "Progressive Parkour": "Parkouring",
-         "Themed Parkour": "Parkouring",
-         Obby: "Parkouring",
-         Tower: "Climbing",
-         Roleplay: "Roleplaying",
-         Arena: "Battling",
-         Duels: "Duelling",
-         Shooting: "Shooting",
- ... (14 more removed lines; see GitHub link above)
+       top: null,
+       bottom: null,
+       belowToasts: null
+     };
+ 
+     function iE(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE,
+         XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [UE, qE] = (0, uE.useState)(SE), CE = (0, uE.useRef)(null);
+       return (0, uE.useLayoutEffect)((() => {
+         if (!EE) return;
+         const uE = new ResizeObserver((() => {
+           ME()
+         }));
+         uE.observe(EE), mE && mE !== EE && uE.observe(mE);
+ ... (69 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L52-L55` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/210.js#L410-L412) · [Before (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/210.js#L52-L55)

```diff
-         goalRush: "Playing",
-         heroesvbrainrots: "Battling",
-         hideseek: "Playing",
-         bingo: "Playing"
+         x: 0,
+         y: 0,
+         distSq: 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L57-L62` → after: `L414-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L414-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/210.js#L414-L693) · [Before (L57-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/210.js#L57-L62)

```diff
-     async function ue() {
-       const ee = (0, te.e)(),
-         {
-           verb: Pe,
-           title: Ne
-         } = await async function(ee) {
+ 
+     function UE(EE, mE, XE, UE, DE, qE) {
+       let [CE, IE, cE] = UE;
+       const LE = (CE + .5 - XE[0]) ** 2 + (IE - XE[1]) ** 2 + (cE + .5 - XE[2]) ** 2;
+       let ME = null;
+       LE <= qE ** 2 && (pE[0] = CE + .5, pE[1] = IE + DE, pE[2] = cE + .5, ME = mE.projectWorldPosToViewport(pE));
+       const eE = null !== ME && ME.x > -OE && ME.x < 100 + OE && ME.y > -OE && ME.y < 100 + OE;
+       return (0, uE.h)(EE, !eE), eE ? (lE.x = ME.x, lE.y = ME.y, lE.distSq = LE, lE) : null
+     }
+   },
+   64599: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE,
+       h: () => pE
+     });
+     const uE = new WeakMap;
+ ... (264 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L64-L92` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/210.js#L695-L698) · [Before (L64-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/210.js#L64-L92)

```diff
-           const Ne = "Playing";
-           if ((0, ye.B)(ee)) return {
-             verb: Ne,
-             title: "Bloxd"
-           };
-           const Me = (0, Qe.r)(ee);
-           var qe;
-           if (null !== Me) return {
-             verb: null !== (qe = he[ee]) && void 0 !== qe ? qe : me[Me.type],
-             title: await (0, xe.A)(Re.d.ENGLISH, Me.title)
-           };
-           const Ye = await (0, Le.d)(ee);
-           return {
-             verb: null !== (Pe = Ye && me[Ye.gameCategory]) && void 0 !== Pe ? Pe : Ne,
-             title: (null === Ye || void 0 === Ye ? void 0 : Ye.name) || "a Custom World"
-           }
- ... (13 more removed lines; see GitHub link above)
+           return null !== (mE = HE.get(EE)) && void 0 !== mE ? mE : null
+         }(eE)) && void 0 !== IE ? IE : 0) > 0
+       }))
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L94-L213` → after: `L700-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L700-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/210.js#L700-L706) · [Before (L94-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/210.js#L94-L213)

```diff
-       constructor(ee, Pe, Ne) {
-         this.fetchCount = ee, this.subscribeToCount = Pe, this.onChange = Ne, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((ee => {
-           this.set(ee)
-         })).catch((ee => {
-           console.error("Failed to follow the Discord Activity's participants:", ee)
-         }));
-         try {
-           const ee = await this.fetchCount();
-           null === this.count && (this.count = ee)
-         } catch (ee) {
-           console.error("Failed to get the Discord Activity's participants:", ee)
-         }
-       }
- ... (104 more removed lines; see GitHub link above)
+       constructor() {
+         this.reshapeOffsets = AE
+       }
+       handles(EE) {
+         return null !== TE(EE)
+       }
+       affects(EE) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L215-L388` → after: `L708-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L708-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/210.js#L708-L737) · [Before (L215-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/210.js#L215-L388)

```diff
-         Pe === this.activityUpdateId && (this.presence = {
-           details: Ne,
-           state: Me,
-           partyCap: (qe = "homePage" === ee, ye = (0, te.h)((0, te.e)()), qe || ye ? He.c : null)
-         }, await this.sendPresence())
-       }
-       async sendPresence() {
-         if (null === this.authenticatedAccessToken || null === this.presence) return;
-         const {
-           details: ee,
-           state: Pe,
-           partyCap: Ne
-         } = this.presence, Me = (qe = this.participants.getCount(), ye = Ne, null === qe || null === ye ? null : [Math.min(qe, ye), ye]);
-         var qe, ye;
-         await (0, de.g)("setActivity", this.discordSdk.commands.setActivity({
-           activity: {
- ... (158 more removed lines; see GitHub link above)
+         return ME.has(null !== (mE = null === (XE = uE.f[EE]) || void 0 === XE ? void 0 : XE.meta.rootName) && void 0 !== mE ? mE : "")
+       }
+       placedBy(EE) {
+         var mE;
+         return (null === (mE = uE.f[EE]) || void 0 === mE ? void 0 : mE.meta.rootName) === pE.d ? pE.f : null
+       }
+       shape(EE, mE, XE, OE, UE, qE) {
+         var CE, IE, cE;
+         const LE = null !== (CE = null === (IE = uE.f[UE]) || void 0 === IE ? void 0 : IE.name) && void 0 !== CE ? CE : "",
+           ME = qE || LE !== pE.f ? null !== (cE = (0, lE.C)(LE)) && void 0 !== cE ? cE : "water" : function(EE, mE, XE, uE) {
+             return AE.some(((OE, pE) => {
+               let [UE, qE, CE] = OE;
+               const IE = oE(EE(mE + UE, XE + qE, uE + CE), "cryo");
+               return null !== IE && "port" !== IE.kind && (0, lE.H)(DE, IE, PE[pE])
+             })) ? "cryo" : "water"
+           }(EE, mE, XE, OE),
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/211.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/211.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327)

#### 1. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L4)

```diff
-   10378: (ee, Pe, Ne) => {
+   41932: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6-L5637` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L6-L22) · [Before (L6-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6-L5637)

```diff
-       d: () => Ay,
-       g: () => aN,
-       k: () => hY,
-       m: () => iN
-     });
-     var Me = {};
-     Ne.r(Me), Ne.d(Me, {
-       e: () => wM,
-       h: () => oM,
-       f: () => TM,
-       j: () => zM,
-       l: () => KM,
-       o: () => sq,
-       s: () => JM,
-       q: () => vM,
-       v: () => Rq,
- ... (5616 more removed lines; see GitHub link above)
+       e: () => AE,
+       g: () => oE,
+       i: () => LE,
+       k: () => TE,
+       m: () => cE,
+       q: () => JE,
+       t: () => PE
+     });
+     var uE = XE(38813),
+       OE = XE(4274),
+       pE = XE(4277),
+       lE = XE(12529),
+       UE = XE(1979),
+       DE = XE(6676),
+       qE = XE(86),
+       CE = XE(105),
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5639-L5649` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L24-L28) · [Before (L5639-L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5639-L5649)

```diff
-     function iy(ee, Pe) {
-       var Ne, Me, qe, ye, Ye, te, le, se, Qe = ee.constructor,
-         xe = Qe.precision;
-       if (!ee.s || !Pe.s) return Pe.s || (Pe = new Qe(ee)), wy ? yY(Pe, xe) : Pe;
-       if (le = ee.d, se = Pe.d, Ye = ee.e, qe = Pe.e, le = le.slice(), ye = Ye - qe) {
-         for (ye < 0 ? (Me = le, ye = -ye, te = se.length) : (Me = se, qe = Ye, te = le.length), ye > (te = (Ye = Math.ceil(xe / 7)) > te ? Ye + 1 : te + 1) && (ye = te, Me.length = 1), Me.reverse(); ye--;) Me.push(0);
-         Me.reverse()
-       }
-       for ((te = le.length) - (ye = se.length) < 0 && (ye = te, Me = se, se = le, le = Me), Ne = 0; ye;) Ne = (le[--ye] = le[ye] + se[ye] + Ne) / By | 0, le[ye] %= By;
-       for (Ne && (le.unshift(Ne), ++qe), te = le.length; 0 == le[--te];) le.pop();
-       return Pe.d = le, Pe.e = qe, wy ? yY(Pe, xe) : Pe
+     function cE() {
+       var EE;
+       return (0, UE.f)(OE.g, (0, OE.C)()), (0, IE.jsx)(IE.Fragment, {
+         children: null === (EE = (0, OE.C)()) || void 0 === EE ? void 0 : EE.content
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5652-L5653` → after: `L31-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L31-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L31-L45) · [Before (L5652-L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5652-L5653)

```diff
-     function Oy(ee, Pe, Ne) {
-       if (ee !== ~~ee || ee < Pe || ee > Ne) throw Error(Ty + ee)
+     function LE(EE) {
+       var mE;
+       let {
+         show: XE
+       } = EE;
+       (0, UE.f)(OE.g, (0, OE.C)());
+       const DE = null === (mE = (0, OE.C)()) || void 0 === mE ? void 0 : mE.menu;
+       return (0, qE.useEffect)((() => {
+         var EE;
+         XE || (null === DE || void 0 === DE || null === (EE = DE.onClose) || void 0 === EE || EE.call(DE), (0, pE.o)())
+       }), [XE, DE]), (0, qE.useEffect)((() => XE ? (0, lE.h)(pE.v, pE.f) : void 0), [XE]), (0, IE.jsx)(uE.c, {
+         showing: XE,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === DE || void 0 === DE ? void 0 : DE.content
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5657-L5665` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L50-L51) · [Before (L5657-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5657-L5665)

```diff
-       var Pe, Ne, Me, qe = ee.length - 1,
-         ye = "",
-         Ye = ee[0];
-       if (qe > 0) {
-         for (ye += Ye, Pe = 1; Pe < qe; Pe++)(Ne = 7 - (Me = ee[Pe] + "").length) && (ye += NY(Ne)), ye += Me;
-         (Ne = 7 - (Me = (Ye = ee[Pe]) + "").length) && (ye += NY(Ne))
-       } else if (0 === Ye) return "0";
-       for (; Ye % 10 === 0;) Ye /= 10;
-       return ye + Ye
+       let mE = ME.get(EE);
+       return mE || (mE = new DE.b, ME.set(EE, mE)), mE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5843-L5864` → after: `L54-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L54-L63) · [Before (L5843-L5864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5843-L5864)

```diff
-       function Ne(ee, Pe, Ne) {
-         for (var Me = 0; Ne--;) ee[Ne] -= Me, Me = ee[Ne] < Pe[Ne] ? 1 : 0, ee[Ne] = Me * By + ee[Ne] - Pe[Ne];
-         for (; !ee[0] && ee.length > 1;) ee.shift()
-       }
-       return function(Me, qe, ye, Ye) {
-         var te, le, se, Qe, xe, Re, Le, me, he, ue, He, Xe, de, Ve, Fe, Se, Ze, je, Ke = Me.constructor,
-           ze = Me.s == qe.s ? 1 : -1,
-           We = Me.d,
-           ke = qe.d;
-         if (!Me.s) return new Ke(Me);
-         if (!qe.s) throw Error(Ey + "Division by zero");
-         for (le = Me.e - qe.e, Ze = ke.length, Fe = We.length, me = (Le = new Ke(ze)).d = [], se = 0; ke[se] == (We[se] || 0);) ++se;
-         if (ke[se] > (We[se] || 0) && --le, (Xe = null == ye ? ye = Ke.precision : Ye ? ye + (eY(Me) - eY(qe)) + 1 : ye) < 0) return new Ke(0);
-         if (Xe = Xe / 7 + 2 | 0, se = 0, 1 == Ze)
-           for (Qe = 0, ke = ke[0], Xe++;
-             (se < Fe || Qe) && Xe--; se++) de = Qe * By + (We[se] || 0), me[se] = de / ke | 0, Qe = de % ke | 0;
- ... (6 more removed lines; see GitHub link above)
+     function AE(EE) {
+       let {
+         placement: mE = "bottom"
+       } = EE;
+       const XE = (0, qE.useRef)(null);
+       return (0, qE.useLayoutEffect)((() => eE(mE).claim(XE.current)), [mE]), (0, IE.jsx)("div", {
+         ref: XE,
+         id: `clientGameHud-${mE}`,
+         style: {
+           display: "contents"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5866-L5868` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L65-L66) · [Before (L5866-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5866-L5868)

```diff
-         return me[0] || me.shift(), Le.e = le, yY(Le, Ye ? ye + eY(Le) + 1 : ye)
-       }
-     }();
+       })
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5870-L5884` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L68-L69) · [Before (L5870-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5870-L5884)

```diff
-     function by(ee, Pe) {
-       var Ne, Me, qe, ye, Ye, te = 0,
-         le = 0,
-         se = ee.constructor,
-         Qe = se.precision;
-       if (eY(ee) > 16) throw Error(oy + eY(ee));
-       if (!ee.s) return new se(ny);
-       for (null == Pe ? (wy = !1, Ye = Qe) : Ye = Pe, ye = new se(.03125); ee.abs().gte(.1);) ee = ee.times(ye), le += 5;
-       for (Ye += Math.log(Gy(2, le)) / Math.LN10 * 2 + 5 | 0, Ne = Me = qe = new se(ny), se.precision = Ye;;) {
-         if (Me = yY(Me.times(ee), Ye), Ne = Ne.times(++te), cy((ye = qe.plus(ay(Me, Ne, Ye))).d).slice(0, Ye) === cy(qe.d).slice(0, Ye)) {
-           for (; le--;) qe = yY(qe.times(qe), Ye);
-           return se.precision = Qe, null == Pe ? (wy = !0, yY(qe, Qe)) : qe
-         }
-         qe = ye
-       }
+     function PE(EE) {
+       return (0, DE.d)(eE(EE))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5888-L5889` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L73-L78) · [Before (L5888-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5888-L5889)

```diff
-       for (var Pe = 7 * ee.e, Ne = ee.d[0]; Ne >= 10; Ne /= 10) Pe++;
-       return Pe
+       let {
+         children: mE,
+         placement: XE = "bottom"
+       } = EE;
+       const uE = PE(XE);
+       return uE ? (0, CE.createPortal)(mE, uE) : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5892-L5894` → after: `L82-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L82-L92) · [Before (L5892-L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5892-L5894)

```diff
-     function PY(ee, Pe, Ne) {
-       if (Pe > ee.LN10.sd()) throw wy = !0, Ne && (ee.precision = Ne), Error(Ey + "LN10 precision limit exceeded");
-       return yY(new ee(ee.LN10), Pe)
+     function TE() {
+       const EE = (0, DE.d)(JE);
+       return (0, IE.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === EE ? void 0 : {
+           "--top-hud-floor": `${EE}px`
+         },
+         children: (0, IE.jsx)(AE, {
+           placement: "topCentre"
+         })
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5898-L5899` → after: `L124-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L124-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L124-L148) · [Before (L5898-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5898-L5899)

```diff
-       for (var Pe = ""; ee--;) Pe += "0";
-       return Pe
+       let {
+         zoom: mE,
+         zoomInLabel: XE,
+         zoomOutLabel: lE
+       } = EE;
+       return (0, OE.jsxs)("div", {
+         className: "ClientGameMapZoomControls",
+         children: [(0, OE.jsx)("button", {
+           type: "button",
+           "aria-label": XE,
+           disabled: mE.view.zoom >= uE.b,
+           onClick: () => {
+             mE.zoomBy(pE)
+           },
+           children: "+"
+         }), (0, OE.jsx)("button", {
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5901-L5915` → after: `L150-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L150-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L150-L168) · [Before (L5901-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5901-L5915)

```diff
- 
-     function MY(ee, Pe) {
-       var Ne, Me, qe, ye, Ye, te, le, se, Qe, xe = 1,
-         Re = ee,
-         Le = Re.d,
-         me = Re.constructor,
-         he = me.precision;
-       if (Re.s < 1) throw Error(Ey + (Re.s ? "NaN" : "-Infinity"));
-       if (Re.eq(ny)) return new me(0);
-       if (null == Pe ? (wy = !1, se = he) : se = Pe, Re.eq(10)) return null == Pe && (wy = !0), PY(me, se);
-       if (se += 10, me.precision = se, Me = (Ne = cy(Le)).charAt(0), ye = eY(Re), !(Math.abs(ye) < 15e14)) return le = PY(me, se + 2, he).times(ye + ""), Re = MY(new me(Me + "." + Ne.slice(1)), se - 10).plus(le), me.precision = he, null == Pe ? (wy = !0, yY(Re, he)) : Re;
-       for (; Me < 7 && 1 != Me || 1 == Me && Ne.charAt(1) > 3;) Me = (Ne = cy((Re = Re.times(ee)).d)).charAt(0), xe++;
-       for (ye = eY(Re), Me > 1 ? (Re = new me("0." + Ne), ye++) : Re = new me(Me + "." + Ne.slice(1)), te = Ye = Re = ay(Re.minus(ny), Re.plus(ny), se), Qe = yY(Re.times(Re), se), qe = 3;;) {
-         if (Ye = yY(Ye.times(Qe), se), cy((le = te.plus(ay(Ye, new me(qe), se))).d).slice(0, se) === cy(te.d).slice(0, se)) return te = te.times(2), 0 !== ye && (te = te.plus(PY(me, se + 2, he).times(ye + ""))), te = ay(te, new me(xe), se), me.precision = he, null == Pe ? (wy = ! … [truncated]
-         te = le, qe += 2
+   },
+   64854: (EE, mE, XE) => {
+     function uE(EE, mE, XE) {
+       var uE;
+       const {
+         width: OE,
+         height: pE
+       } = XE, lE = null !== (uE = EE.text) && void 0 !== uE ? uE : EE, UE = (lE.x / 100 - .5) * OE, DE = (lE.y / 100 - .5) * pE, qE = OE / 2 - mE.x;
+       if (null !== EE.text && Math.abs(UE) <= qE && DE >= mE.top - pE / 2 && DE <= pE / 2 - mE.bottom) return {
+         x: lE.x,
+         y: lE.y
+       };
+       const CE = Math.min(0 === UE ? 1 / 0 : qE / Math.abs(UE), DE > 0 ? (pE / 2 - mE.bottom) / DE : DE < 0 ? (mE.top - pE / 2) / DE : 1 / 0);
+       return !Number.isFinite(CE) || CE < 0 ? {
+         x: 50,
+         y: 50
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5919-L5931` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L198-L199) · [Before (L5919-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5919-L5931)

```diff
-     function qY(ee, Pe) {
-       var Ne, Me, qe;
-       for ((Ne = Pe.indexOf(".")) > -1 && (Pe = Pe.replace(".", "")), (Me = Pe.search(/e/i)) > 0 ? (Ne < 0 && (Ne = Me), Ne += +Pe.slice(Me + 1), Pe = Pe.substring(0, Me)) : Ne < 0 && (Ne = Pe.length), Me = 0; 48 === Pe.charCodeAt(Me);) ++Me;
-       for (qe = Pe.length; 48 === Pe.charCodeAt(qe - 1);) --qe;
-       if (Pe = Pe.slice(Me, qe)) {
-         if (qe -= Me, Ne = Ne - Me - 1, ee.e = gy(Ne / 7), ee.d = [], Me = (Ne + 1) % 7, Ne < 0 && (Me += 7), Me < qe) {
-           for (Me && ee.d.push(+Pe.slice(0, Me)), qe -= 7; Me < qe;) ee.d.push(+Pe.slice(Me, Me += 7));
-           Me = 7 - (Pe = Pe.slice(Me)).length
-         } else Me -= qe;
-         for (; Me--;) Pe += "0";
-         if (ee.d.push(+Pe), wy && (ee.e > fy || ee.e < -fy)) throw Error(oy + Ne)
-       } else ee.s = 0, ee.e = 0, ee.d = [0];
-       return ee
+     function UE(EE, mE, XE) {
+       return Math.min(XE, Math.max(mE, EE))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5935-L5941` → after: `L203-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L203-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L203-L209) · [Before (L5935-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5935-L5941)

```diff
-       var Me, qe, ye, Ye, te, le, se, Qe, xe = ee.d;
-       for (Ye = 1, ye = xe[0]; ye >= 10; ye /= 10) Ye++;
-       if ((Me = Pe - Ye) < 0) Me += 7, qe = Pe, se = xe[Qe = 0];
-       else {
-         if ((Qe = Math.ceil((Me + 1) / 7)) >= (ye = xe.length)) return ee;
-         for (se = ye = xe[Qe], Ye = 1; ye >= 10; ye /= 10) Ye++;
-         qe = (Me %= 7) - 7 + Ye
+       const uE = Math.min(1, XE * mE / EE),
+         OE = Math.min(1, EE / (XE * mE));
+       return {
+         x0: (1 - uE) / 2,
+         y0: (1 - OE) / 2,
+         x1: (1 + uE) / 2,
+         y1: (1 + OE) / 2
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5943-L5955` → after: `L211-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L211-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L211-L217) · [Before (L5943-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5943-L5955)

```diff
-       if (void 0 !== Ne && (te = se / (ye = Gy(10, Ye - qe - 1)) % 10 | 0, le = Pe < 0 || void 0 !== xe[Qe + 1] || se % ye, le = Ne < 4 ? (te || le) && (0 == Ne || Ne == (ee.s < 0 ? 3 : 2)) : te > 5 || 5 == te && (4 == Ne || le || 6 == Ne && (Me > 0 ? qe > 0 ? se / Gy(10, Ye - qe … [truncated]
-       if (0 == Me ? (xe.length = Qe, ye = 1, Qe--) : (xe.length = Qe + 1, ye = Gy(10, 7 - Me), xe[Qe] = qe > 0 ? (se / Gy(10, Ye - qe) % Gy(10, qe) | 0) * ye : 0), le)
-         for (;;) {
-           if (0 == Qe) {
-             (xe[0] += ye) == By && (xe[0] = 1, ++ee.e);
-             break
-           }
-           if (xe[Qe] += ye, xe[Qe] != By) break;
-           xe[Qe--] = 0, ye = 1
-         }
-       for (Me = xe.length; 0 === xe[--Me];) xe.pop();
-       if (wy && (ee.e > fy || ee.e < -fy)) throw Error(oy + eY(ee));
-       return ee
+     }
+ 
+     function qE(EE, mE, XE, uE) {
+       const OE = mE * (uE - XE);
+       if (OE <= 1) return .5 - mE * (XE + uE) / 2;
+       const pE = lE * Math.min(1, OE - 1);
+       return UE(EE, 1 - mE * uE - pE, pE - mE * XE)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5959-L5978` → after: `L221-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L221-L225) · [Before (L5959-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5959-L5978)

```diff
-       var Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re = ee.constructor,
-         Le = Re.precision;
-       if (!ee.s || !Pe.s) return Pe.s ? Pe.s = -Pe.s : Pe = new Re(ee), wy ? yY(Pe, Le) : Pe;
-       if (le = ee.d, xe = Pe.d, Me = Pe.e, se = ee.e, le = le.slice(), Ye = se - Me) {
-         for ((Qe = Ye < 0) ? (Ne = le, Ye = -Ye, te = xe.length) : (Ne = xe, Me = se, te = le.length), Ye > (qe = Math.max(Math.ceil(Le / 7), te) + 2) && (Ye = qe, Ne.length = 1), Ne.reverse(), qe = Ye; qe--;) Ne.push(0);
-         Ne.reverse()
-       } else {
-         for ((Qe = (qe = le.length) < (te = xe.length)) && (te = qe), qe = 0; qe < te; qe++)
-           if (le[qe] != xe[qe]) {
-             Qe = le[qe] < xe[qe];
-             break
-           } Ye = 0
-       }
-       for (Qe && (Ne = le, le = xe, xe = Ne, Pe.s = -Pe.s), te = le.length, qe = xe.length - te; qe > 0; --qe) le[te++] = 0;
-       for (qe = xe.length; qe > Ye;) {
-         if (le[--qe] < xe[qe]) {
- ... (4 more removed lines; see GitHub link above)
+       const XE = UE(EE.zoom, 1, OE);
+       return {
+         zoom: XE,
+         x: qE(EE.x, XE, mE.x0, mE.x1),
+         y: qE(EE.y, XE, mE.y0, mE.y1)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5985-L5989` → after: `L229-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L229-L237) · [Before (L5985-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5985-L5989)

```diff
-     function tY(ee, Pe, Ne) {
-       var Me, qe = eY(ee),
-         ye = cy(ee.d),
-         Ye = ye.length;
-       return Pe ? (Ne && (Me = Ne - Ye) > 0 ? ye = ye.charAt(0) + "." + ye.slice(1) + NY(Me) : Ye > 1 && (ye = ye.charAt(0) + "." + ye.slice(1)), ye = ye + (qe < 0 ? "e" : "e+") + qe) : qe < 0 ? (ye = "0." + NY(-qe - 1) + ye, Ne && (Me = Ne - Ye) > 0 && (ye += NY(Me))) : qe >= Ye … [truncated]
+     function IE(EE, mE, XE, uE) {
+       let lE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pE;
+       const DE = UE(EE.zoom * mE, 1, OE),
+         qE = DE / EE.zoom;
+       return CE({
+         zoom: DE,
+         x: XE - (XE - EE.x) * qE,
+         y: uE - (uE - EE.y) * qE
+       }, lE)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5992-L5994` → after: `L240-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L240-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L240-L255) · [Before (L5992-L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5992-L5994)

```diff
-     function lY(ee, Pe) {
-       if (ee.length > Pe) return ee.length = Pe, !0
-     }
+     function cE(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pE;
+       return CE({
+         zoom: EE.zoom,
+         x: EE.x + mE,
+         y: EE.y + XE
+       }, uE)
+     }
+   },
+   64909: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(86),
+       OE = XE(64912),
+       pE = XE(1412);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L5997-L6007` → after: `L258-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L258-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L258-L267) · [Before (L5997-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L5997-L6007)

```diff
-       if (!ee || "object" !== typeof ee) throw Error(Ey + "Object expected");
-       var Pe, Ne, Me, qe = ["precision", 1, Uy, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (Pe = 0; Pe < qe.length; Pe += 3)
-         if (void 0 !== (Me = ee[Ne = qe[Pe]])) {
-           if (!(gy(Me) === Me && Me >= qe[Pe + 1] && Me <= qe[Pe + 2])) throw Error(Ty + Ne + ": " + Me);
-           this[Ne] = Me
-         } if (void 0 !== (Me = ee[Ne = "LN10"])) {
-         if (Me != Math.LN10) throw Error(Ty + Ne + ": " + Me);
-         this[Ne] = new this(Me)
-       }
-       return this
+       let {
+         icon: mE
+       } = EE;
+       const XE = (0, uE.useCallback)((EE => {
+         null === EE || void 0 === EE || EE.replaceChildren((0, OE.e)(mE))
+       }), [mE]);
+       return (0, pE.jsx)("span", {
+         className: "SkyblockMapIconSlot",
+         ref: XE
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6009-L6043` → after: `L269-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L269-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L269-L292) · [Before (L6009-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6009-L6043)

```diff
-     var QY = function ee(Pe) {
-       var Ne, Me, qe;
- 
-       function ye(ee) {
-         var Pe = this;
-         if (!(Pe instanceof ye)) return new ye(ee);
-         if (Pe.constructor = ye, ee instanceof ye) return Pe.s = ee.s, Pe.e = ee.e, void(Pe.d = (ee = ee.d) ? ee.slice() : ee);
-         if ("number" === typeof ee) {
-           if (0 * ee !== 0) throw Error(Ty + ee);
-           if (ee > 0) Pe.s = 1;
-           else {
-             if (!(ee < 0)) return Pe.s = 0, Pe.e = 0, void(Pe.d = [0]);
-             ee = -ee, Pe.s = -1
-           }
-           return ee === ~~ee && ee < 1e7 ? (Pe.e = 0, void(Pe.d = [ee])) : qY(Pe, ee.toString())
-         }
- ... (19 more removed lines; see GitHub link above)
+   },
+   64912: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => HE,
+       i: () => bE
+     });
+     const uE = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
+       OE = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
+       pE = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
+     var lE = XE(64920);
+     const UE = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
+     var DE = XE(64924);
+     var qE = XE(64825);
+     var CE = XE(64927);
+     const IE = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
+     XE(86);
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6045-L6226` → after: `L294-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L294-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L294-L378) · [Before (L6045-L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6045-L6226)

```diff
-       [xY.AED]: 2,
-       [xY.AFN]: 2,
-       [xY.ALL]: 2,
-       [xY.AMD]: 2,
-       [xY.ANG]: 2,
-       [xY.AOA]: 2,
-       [xY.ARS]: 2,
-       [xY.AUD]: 2,
-       [xY.AWG]: 2,
-       [xY.AZN]: 2,
-       [xY.BAM]: 2,
-       [xY.BBD]: 2,
-       [xY.BDT]: 2,
-       [xY.BGN]: 2,
-       [xY.BHD]: 3,
-       [xY.BIF]: 0,
- ... (166 more removed lines; see GitHub link above)
+       ashen_fort: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUElEQVR4nGNgIAP8R6PR2RCBzRu2/kemQbirvQ/GRlUIwyAFIJyUkIFbobyUHhjjVAiSgCmM1p9HWCFI0YKYD/gVgjDMapAibAphQYENkwYAeH1pEdiBhHAAAAAASUVORK5CYII=",
+       auction: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+kApf/vw4qEFT8H6SoJsr8/5quIMKKg62VwIrxmfx/apEbWBKkCOQMbArhimB8YhThBUQpIggAQqYxE90Y9BMAAAAASUVORK5CYII=",
+       bank: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgIBP8R8NYwX8w+OoOwbfFcSr+/+ugAhi/X8zz/0gVD1aFCNNui6Ow0RWDBWGmIbPJVwhzFwgjs7G6EwcmDQAAuONyKxIgH/AAAAAASUVORK5CYII=",
+       carrot: eE,
+       castle: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVUlEQVR4nGNgoAD8R8I4wf+pRW7/n2nrgzEDDsX/YQrxmfr/yIHdYAkQDWNP6uvDUAxXAMIgBSCcm5mJqRAkAVIUbK0ExgQV1kSZgzEuhXDPYMGkAQC0sV3YpEV43gAAAABJRU5ErkJggg==",
+       cinderfall: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATUlEQVR4nGNgoAD8h2K84P//N/5gjE/x/78dLHCFIDYuxWDJxqys/362tjgVwhXBFOJS/P+yCROKImNNbbAYhkJ000AKQRir9TgwaQAA9pxTDDdv+r4AAAAASUVORK5CYII=",
+       combat_1: AE,
+       cow: UE,
+       craft: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPklEQVR4nGNgIAH8JxIz/L+2JA2Mp6VZYGUzwBSCBPFhBphCYq0GKy7w0kARwCGGIgjHhBTiNxHdLTjECAMAZEReU1MzQpcAAAAASUVORK5CYII=",
+       dungeons: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQUlEQVR4nGNgIBP8R8NYwf++KbPhOKewHKtiuAJ5KT0wBinEphis6L+1AVwhiA0Sw6oQpgiGKVdIjBvBinFg0gAAOOVdfOFyr7kAAAAASUVORK5CYII=",
+       emberwatch: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgoAD8h2L8Cv6/8f//t4PlPy4N/48c2A2WACm6bMIEZk/q68NQDFYIwyAFIJybmYnbVJCJ+BTBFRIyjSSFcJ8TE0Q4AQDqiVfWwMcDkgAAAABJRU5ErkJggg==",
+       enemy: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAU0lEQVR4nGNgIBP8R8NYwf///W3/n3r4wjEDFsUYikB4s4o2hmKwhDY3L1wRiI1ToQgLK1whiI1TIQjnCYqBMUgRNoVgxSAJmCIQjdfnxAQPXgAAraZYPXKBMfkAAAAASUVORK5CYII=",
+       farm: XE(29921),
+       farming_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAR0lEQVR4nGNgoAD8h2K84P+nbP//87SU8Cr+D1J0w1H///9LXjgV/4cpQsbYFIMlPjw+hILxKqyJMv8fbK1EuUKwYhyYNAAAbaVgzAUMTa8AAAAASUVORK5CYII=",
+       fishing: uE,
+       fishing_1: uE,
+ ... (69 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6373-L6494` → after: `L381-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L381-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L381-L384) · [Before (L6373-L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6373-L6494)

```diff
-       function ZP(ee) {
-         var Pe = -1,
-           Ne = ee ? ee.length : 0;
-         for (this.clear(); ++Pe < Ne;) {
-           var Me = ee[Pe];
-           this.set(Me[0], Me[1])
-         }
-       }
- 
-       function jP(ee) {
-         var Pe = -1,
-           Ne = ee ? ee.length : 0;
-         for (this.clear(); ++Pe < Ne;) {
-           var Me = ee[Pe];
-           this.set(Me[0], Me[1])
-         }
- ... (106 more removed lines; see GitHub link above)
+     function yE(EE, mE) {
+       const XE = document.createElement("img");
+       return XE.className = mE, XE.src = EE, XE.alt = "", XE.draggable = !1, XE
+     }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6496-L6499` → after: `L386-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L386-L388) · [Before (L6496-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6496-L6499)

```diff
-       function vP(ee, Pe) {
-         for (var Ne = 0, Me = (Pe = BP(Pe, ee) ? [Pe] : EP(Pe)).length; null != ee && Ne < Me;) ee = ee[iP(Pe[Ne++])];
-         return Ne && Ne == Me ? ee : void 0
-       }
+     function bE(EE) {
+       return Object.hasOwn(TE, EE) || EE.startsWith("npc_")
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6501-L6503` → after: `L390-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L390-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L390-L405) · [Before (L6501-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6501-L6503)

```diff
-       function pP(ee, Pe) {
-         return null != ee && Pe in Object(ee)
-       }
+     function HE(EE) {
+       var mE;
+       const XE = null !== (mE = TE[EE]) && void 0 !== mE ? mE : EE.startsWith("npc_") ? lE : ME;
+       if ("portal" !== EE) return yE(XE, "SkyblockMapIcon");
+       const uE = document.createElement("span");
+       uE.className = "SkyblockMapIcon Portal";
+       const OE = document.createElement("span");
+       return OE.className = "SkyblockMapIconTint", OE.style.maskImage = OE.style.webkitMaskImage = `url("${IE}")`, uE.append(yE(XE, "SkyblockMapIconLayer"), OE, yE(IE, "SkyblockMapIconLayer SkyblockMapIconShade")), uE
+     }
+   },
+   64943: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => pE
+     });
+     var uE = XE(5663),
+       OE = XE(1530);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6505-L6588` → after: `L407-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L407-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L407-L425) · [Before (L6505-L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6505-L6588)

```diff
-       function AP(ee, Pe, Ne, Me, qe) {
-         return ee === Pe || (null == ee || null == Pe || !qN(ee) && !yN(Pe) ? ee !== ee && Pe !== Pe : function(ee, Pe, Ne, Me, qe, Qe) {
-           var me = eN(ee),
-             de = eN(Pe),
-             Se = Ye,
-             Ze = Ye;
-           me || (Se = (Se = GP(ee)) == ye ? Le : Se), de || (Ze = (Ze = GP(Pe)) == ye ? Le : Ze);
-           var je = Se == Le && !ge(ee),
-             Ke = Ze == Le && !ge(Pe),
-             ze = Se == Ze;
-           if (ze && !je) return Qe || (Qe = new zP), me || lN(ee) ? TP(ee, Pe, Ne, Me, qe, Qe) : function(ee, Pe, Ne, Me, qe, ye, Ye) {
-             switch (Ne) {
-               case Fe:
-                 if (ee.byteLength != Pe.byteLength || ee.byteOffset != Pe.byteOffset) return !1;
-                 ee = ee.buffer, Pe = Pe.buffer;
-               case Ve:
- ... (68 more removed lines; see GitHub link above)
+     function pE(EE, mE, XE) {
+       const {
+         t: pE
+       } = (0, OE.F)();
+       (0, uE.b)(15e3, XE);
+       const lE = Math.ceil((mE - Date.now()) / 6e4);
+       return lE <= 0 ? pE(EE.rotatesSoon) : lE < 60 ? pE(EE.rotatesMinutes, {
+         minutes: String(lE)
+       }) : pE(EE.rotatesHours, {
+         hours: String(Math.floor(lE / 60)),
+         minutes: String(lE % 60)
+       })
+     }
+   },
+   64869: (EE, mE, XE) => {
+     XE.d(mE, {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6590-L6593` → after: `L427-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L427-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L427-L438) · [Before (L6590-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6590-L6593)

```diff
-       function nP(ee) {
-         return !(!qN(ee) || (Pe = ee, Oe && Oe in Pe)) && (NN(ee) || ge(ee) ? eP : We).test(OP(ee));
-         var Pe
-       }
+     function OE(EE, mE) {
+       EE.playSound(mE, (0, uE.c)("rpgHandleSmallLeather"), 1, 1), EE.playSound(mE, "chestOpen", .6, 1)
+     }
+   },
+   64895: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => UE
+     });
+     var uE = XE(86),
+       OE = XE(64889);
+     const pE = 4,
+       lE = .0015;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6595-L6617` → after: `L440-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L440-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L440-L452) · [Before (L6595-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6595-L6617)

```diff
-       function UP(ee) {
-         return "function" == typeof ee ? ee : null == ee ? QN : "object" == typeof ee ? eN(ee) ? (Pe = ee[0], Ne = ee[1], BP(Pe) && CP(Ne) ? fP(iP(Pe), Ne) : function(ee) {
-           var Me = function(ee, Pe, Ne) {
-             var Me = null == ee ? void 0 : vP(ee, Pe);
-             return void 0 === Me ? Ne : Me
-           }(ee, Pe);
-           return void 0 === Me && Me === Ne ? function(ee, Pe) {
-             return null != ee && function(ee, Pe, Ne) {
-               Pe = BP(Pe, ee) ? [Pe] : EP(Pe);
-               for (var Me, qe = -1, ye = Pe.length; ++qe < ye;) {
-                 var Ye = iP(Pe[qe]);
-                 if (!(Me = null != ee && Ne(ee, Ye))) break;
-                 ee = ee[Ye]
-               }
-               return Me || !!(ye = ee ? ee.length : 0) && MN(ye) && rP(Ye, ye) && (eN(ee) || bP(ee))
-             }(ee, Pe, pP)
- ... (7 more removed lines; see GitHub link above)
+     function UE(EE, mE, XE, UE) {
+       const [DE, qE] = (0, uE.useState)(OE.e);
+       (0, uE.useEffect)((() => {
+         qE(OE.e)
+       }), [XE]), (0, uE.useEffect)((() => {
+         const XE = EE.current;
+         if (!mE || !XE) return;
+         const uE = () => (0, OE.g)(XE.clientWidth, XE.clientHeight, UE),
+           DE = EE => {
+             const mE = XE.getBoundingClientRect();
+             return {
+               x: (EE.clientX - mE.left) / mE.width,
+               y: (EE.clientY - mE.top) / mE.height
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6619-L6636` → after: `L454-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L454-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L454-L482) · [Before (L6619-L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6619-L6636)

```diff
-             return Pe
-           }(ee);
-           return 1 == Pe.length && Pe[0][2] ? fP(Pe[0][0], Pe[0][1]) : function(Ne) {
-             return Ne === ee || function(ee, Pe, Ne, Me) {
-               var qe = Ne.length,
-                 ye = qe;
-               if (null == ee) return !ye;
-               for (ee = Object(ee); qe--;) {
-                 var Ye = Ne[qe];
-                 if (Ye[2] ? Ye[1] !== ee[Ye[0]] : !(Ye[0] in ee)) return !1
-               }
-               for (; ++qe < ye;) {
-                 var te = (Ye = Ne[qe])[0],
-                   le = ee[te],
-                   se = Ye[1];
-                 if (Ye[2]) {
- ... (2 more removed lines; see GitHub link above)
+           },
+           CE = new Map;
+         let IE = {
+             x: 0,
+             y: 0
+           },
+           cE = !1,
+           LE = 0;
+         const ME = EE => {
+             EE.preventDefault();
+             const mE = EE.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * EE.deltaY : EE.deltaY,
+               XE = DE(EE);
+             qE((EE => (0, OE.o)(EE, Math.exp(-mE * lE), XE.x, XE.y, uE())))
+           },
+           eE = EE => {
+             "mouse" === EE.pointerType && 0 !== EE.button || (CE.set(EE.pointerId, DE(EE)), 1 === CE.size && (IE = {
+ ... (13 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6638-L6753` → after: `L484-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L484-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L484-L499) · [Before (L6638-L6753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6638-L6753)

```diff
-               return !0
-             }(Ne, 0, Pe)
-           }
-         }(ee) : function(ee) {
-           return BP(ee) ? (Pe = iP(ee), function(ee) {
-             return null == ee ? void 0 : ee[Pe]
-           }) : function(ee) {
-             return function(Pe) {
-               return vP(Pe, ee)
-             }
-           }(ee);
-           var Pe
-         }(ee);
-         var Pe, Ne
-       }
- 
- ... (100 more removed lines; see GitHub link above)
+               return LE = XE, void(cE = !0)
+             }!cE && Math.hypot(EE.clientX - IE.x, EE.clientY - IE.y) < pE || (cE || (cE = !0, XE.setPointerCapture(EE.pointerId)), qE((EE => (0, OE.l)(EE, lE.x - mE.x, lE.y - mE.y, uE()))))
+           },
+           PE = EE => {
+             CE.delete(EE.pointerId), LE = 0
+           },
+           oE = EE => {
+             cE && (EE.stopPropagation(), EE.preventDefault(), cE = !1)
+           },
+           JE = new ResizeObserver((() => {
+             qE((EE => (0, OE.j)(EE, uE())))
+           }));
+         return JE.observe(XE), XE.addEventListener("wheel", ME, {
+           passive: !1
+         }), XE.addEventListener("pointerdown", eE), XE.addEventListener("pointermove", AE), XE.addEventListener("pointerup", PE), XE.addEventListener("pointercancel", PE), XE.addEventListener("click", oE, !0), () => {
+           JE.disconnect(), XE.removeEventListener("wheel", ME), XE.removeEventListener("pointerdown", eE), XE.removeEventListener("pointermove", AE), XE.removeEventListener("pointerup", PE), XE.removeEventListener("pointercancel", PE), XE.removeEventListener("click", oE, !0)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6755-L6784` → after: `L501-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L501-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L501-L506) · [Before (L6755-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6755-L6784)

```diff
-         return Pe
-       });
-       var IP = cP((function(ee) {
-         var Pe;
-         ee = null == (Pe = ee) ? "" : function(ee) {
-           if ("string" == typeof ee) return ee;
-           if (YN(ee)) return FP ? FP.call(ee) : "";
-           var Pe = ee + "";
-           return "0" == Pe && 1 / ee == -1 / 0 ? "-0" : Pe
-         }(Pe);
-         var Ne = [];
-         return je.test(ee) && Ne.push(""), ee.replace(Ke, (function(ee, Pe, Me, qe) {
-           Ne.push(Me ? qe.replace(ze, "$1") : Pe || ee)
-         })), Ne
-       }));
- 
- ... (14 more removed lines; see GitHub link above)
+       }), [EE, mE, XE, UE]);
+       return {
+         view: DE,
+         zoomBy: mE => {
+           const XE = EE.current;
+           XE && qE((EE => (0, OE.o)(EE, mE, .5, .5, (0, OE.g)(XE.clientWidth, XE.clientHeight, UE))))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6836-L6837` → after: `L698-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L698-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L698-L718) · [Before (L6836-L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6836-L6837)

```diff
-       function YN(ee) {
-         return "symbol" == typeof ee || yN(ee) && be.call(ee) == Xe
+     function OE(EE) {
+       let mE, XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof EE) {
+         if (!Number.isFinite(EE)) return "0";
+         if (Math.abs(EE) < 100) {
+           const mE = EE < 0 ? "-" : "",
+             XE = Math.abs(EE);
+           return XE >= 10 ? `${mE}${XE.toFixed(1).replace(/\.0$/,"")}` : `${mE}${XE.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         mE = BigInt(Math.floor(EE))
+       } else mE = EE;
+       const OE = mE < 0n ? -mE : mE,
+         pE = mE < 0n ? "-" : "",
+         lE = OE.toString();
+       if (lE.length <= XE) return `${pE}${lE}`;
+       const UE = 3 * Math.floor((lE.length - 1) / 3);
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6839-L6846` → after: `L720-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L720-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L720-L734) · [Before (L6839-L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6839-L6846)

```diff
-       var tN, lN = Ee ? (tN = Ee, function(ee) {
-         return tN(ee)
-       }) : function(ee) {
-         return yN(ee) && MN(ee.length) && !!De[be.call(ee)]
-       };
- 
-       function sN(ee) {
-         return PN(ee) ? WP(ee) : wP(ee)
+       const {
+         threshold: DE,
+         suffix: qE
+       } = uE[uE.length - UE / 3], CE = OE / DE, IE = Number(1000n * (OE % DE) / DE), cE = Number(CE) + IE / 1e3;
+       let LE;
+       return LE = cE >= 100 ? Math.floor(cE).toString() : cE >= 10 ? cE.toFixed(1).replace(/\.0$/, "") : cE.toFixed(2).replace(/\.?0+$/, ""), `${pE}${LE}${qE}`
+     }
+     const pE = uE.map((EE => {
+       let {
+         threshold: mE,
+         suffix: XE
+       } = EE;
+       return {
+         threshold: Number(mE),
+         suffix: XE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L6849-L6867` → after: `L743-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L743-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/211.js#L743-L787) · [Before (L6849-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/211.js#L6849-L6867)

```diff
-       function QN(ee) {
-         return ee
-       }
-       ee.exports = function(ee, Pe, Ne) {
-         var Me, qe = eN(ee) || lN(ee);
-         if (Pe = UP(Pe), null == Ne)
-           if (qe || qN(ee)) {
-             var ye = ee.constructor;
-             Ne = qe ? eN(ee) ? new ye : [] : NN(ye) && qN(Me = MP(ee)) ? qP(Me) : {}
-           } else Ne = {};
-         return (qe ? Te : JP)(ee, (function(ee, Me, qe) {
-           return Pe(Ne, ee, Me, qe)
-         })), Ne
-       }
-     }(uY, uY.exports));
-     "function" === typeof SuppressedError && SuppressedError;
- ... (3 more removed lines; see GitHub link above)
+     function lE(EE) {
+       const mE = Math.abs(EE),
+         XE = EE < 0 ? "-" : "";
+       for (const {
+           threshold: uE,
+           suffix: OE
+         }
+         of pE)
+         if (mE >= uE) {
+           const EE = mE / uE;
+           if (EE >= 1e3) return `${XE}${mE.toExponential(2).replace("e+","e")}`;
+           let pE;
+           return pE = EE >= 100 ? Math.floor(EE).toString() : EE >= 10 ? EE.toFixed(1).replace(/\.0$/, "") : EE.toFixed(2).replace(/\.?0+$/, ""), `${XE}${pE}${OE}`
+         } return `${XE}${mE}`
+     }
+   },
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/212.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/212.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L4-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/212.js#L4-L134) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/212.js#L4)

```diff
-   10385: (ee, Pe, Ne) => {
+   41932: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => AE,
+       g: () => oE,
+       i: () => LE,
+       k: () => TE,
+       m: () => cE,
+       q: () => JE,
+       t: () => PE
+     });
+     var uE = XE(38813),
+       OE = XE(4274),
+       pE = XE(4277),
+       lE = XE(12529),
+       UE = XE(1979),
+       DE = XE(6676),
+ ... (115 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L6-L182` → after: `L136-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L136-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/212.js#L136-L159) · [Before (L6-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/212.js#L6-L182)

```diff
-       BloxdMsnAccountSdk: () => xe,
-       MsnSdkAdaptor: () => he
-     });
-     var Me = Ne(1811),
-       qe = Ne(1515),
-       ye = Ne(6528),
-       Ye = Ne(755),
-       te = Ne(2388);
-     const le = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let se = null;
- 
-     function Qe() {
-       return se ??= async function() {
-         await (0, qe.d)(le, {}, !1);
-         for (let ee = 0; ee < 50 && !window.$msstart; ee++) await (0, Ye.E)(100)
-       }(), se
- ... (161 more removed lines; see GitHub link above)
+       Smp2OnboardingUi: () => AE
+     });
+     var uE = XE(86),
+       OE = XE(1392),
+       pE = XE.n(OE),
+       lE = XE(64663),
+       UE = XE(33),
+       DE = XE(41932),
+       qE = XE(3993),
+       CE = XE(2778),
+       IE = XE(1607),
+       cE = XE(5356),
+       LE = XE(1394),
+       ME = XE(64657),
+       eE = XE(1412);
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L185-L216` → after: `L165-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L165-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/212.js#L165-L251) · [Before (L185-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/212.js#L185-L216)

```diff
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), Ne()
-         } else Me(`AD: Can't play MSN ${ee} ad because sdk is not loaded`)
-       }
-     }
- 
-     function ue(ee) {
-       let Pe, Ne;
-       switch (ee.placement) {
-         case "top":
-           Pe = (window.innerWidth - ee.width) / 2, Ne = Re;
-           break;
-         case "right":
-           Pe = window.innerWidth - ee.width - Re, Ne = window.innerHeight / 2 - ee.height / 2 - 10;
- ... (16 more removed lines; see GitHub link above)
+           }), [EE]), mE
+         }(mE),
+         OE = (0, cE.c)(),
+         pE = (0, LE.j)().length > 0,
+         lE = !OE && !pE;
+       (0, uE.useEffect)((() => {
+         mE.setShowing(lE)
+       }), [mE, lE]);
+       const AE = Boolean(XE.path);
+       return (0, uE.useEffect)((() => {
+         if (AE) return (0, qE.f)()
+       }), [AE]), lE ? (0, eE.jsxs)(eE.Fragment, {
+         children: [XE.path && (0, eE.jsx)(DE.g, {
+           placement: "topRight",
+           children: (0, eE.jsx)(PE, {
+             path: XE.path
+ ... (71 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/213.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/213.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L4-L12` → after: `L4-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L4-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/213.js#L4-L157) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/213.js#L4-L12)

```diff
-   10388: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       GameDistributionSdkAdaptor: () => ye
-     });
-     var Me = Ne(1811),
-       qe = Ne(1515);
-     class ye extends Me.e {
-       constructor(ee) {
-         super(), this.setOnEndCb = ee, this.name = "gamedistribution"
+   41932: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => AE,
+       g: () => oE,
+       i: () => LE,
+       k: () => TE,
+       m: () => cE,
+       q: () => JE,
+       t: () => PE
+     });
+     var uE = XE(38813),
+       OE = XE(4274),
+       pE = XE(4277),
+       lE = XE(12529),
+       UE = XE(1979),
+       DE = XE(6676),
+ ... (138 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L14-L65` → after: `L159-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L159-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/213.js#L159-L563) · [Before (L14-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/213.js#L14-L65)

```diff
-       static async setup() {
-         let ee;
-         let Pe;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: Ne => {
-             const Me = () => {
-               Pe && (window.adCompleteSoResume(), Pe = !1), ee && (ee(), ee = null)
-             };
-             switch (Ne.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), Pe = !1, ee ? (ee(), ee = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
- ... (36 more removed lines; see GitHub link above)
+   },
+   64500: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => OE
+     });
+     const uE = 1e3;
+ 
+     function OE(EE, mE) {
+       const XE = performance.now() + EE;
+       return 0 !== mE && Math.abs(XE - mE) < uE ? mE : XE
+     }
+   },
+   64507: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+ ... (389 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/214.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/214.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25)

#### 1. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/214.js#L4-L25) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/214.js#L4)

```diff
-   10391: (ee, Pe, Ne) => {
+   12604: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     var uE = XE(12613),
+       OE = XE(756),
+       pE = XE(848);
+ 
+     function lE(EE) {
+       var mE, XE;
+       if ((0, OE.H)(EE)) return !0;
+       const lE = null !== (mE = null === (XE = pE.siteUsedData[pE.siteUsed]) || void 0 === XE ? void 0 : XE.adConfig.showRewardedAds) && void 0 !== mE && mE;
+       for (const OE in EE) {
+         const mE = EE[OE];
+         if (null !== mE && void 0 !== mE && mE.items)
+           for (const EE in mE.items)
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L6` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/214.js#L27-L29) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/214.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => ye
+       getClientGameLeaderboardKey: () => uE.w,
+       getClientGameMapKey: () => uE.z,
+       shopIsEmpty: () => OE.e
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L8-L16` → after: `L31-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L31-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/214.js#L31-L48) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/214.js#L8-L16)

```diff
-     var Me = Ne(1811),
-       qe = Ne(1515);
-     class ye extends Me.e {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+     var uE = XE(4274),
+       OE = XE(12604)
+   },
+   12613: (EE, mE, XE) => {
+     function uE(EE, mE) {
+       return !EE.hidden && (mE || !EE.isRewardedAd)
+     }
+ 
+     function OE(EE) {
+       return "object" === typeof EE ? EE.option : EE
+     }
+ 
+     function pE(EE, mE) {
+       var XE;
+       if ("dropdown" === (null === (XE = EE.userInput) || void 0 === XE ? void 0 : XE.type) && "object" === typeof EE.userInput.dropdownOptions[0]) {
+         for (const XE of EE.userInput.dropdownOptions)
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L18-L53` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/214.js#L50) · [Before (L18-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/214.js#L18-L53)

```diff
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const ee = document.getElementsByClassName("ads-popup");
-         for (const Pe of ee) Pe instanceof HTMLElement && (Pe.style.position = "fixed")
-       }
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
-       }
-       static async setup() {
-         return await (0, qe.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, qe.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new ye
-       }
-       playVideoAd(ee, Pe) {
-         this.adBreakStartCallback = () => {
-           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
-             preventMovement: !0
-           })
- ... (20 more removed lines; see GitHub link above)
+       return EE.cost
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/215.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/215.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166)

#### 1. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/215.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/215.js#L4-L6)

```diff
-   10400: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       AdMobSdkAdaptor: () => Ae
+   38813: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => pE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L8-L17` → after: `L8-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L8-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/215.js#L8-L53) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/215.js#L8-L17)

```diff
-     var Me = Ne(1811),
-       qe = Ne(23),
-       ye = Ne(7269),
-       Ye = Ne(2351),
-       te = Ne(2375),
-       le = Ne(916),
-       se = Ne(10403),
-       Qe = Ne(1995),
-       xe = Ne(2e3),
-       Re = Ne(1998);
+     var uE = XE(7013),
+       OE = XE(7001);
+ 
+     function pE(EE) {
+       let {
+         children: mE,
+         showing: XE,
+         globallyUniqueKey: pE,
+         alwaysMountChildren: lE = !1,
+         doGameplayStartStopOnShow: UE = !0,
+         keepsMovement: DE = !1
+       } = EE;
+       return (0, OE.c)(!0, XE, pE, DE), (0, uE.e)(UE, XE), XE || lE ? mE : null
+     }
+   },
+   12805: (EE, mE, XE) => {
+ ... (30 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L20-L36` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/215.js#L56-L64) · [Before (L20-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/215.js#L20-L36)

```diff
-       try {
-         (0, xe.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: ee,
-           durationMs: (0, Re.b)(Pe, le.nb),
-           ...void 0 !== Ne && {
-             elementValue: Ne
-           },
-           ...(0, Qe.e)()
-         })
-       } catch (Me) {
-         console.error("App ad milestones failed:", Me)
-       }
-     }
-     const me = new Set(["busy", "unsupported", "notInApp"]);
-     const he = [];
- ... (1 more removed lines; see GitHub link above)
+       const uE = new ResizeObserver((() => {
+         const uE = `${EE.offsetHeight}px`;
+         mE.style.getPropertyValue(XE) !== uE && mE.style.setProperty(XE, uE)
+       }));
+       return uE.observe(EE), () => {
+         uE.disconnect(), mE.style.removeProperty(XE)
+       }
+     }
+     const eE = "TopRightAlerts";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L39-L51` → after: `L67-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L67-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/215.js#L67-L78) · [Before (L39-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/215.js#L39-L51)

```diff
-       const Pe = he.find((Pe => Pe.requestName === ee));
-       void 0 === Pe || Pe.opened || (Pe.opened = !0, Le("app_ad_opened", performance.now() - Pe.requestedAtMs))
-     }
- 
-     function Xe(ee, Pe, Ne, Me, qe) {
-       const ye = performance.now();
-       queueMicrotask((() => {
-         ! function(ee, Pe, Ne, Me, qe, ye) {
-           Le("app_ad_requested", Ne, ee), ue || (ue = !0, (0, Ye.observeAppRequestProgress)(He));
-           const le = {
-             requestName: Pe,
-             requestedAtMs: Ne,
-             opened: !1
+       const [mE] = (0, OE.b)(), [XE, pE] = (0, uE.useState)(!1);
+       return (0, uE.useLayoutEffect)((() => {
+         if (!EE) return;
+         const mE = document.querySelector(IE),
+           XE = document.querySelector(`.${cE}`),
+           uE = () => {
+             const uE = EE.getBoundingClientRect(),
+               OE = mE ? mE.getBoundingClientRect().right : 0,
+               lE = XE ? XE.getBoundingClientRect().left : window.innerWidth,
+               UE = uE.left < OE + DE,
+               qE = uE.right > lE - DE;
+             pE(UE || qE)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L53-L62` → after: `L80-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L80-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/215.js#L80-L165) · [Before (L53-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/215.js#L53-L62)

```diff
-           he.push(le);
-           let se = !1;
-           const Qe = () => {
-             !se && document.hidden && (se = !0, Le("app_ad_hidden_proxy", performance.now() - Ne))
-           };
-           document.addEventListener("visibilitychange", Qe);
-           let xe = "error";
-           Me.then((ee => {
-             xe = ye(ee), de(le, Qe)
-           }), (ee => {
+         uE();
+         const OE = new ResizeObserver(uE);
+         return OE.observe(EE), mE && OE.observe(mE), XE && OE.observe(XE), () => {
+           OE.disconnect()
+         }
+       }), [EE, mE]), XE
+     }
+     const PE = `.InGameUi .${qE}, .InGameUi .${CE}`,
+       oE = [PE, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       JE = `.InGameUi .${cE}`,
+       TE = `${JE} .${UE.b}`,
+       yE = "cornerPushed",
+       bE = 1e3;
+ 
+     function HE(EE, mE, XE) {
+       for (const uE of XE) mE.includes(uE) || EE.observe(uE);
+ ... (70 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L64-L136` → after: `L167-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L167-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/215.js#L167-L177) · [Before (L64-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/215.js#L64-L136)

```diff
-               return ee instanceof te.b ? "timeout" === ee.code ? "timeout" : me.has(ee.code) ? "refused" : "error" : "error"
-             }(ee), de(le, Qe)
-           })), qe.finally((() => {
-             Le("app_ad_closed", performance.now() - Ne, xe)
-           }))
-         }(ee, Pe, ye, Ne, Me, qe)
-       }))
-     }
- 
-     function de(ee, Pe) {
-       document.removeEventListener("visibilitychange", Pe), he.splice(he.indexOf(ee), 1)
-     }(0, se.f)((function(ee) {
-       return he.some((Pe => Pe.opened || ee - Pe.requestedAtMs < 15e3))
-     }));
-     var Ve = Ne(846),
-       Fe = Ne(6528),
- ... (57 more removed lines; see GitHub link above)
+               if (!IE) return null;
+               const mE = IE.getBoundingClientRect();
+               return mE.height <= 0 ? null : hE(IE, EE) ? LE(mE.bottom) : null
+             }(pE),
+             ME = qE.filter((EE => {
+               const mE = EE.getBoundingClientRect();
+               return mE.width > 0 && mE.height > 0 && pE.left < mE.right + DE && pE.right > mE.left - DE
+             }));
+           if (0 === ME.length && !XE) return void cE(null, lE, CE);
+           const AE = qE.find((EE => EE.matches(PE)));
+           cE(LE(Math.max(null !== (mE = null === AE || void 0 === AE ? void 0 : AE.getBoundingClientRect().bottom) && void 0 !== mE ? mE : 0, ...ME.map((EE => EE.getBoundingClientRect().bottom)))), lE, CE)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L138-L255` → after: `L179-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L179-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/215.js#L179-L186) · [Before (L138-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/215.js#L138-L255)

```diff
-       }
-     }
-     var ke = Ne(5735),
-       De = Ne(459),
-       Je = Ne(6119);
- 
-     function ve(ee, Pe, Ne, Me) {
-       const qe = (ee + Pe - Ne) / 2,
-         ye = Ne >= Me ? (Me - Ne) / 2 : De.c.clamp(qe, 0, Me - Ne);
-       return De.c.clamp(ye, Math.min(ee, Pe - Ne), Math.max(ee, Pe - Ne))
-     }
-     const pe = {
-       mobileAndroid: {
-         banners: {
-           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
-           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
- ... (102 more removed lines; see GitHub link above)
+         CE.current = ME;
+         const AE = setInterval(ME, bE);
+         ME(), window.addEventListener("resize", ME);
+         const yE = (0, lE.q)(pE.d, ME);
+         return () => {
+           CE.current = null, uE.disconnect(), clearInterval(AE), window.removeEventListener("resize", ME), yE()
+         }
+       }), [EE, mE, XE, OE]), (0, uE.useLayoutEffect)((() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L257-L351` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/215.js#L188-L189) · [Before (L257-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/215.js#L257-L351)

```diff
-         const Ne = (0, Fe.c)(ee),
-           Me = this.adUnitIds.banners[Ne];
-         if (void 0 === Me) return;
-         const qe = document.getElementById(ee.divId);
-         if (!qe) return console.warn(`AD ${Ne}: AdMob renderBanner called but div ${ee.divId} is not in DOM`), void this.clearKeptBanner(ee);
-         const ye = qe.getBoundingClientRect(),
-           te = window.innerWidth,
-           le = window.innerHeight;
-         if (0 === te || 0 === le) return console.warn(`AD ${Ne}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(ee);
-         const se = (0, ke.i)(ee.alias, ye.width, ye.height);
-         if (0 === se.length) {
-           console.log(`AD ${Ne}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${ye.width}x${ye.height} slot`);
-           const ee = this.bannerPlacementByBloxdId.get(Ne);
-           return void(void 0 !== ee && this.dropBanner(Ne, ee))
-         }
-         const Qe = this.bannerPlacementByBloxdId.get(Ne) === Me,
- ... (79 more removed lines; see GitHub link above)
+         null === (EE = CE.current) || void 0 === EE || EE.call(CE)
+       }), [UE.top, UE.belowToasts]), UE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L354` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/215.js#L192) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/215.js#L354)

```diff
-   10403: (ee, Pe, Ne) => {
+   64394: (EE, mE, XE) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L359` → after: `L198-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L198-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/215.js#L198-L209) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/215.js#L359)

```diff
-     let Me = null;
+     const uE = 1 / .6;
+ 
+     function OE(EE, mE, XE) {
+       return {
+         at: EE,
+         colours: [mE, XE],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
+     }
+     const pE = {
+       kind: "smokePuff"
+     };
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L362-L367` → after: `L212-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L212-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/215.js#L212-L442) · [Before (L362-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/215.js#L362-L367)

```diff
-       Me = ee
-     }
- 
-     function ye(ee) {
-       return null !== Me && Me(ee)
-     }
+       const [
+         [mE, XE, uE],
+         [OE, pE, lE]
+       ] = EE.colours, [UE, DE] = "number" === typeof EE.alpha ? [EE.alpha, EE.alpha] : EE.alpha, qE = {
+         minColor: [mE, XE, uE, UE],
+         maxColor: [OE, pE, lE, DE]
+       }, CE = [{
+         timeFraction: 0,
+         ...qE
+       }];
+       return EE.hold && CE.push({
+         timeFraction: EE.hold,
+         ...qE
+       }), CE.push({
+         timeFraction: 1,
+         minColor: [mE, XE, uE, 0],
+ ... (215 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/216.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/216.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800)

#### 1. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/216.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/216.js#L4-L6)

```diff
-   10411: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       AdsenseForGamesSdkAdaptor: () => ye
+   38813: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => pE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L8-L21` → after: `L8-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L8-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/216.js#L8-L290) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/216.js#L8-L21)

```diff
-     var Me = Ne(1811),
-       qe = Ne(1515);
-     class ye extends Me.e {
-       constructor() {
-         super(), this.name = "adsense"
-       }
-       static async setup() {
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(ee) {
-           window.adsbygoogle.push(ee)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
+     var uE = XE(7013),
+       OE = XE(7001);
+ 
+     function pE(EE) {
+       let {
+         children: mE,
+         showing: XE,
+         globallyUniqueKey: pE,
+         alwaysMountChildren: lE = !1,
+         doGameplayStartStopOnShow: UE = !0,
+         keepsMovement: DE = !1
+       } = EE;
+       return (0, OE.c)(!0, XE, pE, DE), (0, uE.e)(UE, XE), XE || lE ? mE : null
+     }
+   },
+   12805: (EE, mE, XE) => {
+ ... (267 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L23-L47` → after: `L292-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L292-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/216.js#L292-L362) · [Before (L23-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/216.js#L23-L47)

```diff
-         }), await (0, qe.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new ye
-       }
-       playVideoAd(ee, Pe) {
-         console.log("playPreroll requested");
-         let Ne = !1;
-         const Me = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Ne = !0, ee()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === Pe ? "start" : "next",
-           name: Pe,
-           beforeAd: () => {
- ... (9 more removed lines; see GitHub link above)
+         }
+         this.dead = OE <= 0, this.dead && this.clearHits(), this.lastHealthPool = UE, this.maxHealth = lE, this.Hp = OE > 0 ? OE / lE : 1, this.drawLow()
+       }
+       onHurt(EE, mE) {
+         if (this.syncHealth(), this.dead || !this.enabled) return;
+         const XE = Math.min(1, this.takeDamageFrac(mE) / .3);
+         null !== EE && this.parts.arcs && this.showArc(EE, XE), this.parts.edgeGlow && this.flashEdge(null === EE ? null : EE - this.cameraHeading, .4 + .6 * XE)
+       }
+       takeDamageFrac(EE) {
+         if (void 0 !== EE && this.maxHealth) return EE / this.maxHealth;
+         if (performance.now() - this.lastDrop.at >= 300) return .12;
+         const {
+           frac: mE
+         } = this.lastDrop;
+         return this.lastDrop = {
+           frac: 0,
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L49-L50` → after: `L364-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L364-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/216.js#L364-L472) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/216.js#L49-L50)

```diff
-         })
-       }
+         }
+       }
+       drawArcAngle(EE) {
+         const mE = EE.direction - this.cameraHeading;
+         (null === EE.drawnAngle || Math.abs(mE - EE.drawnAngle) > .005) && (EE.drawnAngle = mE, EE.element.style.rotate = `${mE}rad`)
+       }
+       flashEdge(EE, mE) {
+         var XE, uE, OE;
+         if (!this.root) return;
+         let pE = this.flashes.find((mE => null === mE.angle || null === EE ? mE.angle === EE : CE(mE.angle, EE) < .5));
+         if (!pE) {
+           const mE = document.createElement("div");
+           mE.className = "DamageFeedbackFlash";
+           const XE = mE.appendChild(document.createElement("div"));
+           XE.className = "DamageFeedbackFlashGlow", this.root.insertBefore(mE, this.arcLayer), pE = {
+             element: mE,
+ ... (93 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/217.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/217.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/217.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/217.js#L4)

```diff
-   10414: (ee, Pe, Ne) => {
+   12850: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/217.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/217.js#L6)

```diff
-       AditudeSdkAdaptor: () => Ye
+       default: () => gm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L8-L9` → after: `L8-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L8-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/217.js#L8-L709) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/217.js#L8-L9)

```diff
-     var Me = Ne(1811),
-       qe = Ne(1515);
+     var uE = XE(2059),
+       OE = XE(25),
+       pE = XE(7255),
+       lE = XE(86),
+       UE = XE(1979);
+     var DE = XE(2630),
+       qE = XE(2050),
+       CE = XE(1850),
+       IE = XE(1530),
+       cE = XE(12852),
+       LE = XE(12858),
+       ME = XE(12860),
+       eE = XE(3071),
+       AE = XE(739),
+       PE = XE(1448),
+       oE = XE(1524),
+ ... (686 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L11-L12` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/217.js#L711) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/217.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       reason: "matchNotKept"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L14-L16` → after: `L713-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L713-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/217.js#L713-L754) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/217.js#L14-L16)

```diff
-     class Ye extends Me.e {
-       constructor() {
-         super(), this.name = "aditude"
+     const OE = "replays/m/",
+       pE = "A-Za-z0-9_",
+       lE = new RegExp(`^${OE.replace(/\//g,"\\/")}\\d{8}\\/[${pE}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var UE = XE(739),
+       DE = XE(2032),
+       qE = XE(140),
+       CE = XE(1448),
+       IE = XE(12875);
+ 
+     function cE() {
+       const EE = qE.currentUrl.getSearchParam(qE.MATCH_REPLAY_PARAM);
+       return null === EE ? null : (qE.currentUrl.removeSearchParam(qE.MATCH_REPLAY_PARAM), function(EE) {
+         return "string" === typeof EE && lE.test(EE)
+       }(EE) ? EE : null)
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L18-L21` → after: `L756-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L756-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/217.js#L756-L1000) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/217.js#L18-L21)

```diff
-       static async setup() {
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, qe.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Ye
+       var mE
+     }
+   },
+   12875: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE,
+       f: () => qE,
+       h: () => CE,
+       l: () => DE
+     });
+     var uE = XE(33);
+     const OE = 1500,
+       pE = 1e3,
+       lE = {
+         recordingStarted: {
+           text: "Started recording",
+ ... (229 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L23-L79` → after: `L1002-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L1002-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/217.js#L1002-L1029) · [Before (L23-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/217.js#L23-L79)

```diff
-       playVideoAd(ee, Pe) {
-         this.playVideoOrRewarded("video", ee, ee)
-       }
-       playRewarded(ee, Pe) {
-         this.playVideoOrRewarded("rewarded", ee, Pe)
-       }
-       renderBanner(ee) {
-         const Pe = this.getBaseDivId(ee.adId, ee.width, ee.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: ee.divId,
-             baseDivId: Pe
-           }])
-         }))
-       }
-       getBaseDivId(ee, Pe, Ne) {
- ... (41 more removed lines; see GitHub link above)
+       return function(EE) {
+         if (null === (0, uE.qd)(EE)) return !1;
+         const {
+           params: mE
+         } = EE;
+         return void 0 === mE || "object" === typeof mE && null !== mE && Object.values(mE).every((EE => "string" === typeof EE))
+       }(mE) ? mE : EE
+     }
+     var pE = XE(1530),
+       lE = XE(1580);
+ 
+     function UE(EE) {
+       return (0, pE.A)(lE.c.get().getCurrentLanguageCode(), EE.translationKey, EE.params)
+     }
+ 
+     function DE(EE) {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/218.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/218.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82)

#### 1. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L5-L2997` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/218.js#L4) · [Before (L5-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/218.js#L5-L2997)

```diff
-   10437: (ee, Pe, Ne) => {
-     var Me = Ne(10440);
-     Pe.b = {
-       prefix: Me.prefix,
-       iconName: Me.iconName,
-       icon: [Me.width, Me.height, Me.aliases, Me.unicode, Me.svgPathData]
-     }, Pe.d = Pe.b, Me.prefix, Me.iconName, Me.width, Me.height, Me.aliases, Me.unicode, Me.svgPathData, Me.aliases
-   },
-   10446: (ee, Pe) => {
-     var Ne = "alarm-clock",
-       Me = [9200],
-       qe = "f34e",
-       ye = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     Pe.e = {
-       prefix: "fas",
-       iconName: Ne,
- ... (2977 more removed lines; see GitHub link above)
+   12890: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L2999-L3008` → after: `L6-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L6-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/218.js#L6-L126) · [Before (L2999-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/218.js#L2999-L3008)

```diff
-       e: () => qe,
-       g: () => ye
-     });
-     var Me = {
-         prefix: "fas",
-         iconName: "shirt",
-         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
-       },
-       qe = Me,
-       ye = Me
+       d: () => pE,
+       f: () => UE
+     });
+     var uE = XE(937),
+       OE = XE(2273);
+     class pE {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(EE) || this.marks.set(EE, mE)
+       }
+       markAnswer(EE, mE) {
+         this.mark("ahead" === EE ? "phase_ahead_answered" : "phase_own_answered", mE.at);
+         const XE = "ahead" === EE ? "phase_ahead_arrived" : "phase_own_arrived";
+ ... (105 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/219.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/219.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/219.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/219.js#L2)

```diff
- export const ids = [219];
+ export const ids = [218, 219];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L4-L13` → after: `L4-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L4-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/219.js#L4-L50) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/219.js#L4-L13)

```diff
-   12094: (ee, Pe) => {
-     var Ne = "youtube",
-       Me = [61802],
-       qe = "f167",
-       ye = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     Pe.c = {
-       prefix: "fab",
-       iconName: Ne,
-       icon: [576, 512, Me, qe, ye]
-     }, Pe.g = Pe.c
+   12890: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => pE,
+       f: () => UE
+     });
+     var uE = XE(937),
+       OE = XE(2273);
+     class pE {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(EE) || this.marks.set(EE, mE)
+       }
+       markAnswer(EE, mE) {
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L15-L24` → after: `L52-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/219.js#L52-L88) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/219.js#L15-L24)

```diff
-   41225: (ee, Pe) => {
-     var Ne = "anchor",
-       Me = [9875],
-       qe = "f13d",
-       ye = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     Pe.d = {
-       prefix: "fas",
-       iconName: Ne,
-       icon: [576, 512, Me, qe, ye]
-     }, Pe.g = Pe.d
+   12901: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => qE,
+       h: () => pE,
+       i: () => UE,
+       k: () => lE,
+       m: () => DE
+     });
+     let uE = null,
+       OE = 0;
+ 
+     function pE(EE, mE) {
+       return `${mE}\n${null!==EE&&void 0!==EE?EE:""}`
+     }
+ 
+     function lE(EE) {
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L26-L38` → after: `L90-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L90-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/219.js#L90-L164) · [Before (L26-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/219.js#L26-L38)

```diff
-   10578: (ee, Pe) => {
-     Object.defineProperty(Pe, "__esModule", {
-       value: !0
-     });
-     var Ne = "bolt",
-       Me = [9889, "zap"],
-       qe = "f0e7",
-       ye = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     Pe.definition = {
-       prefix: "fas",
-       iconName: Ne,
-       icon: [448, 512, Me, qe, ye]
-     }, Pe.faBolt = Pe.definition, Pe.prefix = "fas", Pe.iconName = Ne, Pe.width = 448, Pe.height = 512, Pe.ligatures = Me, Pe.unicode = qe, Pe.svgPathData = ye, Pe.aliases = Me
+   12882: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       importClientLoad: () => LE,
+       loadWasmPlay: () => JE,
+       loadWasmPlayAhead: () => TE,
+       loadWasmPreviews: () => yE
+     });
+     var uE = XE(6181),
+       OE = XE(3233),
+       pE = XE(2996),
+       lE = XE(7222),
+       UE = XE(5207),
+       DE = XE(7263),
+       qE = XE(12890),
+       CE = XE(5976),
+       IE = XE(33);
+ ... (59 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L40-L49` → after: `L166-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L166-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/219.js#L166-L198) · [Before (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/219.js#L40-L49)

```diff
-   10673: (ee, Pe) => {
-     var Ne = "circle",
-       Me = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       qe = "f111",
-       ye = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     Pe.d = {
-       prefix: "fas",
-       iconName: Ne,
-       icon: [512, 512, Me, qe, ye]
-     }, Pe.h = Pe.d
+   12892: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => qE,
+       e: () => CE
+     });
+     var uE = XE(739),
+       OE = XE(2433),
+       pE = XE(6308),
+       lE = XE(6720),
+       UE = XE(2387);
+     const DE = new WeakSet;
+ 
+     function qE(EE) {
+       return !0 !== EE.zu && !(0, UE.b)(EE.error)
+     }
+ 
+ ... (17 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L51-L281` → after: `L200-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L200-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/219.js#L200-L299) · [Before (L51-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/219.js#L51-L281)

```diff
-   41232: (ee, Pe) => {
-     var Ne = "cloud",
-       Me = [9729],
-       qe = "f0c2",
-       ye = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     Pe.d = {
-       prefix: "fas",
-       iconName: Ne,
-       icon: [576, 512, Me, qe, ye]
-     }, Pe.e = Pe.d
-   },
-   41238: (ee, Pe) => {
-     var Ne = "club",
-       Me = [9827],
-       qe = "f327",
-       ye = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (215 more removed lines; see GitHub link above)
+   12910: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => cE,
+       e: () => DE,
+       f: () => qE,
+       g: () => IE,
+       k: () => LE
+     });
+     var uE = XE(739),
+       OE = XE(1575),
+       pE = XE(2429);
+     const lE = 5e3;
+ 
+     function UE(EE) {
+       return EE.code !== uE.o.REQUEST_TO_MATCHMAKING || !0 === EE.debugResult.zu ? null : void 0 !== EE.debugResult.error ? (0, pE.b)(EE.debugResult.error) ? "unreachable" : null : EE.message === uE.r || EE.message === uE.n ? "noServer" : null
+     }
+ ... (84 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/220.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/220.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557)

#### 1. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4-L938` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/220.js#L4-L6) · [Before (L4-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/220.js#L4-L938)

```diff
-   12787: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => He,
-       h: () => he,
-       l: () => ue,
-       o: () => me,
-       r: () => Le,
-       s: () => Re
-     });
-     Ne(64);
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(792),
-       Ye = Ne(3309),
-       te = Ne(1535),
-       le = Ne(4996),
- ... (919 more removed lines; see GitHub link above)
+   12928: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       pageBody: () => uE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L941-L1349` → after: `L9-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L9-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/220.js#L9-L43) · [Before (L941-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/220.js#L941-L1349)

```diff
-         min: .1,
-         max: .3
-       },
-       qe = 1e3,
-       ye = 100;
-     class Ye {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
-       }
-       observe(ee, Pe) {
-         const Ne = null === this.lastMs ? 0 : Math.min(Math.max(0, Pe - this.lastMs), ye);
-         this.lastMs = Pe;
-         const Ye = Math.hypot(ee.x, ee.y);
-         if (Ye >= Me.max) return this.anchor = null, void(this.returning = !0);
-         Ye >= Me.min || (this.returning = !1);
-         const te = this.anchor;
- ... (393 more removed lines; see GitHub link above)
+       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
+       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
+       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
+       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
+       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
+       faq: [{
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
+       }, {
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
+       }, {
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
+       }, {
+         question: "What do the Bedwars generators do?",
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/221.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/221.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L4-L201` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/221.js#L4-L6) · [Before (L4-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/221.js#L4-L201)

```diff
-   41984: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ue,
-       f: () => Xe,
-       h: () => Le,
-       l: () => Ve,
-       p: () => Re,
-       q: () => de,
-       r: () => He
-     });
-     var Me = Ne(38885),
-       qe = Ne(4286),
-       ye = Ne(4295),
-       Ye = Ne(12690),
-       te = Ne(1966),
-       le = Ne(6700),
- ... (182 more removed lines; see GitHub link above)
+   12936: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       pageBody: () => uE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L204-L218` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/221.js#L9-L32) · [Before (L204-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/221.js#L204-L218)

```diff
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       qe = 12,
-       ye = {
-         x0: 0,
-         y0: 0,
-         x1: 1,
-         y1: 1
-       },
-       Ye = .45;
- 
-     function te(ee, Pe, Ne) {
-       return Math.min(Ne, Math.max(Pe, ee))
+       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
+       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
+       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
+       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skywars"],
+       faq: [{
+         question: "What is Bloxd Lucky Bedwars?",
+         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
+       }, {
+         question: "How do you play Lucky Bedwars?",
+         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
+       }, {
+         question: "How is Lucky Bedwars different from normal Bedwars?",
+         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
+       }, {
+         question: "What are Clovers in Lucky Bedwars?",
+ ... (8 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/222.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/222.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/222.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/222.js#L4-L12)

```diff
-   41984: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ue,
-       f: () => Xe,
-       h: () => Le,
-       l: () => Ve,
-       p: () => Re,
-       q: () => de,
-       r: () => He
+   12944: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       pageBody: () => uE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L195-L430` → after: `L9-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/222.js#L9-L38) · [Before (L195-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/222.js#L195-L430)

```diff
-       top: null,
-       bottom: null,
-       belowToasts: null
-     };
- 
-     function Ke(ee) {
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
-         Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [te, se] = (0, Me.useState)(je), Qe = (0, Me.useRef)(null);
-       return (0, Me.useLayoutEffect)((() => {
-         if (!ee) return;
-         const Me = new ResizeObserver((() => {
-           Se()
-         }));
-         Me.observe(ee), Pe && Pe !== ee && Me.observe(Pe);
- ... (220 more removed lines; see GitHub link above)
+       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
+       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
+       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
+       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
+       faq: [{
+         question: "What is Bloxd Skywars?",
+         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
+       }, {
+         question: "How do you win in Skywars?",
+         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
+       }, {
+         question: "Can I play Skywars in my browser?",
+         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
+       }, {
+         question: "What are the best Skywars kits?",
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/223.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/223.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/223.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/223.js#L4-L12)

```diff
-   41984: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ue,
-       f: () => Xe,
-       h: () => Le,
-       l: () => Ve,
-       p: () => Re,
-       q: () => de,
-       r: () => He
+   12950: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       pageBody: () => uE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L14-L251` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/223.js#L8-L35) · [Before (L14-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/223.js#L14-L251)

```diff
-     var Me = Ne(38885),
-       qe = Ne(4286),
-       ye = Ne(4295),
-       Ye = Ne(12690),
-       te = Ne(1966),
-       le = Ne(6700),
-       se = Ne(64),
-       Qe = Ne(80),
-       xe = Ne(1411);
- 
-     function Re() {
-       var ee;
-       return (0, te.k)(qe.d, (0, qe.A)()), (0, xe.jsx)(xe.Fragment, {
-         children: null === (ee = (0, qe.A)()) || void 0 === ee ? void 0 : ee.content
-       })
-     }
- ... (222 more removed lines; see GitHub link above)
+     const uE = {
+       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
+       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
+       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
+       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
+       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
+       faq: [{
+         question: "What is Lucky Towers?",
+         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
+       }, {
+         question: "How do you win in Bloxd Lucky Towers?",
+         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
+       }, {
+         question: "How often do you get items in Lucky Towers?",
+         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
+       }, {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/224.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/224.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/224.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/224.js#L4-L12)

```diff
-   41984: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ue,
-       f: () => Xe,
-       h: () => Le,
-       l: () => Ve,
-       p: () => Re,
-       q: () => de,
-       r: () => He
+   12957: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       pageBody: () => uE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L176-L715` → after: `L9-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/224.js#L9-L35) · [Before (L176-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/224.js#L176-L715)

```diff
-       top: null,
-       bottom: null,
-       belowToasts: null
-     };
- 
-     function Ke(ee) {
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
-         Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [te, se] = (0, Me.useState)(je), Qe = (0, Me.useRef)(null);
-       return (0, Me.useLayoutEffect)((() => {
-         if (!ee) return;
-         const Me = new ResizeObserver((() => {
-           Se()
-         }));
-         Me.observe(ee), Pe && Pe !== ee && Me.observe(Pe);
- ... (524 more removed lines; see GitHub link above)
+       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
+       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
+       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
+       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
+       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
+       faq: [{
+         question: "What is Lucky Blocks Battlegrounds?",
+         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
+       }, {
+         question: "How do you win Lucky Blocks Battlegrounds?",
+         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
+       }, {
+         question: "How do I get Lucky Blocks?",
+         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
+       }, {
+         question: "What is the Ultra Lucky Block?",
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/225.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/225.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/225.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/225.js#L4-L6)

```diff
-   12760: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Ye
+   12964: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       pageBody: () => uE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L8-L22` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/225.js#L8-L38) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/225.js#L8-L22)

```diff
-     var Me = Ne(12764),
-       qe = Ne(755),
-       ye = Ne(846);
- 
-     function Ye(ee) {
-       var Pe, Ne;
-       if ((0, qe.B)(ee)) return !0;
-       const Ye = null !== (Pe = null === (Ne = ye.siteUsedData[ye.siteUsed]) || void 0 === Ne ? void 0 : Ne.adConfig.showRewardedAds) && void 0 !== Pe && Pe;
-       for (const qe in ee) {
-         const Pe = ee[qe];
-         if (null !== Pe && void 0 !== Pe && Pe.items)
-           for (const ee in Pe.items)
-             if ((0, Me.j)(Pe.items[ee], Ye)) return !1
-       }
-       return !0
+     const uE = {
+       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
+       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
+       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
+       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
+       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
+       faq: [{
+         question: "What is Bloxd Survival?",
+         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
+       }, {
+         question: "How do I protect my base in Bloxd Survival?",
+         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
+       }, {
+         question: "Why did my build disappear?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
+       }, {
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/226.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/226.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843)

#### 1. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L4-L39` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/226.js#L4-L6) · [Before (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/226.js#L4-L39)

```diff
-   45531: (ee, Pe, Ne) => {
-     var Me = {
-       "./cape_cow_cream.png": 31875,
-       "./cape_cow_normal.png": 31881,
-       "./cape_creator_level1.png": 31885,
-       "./cape_creator_level2.png": 31889,
-       "./cape_creator_level3.png": 31897,
-       "./cape_gift.png": 31900,
-       "./cape_none.png": 31904,
-       "./cape_pig.png": 31911,
-       "./cape_sheep.png": 31915,
-       "./cape_super.png": 31919,
-       "./cape_super_inverted.png": 31924,
-       "./cape_youtuber.png": 31929
-     };
- 
- ... (20 more removed lines; see GitHub link above)
+   12973: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       pageBody: () => uE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L104-L885` → after: `L9-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L9-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/226.js#L9-L41) · [Before (L104-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/226.js#L104-L885)

```diff
-         hat: {
-           hat_0_0: 132,
-           hat_0_1: 132,
-           hat_0_2: 132,
-           hat_0_3: 132,
-           hat_0_4: 132,
-           hat_0_5: 132,
-           hat_0_6: 132,
-           hat_13_0: 147,
-           hat_13_1: 147,
-           hat_13_2: 147,
-           hat_13_3: 147,
-           hat_13_4: 147,
-           hat_13_5: 147,
-           hat_13_6: 147,
-           hat_14_0: 170,
- ... (766 more removed lines; see GitHub link above)
+       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
+       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
+       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
+       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
+       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
+       faq: [{
+         question: "What is Bloxd Peaceful?",
+         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
+       }, {
+         question: "Can you die in Bloxd Peaceful?",
+         answer: "No. There's no health bar, so mobs and other players can't hurt you."
+       }, {
+         question: "Is there PvP in Bloxd Peaceful?",
+         answer: "There isn't. Players can't attack each other in Peaceful."
+       }, {
+         question: "Are there mobs in Bloxd Peaceful?",
+ ... (17 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/227.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/227.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L4-L457` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/227.js#L4-L6) · [Before (L4-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/227.js#L4-L457)

```diff
-   38853: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => He
-     });
-     Ne(38858);
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(64),
-       Ye = Ne(38851);
- 
-     function te(ee, Pe) {
-       return Math.max(1, Math.round(ee * Pe))
-     }
- 
-     function le(ee, Pe) {
-       const Ne = Pe * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
- ... (438 more removed lines; see GitHub link above)
+   12979: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       pageBody: () => uE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L460-L547` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/227.js#L9-L32) · [Before (L460-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/227.js#L460-L547)

```diff
-         opacity: {
-           min: 5,
-           max: 100,
-           step: 1
-         },
-         outline: {
-           min: 0,
-           max: 4,
-           step: .1
-         },
-         size: {
-           min: 25,
-           max: 400,
-           step: 5
-         },
-         lineLength: {
- ... (72 more removed lines; see GitHub link above)
+       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
+       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
+       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
+       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
+       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
+       faq: [{
+         question: "What is Bloxd Day and Night Survival?",
+         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
+       }, {
+         question: "How do I stop monsters spawning near my base in Bloxd?",
+         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
+       }, {
+         question: "How do I skip the night in Day & Night Survival?",
+         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
+       }, {
+         question: "What happens to monsters when the sun comes up?",
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L549-L697` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/227.js#L34) · [Before (L549-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/227.js#L549-L697)

```diff
- 
-     function Ye(ee, Pe, Ne) {
-       const Me = "number" === typeof Ne ? ye(Pe, Ne) : Ne;
-       return {
-         ...ee,
-         [Pe]: Me
-       }
-     }
- 
-     function te(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       return Object.keys(qe).every((Me => Ne.includes(Me) || ee[Me] === Pe[Me]))
-     }
- 
-     function le(ee) {
-       return te(ee, qe)
- ... (133 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/228.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/228.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/228.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/228.js#L4)

```diff
-   12967: (ee, Pe, Ne) => {
+   12988: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L6-L708` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/228.js#L6) · [Before (L6-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/228.js#L6-L708)

```diff
-       default: () => UP
-     });
-     var Me = Ne(2034),
-       qe = Ne(23),
-       ye = Ne(7308),
-       Ye = Ne(64),
-       te = Ne(1966);
-     var le = Ne(2640),
-       se = Ne(2028),
-       Qe = Ne(1834),
-       xe = Ne(1535),
-       Re = Ne(12975),
-       Le = Ne(12978),
-       me = Ne(12983),
-       he = Ne(3112),
-       ue = Ne(742),
- ... (687 more removed lines; see GitHub link above)
+       pageBody: () => uE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L711-L1029` → after: `L9-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/228.js#L9-L35) · [Before (L711-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/228.js#L711-L1029)

```diff
-       reason: "matchNotKept"
-     };
-     const qe = "replays/m/",
-       ye = "A-Za-z0-9_",
-       Ye = new RegExp(`^${qe.replace(/\//g,"\\/")}\\d{8}\\/[${ye}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var te = Ne(742),
-       le = Ne(2006),
-       se = Ne(114),
-       Qe = Ne(1464),
-       xe = Ne(12995);
- 
-     function Re() {
-       const ee = se.currentUrl.getSearchParam(se.MATCH_REPLAY_PARAM);
-       return null === ee ? null : (se.currentUrl.removeSearchParam(se.MATCH_REPLAY_PARAM), function(ee) {
-         return "string" === typeof ee && Ye.test(ee)
-       }(ee) ? ee : null)
- ... (303 more removed lines; see GitHub link above)
+       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
+       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
+       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
+       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
+       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
+       faq: [{
+         question: "What is Bloxd Survival with Guns?",
+         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
+       }, {
+         question: "How do you make a gun in Bloxd Survival with Guns?",
+         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
+       }, {
+         question: "How many guns are there in Survival with Guns?",
+         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
+       }, {
+         question: "Do mobs carry guns in Bloxd?",
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/229.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/229.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/229.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/229.js#L4-L7)

```diff
-   13010: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ye,
-       d: () => te
+   12990: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       pageBody: () => uE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L9-L125` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/229.js#L8-L35) · [Before (L9-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/229.js#L9-L125)

```diff
-     var Me = Ne(916),
-       qe = Ne(2293);
-     class ye {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(ee) || this.marks.set(ee, Pe)
-       }
-       markAnswer(ee, Pe) {
-         this.mark("ahead" === ee ? "phase_ahead_answered" : "phase_own_answered", Pe.at);
-         const Ne = "ahead" === ee ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === Pe.askedAt || this.asks.has(Ne) || this.asks.set(Ne, {
-           sentAtMs: Pe.askedAt,
-           readAtMs: Pe.at
- ... (101 more removed lines; see GitHub link above)
+     const uE = {
+       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
+       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
+       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
+       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
+       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
+       faq: [{
+         question: "What is Bloxd Creative?",
+         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
+       }, {
+         question: "Can you fly in Bloxd Creative?",
+         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
+       }, {
+         question: "What is Superflat in Bloxd?",
+         answer: "A Creative world made of endless flat grass. It gives you a clean canvas for your biggest projects."
+       }, {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/230.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/230.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341)

#### 1. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/230.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/230.js#L2)

```diff
- export const ids = [229, 230];
+ export const ids = [230];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/230.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/230.js#L4-L7)

```diff
-   13010: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => ye,
-       d: () => te
+   12999: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       pageBody: () => uE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L9-L298` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/230.js#L8-L32) · [Before (L9-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/230.js#L9-L298)

```diff
-     var Me = Ne(916),
-       qe = Ne(2293);
-     class ye {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(ee) || this.marks.set(ee, Pe)
-       }
-       markAnswer(ee, Pe) {
-         this.mark("ahead" === ee ? "phase_ahead_answered" : "phase_own_answered", Pe.at);
-         const Ne = "ahead" === ee ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === Pe.askedAt || this.asks.has(Ne) || this.asks.set(Ne, {
-           sentAtMs: Pe.askedAt,
-           readAtMs: Pe.at
- ... (274 more removed lines; see GitHub link above)
+     const uE = {
+       whatIs: ["Your own little slice of the world to shape, share and show off. Bloxd Plots gives every player their own plot in a shared creative world. Each plot starts out completely blank, so you can build whatever you like with whoever you like. It's different from the open … [truncated]
+       howToPlay: ["Join Plots and claim a plot. Each one is a 91\xd791 block build area, with 5-block-wide roads between the plots. There's no height limit, so build as tall as you dare. You're in creative mode, which means no health to worry about and nothing stopping you from b … [truncated]
+       features: ["Your Own 91\xd791 Plot to Build On", "Own Up to 5 Plots", "No Height Limit", "Add Friends to Build Together", "Teleport to Any Plot with Coordinates", "Plots Saved Forever Once You've Built Enough", "Spawn Mobs on Your Own Plot"],
+       tips: ["Get to 500 changed blocks quickly, because unsaved plots can be reset", "Add Player to Plot lets a friend build with you", "If you don't want someone editing anymore, use Remove Player from Plot", "Starting something new? Get New Plot gives you a fresh one without l … [truncated]
+       similarGames: ["classic_creative", "greenville", "classic", "parkourPlace"],
+       faq: [{
+         question: "What is Bloxd Plots?",
+         answer: "A building mode where you get your own 91\xd791 plot and can build anything you like in creative mode."
+       }, {
+         question: "How do I save my plot in Bloxd Plots?",
+         answer: "Change at least 500 blocks on it. From then on your plot is saved permanently. Plots that haven't been saved yet can be reset."
+       }, {
+         question: "How do I build with friends in Bloxd Plots?",
+         answer: "Use Add Player to Plot to give a friend access. They can find it with Go To Shared Plot, and you can remove them whenever you want."
+       }, {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/231.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/231.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/231.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/231.js#L4)

```diff
-   13038: (ee, Pe, Ne) => {
+   13003: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/231.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/231.js#L9-L13)

```diff
-       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
-       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
-       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
-       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
-       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
+       whatIs: ["It all starts on one tiny island floating high in the sky. In Bloxd Skyblock, that little island becomes a full RPG. You'll level up skills, take on quests, beat dungeon bosses and trade at the auction house, and bit by bit your island turns into something special … [truncated]
+       howToPlay: ["Your first quest is an easy one. Gather logs on your island, craft a bridge and cross to the portal to get to the Hub. That's where everyone hangs out. Up Dog the auctioneer runs the Open Market, so you can buy and sell items with other players there. The Banke … [truncated]
+       features: ["Your Own Private Sky Island to Grow and Decorate", "5 Skills to Level Up: Foraging, Combat, Mining, Farming and Fishing", "Quests That Give You an Axe, Sword, Pickaxe, Hoe and Fishing Rod", "Explore the Hub, Manor Farm, Cragrock Mines and the Dungeons", "Timed D … [truncated]
+       tips: ["Do the skill starter quests early. The tools they give you make everything faster", "Level up Combat before you go into the Dungeons, since every level adds extra damage", "Start each dungeon on Easy and work your way up to Insane", "You can only trade in the Hub, s … [truncated]
+       similarGames: ["classic_survival", "oneBlock", "skyIslands", "survivalFactory"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/231.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/231.js#L15-L16)

```diff
-         question: "What is Bedwars?",
-         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
+         question: "What is Bloxd Skyblock?",
+         answer: "It's a Skyblock RPG. You grow your own private sky island, level up skills, do quests, trade at the auction house and fight dungeon bosses."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/231.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/231.js#L18-L19)

```diff
-         question: "How do you win Bedwars?",
-         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
+         question: "How do you play Bloxd Skyblock?",
+         answer: "Gather some logs, craft a bridge and cross to the portal to reach the Hub. After that, follow the quests, level your skills and go exploring in Manor Farm, Cragrock Mines and the Dungeons."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/231.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/231.js#L21-L22)

```diff
-         question: "What happens after your bed is destroyed?",
-         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
+         question: "What skills are in Bloxd Skyblock?",
+         answer: "Five of them: Foraging, Combat, Mining, Farming and Fishing. You level each one just by doing it, so breaking ores levels Mining and catching fish levels Fishing."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/231.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/231.js#L24-L25)

```diff
-         question: "What do the Bedwars generators do?",
-         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
+         question: "What are the Dungeons in Bloxd Skyblock?",
+         answer: "Timed challenges like the Crumbling Crypt and the Frozen Hollow. You fight through the rooms and then face a boss, such as the Gravewarden or the Frostbound Knight. You can play each dungeon on Easy, Medium, Hard or Insane, and your best times are saved."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/231.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/231.js#L27-L28)

```diff
-         question: "What modes can I play in Bloxd Bedwars?",
-         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
+         question: "How do I trade in Bloxd Skyblock?",
+         answer: "Find Up Dog the auctioneer in the Hub and open the Open Market. That's where you buy and sell items with other players, and it only works in the Hub."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/231.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/231.js#L30-L31)

```diff
-         question: "What are match modifiers?",
-         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
+         question: "Can I visit other players' islands?",
+         answer: "You can. Type /visit and a player's name, as long as they're in the same game and their island is open. Owners pick who's allowed in, and /home brings you back to your own island."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/231.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/231.js#L33-L34)

```diff
-         question: "Can I attack my teammates?",
-         answer: "No, you can't attack players on your own team."
+         question: "What happened at Cragrock Mines?",
+         answer: "A huge meteor crashed into it, and the dwarves who live there need your help. Take the portal from the Hub, explore the mines and dig for ores."
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L36-L40` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/231.js#L36-L37) · [Before (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/231.js#L36-L40)

```diff
-         question: "How many Bedwars maps are there?",
-         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
-       }, {
-         question: "What's the difference between Bedwars and Lucky Bedwars?",
-         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
+         question: "Does my island save between sessions?",
+         answer: "Yep. Your island, skills, Gold Coins, quests and dungeon progress all save. Log in to an account so nothing gets lost if your browser data is cleared."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/232.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/232.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/232.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/232.js#L4)

```diff
-   13046: (ee, Pe, Ne) => {
+   13010: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/232.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/232.js#L9-L13)

```diff
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
+       whatIs: ["One block, floating in the sky, with a nametag that says \"I'm your One Block, break me!\" That's how every Bloxd One Block island starts. Break it and it comes straight back as something new, so you keep getting blocks, items and chests. Survive up there, unlock  … [truncated]
+       howToPlay: ["Break your One Block. Then break it again. And again. The more blocks you mine, the more phases you unlock, from the Forest and Plains right up to the Moon and beyond. Each phase changes what your block turns into, so there's always something new popping up. On … [truncated]
+       features: ["19 Phases to Unlock, from Forest to the Abyss", "Super Mining, Super Digging and Mega Chop Skills", "One Village Hub with Shops, a Bank and Treasure Chests", "Daily and Weekly Quests", "Painter's, Monster Hunter's and Farmer's Guilds", "Chat Events like Trivia,  … [truncated]
+       tips: ["Open every chest you find. That's where your Gold Coins come from.", "Put your coins in the bank, where your balance stays safe forever.", "Save 1,000, 50,000 or 1,000,000 coins in the bank to unlock gold portal skins.", "Level up your skills, then right click to us … [truncated]
+       similarGames: ["skyblock", "skyIslands", "classic_survival"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/232.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/232.js#L15-L16)

```diff
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
+         question: "What is Bloxd One Block?",
+         answer: "A sky challenge where you start on a single floating block. Break it to get new blocks, items and chests, unlock phases and grow your island into an empire."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/232.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/232.js#L18-L19)

```diff
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
+         question: "Is Bloxd One Block a skyblock game?",
+         answer: "Sort of. You start with one block in the sky and build everything from there. Bloxd Skyblock is a different mode, though: that one's an RPG with skills, quests and dungeons, while One Block is all about breaking your block to unlock 19 phases."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/232.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/232.js#L21-L22)

```diff
-         question: "How is Lucky Bedwars different from normal Bedwars?",
-         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
+         question: "How many phases are in Bloxd One Block?",
+         answer: "19, from Forest and Plains through Ocean, Desert and Dungeon to the Moon, the Canyon and the Abyss. Mine enough blocks to unlock each one. When you've got them all, you can change phase."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/232.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/232.js#L24-L25)

```diff
-         question: "What are Clovers in Lucky Bedwars?",
-         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
+         question: "How do I get to the Hub in One Block?",
+         answer: "Grab 3 Gold Coins from chests, bridge over to the portal island nearby and walk into your portal. Type /home to come back."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/232.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/232.js#L27-L28)

```diff
-         question: "What's inside Evil Lucky Blocks?",
-         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
+         question: "Where do One Block coins come from?",
+         answer: "Chests from your One Block and the Hub treasure chests, daily and weekly quests, or watching an ad for coins."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L30-L31` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/232.js#L30-L34) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/232.js#L30-L31)

```diff
-         question: "What are the Lucky Bedwars events?",
-         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
+         question: "How do I open my portal in One Block?",
+         answer: "Type /open in chat. You can also add visitors in your island access settings, even if your portal is closed."
+       }, {
+         question: "Can I have more than one island?",
+         answer: "Yes. The Island Manager lets you create new islands, rename them, load another save or delete one, up to a maximum number of islands."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/233.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/233.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925)

#### 1. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/233.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/233.js#L4)

```diff
-   13048: (ee, Pe, Ne) => {
+   13014: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/233.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/233.js#L9-L13)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
+       whatIs: ["Claim an island, grab the loot and fight for every diamond you can get. Bloxd Sky Islands is a scored PvP match across floating islands, where you explore, mine resources and battle for diamonds and glory. Each phase brings better loot, and whoever has the highest … [truncated]
+       howToPlay: ["Place your Protector on an island to claim it. Other players can't change blocks or open chests there, and you'll always respawn on it. You only get one island at a time, but you can release it and claim another later. Then off you go to explore, mine and grab  … [truncated]
+       features: ["Solo, Teams, Blitz and PvE Modes", "Claim Your Own Island with a Protector", "4 Phases: Gather, Arms Race, Escalation and Chaos", "Bows, Explosives, Guns, Rockets and Diamond Gear", "Loot Drops, Diamond Surges and Diamond Bounties", "Quests, Perks and Buried Tre … [truncated]
+       tips: ["Claim an island early so you've got a safe base to respawn on", "Grab tools and resources during Gather, before the big fights kick off", "Hang on to your diamonds. They count towards your score", "Watch the loot timer and get to new drops first", "Don't camp on the … [truncated]
+       similarGames: ["skywars", "bedwars", "skyblock", "oneBlock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/233.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/233.js#L15-L16)

```diff
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
+         question: "What is Bloxd Sky Islands?",
+         answer: "A round-based PvP mode. You claim a floating island, gear up through four phases and battle other players for the top score."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/233.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/233.js#L18-L19)

```diff
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
+         question: "How is the winner decided in Bloxd Sky Islands?",
+         answer: "Whoever has the highest score when time runs out. Score is your kills plus the diamonds you're holding, and in Teams the highest-scoring team takes it."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/233.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/233.js#L21-L22)

```diff
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
+         question: "How do I claim an island in Sky Islands?",
+         answer: "Put your Protector down on an island. Nobody else can change its blocks or open its chests, and you'll always respawn there."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/233.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/233.js#L24-L25)

```diff
-         question: "What are the best Skywars kits?",
-         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
+         question: "Which modes does Sky Islands have?",
+         answer: "Solo, Teams, Blitz (a faster match) and PvE. In PvE your score comes from mob kills instead of player kills, so you claim an island and go after mobs."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/233.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/233.js#L27-L28)

```diff
-         question: "What do perks do in Bloxd Skywars?",
-         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
+         question: "Where do you find diamonds in Sky Islands?",
+         answer: "Mine them, grab them from loot drops and Diamond Surges, or win fights for them. Players drop some of their diamonds when they're knocked out."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L30-L37` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/233.js#L30-L31) · [Before (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/233.js#L30-L37)

```diff
-         question: "How do I get Gold in Skywars?",
-         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
-       }, {
-         question: "How many players fit in one Skywars match?",
-         answer: "Up to 12 players fight it out in each free-for-all match."
-       }, {
-         question: "What does the compass do in Skywars?",
-         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
+         question: "What is a diamond bounty?",
+         answer: "If you're one of the top three scorers and you stay on the diamond island too long, you get a bounty and hunters can see you. Move to another island to get rid of it."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/234.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/234.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89)

#### 1. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/234.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/234.js#L4)

```diff
-   13057: (ee, Pe, Ne) => {
+   13021: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/234.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/234.js#L9-L13)

```diff
-       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
-       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
-       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
-       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
-       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
+       whatIs: ["The world is ending, and the only way out is up. Bloxd Build a Factory is the original factory mode on Bloxd. You automate a factory, build a rocket and launch it to escape before time runs out. It's a race against everyone else in your world, the fastest launches … [truncated]
+       howToPlay: ["Place your first Chest (or bed) and you'll get an Auto Miner and, in public lobbies, a Protector. Craft some Pipes and hook the Auto Miner up to the Chest. Open the Auto Miner, put some Coal in to fuel it, and now it mines for you.", "Next up, craft an Extracto … [truncated]
+       features: ["Factory Automation with a Rocket Race at the End", "Auto Miners, Auto Crafters and Auto Harvesters", "Pipes, Extractor, Splitter, Filter and Merger Pipes", "Solar Panels and Wire for Power", "Leaderboard for Best Launch Time and Rocket Stage", "Fresh World Every … [truncated]
+       tips: ["Follow the tutorial and you'll have your first Auto Miner running in no time", "Keep your Auto Miners topped up with Coal so they never stop", "Use Extractor Pipes to feed Chests into your Auto Crafters", "Filter and Splitter Pipes sort items into the right machines … [truncated]
+       similarGames: ["buildAFactory2", "skyblock", "oneBlock", "classic_survival"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/234.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/234.js#L15-L16)

```diff
-         question: "What is Lucky Towers?",
-         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
+         question: "What is Bloxd Build a Factory?",
+         answer: "A factory automation race. You automate your factory, build a rocket and try to escape the dying world as fast as you can."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/234.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/234.js#L18-L19)

```diff
-         question: "How do you win in Bloxd Lucky Towers?",
-         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
+         question: "How do you build a rocket in Bloxd Build a Factory?",
+         answer: "Place your Rocket Ship from your inventory, then feed it resources from your factory to upgrade it stage by stage. Once it's finished, launch it to beat the game."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/234.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/234.js#L21-L22)

```diff
-         question: "How often do you get items in Lucky Towers?",
-         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
+         question: "What's the goal in Build a Factory?",
+         answer: "Launch a rocket and escape the dying world. Your final time gets saved, and the quickest launches end up on the leaderboard."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/234.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/234.js#L24-L25)

```diff
-         question: "What items can you get in Lucky Towers?",
-         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
+         question: "How often does the Build a Factory world reset?",
+         answer: "Every 6 hours. After you launch, you can jump into another lobby and play again, or hang around until your world resets."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/234.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/234.js#L27-L28)

```diff
-         question: "Which random events can happen in Lucky Towers?",
-         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
+         question: "What is the Persistent world in Build a Factory?",
+         answer: "It's a Build a Factory world that never resets. You can build up to 5 Auto Miners, 5 Auto Crafters and 5 Auto Harvesters per chunk, and you launch rockets to climb the leaderboard and reach the Moon."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/234.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/234.js#L30-L31)

```diff
-         question: "Which maps are in Lucky Towers?",
-         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
+         question: "How do you get to the Moon in Build a Factory?",
+         answer: "In the Persistent world, launch a rocket. You'll land on the Moon, where you can mine Lunite. No rocket to get back? Open the shop to return home."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L33-L34` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/234.js#L33-L37) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/234.js#L33-L34)

```diff
-         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
-         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
+         question: "What does Lunite do?",
+         answer: "You use it to craft Lunite Auto Miners, Auto Crafters and Auto Harvesters. They run 1.5\xd7 faster, and the Lunite Auto Crafter and Auto Harvester can sometimes give you extra items."
+       }, {
+         question: "What's the difference between Build a Factory and Build a Factory 2?",
+         answer: "Build a Factory is a race to launch a rocket in a shared world that resets. In Build a Factory 2 you get your own floating factory island that you grow at your own pace."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/235.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/235.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248)

#### 1. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/235.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/235.js#L4)

```diff
-   13066: (ee, Pe, Ne) => {
+   13030: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/235.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/235.js#L9-L13)

```diff
-       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
-       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
-       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
-       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
-       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
+       whatIs: ["Build machines on your own floating island and watch them work! That's Bloxd Build a Factory 2 in one line. You mine ore, link your machines up with conveyor belts and turn a couple of drills into a massive, fully automated factory. Never played a factory game bef … [truncated]
+       howToPlay: ["Use your Workbench to make a Machine Bench. Build a Burner Drill, stick it on an ore Deposit and give it fuel, and it starts mining by itself. Belt the ore into a Crusher to turn it into Grit (that's crushed ore), then into a Smelter to make bars. From there yo … [truncated]
+       features: ["Your Own Floating Factory Island", "Conveyor Belts, Fast Belts, Splitters, Sorting Gates, Belt Lifts and Tunnels", "Drills, Crushers, Smelters, Presses, Wire Mills, Assemblers and More", "Tier Up Your Core to Unlock New Machines, Then Build the Star Spire", "Pow … [truncated]
+       tips: ["Use Deposit Seeds to grow Deposits that never run out", "Crush ore into Grit before you smelt it and you'll get twice the bars", "Teach a Sorting Gate an item and it'll send that item down its own belt", "A Power Coupler makes Crushers, Smelters and Alloy Kilns twic … [truncated]
+       similarGames: ["survivalFactory", "skyblock", "oneBlock", "classic_survival"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/235.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/235.js#L15-L16)

```diff
-         question: "What is Lucky Blocks Battlegrounds?",
-         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
+         question: "What is Build a Factory 2 on Bloxd?",
+         answer: "An idle factory builder. You build machines on your own floating island, connect them with conveyor belts and let them make everything for you."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/235.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/235.js#L18-L19)

```diff
-         question: "How do you win Lucky Blocks Battlegrounds?",
-         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
+         question: "Is Build a Factory 2 an idle factory game?",
+         answer: "Partly. Once it's set up, your factory runs by itself while you explore the Wilds or plan your next build. It pauses while you're offline and carries on where it stopped when you come back."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/235.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/235.js#L21-L22)

```diff
-         question: "How do I get Lucky Blocks?",
-         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
+         question: "How do I unlock new machines in Build a Factory 2?",
+         answer: "Tier up your Core by giving it the parts it asks for, like Motors and, later on, Logic Boards. Every new tier unlocks more machines and items."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/235.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/235.js#L24-L25)

```diff
-         question: "What is the Ultra Lucky Block?",
-         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
+         question: "What's the best way to power my factory?",
+         answer: "You've got a few options. Burn Coal or Charcoal in a Generator, build Solar Panels (they keep running at night at half power), or run Volt Engines on Voltite Cells for loads of power. Add Charge Vaults to store more."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/235.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/235.js#L27-L28)

```diff
-         question: "What's inside Bloxd lucky blocks?",
-         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
+         question: "What are the Wilds?",
+         answer: "The land below your island. Drop down to mine rare ore, loot ruin chests for Salvage, explore the Old Works and break fallen comets for Comet Cores."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L30-L34` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/235.js#L30-L31) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/235.js#L30-L34)

```diff
-         question: "Can other players attack me in my base?",
-         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
-       }, {
-         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
-         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
+         question: "Can friends help build my factory?",
+         answer: "Definitely. Invite friends to a shared co-op island, or use /visit to have a look around other players' islands."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/236.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/236.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/236.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/236.js#L4)

```diff
-   13074: (ee, Pe, Ne) => {
+   13036: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/236.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/236.js#L9-L13)

```diff
-       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
-       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
-       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
-       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
-       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
+       whatIs: ["Build a home, earn some gold and take life at your own pace. Bloxd Greenville is a chill social sandbox and life sim set in a busy little town. You work jobs around town, buy a car, do up your house and hang out with other players, and there's no rush to do any of … [truncated]
+       howToPlay: ["You start with a free house on your own plot in town. Then pick a job: drill for ore at the Quarry and sell it to Nugget, blast buildings at the Demolition Yard, harvest crops for Tillie at Greenville Farm or chop trees for Timbertooth at the Lumber Mill. At Gr … [truncated]
+       features: ["Unlock and Switch Between Houses on Your Own Plot", "Build Your Own House on an Empty Plot", "5 Jobs to Level Up: Market, Demolition, Mining, Woodcutting and Farming", "Buy Cars at the Dealership and Call Them to You", "Fast Travel to Every Job You've Visited",  … [truncated]
+       tips: ["Rest in your bed when your energy drops. Low energy means lower earnings.", "A better bed means bigger earnings, so upgrade it when you can", "At the Quarry, press F when your backpack's full to go straight back to Nugget", "Golden crops are worth far more than plai … [truncated]
+       similarGames: ["plots", "classic_creative", "fishing", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/236.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/236.js#L15-L16)

```diff
-         question: "What is Bloxd Survival?",
-         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
+         question: "What is Bloxd Greenville?",
+         answer: "A town life sim where you build a home, earn gold from jobs around town and hang out with other players."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/236.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/236.js#L18-L19)

```diff
-         question: "How do I protect my base in Bloxd Survival?",
-         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
+         question: "How do I earn gold in Greenville?",
+         answer: "Work a job: sell ore to Nugget at the Quarry, blast buildings at the Demolition Yard, fill orders for Tillie and Timbertooth, or help out at Greenville Grocers. Keep your energy up as well, because low energy cuts your earnings."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/236.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/236.js#L21-L22)

```diff
-         question: "Why did my build disappear?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
+         question: "Can I build my own house in Greenville?",
+         answer: "Yes! Pick one of the ready-made houses in the shop, or unlock an Empty Plot and build from scratch."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/236.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/236.js#L24-L25)

```diff
-         question: "Is stealing and griefing allowed in Bloxd Survival?",
-         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
+         question: "How do I change my house in Bloxd Greenville?",
+         answer: "Unlock new houses in the Houses section of the shop, then switch to whichever one you like."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/236.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/236.js#L27-L28)

```diff
-         question: "Can I make a private server in Bloxd Survival?",
-         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
+         question: "Can my friends visit my house?",
+         answer: "Sure. Turn on Allow Entry, add friends to your whitelist, or host a party to invite everyone over. You also get to choose who's allowed to edit your home."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L30-L37` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/236.js#L30-L31) · [Before (L30-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/236.js#L30-L37)

```diff
-         question: "What happens if I log out during a fight?",
-         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
-       }, {
-         question: "Will my world still be there tomorrow?",
-         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
-       }, {
-         question: "Which Bloxd survival mode should I play?",
-         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
+         question: "What is the Isle of Grove?",
+         answer: "A hidden island with its own woods and fields, and only the Professor knows the way. Find him, then track down all 7 of his keepsakes for a reward you can't get anywhere else in Greenville."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/237.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/237.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/237.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/237.js#L4)

```diff
-   13078: (ee, Pe, Ne) => {
+   13043: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/237.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/237.js#L9-L13)

```diff
-       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
-       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
-       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
-       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
-       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
+       whatIs: ["A string of unique islands, a mysterious land and 114 fish just waiting to be caught. Bloxd Fishing is a relaxing fishing simulator where you explore, catch fish and slowly uncover the secrets of the islands. Take it at your own pace. It's free, there's nothing to … [truncated]
+       howToPlay: ["Cast your line and wait for a bite. When something bites, a catch minigame kicks in. Some fish need a well-timed click, while others use a progress bar or a gravity bar. Win the minigame and the fish is yours. Every fish has its own weight and rarity, going fro … [truncated]
+       features: ["5 Islands and Lots of Fishing Spots to Explore", "114 Fish Species to Catch", "7 Rarities, from Common to Mythic", "3 Different Catch Minigames", "16 Fishing Rods, from the Rusty Rod to the Mythic Rod", "Boats, plus Luck Potions in Four Strengths", "A Bestiary t … [truncated]
+       tips: ["Sell your early catches and save up for a better rod", "Check the rod shops on each island for new rods", "Some spots don't allow every rod, so check before you cast", "Drink a Luck Potion before you fish if you're after rare catches", "Wait untill a luck event to g … [truncated]
+       similarGames: ["greenville", "skyblock", "oneBlock", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/237.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/237.js#L15-L16)

```diff
-         question: "What is Bloxd Peaceful?",
-         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
+         question: "What is Bloxd Fishing?",
+         answer: "A relaxing fishing game. You explore 5 islands, win catch minigames to reel in fish and fill your Bestiary with rare species."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/237.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/237.js#L18-L19)

```diff
-         question: "Can you die in Bloxd Peaceful?",
-         answer: "No. There's no health bar, so mobs and other players can't hurt you."
+         question: "How many fish are in Bloxd Fishing?",
+         answer: "114 fish species, spread across 5 islands, in 7 rarities from Common to Mythic."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/237.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/237.js#L21-L22)

```diff
-         question: "Is there PvP in Bloxd Peaceful?",
-         answer: "There isn't. Players can't attack each other in Peaceful."
+         question: "How do I catch Mythic fish in Bloxd Fishing?",
+         answer: "Use a better rod, drink a Luck Potion and fish during luck events. Then cross your fingers!"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/237.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/237.js#L24-L25)

```diff
-         question: "Are there mobs in Bloxd Peaceful?",
-         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
+         question: "Where can I get better rods?",
+         answer: "Sell your fish for coins, then buy new rods from the rod shops on the islands."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/237.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/237.js#L27-L28)

```diff
-         question: "What's the difference between Peaceful and Survival in Bloxd?",
-         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
+         question: "How do I travel between islands?",
+         answer: "You start on Sunhaven. Spend coins to unlock Gloomtide, Eldermire, Embertide and Frostfell, and once an island's unlocked, use the shop to travel there."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L30-L40` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/237.js#L30-L31) · [Before (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/237.js#L30-L40)

```diff
-         question: "Is Bloxd Peaceful good for beginners?",
-         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
-       }, {
-         question: "Can I play Bloxd Peaceful with friends?",
-         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
-       }, {
-         question: "How do I keep my builds safe in Peaceful?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
-       }, {
-         question: "How do I save my progress in Bloxd Peaceful?",
-         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
+         question: "What are the catch minigames?",
+         answer: "There are three: a timed click, a progress bar and a gravity bar. Each fish uses one of them."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/238.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/238.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/238.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/238.js#L4)

```diff
-   13081: (ee, Pe, Ne) => {
+   13046: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/238.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/238.js#L9-L13)

```diff
-       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
-       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
-       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
-       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
-       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
+       whatIs: ["Sharp aim and quick feet are what separate top frag from instant respawn. Bloxd Cube Warfare is a fast, free block FPS where the firefights don't stop. You can play Free-For-All, Team Deathmatch or Gun Game, and you'll unlock over 15 guns along the way. If you'd r … [truncated]
+       howToPlay: ["Join a match and vote on the map. In Free-For-All it's every player for themselves. Team Deathmatch puts you on a side, and your team has to outscore the other one. Rounds last 10 minutes. Get taken down and you'll respawn with 8 seconds of invincibility, thoug … [truncated]
+       features: ["Free-For-All, Team Deathmatch and Gun Game", "Over 15 Guns, Including the AK-47, AWP, Deagle, Striker-12 and GPMG", "Killstreak Rewards Across 3 Tiers", "Place Blocks for Cover with Killstreak Rewards", "Match Modifiers: Collect Diamonds and Explosives", "Maps I … [truncated]
+       tips: ["Keep moving. Standing still makes you an easy target", "Go for headshots, especially once you've got the Goodaimer killstreak", "Use those 8 seconds of respawn invincibility to get back into position", "Stay alive to keep your killstreak going, because it resets whe … [truncated]
+       similarGames: ["frontline", "classic_survivalGuns", "infection", "skywars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/238.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/238.js#L15-L16)

```diff
-         question: "What is Bloxd Day and Night Survival?",
-         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
+         question: "What is Cube Warfare?",
+         answer: "A fast block shooter with 10-minute rounds, killstreak rewards and over 15 guns to unlock."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/238.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/238.js#L18-L19)

```diff
-         question: "How do I stop monsters spawning near my base in Bloxd?",
-         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
+         question: "What modes are in Cube Warfare?",
+         answer: "Free-For-All, Team Deathmatch and Gun Game. You'll be in Free-For-All by default."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/238.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/238.js#L21-L22)

```diff
-         question: "How do I skip the night in Day & Night Survival?",
-         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
+         question: "How does team deathmatch work in Cube Warfare?",
+         answer: "Pick Team Deathmatch and work with your team to outscore the other side before the 10-minute round is up."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/238.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/238.js#L24-L25)

```diff
-         question: "What happens to monsters when the sun comes up?",
-         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
+         question: "What is Gun Game in Bloxd Cube Warfare?",
+         answer: "It's a mode with its own queue. Each elimination upgrades your weapon, and a final takedown with the sword wins it."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/238.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/238.js#L27-L28)

```diff
-         question: "How are Days Survived counted?",
-         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
+         question: "How do I unlock new guns in Cube Warfare?",
+         answer: "Through the shop. Once they're unlocked you can take them into Free-For-All or Team Deathmatch, and Gun Game lets you try the lot."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L30-L31` → after: `L30-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/238.js#L30-L43) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/238.js#L30-L31)

```diff
-         question: "Can I change the day and night settings on my own server?",
-         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
+         question: "How many guns are in Cube Warfare?",
+         answer: "Over 15. That includes the AK-47, AWP, M16, MP40, SKAR, Deagle and Striker-12."
+       }, {
+         question: "What are killstreaks in Cube Warfare?",
+         answer: "Rewards for taking down opponents without being eliminated, like Healthup, Hitem, Speedy and Autoblocks. There are 3 tiers, and your streak resets when you go down."
+       }, {
+         question: "What is Collect Diamonds?",
+         answer: "A match modifier for Free-For-All and Team Deathmatch. You need 30 diamonds to win in FFA, or 100 as a team. When someone's taken down they drop all their diamonds, so you can steal theirs. Shoot the diamonds placed around the map and they'll drop too. Those resp … [truncated]
+       }, {
+         question: "What is the Explosives modifier?",
+         answer: "You keep getting explosives all match, and every takedown gives you more."
+       }, {
+         question: "What maps are in Cube Warfare?",
+         answer: "Snowbase, Sienna and Cabins, among others. You get to vote for the next one."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/239.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/239.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034)

#### 1. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/239.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/239.js#L4)

```diff
-   13087: (ee, Pe, Ne) => {
+   13053: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/239.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/239.js#L9-L13)

```diff
-       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
-       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
-       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
-       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
-       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
+       whatIs: ["Capture the points, hold the line, win the fight. Bloxd Frontline is a 12v12 FPS where Red and Blue go head to head in fast domination rounds. It's free to play online and there's nothing to install. Gear up at the Armorer, pick one of 17 kits, jump in a vehicle a … [truncated]
+       howToPlay: ["You'll join Red or Blue and spawn at your base. Head to the Armorer to choose a kit, then get out there and capture the lettered points on the map. Every point you hold earns your team tickets. First team to 100 tickets takes the round. There's a timer as well, … [truncated]
+       features: ["Domination Rounds: Capture Points and Race to 100 Tickets", "17 Unique Kits, Including Combat Medic, Ninja, Juggernaut, Wrecker and Marksman", "Vehicles to Drive into Battle", "Quartermaster Buffs: Fleet Footed, Rapid Deploy, Fast Hands and Sure Grip", "Shielded … [truncated]
+       tips: ["Capture points together and hold them so your tickets keep climbing", "Try a few kits at the Armorer until you find one that fits how you play", "Play Combat Medic to keep your team in the fight", "Buy buffs early. They stop selling in the last minute of a round", " … [truncated]
+       similarGames: ["shooting", "pirates", "bedwars", "skywars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/239.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/239.js#L15-L16)

```diff
-         question: "What is Bloxd Survival with Guns?",
-         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
+         question: "What is Bloxd Frontline?",
+         answer: "A 12v12 team shooter on Bloxd.io. You capture points, pick kits and drive vehicles to win domination rounds."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/239.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/239.js#L18-L19)

```diff
-         question: "How do you make a gun in Bloxd Survival with Guns?",
-         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
+         question: "How does a team win in Bloxd Frontline?",
+         answer: "By holding points to earn tickets. The first team to reach 100 tickets wins the round."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/239.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/239.js#L21-L22)

```diff
-         question: "How many guns are there in Survival with Guns?",
-         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
+         question: "What do kits do in Bloxd Frontline?",
+         answer: "They decide your weapons and abilities. Combat Medic brings strong healing, the Ninja has smoke grenades and the Juggernaut carries a belt-fed GPMG."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/239.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/239.js#L24-L25)

```diff
-         question: "Do mobs carry guns in Bloxd?",
-         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
+         question: "How do I unlock new kits?",
+         answer: "Spend gold on a mystery kit draw. Draw one you already own and you'll get gems instead, which you can use to buy a specific locked kit."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/239.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/239.js#L27-L28)

```diff
-         question: "Can my pets use guns?",
-         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
+         question: "Does Bloxd Frontline have vehicles?",
+         answer: "Yep. They spawn at each base and around the map. Guns and explosives can destroy them, so drive carefully."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/239.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/239.js#L30-L31)

```diff
-         question: "Can I turn guns on in a private server?",
-         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
+         question: "How is Frontline different from Cube Warfare?",
+         answer: "Frontline is 12v12 objective play with points, kits and vehicles. Cube Warfare is quicker Free-For-All, Team Deathmatch and Gun Game fights where killstreaks matter most."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/239.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/239.js#L33-L34)

```diff
-         question: "How is Survival with Guns different from regular Survival?",
-         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
+         question: "Can I squad up with friends in Bloxd Frontline?",
+         answer: "Yes. Party up with your friends and you'll play together as a squad."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/240.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/240.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/240.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/240.js#L4)

```diff
-   13092: (ee, Pe, Ne) => {
+   13062: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/240.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/240.js#L9-L13)

```diff
-       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
-       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
-       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
-       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
-       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
+       whatIs: ["Set sail for messy sea fights where good timing and teamwork decide who rules the waves. In Bloxd Pirates your crew fires cannons, grabs loot and races to destroy the other team's spawn blocks. It doesn't cost a thing and it loads straight in your browser."],
+       howToPlay: ["You'll join a team, usually Red or Blue, though Classic (4 Teams) and Treasure Island have 4. Each team has spawn blocks to protect. Break the enemy's spawn blocks and they can't respawn any more, then use your Compass to hunt down the rest of their crew. Last  … [truncated]
+       features: ["Team Cannon Battles on the High Seas", "Destroy Spawn Blocks to Stop the Enemy Respawning", "26 Kits, from Swashbuckler and Pegleg to Ghost and Portalmaster", "Perks like Bridger, Leech and Inferno", "11 Maps, Including 4-Team Classic and Treasure Island", "Loot … [truncated]
+       tips: ["Fire your cannons early, then get moving while they reload", "Break the enemy's cannons and they can't fire back for a while", "Guard your spawn blocks. Once they're all gone, you can't respawn", "Switch your Compass between Nearest Player and Nearest Spawn", "Don't … [truncated]
+       similarGames: ["bedwars", "skywars", "shooting", "luckyBedwars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/240.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/240.js#L15-L16)

```diff
-         question: "What is Bloxd Creative?",
-         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
+         question: "What is Bloxd Pirates?",
+         answer: "A team battle mode where pirate crews clash in chaotic sea fights, with cannons, kits and loot."
```
