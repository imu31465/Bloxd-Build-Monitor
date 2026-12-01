# Changed — Bundle Modifications Report (Part 015 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `15 / 77` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 6. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L70-L71` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L158) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L70-L71)

```diff
-       const DC = CC.toString(16);
-       return CC <= 15 ? ("0" + DC).toUpperCase() : DC.toUpperCase()
+       return zj(FF).file
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L75-L96` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L162) · [Before (L75-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L75-L96)

```diff
-       if (Math.log2) return Math.floor(Math.log2(CC));
-       if (CC < 0) return NaN;
-       if (0 === CC) return -1 / 0;
-       let DC = 0;
-       if (CC < 1) {
-         for (; CC < 1;) DC++, CC *= 2;
-         DC = -DC
-       } else if (CC > 1)
-         for (; CC > 1;) DC++, CC = Math.floor(CC / 2);
-       return DC
-     }
- 
-     function yC(CC, DC) {
-       return CC - Math.floor(CC / DC) * DC
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+       return tj.has(FF)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L100-L101` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L166) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L100-L101)

```diff
-       let lC = yC(DC - CC, 360);
-       return lC > 180 && (lC -= 360), lC
+       return lj(FF).includes(jF)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L104-L126` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L169-L171) · [Before (L104-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L104-L126)

```diff
-     function EC(CC, DC) {
-       const lC = yC(CC, 2 * DC);
-       return DC - Math.abs(lC - DC)
-     }
- 
-     function xC(CC, DC, lC) {
-       let oC = hC(lC);
-       return oC = -2 * oC * oC * oC + 3 * oC * oC, DC * oC + CC * (1 - oC)
-     }
- 
-     function nC(CC, DC, lC) {
-       let oC;
-       return oC = Math.abs(DC - CC) <= lC ? DC : CC + Math.sign(DC - CC) * lC, oC
-     }
- 
-     function wC(CC, DC, lC) {
- ... (7 more removed lines; see GitHub link above)
+     function lj(FF) {
+       if (!(FF in Wj)) throw new Error(`Invalid sound group ${FF}`);
+       return Object.keys(Wj[FF].sounds)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L129-L130` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L175-L177) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L129-L130)

```diff
-     function jC(CC, DC, lC) {
-       return (lC - DC) * CC + DC
+     function Zj(FF) {
+       let jF = sj.get(FF);
+       return void 0 === jF && (jF = [...tj.keys()].filter((jF => jF.startsWith(FF))), sj.set(FF, jF)), jF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L133-L180` → after: `L182-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L182-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L182-L192) · [Before (L133-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L133-L180)

```diff
-     function SC(CC, DC) {
-       const lC = CC % DC;
-       return 0 === lC ? DC : SC(DC, lC)
-     }
-     lC.r(DC), lC.d(DC, {
-       Clamp: () => hC,
-       DeltaAngle: () => RC,
-       Denormalize: () => XC,
-       ExtractAsInt: () => oC,
-       Hermite: () => bC,
-       Hermite1stDerivative: () => cC,
-       HighestCommonFactor: () => SC,
-       ILog2: () => rC,
-       InverseLerp: () => vC,
-       Lerp: () => KC,
-       LerpAngle: () => LC,
- ... (32 more removed lines; see GitHub link above)
+     function Rj(FF) {
+       const jF = Zj(FF),
+         pF = jF[Math.floor(Math.random() * jF.length)];
+       if (jF.length > 1) {
+         const jF = function(FF, jF) {
+           const pF = `${jF}\n${FF}`;
+           let HF = Jj.get(pF);
+           return void 0 === HF && (HF = Zj(FF).filter((FF => tj.get(FF).group === jF)), Jj.set(pF, HF)), HF
+         }(FF, tj.get(pF).group);
+         jF.length > 1 ? yj.set(pF, jF) : yj.delete(pF)
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L184-L212` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L196-L197) · [Before (L184-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L184-L212)

```diff
-     function aC(CC, DC) {
-       return oC(CC, DC)
-     }
-     lC.d(DC, {
-       d: () => oC,
-       h: () => aC,
-       i: () => AC
-     });
-     const PC = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function AC(CC, DC) {
-       const lC = PC.map((lC => function(CC, DC, lC) {
-         const oC = CC[DC];
-         if ("function" !== typeof oC) return null;
-         const aC = function() {
-           const oC = CC.length,
- ... (13 more removed lines; see GitHub link above)
+     function Dj(FF) {
+       return yj.get(FF)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L215` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L200) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L215)

```diff
-   39182: (CC, DC, lC) => {
+   38729: (FF, jF, pF) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L220` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L205-L206) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L220)

```diff
-     const oC = {};
+     const HF = "__default",
+       oF = ["end", "stop", "playerror"];
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L223-L227` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/267.js#L209-L218) · [Before (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/267.js#L223-L227)

```diff
-       oC[CC] = DC
-     }
- 
-     function PC(CC) {
-       return oC[CC]
+       const pF = () => {
+         if (function(FF) {
+             return "loaded" === FF.state() && !FF.playing() && !FF._playLock
+           }(FF)) {
+           for (const jF of oF) FF.off(jF, pF);
+           FF.unload(), null === jF || void 0 === jF || jF()
+         }
+       };
+       for (const HF of oF) FF.on(HF, pF);
+       pF()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L3)

```diff
- export const ids = [268, 275];
+ export const ids = [268];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L5-L25` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L4-L7) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L5-L25)

```diff
-   40373: CC => {
-     CC.exports = function(CC) {
-       return null != CC && null != CC.constructor && "function" === typeof CC.constructor.isBuffer && CC.constructor.isBuffer(CC)
-     }
-   },
-   40352: (CC, DC, lC) => {
-     var oC = lC(40359),
-       aC = lC(40364),
-       PC = lC(40373);
-     lC.g.__TYPEDARRAY_POOL || (lC.g.__TYPEDARRAY_POOL = {
-       UINT8: aC([32, 0]),
-       UINT16: aC([32, 0]),
-       UINT32: aC([32, 0]),
-       INT8: aC([32, 0]),
-       INT16: aC([32, 0]),
-       INT32: aC([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   41510: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => tF,
+       e: () => vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L27-L31` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L9-L10) · [Before (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L27-L31)

```diff
-     var AC = "undefined" !== typeof Uint8ClampedArray,
-       KC = lC.g.__TYPEDARRAY_POOL;
-     KC.UINT8C || (KC.UINT8C = aC([32, 0])), KC.BUFFER || (KC.BUFFER = aC([32, 0]));
-     var LC = KC.DATA,
-       vC = KC.BUFFER;
+     var HF = pF(2939);
+     let oF = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L34-L38` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L13) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L34-L38)

```diff
-       if (CC) {
-         var DC = CC.length || CC.byteLength,
-           lC = oC.log2(DC);
-         LC[lC].push(CC)
-       }
+       return null !== oF && FF === oF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L41-L45` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L16-L17) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L41-L45)

```diff
-     function cC(CC) {
-       CC = oC.nextPow2(CC);
-       var DC = oC.log2(CC),
-         lC = LC[DC];
-       return lC.length > 0 ? lC.pop() : new ArrayBuffer(CC)
+     function WF() {
+       this.O4 = !1, this.stopPropagation = !1, this.A4 = !1, this.disabled = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L47-L49` → after: `L19-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L19-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L19-L64) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L47-L49)

```diff
- 
-     function hC(CC) {
-       return new Uint8Array(cC(CC), 0, CC)
+     class tF {
+       constructor(FF, jF) {
+         this.version = "0.7.0";
+         var pF = Object.assign({}, new WF, jF || {});
+         this.element = FF || document, this.O4 = !!pF.O4, this.stopPropagation = !!pF.stopPropagation, this.A4 = !!pF.A4, this.disabled = !!pF.disabled, this.filterEvents = (FF, jF) => !0, this.ignoreEvent = FF => !1, this.down = new HF.EventEmitter, this.up = new HF.EventEmitter … [truncated]
+           dx: 0,
+           dy: 0,
+           KHF: 0,
+           zHF: 0,
+           qHF: 0
+         }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
+           lastX: 0,
+           lastY: 0,
+           currID: null
+         }, "loading" !== document.readyState ? zF(this) : document.addEventListener("DOMContentLoaded", (FF => {
+           zF(this)
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L53` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L68) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L53)

```diff
-       return new Uint16Array(cC(2 * CC), 0, CC)
+       for (var jF in FF) FF[jF] = 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L57` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L72-L78) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L57)

```diff
-       return new Uint32Array(cC(4 * CC), 0, CC)
+       window.addEventListener("keydown", ZF.bind(null, FF, !0), !1), window.addEventListener("keyup", ZF.bind(null, FF, !1), !1);
+       var jF = {
+         passive: !0
+       };
+       FF.element.addEventListener("touchstart", iF.bind(void 0, FF), {
+         passive: !1
+       }), FF.element.addEventListener("touchend", sF.bind(void 0, FF), jF), FF.element.addEventListener("mousedown", yF.bind(null, FF, !0), jF), window.document.addEventListener("mouseup", yF.bind(null, FF, !1), jF), FF.element.addEventListener("touchmove", JF.bind(null, FF), jF) … [truncated]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L60-L61` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L84-L85) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L60-L61)

```diff
-     function rC(CC) {
-       return new Int8Array(cC(CC), 0, CC)
+     function iF(FF, jF) {
+       jF.preventDefault(), lF(jF)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L65` → after: `L89-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L89-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L89-L97) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L65)

```diff
-       return new Int16Array(cC(2 * CC), 0, CC)
+       let jF = !1;
+       for (let pF = 0; pF < FF.touches.length; ++pF)
+         if (FF.touches[pF].identifier === gF) {
+           jF = !0;
+           break
+         } if (!jF) {
+         const jF = FF.changedTouches[0];
+         CF = jF.clientX, qF = jF.clientY, gF = jF.identifier
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L68-L69` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L100-L101) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L68-L69)

```diff
-     function iC(CC) {
-       return new Int32Array(cC(4 * CC), 0, CC)
+     function sF(FF, jF) {
+       for (var pF = jF.changedTouches, HF = 0; HF < pF.length; ++HF) pF[HF].identifier === gF && (gF = null)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L72-L73` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L104-L109) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L72-L73)

```diff
-     function XC(CC) {
-       return new Float32Array(cC(4 * CC), 0, CC)
+     function ZF(FF, jF, pF) {
+       if (!FF.ignoreEvent(pF)) try {
+         YF(FF, pF), jF && pF.isTrusted && !pF.repeat && FF._keyStates[pF.code] && XF(FF, pF.code)
+       } finally {
+         QF(pF.code, jF, FF, pF)
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L76-L77` → after: `L112-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L112-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L112-L127) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L76-L77)

```diff
-     function RC(CC) {
-       return new Float64Array(cC(8 * CC), 0, CC)
+     function yF(FF, jF, pF) {
+       if (!FF.ignoreEvent(pF)) try {
+         YF(FF, pF)
+       } finally {
+         ! function(FF, jF, pF) {
+           if ("pointerId" in pF)
+             if (jF) {
+               if (null !== FF._touches.currID) return;
+               FF._touches.currID = pF.pointerId
+             } else {
+               if (FF._touches.currID !== pF.pointerId) return;
+               FF._touches.currID = null
+             } var HF = "button" in pF ? pF.button + 1 : 1;
+           QF("Mouse" + HF, jF, FF, pF)
+         }(FF, jF, pF)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L80-L81` → after: `L130-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L130-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L130-L145) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L80-L81)

```diff
-     function EC(CC) {
-       return AC ? new Uint8ClampedArray(cC(CC), 0, CC) : hC(CC)
+     function JF(FF, jF) {
+       var pF = jF.movementX || jF.mozMovementX || 0,
+         HF = jF.movementY || jF.mozMovementY || 0;
+       if (jF.touches && 0 === (pF | HF)) {
+         var oF = function(FF) {
+           lF(FF);
+           for (let jF = 0; jF < FF.changedTouches.length; ++jF)
+             if (FF.changedTouches[jF].identifier == gF) {
+               const pF = FF.changedTouches[jF],
+                 HF = [pF.clientX - CF, pF.clientY - qF];
+               return CF = pF.clientX, qF = pF.clientY, HF
+             } return console.error(`Did not find touch id ${gF}`), [0, 0]
+         }(jF);
+         pF = oF[0], HF = oF[1]
+       }
+       FF.Z2.dx += pF, FF.Z2.dy += HF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L84-L191` → after: `L148-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L148-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L148-L154) · [Before (L84-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L84-L191)

```diff
-     function xC(CC) {
-       return new DataView(cC(CC), 0, CC)
-     }
-     DC.free = function(CC) {
-       if (PC(CC)) vC[oC.log2(CC.length)].push(CC);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(CC) && (CC = CC.buffer), !CC) return;
-         var DC = CC.length || CC.byteLength,
-           lC = 0 | oC.log2(DC);
-         LC[lC].push(CC)
-       }
-     }, DC.freeUint8 = DC.freeUint16 = DC.freeUint32 = DC.freeInt8 = DC.freeInt16 = DC.freeInt32 = DC.freeFloat32 = DC.freeFloat = DC.freeFloat64 = DC.freeDouble = DC.freeUint8Clamped = DC.freeDataView = function(CC) {
-       bC(CC.buffer)
-     }, DC.freeArrayBuffer = bC, DC.freeBuffer = function(CC) {
-       vC[oC.log2(CC.length)].push(CC)
-     }, DC.malloc = function(CC, DC) {
- ... (92 more removed lines; see GitHub link above)
+     function RF(FF, jF) {
+       YF(FF, jF);
+       var pF = 1;
+       switch (jF.deltaMode) {
+         case 0:
+           pF = 1;
+           break;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L193` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L156-L157) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L193)

```diff
-           return oC = [], vC(aC = CC, aC, bC, !0), oC;
+           pF = 12;
+           break;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L195-L201` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L159) · [Before (L195-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L195-L201)

```diff
-           return "function" === typeof DC ? vC(CC, CC, DC, !0) : function(CC, DC) {
-             return oC = [], vC(CC, DC, bC, !1), oC
-           }(CC, DC);
-         case 3:
-           return vC(CC, DC, lC, !1);
-         default:
-           throw new Error("box-intersect: Invalid arguments")
+           pF = FF.element.clientHeight || window.innerHeight
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L203` → after: `L161-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L161-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L161-L175) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L203)

```diff
-       var aC
+       FF.Z2.KHF += (jF.deltaX || 0) * pF, FF.Z2.zHF += (jF.deltaY || 0) * pF, FF.Z2.qHF += (jF.deltaZ || 0) * pF
+     }
+ 
+     function DF(FF, jF) {
+       if (!FF.A4) return jF.preventDefault(), !1
+     }
+     var hF = {
+       AltLeft: "altKey",
+       AltRight: "altKey",
+       ControlLeft: "ctrlKey",
+       ControlRight: "ctrlKey",
+       ShiftLeft: "shiftKey",
+       ShiftRight: "shiftKey",
+       MetaLeft: "metaKey",
+       MetaRight: "metaKey"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L210-L212` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L179) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L210-L212)

```diff
-       for (var lC = 0; lC < CC; ++lC)
-         if (!(DC[lC] <= DC[lC + CC])) return !0;
-       return !1
+       return !!FF[hF[jF]] || ("AltRight" === jF || "ControlLeft" === jF) && "function" === typeof FF.getModifierState && !0 === FF.getModifierState("AltGraph")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L215-L220` → after: `L182-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L182-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L182-L188) · [Before (L215-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L215-L220)

```diff
-     function LC(CC, DC, lC, oC) {
-       for (var aC = 0, PC = 0, AC = 0, LC = CC.length; AC < LC; ++AC) {
-         var vC = CC[AC];
-         if (!KC(DC, vC)) {
-           for (var bC = 0; bC < 2 * DC; ++bC) lC[aC++] = vC[bC];
-           oC[PC++] = AC
+     function OF(FF, jF) {
+       for (var pF in FF._modifiersHeldThroughBlur = {}, hF) FF._keyStates[pF] && (FF._modifiersHeldThroughBlur[pF] = !0);
+       jF && jF.isTrusted && function() {
+         try {
+           return window.self !== window.top
+         } catch (FF) {
+           return !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L222-L223` → after: `L190-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L190-L193) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L222-L223)

```diff
-       }
-       return PC
+       }() && (clearTimeout(FF._blurRelease), FF._blurRelease = setTimeout((function() {
+         if (!document.hasFocus())
+           for (var jF in FF._modifiersHeldThroughBlur = {}, FF._keyStates) FF._keyStates[jF] && !/^Mouse\d/.test(jF) && XF(FF, jF)
+       }), 0))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L226-L245` → after: `L196-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L196-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L196-L199) · [Before (L226-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L226-L245)

```diff
-     function vC(CC, DC, lC, oC) {
-       var KC = CC.length,
-         vC = DC.length;
-       if (!(KC <= 0 || vC <= 0)) {
-         var bC = CC[0].length >>> 1;
-         if (!(bC <= 0)) {
-           var cC, hC = aC.mallocDouble(2 * bC * KC),
-             kC = aC.mallocInt32(KC);
-           if ((KC = LC(CC, bC, hC, kC)) > 0) {
-             if (1 === bC && oC) PC.init(KC), cC = PC.sweepComplete(bC, lC, 0, KC, hC, kC, 0, KC, hC, kC);
-             else {
-               var QC = aC.mallocDouble(2 * bC * vC),
-                 rC = aC.mallocInt32(vC);
-               (vC = LC(DC, bC, QC, rC)) > 0 && (PC.init(KC + vC), cC = 1 === bC ? PC.sweepBipartite(bC, lC, 0, KC, hC, kC, 0, vC, QC, rC) : AC(bC, lC, oC, KC, hC, kC, vC, QC, rC), aC.free(QC), aC.free(rC))
-             }
-             aC.free(hC), aC.free(kC)
- ... (4 more removed lines; see GitHub link above)
+     function YF(FF, jF) {
+       var pF = FF._modifiersHeldThroughBlur;
+       if (pF && jF.isTrusted && document.hasFocus())
+         for (var HF in pF) delete pF[HF], FF._keyStates[HF] && HF !== jF.code && (bF(jF, HF) || XF(FF, HF))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L249` → after: `L203-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L203-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L203-L214) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L249)

```diff
-       oC.push([CC, DC])
+       const pF = {
+           code: jF,
+           preventDefault: () => {},
+           stopPropagation: () => {}
+         },
+         HF = oF;
+       oF = pF;
+       try {
+         QF(jF, !1, FF, pF)
+       } finally {
+         oF = HF
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L265-L280` → after: `L217-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L217-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L217-L230) · [Before (L265-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L265-L280)

```diff
-     function kC(CC) {
-       var DC = "bruteForce" + (CC ? "Full" : "Partial"),
-         oC = [],
-         AC = hC.slice();
-       CC || AC.splice(3, 0, aC);
-       var KC = ["function " + DC + "(" + AC.join() + "){"];
- 
-       function LC(DC, aC) {
-         var AC = function(CC, DC, oC) {
-           var aC = "bruteForce" + (CC ? "Red" : "Blue") + (DC ? "Flip" : "") + (oC ? "Full" : ""),
-             AC = ["function ", aC, "(", hC.join(), "){", "var ", PC, "=2*", lC, ";"],
-             KC = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
-             LC = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (oC ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
-           return CC ? AC.push(KC, "Q", ":", LC) : AC.push(LC, "Q", ":", KC), oC ? AC.push("if(y1<x0||x1<y0)continue;") : DC ? AC.push("if(y0<=x0||x1<y0)continue;") : AC.push("if(y0<x0||x1<y0)continue;"), AC.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
-             name: aC,
-             code: AC.join("")
+     function QF(FF, jF, pF, HF) {
+       var oF = pF._keyBindmap[FF];
+       oF && (mF(pF._keyStates[FF], jF) && (pF._keyStates[FF] = jF, oF.forEach((FF => {
+         (!pF.filterEvents || pF.filterEvents(HF, FF)) && function(FF, jF, pF, HF) {
+           var oF = jF ? pF.pressCount : pF.releaseCount;
+           oF[FF] = (oF[FF] || 0) + 1;
+           var vF = pF._bindPressCount[FF] || 0;
+           (vF += jF ? 1 : -1) < 0 && (vF = 0);
+           pF._bindPressCount[FF] = vF;
+           var WF = pF.state[FF];
+           if (mF(WF, vF)) {
+             pF.state[FF] = vF > 0;
+             var tF = jF ? pF.down : pF.up;
+             pF.disabled || tF.emit(FF, HF)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L282-L287` → after: `L232-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L232-L233) · [Before (L282-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L282-L287)

```diff
-         }(DC, aC, CC);
-         oC.push(AC.code), KC.push("return " + AC.name + "(" + hC.join() + ");")
-       }
-       KC.push("if(re-rs>be-bs){"), CC ? (LC(!0, !1), KC.push("}else{"), LC(!1, !1)) : (KC.push("if(fp){"), LC(!0, !0), KC.push("}else{"), LC(!0, !1), KC.push("}}else{if(fp){"), LC(!1, !0), KC.push("}else{"), LC(!1, !1), KC.push("}")), KC.push("}}return " + DC);
-       var vC = oC.join("") + KC.join("");
-       return new Function(vC)()
+         }(FF, jF, pF, HF)
+       }))), "button" in HF || (pF.O4 && !HF.defaultPrevented && HF.preventDefault(), pF.stopPropagation && HF.stopPropagation()))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L389-L393` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L236-L237) · [Before (L389-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L389-L393)

```diff
-     function uC(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
-       var vC = EC * CC;
-       nC[vC] = DC, nC[vC + 1] = lC, nC[vC + 2] = oC, nC[vC + 3] = aC, nC[vC + 4] = PC, nC[vC + 5] = AC;
-       var bC = xC * CC;
-       wC[bC] = KC, wC[bC + 1] = LC
+     function mF(FF, jF) {
+       return FF ? !jF : jF
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L396-L411` → after: `L255-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L255-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L255-L261) · [Before (L396-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L396-L411)

```diff
-     function jC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
-       var cC = 2 * CC,
-         hC = LC * cC,
-         kC = vC[hC + DC];
-       CC: for (var QC = aC, rC = aC * cC; QC < PC; ++QC, rC += cC) {
-         var yC = AC[rC + DC],
-           iC = AC[rC + DC + CC];
-         if (!(kC < yC || iC < kC) && (!oC || kC !== yC)) {
-           for (var XC, RC = KC[QC], EC = DC + 1; EC < CC; ++EC) {
-             yC = AC[rC + EC], iC = AC[rC + EC + CC];
-             var xC = vC[hC + EC],
-               nC = vC[hC + EC + CC];
-             if (iC < xC || nC < yC) continue CC
-           }
-           if (void 0 !== (XC = oC ? lC(bC, RC) : lC(RC, bC))) return XC
-         }
+     function gF() {
+       return {
+         source: null,
+         direction: null,
+         qS: null,
+         timeout: void 0,
+         writtenAngle: null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L415-L435` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L265-L266) · [Before (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L415-L435)

```diff
-     function SC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
-       var bC = 2 * CC,
-         cC = KC * bC,
-         hC = LC[cC + DC];
-       CC: for (var kC = oC, QC = oC * bC; kC < aC; ++kC, QC += bC) {
-         var rC = AC[kC];
-         if (rC !== vC) {
-           var yC = PC[QC + DC],
-             iC = PC[QC + DC + CC];
-           if (!(hC < yC || iC < hC)) {
-             for (var XC = DC + 1; XC < CC; ++XC) {
-               yC = PC[QC + XC], iC = PC[QC + XC + CC];
-               var RC = LC[cC + XC],
-                 EC = LC[cC + XC + CC];
-               if (iC < RC || EC < yC) continue CC
-             }
- ... (5 more removed lines; see GitHub link above)
+     function iF(FF) {
+       return qF.find((jF => null !== jF.source && jF.source === FF))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L484-L492` → after: `L269-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L269-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L269-L306) · [Before (L484-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L484-L492)

```diff
-     function PC(CC, DC, lC, oC, aC, PC) {
-       for (var AC = 2 * CC, KC = AC * (lC + 1) + DC, LC = lC + 1; LC < oC; ++LC, KC += AC)
-         for (var vC = aC[KC], bC = LC, cC = AC * (LC - 1); bC > lC && aC[cC + DC] > vC; --bC, cC -= AC) {
-           for (var hC = cC, kC = cC + AC, QC = 0; QC < AC; ++QC, ++hC, ++kC) {
-             var rC = aC[hC];
-             aC[hC] = aC[kC], aC[kC] = rC
-           }
-           var yC = PC[bC];
-           PC[bC] = PC[bC - 1], PC[bC - 1] = yC
+     function lF(FF) {
+       clearTimeout(FF.timeout), FF.source = null, FF.direction = null, FF.writtenAngle = null, FF.qS && (FF.qS.style.rotate = "")
+     }
+     const sF = (0, HF.memo)((function() {
+       const [, FF] = (0, HF.useReducer)((FF => FF + 1), 0);
+       return (0, oF.h)("damagedByOtherPlayer", (jF => {
+         let {
+           Hj: pF,
+           direction: HF
+         } = jF;
+         const oF = pF || "nonDirectional",
+           vF = function(FF) {
+             var jF;
+             const pF = null !== (jF = iF(FF)) && void 0 !== jF ? jF : qF.find((FF => null === FF.source));
+             if (pF) return pF;
+             const HF = {
+ ... (22 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L494-L510` → after: `L308-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L308-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L308-L320) · [Before (L494-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L494-L510)

```diff
-     }
-   },
-   40395: CC => {
-     CC.exports = function(CC, lC) {
-       var oC = "abcdef".split("").concat(lC),
-         aC = [];
-       CC.indexOf("lo") >= 0 && aC.push("lo=e[k+n]");
-       CC.indexOf("hi") >= 0 && aC.push("hi=e[k+o]");
-       return oC.push(DC.replace("_", aC.join()).replace("$", CC)), Function.apply(void 0, oC)
-     };
-     var DC = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
-   },
-   40377: CC => {
-     CC.exports = function(CC, oC) {
-       oC <= 4 * DC ? lC(0, oC - 1, CC) : vC(0, oC - 1, CC)
-     };
- ... (1 more removed lines; see GitHub link above)
+       }), []), (0, CF.jsx)("div", {
+         className: "DirectionalDamage",
+         children: qF.map(((FF, jF) => (0, CF.jsx)("div", {
+           ref: jF => {
+             FF.qS = jF
+           },
+           className: zF()("DamageIndicator", {
+             DamageIndicatorFullCircle: (0, tF.P)(FF.direction),
+             DamageIndicatorIdle: null === FF.source
+           })
+         }, jF)))
+       })
+     }));
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L512-L521` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L322-L326) · [Before (L512-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L512-L521)

```diff
-     function lC(CC, DC, lC) {
-       for (var oC = 2 * (CC + 1), aC = CC + 1; aC <= DC; ++aC) {
-         for (var PC = lC[oC++], AC = lC[oC++], KC = aC, LC = oC - 2; KC-- > CC;) {
-           var vC = lC[LC - 2],
-             bC = lC[LC - 1];
-           if (vC < PC) break;
-           if (vC === PC && bC < AC) break;
-           lC[LC] = vC, lC[LC + 1] = bC, LC -= 2
-         }
-         lC[LC] = PC, lC[LC + 1] = AC
+     function ZF(FF) {
+       for (const jF of qF) {
+         if (null === jF.source || (0, tF.P)(jF.direction)) continue;
+         const pF = jF.direction - FF;
+         pF !== jF.writtenAngle && (jF.writtenAngle = pF, jF.qS.style.rotate = `${pF}rad`)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L525-L530` → after: `L364-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L364-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L364-L381) · [Before (L525-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L525-L530)

```diff
-     function oC(CC, DC, lC) {
-       DC *= 2;
-       var oC = lC[CC *= 2],
-         aC = lC[CC + 1];
-       lC[CC] = lC[DC], lC[CC + 1] = lC[DC + 1], lC[DC] = oC, lC[DC + 1] = aC
-     }
+     function DF(FF) {
+       const jF = "combat" === FF.kind || "explosion" === FF.kind,
+         pF = null !== yF && null !== FF.writtenAngle && function(FF, jF, pF, HF) {
+           const oF = jF.width / 3.8,
+             vF = (HF ? .7 : .35) * oF + 1,
+             WF = (HF ? .175 : .1) * oF + 1,
+             tF = jF.width / 2 - WF,
+             KF = Math.sin(FF),
+             zF = Math.cos(FF),
+             CF = jF.left + jF.width / 2 + KF * tF,
+             qF = jF.top + jF.height / 2 - zF * tF,
+             gF = Math.abs(zF) * vF + Math.abs(KF) * WF,
+             iF = Math.abs(KF) * vF + Math.abs(zF) * WF;
+           return pF.some((FF => CF + gF > FF.left - RF && CF - gF < FF.right + RF && qF + iF > FF.top - RF && qF - iF < FF.bottom + RF))
+         }(FF.writtenAngle, yF, JF, jF);
+       pF !== FF.away && FF.qS && (FF.away = pF, FF.qS.classList.toggle("SoundCueAway", pF))
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L532-L533` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L383-L385) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L532-L533)

```diff
-     function aC(CC, DC, lC) {
-       DC *= 2, lC[CC *= 2] = lC[DC], lC[CC + 1] = lC[DC + 1]
+     function bF(FF) {
+       var jF;
+       clearTimeout(FF.timeout), null === (jF = FF.fade) || void 0 === jF || jF.cancel(), FF.fade = null, FF.kind = null, FF.writtenAngle = null, FF.away = !1, FF.qS && (FF.qS.className = "SoundCue SoundCueIdle", FF.qS.style.rotate = "")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L536-L540` → after: `L388-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L388-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L388-L411) · [Before (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L536-L540)

```diff
-     function PC(CC, DC, lC, oC) {
-       DC *= 2, lC *= 2;
-       var aC = oC[CC *= 2],
-         PC = oC[CC + 1];
-       oC[CC] = oC[DC], oC[CC + 1] = oC[DC + 1], oC[DC] = oC[lC], oC[DC + 1] = oC[lC + 1], oC[lC] = aC, oC[lC + 1] = PC
+     function OF(FF, jF) {
+       var pF, HF, oF;
+       const vF = performance.now();
+       if (Math.abs((0, WF.y)(hF, jF)) < gF || vF - (null !== (pF = iF.get(FF)) && void 0 !== pF ? pF : -1 / 0) < 250) return;
+       iF.set(FF, vF), null === (HF = ZF) || void 0 === HF || HF();
+       const tF = function(FF, jF) {
+           const pF = sF.find((pF => pF.kind === FF && Math.abs((0, WF.y)(pF.direction, jF)) < lF));
+           if (pF) return pF;
+           return sF.find((FF => null === FF.kind)) || sF.reduce(((FF, jF) => jF.shownAt < FF.shownAt ? jF : FF))
+         }(FF, jF),
+         KF = tF.qS;
+       KF && (clearTimeout(tF.timeout), null === (oF = tF.fade) || void 0 === oF || oF.cancel(), tF.kind = FF, tF.direction = jF, tF.shownAt = vF, KF.className = `SoundCue SoundCue-${FF}`, tF.away = !1, YF(tF, hF), DF(tF), tF.fade = KF.animate([{
+         opacity: 1
+       }, {
+         opacity: 1,
+         offset: .5
+ ... (8 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L543-L544` → after: `L414-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L414-L416) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L543-L544)

```diff
-     function AC(CC, DC, lC, oC, aC) {
-       DC *= 2, aC[CC *= 2] = aC[DC], aC[DC] = lC, aC[CC + 1] = aC[DC + 1], aC[DC + 1] = oC
+     function YF(FF, jF) {
+       const pF = FF.direction - jF;
+       pF !== FF.writtenAngle && FF.qS && (FF.writtenAngle = pF, FF.qS.style.rotate = `${pF}rad`, DF(FF))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L547-L552` → after: `L419-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L419-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L419-L488) · [Before (L547-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L547-L552)

```diff
-     function KC(CC, DC, lC) {
-       DC *= 2;
-       var oC = lC[CC *= 2],
-         aC = lC[DC];
-       return !(oC < aC) && (oC !== aC || lC[CC + 1] > lC[DC + 1])
-     }
+     function XF(FF) {
+       hF = FF;
+       for (const jF of sF) null !== jF.kind && YF(jF, FF)
+     }
+     const QF = (0, HF.memo)((function() {
+         const FF = (0, HF.useRef)(null);
+         return (0, HF.useEffect)((() => {
+           const jF = FF.current,
+             pF = () => {
+               const {
+                 anywhere: FF,
+                 boxes: pF
+               } = (0, KF.c)();
+               jF.classList.toggle("SoundDirectionsHidden", FF), yF = jF.getBoundingClientRect(), JF = pF;
+               for (const jF of sF) DF(jF)
+             };
+ ... (54 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L554-L556` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L490-L491) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L554-L556)

```diff
-     function LC(CC, DC, lC, oC) {
-       var aC = oC[CC *= 2];
-       return aC < DC || aC === DC && oC[CC + 1] < lC
+     function WF() {
+       for (const FF of vF) FF()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L559-L590` → after: `L494-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L494-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L494-L502) · [Before (L559-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L559-L590)

```diff
-     function vC(CC, bC, cC) {
-       var hC = (bC - CC + 1) / 6 | 0,
-         kC = CC + hC,
-         QC = bC - hC,
-         rC = CC + bC >> 1,
-         yC = rC - hC,
-         iC = rC + hC,
-         XC = kC,
-         RC = yC,
-         EC = rC,
-         xC = iC,
-         nC = QC,
-         wC = CC + 1,
-         uC = bC - 1,
-         jC = 0;
-       KC(XC, RC, cC) && (jC = XC, XC = RC, RC = jC), KC(xC, nC, cC) && (jC = xC, xC = nC, nC = jC), KC(XC, EC, cC) && (jC = XC, XC = EC, EC = jC), KC(RC, EC, cC) && (jC = RC, RC = EC, EC = jC), KC(XC, xC, cC) && (jC = XC, XC = xC, xC = jC), KC(EC, xC, cC) && (jC = EC, EC = xC, xC … [truncated]
- ... (16 more removed lines; see GitHub link above)
+     function tF(FF) {
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       (0, HF.useEffect)((() => FF ? function() {
+         const FF = {
+           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
+         };
+         return oF.add(FF), WF(), () => {
+           oF.delete(FF) && WF()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L592` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L504-L506) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L592)

```diff
-       AC(CC, wC - 1, SC, BC, cC), AC(bC, uC + 1, sC, ZC, cC), wC - 2 - CC <= DC ? lC(CC, wC - 2, cC) : vC(CC, wC - 2, cC), bC - (uC + 2) <= DC ? lC(uC + 2, bC, cC) : vC(uC + 2, bC, cC), uC - wC <= DC ? lC(wC, uC, cC) : vC(wC, uC, cC)
+       }(jF) : void 0), [FF, jF]), (0, HF.useEffect)((() => {
+         FF && WF()
+       }), [FF, pF])
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L594-L769` → after: `L508-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L508-L512) · [Before (L594-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L594-L769)

```diff
-   },
-   40375: (CC, DC, lC) => {
-     CC.exports = {
-       init: function(CC) {
-         var DC = aC.nextPow2(CC);
-         LC.length < DC && (oC.free(LC), LC = oC.mallocInt32(DC));
-         vC.length < DC && (oC.free(vC), vC = oC.mallocInt32(DC));
-         bC.length < DC && (oC.free(bC), bC = oC.mallocInt32(DC));
-         cC.length < DC && (oC.free(cC), cC = oC.mallocInt32(DC));
-         hC.length < DC && (oC.free(hC), hC = oC.mallocInt32(DC));
-         kC.length < DC && (oC.free(kC), kC = oC.mallocInt32(DC));
-         var lC = 8 * DC;
-         QC.length < lC && (oC.free(QC), QC = oC.mallocDouble(lC))
-       },
-       sweepBipartite: function(CC, DC, lC, oC, aC, KC, hC, kC, iC, XC) {
-         for (var RC = 0, EC = 2 * CC, xC = CC - 1, nC = EC - 1, wC = lC; wC < oC; ++wC) {
- ... (160 more removed lines; see GitHub link above)
+ 
+     function KF() {
+       const FF = [];
+       for (const {
+           element: pF
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L792-L793` → after: `L529-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L529-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L529-L532) · [Before (L792-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L792-L793)

```diff
-     function yC(CC, DC, lC, oC) {
-       CC[lC] = oC, DC[oC] = lC
+     function zF(FF) {
+       return vF.add(FF), () => {
+         vF.delete(FF)
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L796-L804` → after: `L535-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L535-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L535-L542) · [Before (L796-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L796-L804)

```diff
-   40364: CC => {
-     function DC(CC, lC, oC) {
-       var aC = 0 | CC[oC];
-       if (aC <= 0) return [];
-       var PC, AC = new Array(aC);
-       if (oC === CC.length - 1)
-         for (PC = 0; PC < aC; ++PC) AC[PC] = lC;
-       else
-         for (PC = 0; PC < aC; ++PC) AC[PC] = DC(CC, lC, oC + 1);
+   38874: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => oF,
+       e: () => vF
+     });
+     let HF = !1;
+ 
+     function oF() {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L807-L819` → after: `L545-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L545-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L545-L547) · [Before (L807-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L807-L819)

```diff
-     CC.exports = function(CC, lC) {
-       switch ("undefined" === typeof lC && (lC = 0), typeof CC) {
-         case "number":
-           if (CC > 0) return function(CC, DC) {
-             var lC, oC;
-             for (lC = new Array(CC), oC = 0; oC < CC; ++oC) lC[oC] = DC;
-             return lC
-           }(0 | CC, lC);
-           break;
-         case "object":
-           if ("number" === typeof CC.length) return DC(CC, lC, 0)
-       }
-       return []
+ 
+     function vF(FF) {
+       return HF !== FF && (HF = FF, !0)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L822-L863` → after: `L550-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L550-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L550-L601) · [Before (L822-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L822-L863)

```diff
-   40310: (CC, DC, lC) => {
-     CC.exports = function() {
-       var CC = this;
-       this.components = {}, this.comps = this.components;
-       var DC = this.components,
-         lC = 1,
-         aC = {},
-         PC = [],
-         AC = [],
-         KC = {
-           timeout: !1,
-           removals: [],
-           multiComps: []
-         };
- 
-       function LC(CC, lC) {
- ... (26 more removed lines; see GitHub link above)
+   43431: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       startPadGameplay: () => hF
+     });
+     pF(43315);
+     var HF = pF(43319),
+       oF = pF(2614),
+       vF = pF(20),
+       WF = pF(41467),
+       tF = pF(2500),
+       KF = pF(41500),
+       zF = pF(23),
+       CF = pF(2511),
+       qF = pF(40747),
+       gF = pF(10387),
+       iF = pF(43325);
+ ... (36 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L866-L869` → after: `L604-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L604-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L604-L612) · [Before (L866-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L866-L869)

```diff
-           CC.length = 0
-         }(KC.multiComps), KC.removals.length && function(CC) {
-           for (var DC = 0; DC < CC.length; DC++) {
-             CC[DC].flush()
+         })();
+         return {
+           update: (jF, pF, HF) => {
+             FF.update((0, CF.g)(), jF, pF, HF)
+           },
+           release: FF.release,
+           uninstall: () => {
+             const jF = (0, CF.g)();
+             jF && FF.uninstall(jF)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L973-L986` → after: `L615-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L615-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L615-L715) · [Before (L973-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L973-L986)

```diff
-         return CC
-       }, this.removeMultiComponent = function(lC, oC, PC) {
-         var AC = DC[oC],
-           LC = aC[oC];
-         if (!LC) throw new Error(`Unknown component: ${oC}.`);
-         if (!AC.multi) throw new Error("removeMultiComponent called on non-multi component");
-         return function(CC, DC, lC, oC) {
-           var aC = lC.hash[CC];
-           if (aC) {
-             var PC = aC[oC];
-             PC && (aC[oC] = null, DC.VJ && DC.VJ(CC, PC), KC.multiComps.push({
-               entID: CC,
-               data: lC
-             }), vC())
+       };
+     var DF = pF(43335);
+     pF(39993), pF(10272);
+     pF(10289).c;
+     const hF = () => {
+       const FF = (0, DF.e)((() => {
+           const FF = {
+             x: 0,
+             y: 0,
+             magnitude: 0,
+             headingOffset: 0,
+             jumpHeld: !1,
+             jumpPressedSinceTick: !1,
+             crouchHeld: !1,
+             running: !1,
+             sprintHeld: !1
+ ... (85 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L988-L1026` → after: `L717-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L717-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L717-L722) · [Before (L988-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L988-L1026)

```diff
-         }(lC, AC, LC, PC), CC
-       }
-     };
-     var oC = lC(40315)
-   },
-   40315: CC => {
-     function DC(CC, DC) {
-       var lC = CC._map[DC];
-       if (delete CC.hash[DC], delete CC._map[DC], lC === CC.list.length - 1) CC.list.pop(), CC._idList.pop();
-       else {
-         var oC = CC.list.pop();
-         CC.list[lC] = oC;
-         var aC = CC._idList.pop();
-         CC._idList[lC] = aC, CC._map[aC] = lC
-       }
-     }
- ... (23 more removed lines; see GitHub link above)
+         })()),
+         jF = (0, HF.d)(),
+         pF = null,
+         vF = null;
+       return () => {
+         FF(), jF(), null === pF || void 0 === pF || pF(), null === vF || void 0 === vF || vF()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1030-L1069` → after: `L726-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L726-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L726-L742) · [Before (L1030-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1030-L1069)

```diff
-   40136: (CC, DC, lC) => {
-     CC = lC.nmd(CC);
-     var oC = "__lodash_hash_undefined__",
-       aC = 9007199254740991,
-       PC = "[object Arguments]",
-       AC = "[object Boolean]",
-       KC = "[object Date]",
-       LC = "[object Function]",
-       vC = "[object GeneratorFunction]",
-       bC = "[object Map]",
-       cC = "[object Number]",
-       hC = "[object Object]",
-       kC = "[object Promise]",
-       QC = "[object RegExp]",
-       rC = "[object Set]",
-       yC = "[object String]",
- ... (24 more removed lines; see GitHub link above)
+   39044: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => HF,
+       d: () => iF,
+       h: () => gF,
+       k: () => WF,
+       l: () => sF,
+       p: () => qF,
+       r: () => KF,
+       u: () => ZF,
+       w: () => zF,
+       y: () => tF,
+       z: () => CF
+     });
+     const HF = Math.PI / 2 - .001,
+       oF = 2 * Math.PI,
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1072` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L745) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1072)

```diff
-       return CC.set(DC[0], DC[1]), CC
+       jF.heading = FF.heading, jF.pitch = FF.pitch
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1076-L1083` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L749-L750) · [Before (L1076-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1076-L1083)

```diff
-       return CC.add(DC), CC
-     }
- 
-     function HC(CC, DC, lC, oC) {
-       var aC = -1,
-         PC = CC ? CC.length : 0;
-       for (oC && PC && (lC = CC[++aC]); ++aC < PC;) lC = DC(lC, CC[aC], aC, CC);
-       return lC
+       const pF = jF - FF;
+       return pF - oF * Math.floor((pF + Math.PI) / oF)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1086-L1091` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L753-L754) · [Before (L1086-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1086-L1091)

```diff
-     function WC(CC) {
-       var DC = !1;
-       if (null != CC && "function" != typeof CC.toString) try {
-         DC = !!(CC + "")
-       } catch (lC) {}
-       return DC
+     function KF(FF, jF, pF) {
+       return FF + tF(FF, jF) * pF
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1095-L1099` → after: `L758-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L758-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L758-L760) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1095-L1099)

```diff
-       var DC = -1,
-         lC = Array(CC.size);
-       return CC.forEach((function(CC, oC) {
-         lC[++DC] = [oC, CC]
-       })), lC
+       if (!Number.isFinite(FF)) return FF;
+       const jF = FF - oF * Math.floor(FF / oF);
+       return jF < oF ? jF : 0
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1103-L1113` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L764) · [Before (L1103-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1103-L1113)

```diff
-       return function(lC) {
-         return CC(DC(lC))
-       }
-     }
- 
-     function GC(CC) {
-       var DC = -1,
-         lC = Array(CC.size);
-       return CC.forEach((function(CC) {
-         lC[++DC] = CC
-       })), lC
+       return FF + tF(FF, jF)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1152-L1157` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L768) · [Before (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1152-L1157)

```diff
-       var DC = -1,
-         lC = CC ? CC.length : 0;
-       for (this.clear(); ++DC < lC;) {
-         var oC = CC[DC];
-         this.set(oC[0], oC[1])
-       }
+       return FF < .5 ? 4 * FF * FF * FF : 1 - (-2 * FF + 2) ** 3 / 2
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1161-L1196` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L772) · [Before (L1161-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1161-L1196)

```diff
-       var DC = -1,
-         lC = CC ? CC.length : 0;
-       for (this.clear(); ++DC < lC;) {
-         var oC = CC[DC];
-         this.set(oC[0], oC[1])
-       }
-     }
- 
-     function ZD(CC) {
-       var DC = -1,
-         lC = CC ? CC.length : 0;
-       for (this.clear(); ++DC < lC;) {
-         var oC = CC[DC];
-         this.set(oC[0], oC[1])
-       }
-     }
- ... (20 more removed lines; see GitHub link above)
+       return Math.max(-HF, Math.min(HF, FF))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1200-L1325` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L776-L777) · [Before (L1200-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1200-L1325)

```diff
-       var oC = CC[DC];
-       DD.call(CC, DC) && fD(oC, lC) && (void 0 !== lC || DC in CC) || (CC[DC] = lC)
-     }
- 
-     function MD(CC, DC) {
-       for (var lC = CC.length; lC--;)
-         if (fD(CC[lC][0], DC)) return lC;
-       return -1
-     }
- 
-     function ID(CC, DC, lC, oC, aC, kC, XC) {
-       var TC;
-       if (oC && (TC = kC ? oC(CC, aC, kC, XC) : oC(CC)), void 0 !== TC) return TC;
-       if (!ND(CC)) return CC;
-       var dC = GD(CC);
-       if (dC) {
- ... (110 more removed lines; see GitHub link above)
+       const HF = Math.cos(jF);
+       return pF[0] = HF * Math.sin(FF), pF[1] = -Math.sin(jF), pF[2] = HF * Math.cos(FF), pF
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1329-L1335` → after: `L781-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L781-L782) · [Before (L1329-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1329-L1335)

```diff
-       lC || (lC = {});
-       for (var aC = -1, PC = DC.length; ++aC < PC;) {
-         var AC = DC[aC],
-           KC = oC ? oC(lC[AC], CC[AC], AC, lC, CC) : void 0;
-         dD(lC, AC, void 0 === KC ? CC[AC] : KC)
-       }
-       return lC
+       const oF = Math.sqrt(FF * FF + pF * pF);
+       return oF < vF && Math.abs(jF) < vF || (oF >= vF && (HF.heading = Math.atan2(FF, pF)), HF.pitch = gF(Math.atan2(-jF, oF) + 0)), HF
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1339-L1343` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L786) · [Before (L1339-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1339-L1343)

```diff
-       var lC = CC.__data__;
-       return function(CC) {
-         var DC = typeof CC;
-         return "string" == DC || "number" == DC || "symbol" == DC || "boolean" == DC ? "__proto__" !== CC : null === CC
-       }(DC) ? lC["string" == typeof DC ? "string" : "hash"] : lC.map
+       return lF(FF[0], FF[1], FF[2], jF)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1346-L1350` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L789-L790) · [Before (L1346-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1346-L1350)

```diff
-     function JD(CC, DC) {
-       var lC = function(CC, DC) {
-         return null == CC ? void 0 : CC[DC]
-       }(CC, DC);
-       return eD(lC) ? lC : void 0
+     function ZF(FF, jF, pF) {
+       return lF(jF[0] - FF[0], jF[1] - FF[1], jF[2] - FF[2], pF)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1352-L1420` → after: `L792-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L792-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L792-L801) · [Before (L1352-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1352-L1420)

```diff
-     BD.prototype.clear = function() {
-       this.__data__ = RD ? RD(null) : {}
-     }, BD.prototype.delete = function(CC) {
-       return this.has(CC) && delete this.__data__[CC]
-     }, BD.prototype.get = function(CC) {
-       var DC = this.__data__;
-       if (RD) {
-         var lC = DC[CC];
-         return lC === oC ? void 0 : lC
-       }
-       return DD.call(DC, CC) ? DC[CC] : void 0
-     }, BD.prototype.has = function(CC) {
-       var DC = this.__data__;
-       return RD ? void 0 !== DC[CC] : DD.call(DC, CC)
-     }, BD.prototype.set = function(CC, DC) {
-       return this.__data__[CC] = RD && void 0 === DC ? oC : DC, this
- ... (53 more removed lines; see GitHub link above)
+   },
+   38870: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => KF
+     });
+     var HF = pF(344),
+       oF = pF(20),
+       vF = pF(38874),
+       WF = pF(1866),
+       tF = pF(2273);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1423-L1440` → after: `L804-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L804-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L804-L809) · [Before (L1423-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1423-L1440)

```diff
-       return !!(DC = null == DC ? aC : DC) && ("number" == typeof CC || dC.test(CC)) && CC > -1 && CC % 1 == 0 && CC < DC
-     }
- 
-     function WD(CC) {
-       var DC = CC && CC.constructor;
-       return CC === ("function" == typeof DC && DC.prototype || YC)
-     }
- 
-     function mD(CC) {
-       if (null != CC) {
-         try {
-           return CD.call(CC)
-         } catch (DC) {}
-         try {
-           return CC + ""
-         } catch (DC) {}
- ... (2 more removed lines; see GitHub link above)
+       var pF, KF, zF;
+       if (!oF.e.get("isKeydownEnabled") || FF.repeat) return;
+       const CF = FF.code;
+       "Escape" === FF.key ? (0, WF.e)(FF) : null !== (pF = tF.v.OpenSettings) && void 0 !== pF && pF.includes(CF) ? (0, WF.B)(FF, HF.q.SETTINGS) : null !== (KF = tF.v.OpenCharacterCustomization) && void 0 !== KF && KF.includes(CF) ? (0, vF.c)() || (0, WF.B)(FF, HF.q.CUSTOMISATION … [truncated]
+         showDebugOverlay: !oF.e.get("showDebugOverlay")
+       })
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1442-L1461` → after: `L811-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L811-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L811-L817) · [Before (L1442-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1442-L1461)

```diff
- 
-     function fD(CC, DC) {
-       return CC === DC || CC !== CC && DC !== DC
-     }(QD && VD(new QD(new ArrayBuffer(1))) != EC || rD && VD(new rD) != bC || yD && VD(yD.resolve()) != kC || iD && VD(new iD) != rC || XD && VD(new XD) != XC) && (VD = function(CC) {
-       var DC = lD.call(CC),
-         lC = DC == hC ? CC.constructor : void 0,
-         oC = lC ? mD(lC) : void 0;
-       if (oC) switch (oC) {
-         case ED:
-           return EC;
-         case xD:
-           return bC;
-         case nD:
-           return kC;
-         case wD:
-           return rC;
- ... (4 more removed lines; see GitHub link above)
+   },
+   39141: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => lF,
+       f: () => iF,
+       i: () => qF,
+       m: () => gF
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1463` → after: `L819-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L819-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L819-L823) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1463)

```diff
-     var GD = Array.isArray;
+     const HF = "Plugin|SeasonPass|RewardsCredited",
+       oF = 40;
+     const vF = "Plugin|RankBenefits|Popup",
+       WF = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
+       tF = 32;
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1466-L1472` → after: `L826-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L826-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L826-L865) · [Before (L1466-L1472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1466-L1472)

```diff
-       return null != CC && function(CC) {
-         return "number" == typeof CC && CC > -1 && CC % 1 == 0 && CC <= aC
-       }(CC.length) && !YD(CC)
-     }
-     var zD = hD || function() {
-       return !1
-     };
+       if ("object" !== typeof FF || null === FF) return null;
+       const {
+         benefit: jF,
+         titleKey: pF,
+         textKey: HF,
+         params: oF,
+         lapsed: vF,
+         textKeyNoPurchase: KF,
+         details: zF,
+         noteKey: CF,
+         onlyWhereSold: qF
+       } = FF;
+       if (gF = jF, !WF.includes(gF) || "string" !== typeof pF || "string" !== typeof HF || "boolean" !== typeof vF) return null;
+       var gF;
+       const iF = {};
+       if ("object" === typeof oF && null !== oF)
+ ... (24 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1475-L1476` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L868) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1475-L1476)

```diff
-       var DC = ND(CC) ? lD.call(CC) : "";
-       return DC == LC || DC == vC
+       CF = FF
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1479-L1481` → after: `L871-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L871-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L871-L873) · [Before (L1479-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1479-L1481)

```diff
-     function ND(CC) {
-       var DC = typeof CC;
-       return !!CC && ("object" == DC || "function" == DC)
+     function gF() {
+       const FF = CF;
+       return CF = null, FF
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1485-L1508` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L877) · [Before (L1485-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1485-L1508)

```diff
-       return gD(CC) ? TD(CC) : function(CC) {
-         if (!WD(CC)) return kD(CC);
-         var DC = [];
-         for (var lC in Object(CC)) DD.call(CC, lC) && "constructor" != lC && DC.push(lC);
-         return DC
-       }(CC)
-     }
-     CC.exports = function(CC) {
-       return ID(CC, !0, !0)
-     }
-   },
-   40521: CC => {
-     function DC(CC, DC, lC) {
-       for (var oC = CC.length, aC = -1 / 0, PC = 1 / 0, AC = 0; AC < oC; AC++) {
-         var KC = (lC[0][AC] - CC[AC]) / DC[AC],
-           LC = (lC[1][AC] - CC[AC]) / DC[AC];
- ... (8 more removed lines; see GitHub link above)
+       return "refetchCode" === FF || "devDownloadJson" === FF || FF.startsWith("Plugin")
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1523-L1657` → after: `L880-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L880-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L880-L929) · [Before (L1523-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1523-L1657)

```diff
-     function aC(CC) {
-       for (var DC, lC, aC = 0, PC = CC.length, AC = 0; AC < CC.length;) {
-         for (DC = CC[AC], lC = 0; AC < PC && CC[AC] === DC;) ++AC, ++lC;
-         aC += oC.log2(lC) / 7 | 0, aC += oC.log2(DC >>> 0) / 7 | 0, aC += 2
-       }
-       return aC
-     }
-     DC.size = aC, DC.encode = function(CC, DC) {
-       DC || (DC = new Uint8Array(aC(CC)));
-       for (var lC, oC, PC = 0, AC = DC.length, KC = 0; KC < CC.length;) {
-         for (lC = CC[KC], oC = 0; KC < CC.length && CC[KC] === lC;) ++KC, ++oC;
-         for (; PC < AC && oC >= 128;) DC[PC++] = 128 + (127 & oC), oC >>>= 7;
-         if (PC >= AC) throw new Error("RLE buffer overflow");
-         for (DC[PC++] = oC, lC >>>= 0; PC < AC && lC >= 128;) DC[PC++] = 128 + (127 & lC), lC >>>= 7;
-         if (PC >= AC) throw new Error("RLE buffer overflow");
-         DC[PC++] = lC
- ... (119 more removed lines; see GitHub link above)
+     function lF(FF, jF) {
+       if ("refetchCode" !== FF)
+         if ("Plugin|MobAiPlugin|ShowPetUi" !== FF)
+           if (FF !== HF)
+             if (FF !== vF) Promise.all([pF.e(126), pF.e(127), pF.e(123), pF.e(124), pF.e(263)]).then((() => pF(54899))).then((pF => {
+               let {
+                 runClientGameMessage: HF
+               } = pF;
+               HF(FF, jF)
+             })).catch((jF => {
+               console.error(`Game message ${FF} failed`, jF)
+             }));
+             else {
+               const HF = KF(jF);
+               if (null === HF) return;
+               Promise.all([pF.e(147), pF.e(636)]).then((() => pF(54890))).then((FF => {
+ ... (34 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1660-L1741` → after: `L932-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L932-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L932-L939) · [Before (L1660-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1660-L1741)

```diff
-   39854: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => aC
-     });
-     var oC = lC(39144);
-     class aC {
-       constructor(CC, DC, lC, aC) {
-         this.normal = new oC.k(CC, DC, lC), this.d = aC
-       }
-       OaC() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
- ... (66 more removed lines; see GitHub link above)
+   41391: (FF, jF, pF) => {
+     function HF(FF, jF, pF, HF, oF) {
+       var vF = {};
+       return Object.keys(HF).forEach((function(FF) {
+         vF[FF] = HF[FF]
+       })), vF.enumerable = !!vF.enumerable, vF.configurable = !!vF.configurable, ("value" in vF || vF.initializer) && (vF.writable = !0), vF = pF.slice().reverse().reduce((function(pF, HF) {
+         return HF(FF, jF, pF) || pF
+       }), vF), oF && void 0 !== vF.initializer && (vF.value = vF.initializer ? vF.initializer.call(oF) : void 0, vF.initializer = void 0), void 0 === vF.initializer && (Object.defineProperty(FF, jF, vF), vF = null), vF
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1760-L1775` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L942-L943) · [Before (L1760-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1760-L1775)

```diff
-       d: () => oC
-     });
-     class oC {
-       constructor(CC, DC, lC, oC) {
-         this.x = CC, this.y = DC, this.width = lC, this.height = oC
-       }
-       toGlobal(CC, DC) {
-         return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
-       }
-       toGlobalToRef(CC, DC, lC) {
-         return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
-       }
-       clone() {
-         return new oC(this.x, this.y, this.width, this.height)
-       }
-     }
+       b: () => HF
+     })
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1777-L1782` → after: `L945-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L945-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L945-L952) · [Before (L1777-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1777-L1782)

```diff
-   40003: (CC, DC, lC) => {
-     function oC() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
-         const DC = 16 * Math.random() | 0;
-         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
-       }))
+   41385: (FF, jF, pF) => {
+     function HF(FF, jF, pF, HF) {
+       pF && Object.defineProperty(FF, jF, {
+         enumerable: pF.enumerable,
+         configurable: pF.configurable,
+         writable: pF.writable,
+         value: pF.initializer ? pF.initializer.call(HF) : void 0
+       })
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L1785` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/268.js#L955) · [Before (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/268.js#L1785)

```diff
-       e: () => oC
+       b: () => HF
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [269, 275, 279];
+ export const ids = [269];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L7)

```diff
-   42781: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => AC,
-       d: () => KC
+   43687: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       LobbyManageView: () => Rj
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L9-L40` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L27) · [Before (L9-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L9-L40)

```diff
-     var oC = lC(40814),
-       aC = lC(42557),
-       PC = lC(42756),
-       AC = {};
-     class KC {
-       constructor(CC) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = CC, this.checkInputs = () => {}
-       }
-       add(CC) {
-         const DC = CC.getSimpleName();
-         this.attached[DC] ? oC.c.Warn("camera input of type " + DC + " already exists on camera") : (this.attached[DC] = CC, CC.camera = this.camera, CC.checkInputs && (this.checkInputs = this._addCheckInputs(CC.checkInputs.bind(CC))), this.attachedToElement && CC.attachControl(t … [truncated]
-       }
-       remove(CC) {
-         for (const DC in this.attached) {
-           const lC = this.attached[DC];
-           if (lC === CC) return lC.detachControl(), lC.camera = null, delete this.attached[DC], void this.rebuildInputCheck()
- ... (16 more removed lines; see GitHub link above)
+     var HF = pF(51),
+       oF = pF(1692),
+       vF = pF(39342),
+       WF = pF(3572),
+       tF = pF(3577),
+       KF = pF(3549),
+       zF = pF(38943);
+ 
+     function CF() {
+       const [FF, jF] = (0, HF.useState)(new Map);
+       return {
+         get: jF => FF.get(jF),
+         hold: (0, HF.useCallback)(((FF, pF, HF) => {
+           jF((jF => new Map(jF).set(FF, pF))), HF.then((() => {
+             jF((jF => {
+               const pF = new Map(jF);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L42-L46` → after: `L29-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L29-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L29-L227) · [Before (L42-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L42-L46)

```diff
-       attachElement() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if (!this.attachedToElement) {
-           CC = !PC.d.ForceAttachControlToAlwaysPreventDefault && CC, this.attachedToElement = !0, this.noPreventDefault = CC;
-           for (const DC in this.attached) this.attached[DC].attachControl(CC)
+     }
+     var qF = pF(1233),
+       gF = pF.n(qF),
+       iF = pF(1314),
+       lF = pF(1550),
+       sF = pF(1545),
+       ZF = pF(3913),
+       yF = pF(4474),
+       JF = pF(5023);
+     var RF = pF(2259),
+       DF = pF(1665),
+       hF = pF(38951),
+       bF = pF(3900),
+       OF = pF(4025),
+       YF = pF(39078),
+       XF = pF(4638),
+ ... (183 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L48-L58` → after: `L229-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L229-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L229-L558) · [Before (L48-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L48-L58)

```diff
-       }
-       detachElement() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         for (const DC in this.attached) this.attached[DC].detachControl(), CC && (this.attached[DC].camera = null);
-         this.attachedToElement = !1
-       }
-       rebuildInputCheck() {
-         this.checkInputs = () => {};
-         for (const CC in this.attached) {
-           const DC = this.attached[CC];
-           DC.checkInputs && (this.checkInputs = this._addCheckInputs(DC.checkInputs.bind(DC)))
+       } else "banned" === tF.section ? null !== tF.bannedAt && (rF = IF(ZF, yF.code, "lobbyManage:bannedAgo", tF.bannedAt, nF)) : "banned" === KF && (rF = ZF("lobbyManageEntry:unbanned"));
+       return (0, LF.jsx)("div", {
+         className: "LobbyManagePlayerRow",
+         "data-lobby-manage-row": WF,
+         children: (0, LF.jsxs)(bF.d, {
+           playerSocialPreview: SF,
+           isFriend: wF,
+           status: rF,
+           opensProfileCard: !zF && (0, OF.k)(!0, WF, gF),
+           zIndex: sF,
+           children: [null !== JF && (0, LF.jsxs)("div", {
+             className: "LobbyManageButtons",
+             children: ["ban" === JF.kind && (0, LF.jsxs)(DF.H, {
+               className: "LobbyManageIconButton SmallTextLight",
+               analyticsClick: {
+                 id: "lobby_manage.ban",
+ ... (314 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L60-L69` → after: `L560-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L560-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L560-L577) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L60-L69)

```diff
-       }
-       clear() {
-         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
-       }
-       serialize(CC) {
-         const DC = {};
-         for (const lC in this.attached) {
-           const CC = this.attached[lC],
-             oC = aC.e.Serialize(CC);
-           DC[CC.getClassName()] = oC
+       }({
+         refused: oF.refused.map((FF => FF.name)),
+         listed: WF,
+         here: oF.here.map((FF => FF.name)),
+         friends: JF.flatMap((FF => "here" === FF.place ? [] : [FF.friend.name])),
+         excluded: [...null === yF ? [] : [yF], ...[...oF.here, ...oF.away].flatMap((FF => "none" === FF.role || (0, SF.k)(WF, FF.name) ? [] : [FF.name]))]
+       }), [bF] = (0, HF.useState)(hF), [XF, QF] = (0, HF.useState)([]), mF = function(FF, jF, pF) {
+         const HF = rF(pF),
+           oF = rF([...pF, ...FF.refused, ...FF.listed, ...FF.suggested]),
+           vF = pF => [...FF[pF].filter((FF => !HF.has(FF.toLowerCase()))), ...jF[pF].filter((FF => {
+             const jF = FF.toLowerCase();
+             return !oF.has(jF) && (oF.add(jF), !0)
+           }))];
+         return {
+           added: [...pF],
+           refused: vF("refused"),
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L71-L82` → after: `L579-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L579-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L579-L600) · [Before (L71-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L71-L82)

```diff
-         CC.inputsmgr = DC
-       }
-       parse(CC) {
-         const DC = CC.inputsmgr;
-         if (DC) {
-           this.clear();
-           for (const CC in DC) {
-             const lC = AC[CC];
-             if (lC) {
-               const oC = DC[CC],
-                 PC = aC.e.Parse((() => new lC), oC, null);
-               this.add(PC)
+       }(bF, hF, XF), MF = (FF, jF) => {
+         var pF, HF;
+         const vF = FF.toLowerCase(),
+           WF = DF.get(vF),
+           zF = oF.here.find((FF => FF.name.toLowerCase() === vF)),
+           iF = oF.refused.find((FF => FF.name.toLowerCase() === vF)),
+           lF = null !== (pF = null === CF || void 0 === CF ? void 0 : CF(FF)) && void 0 !== pF ? pF : null;
+         let sF = null;
+         lF ? sF = (0, LF.jsx)(xF, {
+           status: lF
+         }) : iF ? sF = IF(qF, gF.code, "lobbyManage:triedToJoinAgo", iF.at, Date.now()) : WF && zF ? sF = qF("lobbyManage:friendHere") : WF ? sF = "online" === WF.place ? qF("lobbyManage:friendOnline") : qF("lobbyManage:friend") : zF && (sF = qF("lobbyManage:hereStatus"));
+         let ZF = null !== (HF = null === WF || void 0 === WF ? void 0 : WF.friend) && void 0 !== HF ? HF : (0, YF.i)(FF, null);
+         return !WF && null !== zF && void 0 !== zF && zF.id && (ZF = (0, OF.i)(zF.id, zF.name).playerSocialPreview), (0, LF.jsx)(cF.e, {
+           playerSocialPreview: ZF,
+           isFriend: void 0 !== WF,
+           hideFriendBadge: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L85-L91` → after: `L603-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L603-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L603-L616) · [Before (L85-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L85-L91)

```diff
-         } else
-           for (const lC in this.attached) {
-             const DC = AC[this.attached[lC].getClassName()];
-             if (DC) {
-               const oC = aC.e.Parse((() => new DC), CC, null);
-               this.remove(this.attached[lC]), this.add(oC)
-             }
+         }, vF)
+       }, TF = [...mF.added, ...mF.refused];
+       return (0, LF.jsxs)("div", {
+         className: "LobbyManageBox",
+         children: [(0, LF.jsx)(ZF.b, {
+           label: qF("worldSocial:whitelist"),
+           meta: WF.length
+         }), (0, LF.jsx)(uF.e, {
+           label: qF("lobbyManage:add"),
+           icon: "user-check",
+           placeholder: qF("socialBar:enterPlayerName"),
+           onSubmit: async FF => {
+             const jF = await zF(FF);
+             return jF.ok && QF((jF => [FF, ...jF])), jF
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L93` → after: `L618-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L618-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L618-L638) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L93)

```diff
-       }
+         }), TF.length > 0 && (0, LF.jsx)("div", {
+           className: "PlayerRows",
+           children: TF.map(((FF, jF) => MF(FF, TF.length - jF)))
+         }), (0, LF.jsx)(fF, {
+           names: mF.listed,
+           cap: 8,
+           filterFrom: 8,
+           moreLabel: qF("lobbyManage:allOnWhitelist", {
+             count: mF.listed.length
+           }),
+           renderRow: MF
+         }), (0, LF.jsx)(fF, {
+           names: mF.suggested,
+           cap: 8,
+           filterFrom: null,
+           moreLabel: qF("lobbyManage:allCount", {
+ ... (5 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L95-L140` → after: `L640-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L640-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L640-L802) · [Before (L95-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L95-L140)

```diff
-   },
-   42788: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => oC.d
-     });
-     var oC = lC(42796);
-     (0, oC.h)()
-   },
-   42796: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => bC,
-       h: () => hC
-     });
-     var oC = lC(42530),
-       aC = lC(42534),
-       PC = lC(39144),
- ... (30 more removed lines; see GitHub link above)
+ 
+     function PF(FF) {
+       let {
+         manage: jF,
+         listing: pF
+       } = FF;
+       const {
+         t: HF
+       } = (0, iF.C)(), vF = (FF, pF) => ((0, oF.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: FF
+       }), jF.send({
+         type: "setListing",
+         field: FF,
+         value: pF
+       }, `listing:${FF}`)), WF = FF => {
+ ... (147 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L142-L144` → after: `L804-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L804-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L804-L1059) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L142-L144)

```diff
-           transferToNodeMaterialEffect(CC, DC) {
-             const lC = PC.k.Normalize(this.direction);
-             return CC.setFloat3(DC, lC.x, lC.y, lC.z), this
+         }), pF
+       }, OF = (FF, jF) => {
+         null !== jF && "error" in jF && pF.showStatus(FF, {
+           ok: !1,
+           text: [tF(jF.error)]
+         })
+       }, YF = async FF => {
+         if (null === KF || FF === KF.visibility) return;
+         (0, oF.reportAnalyticsClick)({
+           id: "lobby_manage.set_mode",
+           value: FF
+         });
+         const jF = "whitelist" === FF ? (0, SF.g)((0, SF.i)(lF.friends, vF, yF.here.map((FF => FF.name))), (0, wF.e)(vF), KF.whitelist) : [],
+           pF = await bF({
+             setVisibility: FF
+           }, (jF => ({
+ ... (240 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L146-L147` → after: `L1061-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1061-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1061-L1167) · [Before (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L146-L147)

```diff
-           computeWorldMatrix() {
-             return this._worldMatrix || (this._worldMatrix = PC.d.Identity()), this._worldMatrix
+         }), "action" === pF.kind && (0, LF.jsxs)("div", {
+           className: "LobbyManageRuleInput",
+           children: [ZF.length > 3 && (0, LF.jsx)(XF.e, {
+             options: ZF,
+             value: {
+               value: "",
+               label: null !== sF && void 0 !== sF ? sF : gF
+             },
+             disabled: vF,
+             revealOnOpen: !0,
+             onChange: FF => {
+               qF(FF.value)
+             }
+           }), ZF.length > 0 && ZF.length <= 3 && ZF.map((FF => (0, LF.jsx)(DF.g, {
+             className: "SmallTextLight",
+             disabled: vF,
+ ... (91 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L149-L150` → after: `L1169-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1169-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1169-L1229) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L149-L150)

```diff
-           getTypeID() {
-             return KC.e.LIGHTTYPEID_HEMISPHERICLIGHT
+         }));
+         return {
+           group: HF,
+           title: oF,
+           items: vF
+         }
+       }))
+     }
+ 
+     function qj(FF) {
+       return FF.flatMap((FF => {
+         let {
+           items: jF
+         } = FF;
+         return jF.flatMap((FF => {
+           let {
+ ... (45 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L152-L153` → after: `L1231-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1231-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1231-L1356) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L152-L153)

```diff
-           prepareLightSpecificDefines(CC, DC) {
-             CC["HEMILIGHT" + DC] = !0
+         }, `rule:${FF.key}`, void 0 === HF ? vF("lobbyManage:setJustNow") : void 0)
+       }), [jF, vF]), hF = FF => {
+         const pF = `rule:${FF.key}`;
+         return (0, LF.jsx)(tj, {
+           rule: FF,
+           value: zF(FF),
+           status: jF.statusOf(pF),
+           pending: jF.isPending(pF),
+           hiddenNames: WF,
+           mI: JF,
+           onAction: DF
+         }, FF.key)
+       };
+       return (0, LF.jsx)("div", {
+         className: "LobbyManagePage LobbyManageRules",
+         children: qF.map((FF => {
+ ... (110 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L155-L186` → after: `L1358-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1358-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1358-L1383) · [Before (L155-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L155-L186)

```diff
-         }, (() => {
-           const PC = "function" === typeof Symbol && Symbol.metadata ? Object.create(LC[Symbol.metadata] ?? null) : void 0;
-           DC = [(0, aC.l)()], lC = [(0, aC.F)()], (0, oC.g)(null, null, DC, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: CC => "groundColor" in CC,
-               get: CC => CC.groundColor,
-               set: (CC, DC) => {
-                 CC.groundColor = DC
-               }
-             },
-             metadata: PC
-           }, vC, bC), (0, oC.g)(null, null, lC, {
- ... (16 more removed lines; see GitHub link above)
+         }), [pF, vF]), vF ? 1 / 0 : pF
+       }(1, mF.length), MF = mF.slice(0, IF), TF = new Set(MF), xF = IF < mF.length, fF = xF ? MF.filter((FF => "rules" === FF)).length * lj : 1 / 0, aF = (0, HF.useRef)(FF.focusRequest);
+       aF.current = FF.focusRequest;
+       const VF = FF => {
+           RF.current = FF, sF(FF)
+         },
+         EF = () => {
+           var FF, jF;
+           KF.current.style.scrollPaddingTop = `${null!==(FF=null===(jF=CF.current)||void 0===jF?void 0:jF.offsetHeight)&&void 0!==FF?FF:0}px`
+         },
+         dF = FF => {
+           const jF = KF.current,
+             pF = qF.current.get(FF);
+           if (void 0 === pF) return;
+           const HF = document.activeElement,
+             oF = aF.current,
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L189-L191` → after: `L1458-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1458-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1458-L1492) · [Before (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L189-L191)

```diff
-         })(), CC
-       })(),
-       cC = !1;
+         }), (0, LF.jsx)("div", {
+           ref: zF,
+           className: gF()("LobbyManageInner", {
+             Staging: xF
+           }),
+           children: vF.filter((FF => TF.has(FF))).map((jF => {
+             const pF = jF === lF;
+             return (0, LF.jsxs)("section", {
+               ref: FF => {
+                 FF ? qF.current.set(jF, FF) : qF.current.delete(jF)
+               },
+               className: "LobbyManageSection",
+               "data-pad-initial-area": pF || void 0,
+               children: [vF.length > 1 && (0, LF.jsx)("div", {
+                 className: "LobbyManageSectionHeading",
+                 "data-pad-focusable": pF || void 0,
+ ... (19 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L193-L194` → after: `L1494-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1494-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1494-L1555) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L193-L194)

```diff
-     function hC() {
-       cC || (cC = !0, LC.c.AddNodeConstructor("Light_Type_3", ((CC, DC) => () => new bC(CC, PC.k.Zero(), DC))), (0, vC.f)("BABYLON.HemisphericLight", bC))
+     function Jj(FF) {
+       return void 0 === (null === FF || void 0 === FF ? void 0 : FF.page) ? null : {
+         page: FF.page,
+         seq: FF.seq
+       }
+     }
+ 
+     function Rj(FF) {
+       let {
+         leaderboard: jF
+       } = FF;
+       const pF = function() {
+           const FF = (0, KF.h)("lobbyManage"),
+             [jF, pF] = (0, HF.useReducer)((FF => FF + 1), 0),
+             [oF] = (0, HF.useState)((() => new zF.b(pF)));
+           return (0, HF.useEffect)((() => {
+ ... (46 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L197-L205` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1558) · [Before (L197-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L197-L205)

```diff
-   39266: (CC, DC, lC) => {
-     lC.d(DC, {
-       Color3: () => oC.e,
-       e: () => oC.f
-     });
-     var oC = lC(39268);
-     (0, oC.g)()
-   },
-   39847: (CC, DC, lC) => {
+   38943: (FF, jF, pF) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L207` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1560-L1561) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L207)

```diff
-       c: () => aC
+       b: () => CF,
+       d: () => KF
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L209` → after: `L1563-L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1563-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1563-L1596) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L209)

```diff
-     var oC = lC(39854);
+     var HF = pF(1692),
+       oF = pF(2247),
+       vF = pF(2223);
+     const WF = 1e4;
+     let tF = 0;
+ 
+     function KF(FF) {
+       const jF = ++tF;
+       return new Promise((pF => {
+         const tF = jF => {
+             KF(), clearTimeout(zF), !1 === (null === jF || void 0 === jF ? void 0 : jF.ok) && (0, HF.reportAnalyticsClick)({
+               id: "lobby_manage.refused",
+               value: FF.type
+             }), pF(jF)
+           },
+           KF = oF.c.subscribe("lobbyManage", (FF => {
+ ... (18 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L211-L234` → after: `L1598-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1598-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1598-L1600) · [Before (L211-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L211-L234)

```diff
-       static GetPlanes(CC) {
-         const DC = [];
-         for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
-         return aC.GetPlanesToRef(CC, DC), DC
-       }
-       static GetNearPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
-       }
-       static GetFarPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
-       }
-       static GetLeftPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
- ... (8 more removed lines; see GitHub link above)
+       constructor(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KF;
+         this.onChange = FF, this.sendAction = jF, this.pending = new Map, this.statuses = new Map
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L236-L238` → after: `L1602-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1602-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1602-L1636) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L236-L238)

```diff
-       static GetBottomPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] + lC[1], DC.normal.y = lC[7] + lC[5], DC.normal.z = lC[11] + lC[9], DC.d = lC[15] + lC[13], DC.normalize()
+       send(FF, jF, pF) {
+         var HF;
+         return this.statuses.delete(jF), this.pending.set(jF, (null !== (HF = this.pending.get(jF)) && void 0 !== HF ? HF : 0) + 1), this.sendAction(FF).then((FF => {
+           var HF;
+           const oF = null !== FF && void 0 !== FF ? FF : {
+               requestId: -1,
+               ok: !1,
+               message: zF
+             },
+             vF = (null !== (HF = this.pending.get(jF)) && void 0 !== HF ? HF : 1) - 1;
+           vF > 0 ? this.pending.set(jF, vF) : this.pending.delete(jF);
+           const WF = !oF.ok || oF.message.length > 0 ? oF.message : null === pF ? null : [pF];
+           return null !== WF && this.statuses.set(jF, {
+             ok: oF.ok,
+             text: WF,
+             until: Date.now() + 4e3
+ ... (19 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L240-L241` → after: `L1638-L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1638-L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1638-L1643) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L240-L241)

```diff
-       static GetPlanesToRef(CC, DC) {
-         aC.GetNearPlaneToRef(CC, DC[0]), aC.GetFarPlaneToRef(CC, DC[1]), aC.GetLeftPlaneToRef(CC, DC[2]), aC.GetRightPlaneToRef(CC, DC[3]), aC.GetTopPlaneToRef(CC, DC[4]), aC.GetBottomPlaneToRef(CC, DC[5])
+       statusOf(FF, jF) {
+         const pF = this.statuses.get(FF);
+         return !pF || pF.until <= jF ? null : {
+           ok: pF.ok,
+           text: pF.text
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L243-L246` → after: `L1645-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1645-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1645-L1646) · [Before (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L243-L246)

```diff
-       static IsPointInFrustum(CC, DC) {
-         for (let lC = 0; lC < 6; lC++)
-           if (DC[lC].dotCoordinate(CC) < 0) return !1;
-         return !0
+       isPending(FF) {
+         return this.pending.has(FF)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L250` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1650) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L250)

```diff
-   39854: (CC, DC, lC) => {
+   38951: (FF, jF, pF) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L252` → after: `L1652-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1652-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1652-L1658) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L252)

```diff
-       c: () => aC
+       e: () => tF,
+       i: () => qF,
+       k: () => CF,
+       o: () => zF,
+       q: () => WF,
+       u: () => HF,
+       v: () => vF
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L254-L319` → after: `L1660-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1660-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1660-L1675) · [Before (L254-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L254-L319)

```diff
-     var oC = lC(39144);
-     class aC {
-       constructor(CC, DC, lC, aC) {
-         this.normal = new oC.k(CC, DC, lC), this.d = aC
-       }
-       OaC() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let CC = this.normal.getHashCode();
- ... (50 more removed lines; see GitHub link above)
+     const HF = 2;
+ 
+     function oF(FF, jF, pF) {
+       const HF = FF.filter((FF => FF.name !== jF)),
+         oF = HF.filter((FF => "none" === FF.role)).sort(((FF, jF) => jF.at - FF.at)),
+         vF = HF.filter((FF => "none" !== FF.role)).sort(((FF, jF) => pF.indexOf(FF.role) - pF.indexOf(jF.role) || jF.at - FF.at));
+       return [...FF.some((FF => FF.name === jF)) && null !== jF ? [jF] : [], ...[...oF, ...vF].map((FF => FF.name))]
+     }
+ 
+     function vF(FF, jF) {
+       const pF = FF.banned.map((FF => FF.name)),
+         HF = new Set(pF);
+       return {
+         here: oF(FF.here, jF, FF.roles.map((FF => FF.role))),
+         away: FF.away.filter((FF => !HF.has(FF.name))).map((FF => FF.name)),
+         banned: pF
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L321-L323` → after: `L1677-L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1677-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1677-L1690) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L321-L323)

```diff
-       static FromPositionAndNormal(CC, DC) {
-         const lC = new aC(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(CC, DC, lC)
+     }
+ 
+     function WF(FF, jF, pF) {
+       const HF = new Set([...FF.here, ...FF.away, ...FF.banned]),
+         oF = vF(jF, pF),
+         WF = jF => {
+           const pF = oF[jF].filter((FF => !HF.has(FF)));
+           for (const FF of pF) HF.add(FF);
+           return [...FF[jF], ...pF]
+         };
+       return {
+         here: WF("here"),
+         away: WF("away"),
+         banned: WF("banned")
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L325-L326` → after: `L1692-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1692-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1692-L1710) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L325-L326)

```diff
-       static FromPositionAndNormalToRef(CC, DC, lC) {
-         return lC.normal.mF(DC), lC.normal.normalize(), lC.d = -CC.dot(lC.normal), lC
+     }
+ 
+     function tF(FF, jF) {
+       const pF = FF.here.find((FF => FF.name === jF));
+       if (pF) return {
+         section: "here",
+         player: pF
+       };
+       const HF = FF.banned.find((FF => FF.name === jF));
+       if (HF) return {
+         section: "banned",
+         bannedAt: HF.at
+       };
+       const oF = FF.away.find((FF => FF.name === jF));
+       return oF ? {
+         section: "away",
+ ... (3 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L328-L330` → after: `L1712-L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1712-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1712-L1742) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L328-L330)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(CC, DC, lC) {
-         const aC = -(DC.x * CC.x + DC.y * CC.y + DC.z * CC.z);
-         return oC.k.Dot(lC, DC) + aC
+     }
+     const KF = {
+       gamemode: !1,
+       roles: [],
+       fixedRole: null,
+       kick: !1,
+       ban: !1,
+       unban: !1
+     };
+ 
+     function zF(FF) {
+       const jF = FF.can.roles.filter((jF => "none" !== jF || "none" !== FF.role));
+       return jF.some((jF => jF !== FF.role)) ? jF : []
+     }
+ 
+     function CF(FF, jF) {
+ ... (15 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L333-L346` → after: `L1745-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1745-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1745-L1748) · [Before (L333-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L333-L346)

```diff
-     aC._TmpMatrix = oC.d.Identity()
-   },
-   39136: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       Matrix: () => oC.d,
-       Quaternion: () => oC.e,
-       RegisterMathVector: () => oC.f,
-       TmpVectors: () => oC.g,
-       Vector2: () => oC.i,
-       tQ: () => oC.k,
-       Vector4: () => oC.l
-     });
-     var oC = lC(39144);
-     (0, oC.f)()
+ 
+     function qF(FF, jF) {
+       return FF.here.filter((FF => FF.name !== jF && "none" === FF.role && FF.can.kick)).length
+     }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L348` → after: `L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1750) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L348)

```diff
-   40182: (CC, DC, lC) => {
+   39089: (FF, jF, pF) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L350` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1752) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L350)

```diff
-       d: () => oC
+       e: () => qF
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L352-L364` → after: `L1754-L1821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1754-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1754-L1821) · [Before (L352-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L352-L364)

```diff
-     class oC {
-       constructor(CC, DC, lC, oC) {
-         this.x = CC, this.y = DC, this.width = lC, this.height = oC
-       }
-       toGlobal(CC, DC) {
-         return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
-       }
-       toGlobalToRef(CC, DC, lC) {
-         return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
-       }
-       clone() {
-         return new oC(this.x, this.y, this.width, this.height)
-       }
+     var HF = pF(51),
+       oF = pF(1233),
+       vF = pF.n(oF),
+       WF = pF(1920),
+       tF = pF(1665),
+       KF = pF(1545),
+       zF = pF(1550),
+       CF = pF(1429);
+ 
+     function qF(FF) {
+       let {
+         label: jF,
+         icon: pF,
+         placeholder: oF,
+         onSubmit: qF
+       } = FF;
+ ... (52 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L367` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1824) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L367)

```diff
-   42937: (CC, DC, lC) => {
+   39072: (FF, jF, pF) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L369` → after: `L1826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1826) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L369)

```diff
-       c: () => vC
+       e: () => qF
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L371-L375` → after: `L1828-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1828-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1828-L1840) · [Before (L371-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L371-L375)

```diff
-     var oC = lC(39144),
-       aC = lC(39268),
-       PC = lC(42942),
-       AC = lC(42951),
-       KC = lC(42964);
+     var HF = pF(51),
+       oF = pF(1233),
+       vF = pF.n(oF),
+       WF = pF(1314),
+       tF = pF(1550),
+       KF = pF(1429);
+     const zF = {
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
+       },
+       CF = ["unlisted", "public", "whitelist", "private"];
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L378-L427` → after: `L1843-L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1843-L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1843-L1893) · [Before (L378-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L378-L427)

```diff
-       let DC = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
-       const lC = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
-         PC = [],
-         LC = CC.width || CC.size || 1,
-         vC = CC.height || CC.size || 1,
-         bC = CC.depth || CC.size || 1,
-         cC = CC.wrap || !1;
-       let hC = void 0 === CC.topBaseAt ? 1 : CC.topBaseAt,
-         kC = void 0 === CC.bottomBaseAt ? 0 : CC.bottomBaseAt;
-       hC = (hC + 4) % 4, kC = (kC + 4) % 4;
-       let QC = [2, 0, 3, 1][hC],
-         rC = [2, 0, 1, 3][kC],
-         yC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
-       if (cC) {
-         DC = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], yC = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
-         let CC = [
- ... (34 more removed lines; see GitHub link above)
+       let {
+         visibility: jF,
+         onPick: pF
+       } = FF;
+       const {
+         t: oF
+       } = (0, WF.C)(), qF = (0, HF.useRef)([]);
+       return (0, KF.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": oF("worldSocial:whoCanJoin"),
+         children: CF.map(((FF, HF) => {
+           const WF = FF === jF;
+           return (0, KF.jsxs)("button", {
+             ref: FF => {
+               qF.current[HF] = FF
+ ... (35 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L431-L435` → after: `L1906-L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1906-L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1906-L1942) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L431-L435)

```diff
-       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const oC = new PC.b(CC, lC);
-       DC.sideOrientation = PC.b._GetDefaultSideOrientation(DC.sideOrientation), oC._originalBuilderSideOrientation = DC.sideOrientation;
-       return LC(DC).applyToMesh(oC, DC.updatable), oC
+       let {
+         Mq: jF,
+         children: pF,
+         ...tF
+       } = FF;
+       const {
+         t: KF
+       } = (0, HF.C)();
+       return (0, WF.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           jF.onChange(!jF.on)
+         },
+         children: (0, WF.jsx)(oF.d, {
+           ...tF,
+           opensProfileCard: !1,
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L446` → after: `L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1945) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L446)

```diff
-   42983: (CC, DC, lC) => {
+   39063: (FF, jF, pF) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L448` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1947) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L448)

```diff
-       c: () => cC
+       b: () => lF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L450-L455` → after: `L1949-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1949-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1949-L1959) · [Before (L450-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L450-L455)

```diff
-     var oC = lC(39144),
-       aC = lC(42942),
-       PC = lC(42951),
-       AC = lC(42991),
-       KC = lC(42704),
-       LC = lC(40814);
+     var HF = pF(51),
+       oF = pF(1314),
+       vF = pF(2150),
+       WF = pF(84),
+       tF = pF(20),
+       KF = pF(1692),
+       zF = pF(3941),
+       CF = pF(35932),
+       qF = pF(1665),
+       gF = pF(1550),
+       iF = pF(1429);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L458-L480` → after: `L1962-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1962-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1962-L1993) · [Before (L458-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L458-L480)

```diff
-       const DC = [],
-         lC = [],
-         oC = CC.lines,
-         aC = CC.colors,
-         AC = [];
-       let KC = 0;
-       for (let PC = 0; PC < oC.length; PC++) {
-         const CC = oC[PC];
-         for (let oC = 0; oC < CC.length; oC++) {
-           const {
-             x: LC,
-             y: vC,
-             z: bC
-           } = CC[oC];
-           if (lC.push(LC, vC, bC), aC) {
-             const CC = aC[PC],
- ... (7 more removed lines; see GitHub link above)
+       let {
+         worldCode: jF,
+         message: pF
+       } = FF;
+       const {
+         t: lF
+       } = (0, oF.C)(), {
+         isTouchScreen: sF
+       } = (0, tF.p)(["isTouchScreen"]), ZF = WF.featureFlags.canUseInviteLinks, yF = (0, CF.k)(ZF && null === pF), [JF, RF] = (0, zF.h)(), DF = (0, HF.useRef)(null);
+       if (null !== pF) return (0, iF.jsxs)("div", {
+         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
+         children: [(0, iF.jsx)(gF.e, {
+           name: "lock"
+         }), (0, iF.jsx)("span", {
+           children: pF
+         })]
+ ... (16 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L482-L507` → after: `L1995-L2019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L1995-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L1995-L2019) · [Before (L482-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L482-L507)

```diff
-           oC > 0 && (DC.push(KC - 1), DC.push(KC)), KC++
-         }
-       }
-       const LC = new PC.e;
-       return LC.indices = DC, LC.positions = lC, aC && (LC.colors = AC), LC
-     }
- 
-     function bC(CC) {
-       const DC = CC.dashSize || 3,
-         lC = CC.gapSize || 1,
-         aC = CC.dashNb || 200,
-         AC = CC.points,
-         KC = [],
-         LC = [],
-         vC = oC.k.Zero();
-       let bC, cC, hC, kC = 0,
- ... (10 more removed lines; see GitHub link above)
+         }), (0, iF.jsxs)(qF.f, {
+           className: "WorldSocialCopy",
+           disabled: null === hF,
+           onClick: () => {
+             null !== hF && (0, zF.f)(hF, {
+               useShareSheet: bF,
+               onOutcome: FF => {
+                 if ((0, KF.reportAnalyticsClick)({
+                     id: "world_social.copy_link",
+                     value: "copied" !== FF || ZF ? FF : "code"
+                   }), "copied" === FF) RF();
+                 else if ("failed" === FF) {
+                   var jF;
+                   null === (jF = DF.current) || void 0 === jF || jF.focus(), vF.k.showMessage({
+                     translationKey: "partyBar:copyFailed"
+                   })
+ ... (9 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L511-L523` → after: `L2038-L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2038-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2038-L2046) · [Before (L511-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L511-L523)

```diff
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const oC = DC.instance,
-         aC = DC.lines,
-         PC = DC.colors;
-       if (oC) {
-         const CC = oC.getVerticesData(KC.l.PositionKind);
-         let DC, lC;
-         PC && (DC = oC.getVerticesData(KC.l.ColorKind));
-         let AC = 0,
-           LC = 0;
-         for (let oC = 0; oC < aC.length; oC++) {
-           const KC = aC[oC];
-           for (let aC = 0; aC < KC.length; aC++) CC[AC] = KC[aC].x, CC[AC + 1] = KC[aC].y, CC[AC + 2] = KC[aC].z, PC && DC && (lC = PC[oC], DC[LC] = lC[aC].r, DC[LC + 1] = lC[aC].g, DC[LC + 2] = lC[aC].b, DC[LC + 3] = lC[aC].a, LC += 4), AC += 3
+       var pF;
+       return {
+         isError: !1,
+         name: FF,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== jF && void 0 !== jF ? jF : {},
+         nameColour: null !== (pF = null === jF || void 0 === jF ? void 0 : jF.nameColour) && void 0 !== pF ? pF : HF.d,
+         location: {
+           status: "offline"
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L532-L542` → after: `L2051-L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2051-L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2051-L2094) · [Before (L532-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L532-L542)

```diff
-     function hC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const oC = DC.colors ? [DC.colors] : null;
-       return cC(CC, {
-         lines: [DC.points],
-         updatable: DC.updatable,
-         instance: DC.instance,
-         colors: oC,
-         useVertexAlpha: DC.useVertexAlpha,
-         material: DC.material
-       }, lC)
+     function gF(FF) {
+       let {
+         player: jF,
+         isFriend: pF = !1,
+         status: HF,
+         showLocation: KF = void 0 === HF,
+         Mq: qF,
+         onSendFriendRequest: gF,
+         actions: iF,
+         zIndex: lF
+       } = FF;
+       const {
+         t: sF
+       } = (0, oF.C)();
+       let ZF = HF;
+       null !== qF && void 0 !== qF && qF.on && (ZF = (0, CF.jsxs)(CF.Fragment, {
+ ... (28 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L545-L586` → after: `L2097-L2124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2097-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2097-L2124) · [Before (L545-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L545-L586)

```diff
-     function kC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const PC = DC.points,
-         KC = DC.instance,
-         vC = DC.gapSize || 1,
-         cC = DC.dashSize || 3;
-       if (KC) {
-         const CC = CC => {
-           const DC = oC.k.Zero(),
-             lC = CC.length / 6;
-           let aC, AC, LC, vC, bC = 0,
-             cC = 0;
-           for (LC = 0; LC < PC.length - 1; LC++) PC[LC + 1].subtractToRef(PC[LC], DC), bC += DC.length();
-           const hC = bC / lC,
-             kC = KC._creationDataStorage.dashSize,
-             QC = kC * hC / (kC + KC._creationDataStorage.gapSize);
- ... (26 more removed lines; see GitHub link above)
+     function iF(FF) {
+       let {
+         row: jF,
+         Mq: pF,
+         canInvite: HF,
+         invited: vF,
+         onInvite: WF,
+         zIndex: tF
+       } = FF;
+       const {
+         t: zF
+       } = (0, oF.C)(), qF = "online" === jF.place ? KF.f : KF.g;
+       return (0, CF.jsx)(gF, {
+         player: jF.friend,
+         isFriend: !0,
+         status: "here" === jF.place ? zF("worldSocial:inThisWorld") : void 0,
+ ... (12 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L588` → after: `L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2126) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L588)

```diff
-   42991: (CC, DC, lC) => {
+   39056: (FF, jF, pF) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L590-L591` → after: `L2128-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2128-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2128-L2130) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L590-L591)

```diff
-       c: () => hC,
-       g: () => rC
+       b: () => KF,
+       e: () => WF,
+       f: () => zF
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L593-L691` → after: `L2132-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2132-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2132-L2144) · [Before (L593-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L593-L691)

```diff
-     var oC, aC, PC = lC(39268),
-       AC = lC(42704),
-       KC = lC(42942),
-       LC = lC(42998),
-       vC = lC(42843),
-       bC = lC(43001),
-       cC = lC(42405);
-     class hC extends KC.b {
-       _isShaderMaterial(CC) {
-         return !!CC && "ShaderMaterial" === CC.getClassName()
-       }
-       constructor(CC) {
-         let DC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           oC = arguments.length > 5 ? arguments[5] : void 0,
-           aC = arguments.length > 6 ? arguments[6] : void 0,
-           KC = arguments.length > 7 ? arguments[7] : void 0;
- ... (83 more removed lines; see GitHub link above)
+     var HF = pF(51),
+       oF = pF(5744),
+       vF = pF(2150);
+ 
+     function WF(FF) {
+       const jF = {
+         lobbyName: FF,
+         answer: null,
+         response: oF.c.getSocialSettings(FF)
+       };
+       return jF.response.then((FF => {
+         jF.answer = FF
+       })), jF
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L693-L700` → after: `L2146-L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2146-L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2146-L2149) · [Before (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L693-L700)

```diff
-     hC.ForceGLSL = !1;
-     class kC extends LC.c {
-       constructor(CC, DC) {
-         super(CC, DC), this.intersectionThreshold = DC.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
-       }
+     const tF = new Map;
+ 
+     function KF(FF) {
+       tF.set(FF.lobbyName, FF)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L704-L706` → after: `L2152-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2152-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2152-L2214) · [Before (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L704-L706)

```diff
-     function rC() {
-       QC || (QC = !0, KC.b._LinesMeshParser = (CC, DC) => hC.Parse(CC, DC))
-     }(oC = hC.prototype).enableEdgesRendering ?? (oC.enableEdgesRendering = (0, cC.i)("LinesMesh", "enableEdgesRendering")), (aC = kC.prototype).enableEdgesRendering ?? (aC.enableEdgesRendering = (0, cC.i)("InstancedLinesMesh", "enableEdgesRendering"))
+     function zF(FF) {
+       const [jF] = (0, HF.useState)((() => function(FF) {
+         var jF;
+         const pF = null !== (jF = tF.get(FF)) && void 0 !== jF ? jF : null;
+         return null !== pF && void 0 !== pF && pF.answer && "error" in pF.answer ? null : pF
+       }(FF))), [pF, WF] = (0, HF.useState)((() => null !== jF && void 0 !== jF && jF.answer && "settings" in jF.answer ? jF.answer.settings : null)), [KF, zF] = (0, HF.useState)(!0), [CF, qF] = (0, HF.useState)(null !== pF), gF = (0, HF.useRef)(pF);
+       gF.current = pF;
+       const iF = (0, HF.useRef)(0),
+         lF = (0, HF.useRef)(0),
+         sF = (0, HF.useRef)(!1),
+         ZF = (0, HF.useRef)(!0),
+         yF = (0, HF.useCallback)((async jF => {
+           const pF = ++iF.current,
+             HF = await (null !== jF && void 0 !== jF ? jF : oF.c.getSocialSettings(FF));
+           ZF.current && pF === iF.current && (qF(!0), zF(!1), "error" in HF || WF(HF.settings))
+         }), [FF]),
+ ... (47 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L708` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2216) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L708)

```diff
-   40806: (CC, DC, lC) => {
+   39094: (FF, jF, pF) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L710` → after: `L2218-L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2218-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2218-L2219) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L710)

```diff
-       c: () => PC
+       e: () => WF,
+       h: () => vF
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L712-L746` → after: `L2221-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2221-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2221-L2287) · [Before (L712-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L712-L746)

```diff
-     var oC = lC(40814);
-     const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
-       ...CC
-     } : null : CC.clone(DC) : null;
-     class PC {
-       static DeepCopy(CC, DC, lC, PC) {
-         let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const KC = function(CC) {
-           const DC = [];
-           do {
-             const lC = Object.getOwnPropertyNames(CC);
-             for (const CC of lC) - 1 === DC.indexOf(CC) && DC.push(CC)
-           } while (CC = Object.getPrototypeOf(CC));
-           return DC
-         }(CC);
-         for (const vC of KC) {
- ... (19 more removed lines; see GitHub link above)
+     var HF = pF(147);
+     const oF = new Map;
+ 
+     function vF(FF, jF) {
+       var pF;
+       const HF = null !== (pF = oF.get(FF)) && void 0 !== pF ? pF : new Map;
+       HF.set(jF, Date.now()), oF.set(FF, HF)
+     }
+ 
+     function WF(FF) {
+       const jF = oF.get(FF);
+       if (!jF) return [];
+       const pF = Date.now();
+       for (const [oF, vF] of jF) pF - vF >= HF.o && jF.delete(oF);
+       return [...jF.keys()]
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L750-L756` → after: `L2295-L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2295-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2295-L2299) · [Before (L750-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L750-L756)

```diff
-   },
-   40003: (CC, DC, lC) => {
-     function oC() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
-         const DC = 16 * Math.random() | 0;
-         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
-       }))
+ 
+     function zF(FF, jF) {
+       const pF = [];
+       for (let HF = 0; HF < FF.length; HF += jF) pF.push(FF.slice(HF, HF + jF));
+       return pF
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L759` → after: `L2302-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2302-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2302-L2308) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L759)

```diff
-       e: () => oC
+       d: () => tF,
+       g: () => vF,
+       i: () => oF,
+       k: () => HF,
+       o: () => zF,
+       q: () => WF,
+       s: () => KF
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L762` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2311) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L762)

```diff
-   40814: (CC, DC, lC) => {
+   39342: (FF, jF, pF) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L764` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2313) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L764)

```diff
-       c: () => oC
+       d: () => vF
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L766-L817` → after: `L2315-L2331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2315-L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/269.js#L2315-L2331) · [Before (L766-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/269.js#L766-L817)

```diff
-     class oC {
-       static _CheckLimit(CC, DC) {
-         let lC = oC._LogLimitOutputs[CC];
-         return lC ? lC.current++ : (lC = {
-           limit: DC,
-           current: 1
-         }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
-       }
-       static _GenerateLimitMessage(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const lC = oC._LogLimitOutputs[CC];
-         if (!lC || !oC.MessageLimitReached) return;
-         const aC = this._Levels[DC];
-         lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
-       }
-       static _AddLogEntry(CC) {
- ... (36 more removed lines; see GitHub link above)
+     var HF = pF(51),
+       oF = pF(3549);
+ 
+     function vF() {
+       const FF = (0, oF.h)("lobbyLeaderboardInfo");
+       return (0, HF.useMemo)((() => function(FF) {
+         if (null === FF) return null;
+         const jF = Object.entries(FF),
+           pF = jF.filter((FF => {
+             let [, jF] = FF;
+             return void 0 !== jF
+           }));
+         if (pF.length === jF.length) return FF;
+         const HF = Object.fromEntries(pF),
+           oF = Object.keys(FF).filter((FF => !Object.hasOwn(HF, FF)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${oF.join(", ")}`), HF
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [270, 275];
+ export const ids = [270];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L4)

```diff
-   54712: (CC, DC, lC) => {
+   39263: (FF, jF, pF) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L6)

```diff
-       e: () => AC
+       b: () => hF,
+       d: () => DF
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L8-L10` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L9-L26) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L8-L10)

```diff
-     var oC = lC(54648),
-       aC = lC(42521);
-     let PC = !1;
+     var HF = pF(3273),
+       oF = pF(1659),
+       vF = pF(51),
+       WF = pF(7759),
+       tF = pF(3123),
+       KF = pF(1433),
+       zF = pF(2223),
+       CF = pF(2200),
+       qF = pF(1665),
+       gF = pF(1314),
+       iF = pF(39268),
+       lF = pF(1233),
+       sF = pF.n(lF),
+       ZF = pF(1508),
+       yF = pF(1550),
+       JF = pF(1416),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L13-L23` → after: `L29-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L29-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L29-L150) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L13-L23)

```diff
-       PC || (PC = !0, aC.b.prototype._sphericalPolynomialTargetSize = 0, aC.b.prototype.forceSphericalPolynomialsRecompute = function() {
-         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
-       }, Object.defineProperty(aC.b.prototype, "sphericalPolynomial", {
-         get: function() {
-           if (this._texture) {
-             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
-             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = oC.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
-               this._texture._sphericalPolynomial = CC, this._texture._sphericalPolynomialComputed = !0
-             }))), null
-           }
-           return null
+       const {
+         t: FF
+       } = (0, gF.C)(), [jF, pF] = (0, vF.useState)(!1), [lF, hF] = (0, vF.useState)(null), [OF, YF] = (0, vF.useState)(1), [XF, QF] = (0, vF.useState)(!1), [mF, IF] = (0, vF.useState)(!1), MF = (0, vF.useRef)(0), TF = (0, vF.useRef)(!1), LF = (0, vF.useRef)(!1), xF = (0, vF.useRe … [truncated]
+ 
+       function aF() {
+         const FF = null !== lF && void 0 !== lF ? lF : "Rested Speed";
+         zF.gameBridge.send("wakeUp", mF ? FF : null), fF.current = null, pF(!1), hF(null), YF(1), QF(!1), IF(!1)
+       }
+ 
+       function VF() {
+         return !XF && (aF(), !0)
+       }
+       return (0, oF.h)("PlayerPhysicsTypeUpdate", (FF => {
+         FF !== fF.current && (fF.current = FF, FF === WF.o.SLEEPING ? (LF.current || (MF.current = zF.gameBridge.lookup("cameraZoom", null), LF.current = !0), TF.current = !0, zF.gameBridge.send("setCameraZoom", 3), pF(!0), YF(function() {
+           for (const FF of zF.gameBridge.lookup("blocksStandingOn", null)) {
+             if (iF.c.leafBeds.includes(FF)) return console.log(`Found leaf bed: ${FF}`), 1;
+ ... (106 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L25-L26` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L152-L155) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L25-L26)

```diff
-         set: function(CC) {
-           this._texture && (this._texture._sphericalPolynomial = CC)
+         children: jF
+       }) : (0, RF.jsx)(qF.g, {
+         onClick: FF => {
+           oF(pF), FF.stopPropagation()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L28-L39` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L157-L159) · [Before (L28-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L28-L39)

```diff
-         enumerable: !0,
-         configurable: !0
-       }))
-     }
-   },
-   39266: (CC, DC, lC) => {
-     lC.d(DC, {
-       Color3: () => oC.e,
-       e: () => oC.f
-     });
-     var oC = lC(39268);
-     (0, oC.g)()
+         children: jF
+       })
+     }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L41` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L161) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L41)

```diff
-   39847: (CC, DC, lC) => {
+   43335: (FF, jF, pF) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L43` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L163) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L43)

```diff
-       c: () => aC
+       e: () => PF
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L45` → after: `L165-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L165-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L165-L187) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L45)

```diff
-     var oC = lC(39854);
+     var HF = pF(20),
+       oF = pF(23),
+       vF = pF(5291),
+       WF = pF(344),
+       tF = pF(1866),
+       KF = pF(9737),
+       zF = pF(5315),
+       CF = pF(10234),
+       qF = pF(9767),
+       gF = pF(9748),
+       iF = pF(9773),
+       lF = pF(1603),
+       sF = pF(1928),
+       ZF = pF(9780),
+       yF = pF(10194),
+       JF = pF(10349),
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L47-L74` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L189-L190) · [Before (L47-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L47-L74)

```diff
-       static GetPlanes(CC) {
-         const DC = [];
-         for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
-         return aC.GetPlanesToRef(CC, DC), DC
-       }
-       static GetNearPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
-       }
-       static GetFarPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
-       }
-       static GetLeftPlaneToRef(CC, DC) {
-         const lC = CC.m;
-         DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
- ... (12 more removed lines; see GitHub link above)
+       constructor() {
+         this.lostAtMs = null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L76-L77` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L192-L193) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L76-L77)

```diff
-       static GetPlanesToRef(CC, DC) {
-         aC.GetNearPlaneToRef(CC, DC[0]), aC.GetFarPlaneToRef(CC, DC[1]), aC.GetLeftPlaneToRef(CC, DC[2]), aC.GetRightPlaneToRef(CC, DC[3]), aC.GetTopPlaneToRef(CC, DC[4]), aC.GetBottomPlaneToRef(CC, DC[5])
+       update(FF, jF) {
+         return FF ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= jF, jF - this.lostAtMs >= 250)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L79-L82` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L195-L196) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L79-L82)

```diff
-       static IsPointInFrustum(CC, DC) {
-         for (let lC = 0; lC < 6; lC++)
-           if (DC[lC].dotCoordinate(CC) < 0) return !1;
-         return !0
+       reset() {
+         this.lostAtMs = null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L92-L166` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L200-L201) · [Before (L92-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L92-L166)

```diff
-       constructor(CC, DC, lC, aC) {
-         this.normal = new oC.k(CC, DC, lC), this.d = aC
-       }
-       OaC() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let CC = this.normal.getHashCode();
-         return CC = 397 * CC ^ this.d, CC
-       }
- ... (59 more removed lines; see GitHub link above)
+       constructor(FF, jF) {
+         this.press = FF, this.release = jF, this.downAtMs = null, this.token = null, this.latched = !1
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L168-L190` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L203-L205) · [Before (L168-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L168-L190)

```diff
-     }
-     aC._TmpMatrix = oC.d.Identity()
-   },
-   39136: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       Matrix: () => oC.d,
-       Quaternion: () => oC.e,
-       RegisterMathVector: () => oC.f,
-       TmpVectors: () => oC.g,
-       Vector2: () => oC.i,
-       tQ: () => oC.k,
-       Vector4: () => oC.l
-     });
-     var oC = lC(39144);
-     (0, oC.f)()
-   },
- ... (7 more removed lines; see GitHub link above)
+       update(FF, jF, pF, HF) {
+         if (FF && null === this.downAtMs) return this.downAtMs = pF, this.latched = HF, void(this.token = this.press(HF));
+         null !== this.downAtMs && (this.latched ? FF && this.end() : !jF && pF - this.downAtMs >= 40 && this.end())
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L192-L193` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L207-L208) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L192-L193)

```diff
-       toGlobal(CC, DC) {
-         return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L195-L196` → after: `L210-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L210-L211) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L195-L196)

```diff
-       toGlobalToRef(CC, DC, lC) {
-         return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
+       unlatch() {
+         this.latched = !1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L198-L199` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L213-L214) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L198-L199)

```diff
-       clone() {
-         return new oC(this.x, this.y, this.width, this.height)
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L201-L214` → after: `L216-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L216-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L216-L218) · [Before (L201-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L201-L214)

```diff
-     }
-   },
-   54648: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => vC
-     });
-     var oC = lC(39144),
-       aC = lC(39177),
-       PC = lC(42517),
-       AC = lC(39147),
-       KC = lC(39268);
-     class LC {
-       constructor(CC, DC, lC, oC) {
-         this.name = CC, this.worldAxisForNormal = DC, this.worldAxisForFileX = lC, this.worldAxisForFileY = oC
+       end() {
+         const FF = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(FF)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L217-L241` → after: `L221-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L221-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L221-L275) · [Before (L217-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L217-L241)

```diff
-     class vC {
-       static _NearestPow2Floor(CC) {
-         return CC <= 1 ? 1 : 1 << Math.floor(Math.log2(CC))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(CC) {
-         if (!CC.isCube) return null;
-         CC.YV()?.eQ().flushFramebuffer();
-         const DC = CC.getSize().width,
-           lC = CC._sphericalPolynomialTargetSize,
-           oC = lC > 0 ? this._NearestPow2Floor(lC) : 0,
-           aC = !CC.noMipmap && !0 === CC._texture?.generateMipMaps,
-           PC = oC > 0 && oC < DC && aC,
-           AC = PC ? Math.max(0, Math.round(Math.log2(DC / oC))) : 0,
-           KC = PC ? Math.max(1, Math.floor(DC / Math.pow(2, AC))) : DC,
-           LC = CC.readPixels(0, AC, void 0, !1),
-           vC = CC.readPixels(1, AC, void 0, !1);
- ... (9 more removed lines; see GitHub link above)
+     const IF = {
+         kind: "specialAction",
+         action: "SpecialAction2"
+       },
+       MF = FF => {
+         let jF = null;
+         const pF = new XF.d,
+           HF = () => {
+             jF && (((FF, jF, pF) => {
+               switch (pF.kind) {
+                 case "reload":
+                   return void jF.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void jF.specialActionUp(pF.action);
+                 case "customButton":
+                   return void hF.gameBridge.send("pressCustomButton", {
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L243-L283` → after: `L277-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L277-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L277-L286) · [Before (L243-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L243-L283)

```diff
-               const CC = 4;
-               aC = this._DownsampleFace(aC, DC, oC, CC), PC = this._DownsampleFace(PC, DC, oC, CC), AC = this._DownsampleFace(AC, DC, oC, CC), LC = this._DownsampleFace(LC, DC, oC, CC), vC = this._DownsampleFace(vC, DC, oC, CC), bC = this._DownsampleFace(bC, DC, oC, CC), cC = oC
-             }
-             const hC = {
-               size: cC,
-               right: PC,
-               left: aC,
-               up: AC,
-               down: LC,
-               front: vC,
-               back: bC,
-               format: 5,
-               type: aC instanceof Float32Array ? 1 : 0,
-               gammaSpace: QC
-             };
-             CC(this.ConvertCubeMapToSphericalPolynomial(hC))
- ... (25 more removed lines; see GitHub link above)
+               const FF = pF.update(tF.wasPressed(ZF), tF.isHeld(ZF), zF, CF);
+               "tap" === FF ? vF(WF, lF, [ZF], zF) : "hold" === FF && (qF.d.consumeButton(ZF), oF.l.Hq(DF.k, iF))
+             } else pF.release(), tF.wasPressed(ZF) && vF(WF, lF, [ZF], zF);
+             jF && zF - jF.atMs >= 40 && !jF.heldBy.some((FF => (0, bF.K)(tF.frame.values, FF))) && HF()
+           },
+           pressPicked: (FF, jF) => {
+             vF(FF, jF, [(0, KF.j)("menuConfirm"), (0, KF.j)("actionButton")], performance.now())
+           },
+           release: () => {
+             pF.release(), HF(), (0, YF.b)(null), (0, YF.c)(!1)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L286-L289` → after: `L289-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L289-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L289-L318) · [Before (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L286-L289)

```diff
-         if (CC instanceof Float32Array) return AC;
-         const vC = new(0, CC.constructor)(PC);
-         for (let bC = 0; bC < PC; bC++) vC[bC] = AC[bC] + .5 | 0;
-         return vC
+       };
+     var TF = pF(9722);
+     var LF = pF(43330),
+       xF = pF(10289),
+       fF = pF(3581),
+       aF = pF(9759),
+       VF = pF(10383);
+     var EF = pF(43325),
+       dF = pF(10387),
+       nF = pF(43339),
+       BF = pF(10367),
+       AF = pF(10291),
+       UF = pF(10297),
+       eF = pF(10299);
+     class GF {
+       constructor(FF) {
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L291-L335` → after: `L320-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L320-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L320-L493) · [Before (L291-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L291-L335)

```diff
-       static ConvertCubeMapToSphericalPolynomial(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const lC = DC > 0 ? this._NearestPow2Floor(DC) : 0;
-         if (lC > 0 && CC.size > lC) {
-           const DC = 5 === CC.format ? 4 : 3,
-             oC = ["right", "left", "up", "down", "front", "back"],
-             aC = {};
-           for (const PC of oC) aC[PC] = this._DownsampleFace(CC[PC], CC.size, lC, DC);
-           CC = {
-             ...CC,
-             ...aC,
-             size: lC
-           }
-         }
-         const oC = new PC.e;
-         let LC = 0;
- ... (29 more removed lines; see GitHub link above)
+     }
+     var SF = pF(10197),
+       wF = pF(10256);
+     const cF = () => SF.d[(0, gF.h)().tapHoldTime].wheelMs,
+       uF = () => ((0, CF.e)(), (0, wF.e)("controllerMenuKey")),
+       rF = (FF, jF, pF) => new mF((pF => {
+         const HF = FF.bodies();
+         return {
+           bodies: HF,
+           press: jF(HF, pF)
+         }
+       }), (FF => {
+         let {
+           bodies: jF,
+           press: HF
+         } = FF;
+ ... (158 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L337-L338` → after: `L495-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L495-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L495-L512) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L337-L338)

```diff
-             kC += bC
-           }
+           }),
+           bj = (0, LF.g)(FF),
+           Oj = (() => {
+             const FF = oF.l.subscribe(TF.b, (FF => {
+               !FF && (0, iF.i)() && "inGame" === HF.e.get("gameState") && oF.l.Hq("showBottomMessage", {
+                 message: [{
+                   translationKey: "controller:disconnected"
+                 }],
+                 timeoutLength: 3e3,
+                 type: "Warning"
+               })
+             }));
+             return () => {
+               oF.l.unsubscribe(FF)
+             }
+           })();
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L365` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L516) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L365)

```diff
-   54687: (CC, DC, lC) => {
+   43330: (FF, jF, pF) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L367` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L518-L520) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L367)

```diff
-       d: () => PC
+       c: () => lF,
+       g: () => ZF,
+       j: () => iF
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L369-L406` → after: `L522-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L522-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L522-L546) · [Before (L369-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L369-L406)

```diff
-     var oC = lC(54675),
-       aC = lC(54691);
-     class PC {
-       static ExpandRGBDTexture(CC) {
-         const DC = CC._texture;
-         if (!DC || !CC.isRGBD) return;
-         const aC = DC.eQ(),
-           PC = aC.getCaps(),
-           AC = DC.isReady;
-         let KC = !1;
-         PC.textureHalfFloatRender && PC.textureHalfFloatLinearFiltering ? (KC = !0, DC.type = 2) : PC.textureFloatRender && PC.textureFloatLinearFiltering && (KC = !0, DC.type = 1), KC && (DC.isReady = !1, DC._isRGBD = !1, DC.invertY = !1);
-         const LC = async () => {
-           const PC = aC.isWebGPU,
-             AC = PC ? 1 : 0;
-           DC.isReady = !1, PC ? await lC.e(666).then((() => lC(65190))) : await lC.e(648).then((() => lC(65195)));
-           const KC = new oC.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, aC, !1, void 0, DC.type, void 0, null, !1, void 0, AC);
- ... (22 more removed lines; see GitHub link above)
+     var HF = pF(1433),
+       oF = pF(5291),
+       vF = pF(10334),
+       WF = pF(39263),
+       tF = pF(1987),
+       KF = pF(1310),
+       zF = pF(9780),
+       CF = pF(10239),
+       qF = pF(10354);
+     const gF = {
+         emoteWheel: vF.g,
+         quickChatWheel: CF.c,
+         actionWheel: qF.r
+       },
+       iF = Object.keys(gF),
+       lF = "dead",
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L420` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L549) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L420)

```diff
-   54730: (CC, DC, lC) => {
+   43325: (FF, jF, pF) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L422` → after: `L551-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L551-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L551-L558) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L422)

```diff
-       d: () => aC
+       e: () => oF,
+       i: () => KF,
+       j: () => tF,
+       n: () => CF,
+       q: () => WF,
+       r: () => vF,
+       v: () => zF,
+       z: () => qF
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L425-L457` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L562-L563) · [Before (L425-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L425-L457)

```diff
-       constructor(CC) {
-         this._pendingActions = new Array, this._workerInfos = CC.map((CC => ({
-           workerPromise: Promise.resolve(CC),
-           idle: !0
-         })))
-       }
-       dispose() {
-         for (const CC of this._workerInfos) CC.workerPromise.then((CC => {
-           CC.terminate()
-         }));
-         this._workerInfos.length = 0, this._pendingActions.length = 0
-       }
-       push(CC) {
-         this._executeOnIdleWorker(CC) || this._pendingActions.push(CC)
-       }
-       _executeOnIdleWorker(CC) {
- ... (17 more removed lines; see GitHub link above)
+       constructor() {
+         this.fullTiltSinceMs = null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L459-L467` → after: `L565-L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L565-L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L565-L571) · [Before (L459-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L459-L467)

```diff
-       push(CC) {
-         if (!this._executeOnIdleWorker(CC))
-           if (this._workerInfos.length < this._maxWorkers) {
-             const DC = {
-               workerPromise: this._createWorkerAsync(),
-               idle: !1
-             };
-             this._workerInfos.push(DC), this._execute(DC, CC)
-           } else this._pendingActions.push(CC)
+       update(FF, jF, pF) {
+         const oF = (0, HF.i)(FF, jF.lookDeadzone);
+         if (Math.hypot(oF.x, oF.y) < .9 || Math.abs(oF.x) < Math.abs(oF.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = pF);
+         const vF = (WF = jF.lookSensitivityX, Math.min(1, 100 / WF));
+         var WF;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (pF - this.fullTiltSinceMs - 250 * vF) / (200 * vF)))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L469-L479` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L573-L574) · [Before (L469-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L469-L479)

```diff
-       _execute(CC, DC) {
-         CC.timeoutId && (clearTimeout(CC.timeoutId), delete CC.timeoutId), super._execute(CC, ((lC, oC) => {
-           DC(lC, (() => {
-             oC(), CC.idle && (CC.timeoutId = setTimeout((() => {
-               CC.workerPromise.then((CC => {
-                 CC.terminate()
-               }));
-               const DC = this._workerInfos.indexOf(CC); - 1 !== DC && this._workerInfos.splice(DC, 1)
-             }), this._options.idleTimeElapsedBeforeRelease))
-           }))
-         }))
+       reset() {
+         this.fullTiltSinceMs = null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L482-L484` → after: `L577-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L577-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L577-L658) · [Before (L482-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L482-L484)

```diff
-     aC.DefaultOptions = {
-       idleTimeElapsedBeforeRelease: 1e3
-     }
+     const vF = (FF, jF, pF, oF, vF) => {
+         let WF = 1;
+         return "boost" === pF.lookCurve ? WF = FF.update(jF, pF, vF) : FF.reset(),
+           function(FF, jF) {
+             let {
+               yawBoost: pF = 1,
+               aiming: oF = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const vF = (0, HF.h)((0, HF.i)(FF, jF.lookDeadzone), jF.lookCurve),
+               WF = 220 * Math.PI / 180,
+               tF = oF ? jF.aimLookSensitivity / 100 : 1,
+               KF = jF.lookSensitivityX / 100 * tF,
+               zF = jF.lookSensitivityY / 100 * tF;
+             return {
+               yawRadPerSec: vF.x * WF * KF * pF * (jF.invertLookX ? -1 : 1),
+               pitchRadPerSec: vF.y * WF * .7 * zF * (jF.invertLookY ? -1 : 1)
+ ... (66 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L486-L613` → after: `L660-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L660-L663) · [Before (L486-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L486-L613)

```diff
-   65063: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       AbstractThreeMfSerializer: () => GK,
-       BVHExporter: () => BA,
-       ContentTypeFileName: () => rK,
-       DefaultXmlSerializerFormatOptions: () => HA,
-       DefaultXmlSerializerNumberOptions: () => VA,
-       EXT_lights_area: () => Xa,
-       EXT_mesh_gpu_instancing: () => Jo,
-       EXT_texture_avif: () => AA,
-       EXT_texture_webp: () => lA,
-       GLTF2Export: () => qo,
-       GLTFData: () => vC,
-       GetXmlFieldMeta: () => qA,
-       GetXmlName: () => tA,
-       IsQualifiedName: () => sA,
- ... (112 more removed lines; see GitHub link above)
+   43339: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => oF,
+       f: () => HF
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L615-L679` → after: `L665-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L665-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L665-L686) · [Before (L615-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L615-L679)

```diff
-     var oC = lC(39136),
-       aC = lC(65022),
-       PC = lC(42843);
-     class AC {
-       static OBJ(CC, DC, lC, AC) {
-         const KC = [];
-         let LC = 1,
-           vC = 1;
-         DC && (lC || (lC = "mat"), KC.push("mtllib " + lC + ".mtl"));
-         for (let bC = 0; bC < CC.length; bC++) {
-           const lC = CC[bC],
-             cC = lC.name || `mesh${bC}}`;
-           KC.push(`o ${cC}`);
-           let hC = null;
-           if (AC) {
-             const CC = lC.computeWorldMatrix(!0);
- ... (49 more removed lines; see GitHub link above)
+     const HF = FF => {
+       let {
+         mode: jF,
+         sneakHeld: pF,
+         sneakPressed: HF,
+         sneakTogglePressed: oF,
+         descending: vF,
+         canCrouch: WF,
+         toggled: tF
+       } = FF;
+       return WF ? vF ? {
+         crouchHeld: pF,
+         toggled: !1
+       } : "hold" === jF ? {
+         crouchHeld: pF,
+         toggled: oF ? !tF : tF
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L681-L683` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L688) · [Before (L681-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L681-L683)

```diff
-     }
-     var KC = 0,
-       LC = lC(54484);
+     };
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L686` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L691) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L686)

```diff
-         this.files = {}
+         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L688-L689` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L693-L694) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L688-L689)

```diff
-       get glTFFiles() {
-         return this.files
+       lostToPadScreen() {
+         this.regainPending = !0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L691-L697` → after: `L696-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L696-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L696-L702) · [Before (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L691-L697)

```diff
-       downloadFiles() {
-         for (const CC in this.files) {
-           const DC = this.files[CC],
-             lC = new Blob([DC], {
-               type: (0, LC.c)(CC)
-             });
-           aC.Tools.Download(lC, CC)
+       filter(FF, jF) {
+         this.regainPending && (this.regainPending = !1, this.regainedAtMs = jF, this.graceEndsMs = jF + 500);
+         const pF = jF < this.graceEndsMs;
+         return pF && (FF.sneakPressed || FF.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, jF + 300))), FF.sneakHeld ? pF && FF.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
+           sneakHeld: FF.sneakHeld && !this.ignoringHeld,
+           sneakPressed: FF.sneakPressed && !this.ignoringHeld,
+           sneakTogglePressed: FF.sneakTogglePressed && !pF
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L701-L748` → after: `L706-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L706-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L706-L761) · [Before (L701-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L701-L748)

```diff
-     var bC = lC(43496),
-       cC = lC(43441),
-       hC = lC(54469),
-       kC = lC(43451),
-       QC = lC(42352),
-       rC = lC(39165),
-       yC = lC(39266),
-       iC = lC(39177);
-     const XC = iC.HighestCommonFactor,
-       RC = {
-         ...iC,
-         TwoPi: 2 * Math.PI,
-         Sign: Math.sign,
-         Log2: Math.log2,
-         HCF: XC
-       };
- ... (32 more removed lines; see GitHub link above)
+   },
+   43315: (FF, jF, pF) => {
+     pF(10387)
+   },
+   43319: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => RF
+     });
+     var HF = pF(23),
+       oF = pF(10334),
+       vF = pF(10346),
+       WF = pF(9737),
+       tF = pF(9767),
+       KF = pF(9748),
+       zF = pF(43325),
+       CF = pF(43330),
+ ... (40 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L750` → after: `L763-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L763-L766) · [Before (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L750)

```diff
-         return CC[lC]
+       }],
+       ZF = () => {
+         var FF;
+         return null !== (FF = sF.find((FF => FF.isOpen()))) && void 0 !== FF ? FF : null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L752-L980` → after: `L768-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L768-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/270.js#L768-L799) · [Before (L752-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/270.js#L752-L980)

```diff
-       MC = CC => dC(CC, "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEACAYAAABccqhmAAAgAElEQVR42u29yY5tWXIlZnbuiSaTbZFUkZRKrCKhElASQA0EoQABgn6hJvoXzfUP+gP9hWb6Bg00IgRoQJaKqUxmZmTEe8/v0uB2u7Fm2T7HIyIrnz88uPvt3f2a2WrMbOvf/u3PvvzP/sUf/N6//i8vf/lv/3v5H//d//Sb//Uq/5u8yf8hV/m/5 … [truncated]
-       IC = CC => dC(CC, "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAIAAAD8GO2jAAAF9UlEQVR4nGWVy64eVxGF16X27u7/HMcyuZGYAINwmTBigngBXoc34El4B0ZMGDJjFCExQUIKiRKZYBITHdvn/L1rF4P+c+yEUqmH9WmtrrWLkdB4C1/91h/9yn947D8+8CfdlBeGGAMtqwNd6K7VWAJrw9qwLtw2nDaernh6wKuHPD3S1Vs6vaPT9 … [truncated]
-       eC = CC => dC(CC, "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAABGSklEQVR42u3cx4tb6brvcf0DmmpUoxrUoAY1KCgwFAZjME1jjGmMTWNs2tjY2MY2DjjinHPOOeec3dXOOeecU2VlaSksSc/9aq1X0pJKqmD3Dn3upvnCSe197v38nlfS2fscW1x+kbCMloAsFY/skEY5KbVySb7JXfkoT+WtvJGX8ol/67s8lDr+o … [truncated]
-     var qC = lC(42644),
-       tC = lC(39144),
-       FC = lC(42704),
-       JC = lC(42837),
-       OC = lC(42899);
-     class VC extends JC.c {
-       constructor() {
-         super(...arguments), this.BRDF_V_HEIGHT_CORRELATED = !1, this.MS_BRDF_ENERGY_CONSERVATION = !1, this.SPHERICAL_HARMONICS = !1, this.SPECULAR_GLOSSINESS_ENERGY_CONSERVATION = !1, this.MIX_IBL_RADIANCE_WITH_IRRADIANCE = !0, this.LEGACY_SPECULAR_ENERGY_CONSERVATION = !1, thi … [truncated]
-       }
-     }
-     let HC = (() => {
-       var CC, DC, lC, oC, aC, PC, AC, KC, LC, vC;
-       let bC, cC, hC, kC, QC, rC, yC, iC, XC, RC = OC.e,
- ... (213 more removed lines; see GitHub link above)
+       yF = FF => (0, WF.N)(FF.openButton()),
+       JF = (FF, jF) => !(0, gF.K)(FF.frame.values, jF),
+       RF = () => {
+         let FF = null,
+           jF = !1,
+           pF = !1;
+         return tF.d.register({
+           name: "wheel",
+           isActive: () => null !== ZF(),
+           peek: () => {
+             const FF = ZF();
+             return FF && yF(FF) ? null : {
+               over: "gameplay",
+               stick: (0, KF.h)().swapSticks ? "right" : "left"
+             }
+           },
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   39165: (CC, DC, lC) => {
+   40787: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L15` → after: `L8-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L610) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L15)

```diff
-     var oC = lC(39174);
-     class aC {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
+     var HF = pF(182),
+       oF = pF(39960);
+     const vF = 1.2,
+       WF = {
+         poseRig: "golem",
+         physicsBodyDimensions: {
+           width: .5,
+           height: 2.5
+         },
+         hitBoxDimensions: {
+           width: 2.2,
+           height: 2.8
+         },
+         eyeHeight: 2.3,
+         rideHeight: 2.3,
+         QW: .5,
+ ... (587 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L19` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L613) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L19)

```diff
-   39157: (CC, DC, lC) => {
+   39390: (FF, jF, pF) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L23-L32` → after: `L617-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L617-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L617-L773) · [Before (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L23-L32)

```diff
-     class oC {
-       static SetMatrixPrecision(CC) {
-         if (oC.MatrixTrackPrecisionChange = !1, CC && !oC.MatrixUse64Bits && oC.MatrixTrackedMatrices)
-           for (let DC = 0; DC < oC.MatrixTrackedMatrices.length; ++DC) {
-             const CC = oC.MatrixTrackedMatrices[DC],
-               lC = CC._m;
-             CC._m = new Array(16);
-             for (let DC = 0; DC < 16; ++DC) CC._m[DC] = lC[DC]
-           }
-         oC.MatrixUse64Bits = CC, oC.MatrixCurrentType = oC.MatrixUse64Bits ? Array : Float32Array, oC.MatrixTrackedMatrices = null
+     const HF = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (141 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L37` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L777) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L37)

```diff
-   39179: (CC, DC, lC) => {
+   39968: (FF, jF, pF) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L39-L44` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L779) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L39-L44)

```diff
-       c: () => KC,
-       g: () => vC,
-       i: () => LC,
-       m: () => oC,
-       n: () => PC,
-       p: () => AC
+       c: () => WF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L46` → after: `L781-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L781-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L781-L786) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L46)

```diff
-     class oC {}
+     var HF = pF(375),
+       oF = pF.n(HF),
+       vF = pF(2197);
+     let WF;
+     var tF, KF, zF, CF, qF, gF, iF, lF, sF;
+     const ZF = [2, 0, 1, 8, 136, 18, 107, 7, 110, "f", "d", 255, "length", 3, "b", 72, "undefined", void 0, 114, "c", "a", 63, 6, "fromCodePoint", 12, "push", 37, 152, 82, 81, 91, "e", 8191, 88, 13, 14, 113, 80, 121, 5, 4, 40, 16, 512, 235, 94, 33, 176, 219, 15, "h", 173, 9, 180, … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L48-L49` → after: `L788-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L788-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L788-L800) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L48-L49)

```diff
-     function aC(CC) {
-       CC.updateFlag = oC._UpdateFlagSeed++
+     function yF(...FF) {
+       return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = function(...FF) {
+         for (IF(FF[ZF[12]] = ZF[2], FF[ZF[5]] = 'Js50]/!7$)+cQX,vw1l3Z[{6H"R(S:KU=fzTFxPp^.?dy2<u@EmCeMhi~>ka}D|t;8BLgV9q`_r#oY%A4jIOGWbnN&*', FF[ZF[0]] = "" + (FF[ZF[1]] || ""), FF[-ZF[4]] = FF[ZF[0]].length, FF[ZF[10]] = [], FF[ZF[8]] = ZF[1], FF[ZF[9]] = ZF[1], FF[ZF[7]] = -ZF … [truncated]
+           if (FF[-ZF[6]] = FF[ZF[5]].indexOf(FF[ZF[0]][FF[ZF[3]]]), FF[-ZF[6]] !== -ZF[2])
+             if (FF[ZF[7]] < ZF[1]) FF[ZF[7]] = FF[-ZF[6]];
+             else {
+               IF(FF[ZF[7]] += FF[-ZF[6]] * ZF[30], FF[ZF[8]] |= FF[ZF[7]] << FF[ZF[9]], FF[ZF[9]] += (FF[ZF[7]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
+               do {
+                 IF(FF[ZF[10]].push(FF[ZF[8]] & ZF[11]), FF[ZF[8]] >>= ZF[3], FF[ZF[9]] -= ZF[3])
+               } while (FF[ZF[9]] > ZF[7]);
+               FF[ZF[7]] = -ZF[2]
+             } return FF[ZF[7]] > -ZF[2] && FF[ZF[10]].push((FF[ZF[8]] | FF[ZF[7]] << FF[ZF[9]]) & ZF[11]), JF(FF[ZF[10]])
+       }(KF[FF[ZF[1]]]) : tF[FF[ZF[1]]]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L52-L88` → after: `L803-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L803-L804) · [Before (L52-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L52-L88)

```diff
-     function PC(CC, DC, lC) {
-       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       const aC = CC.OaC(),
-         PC = DC.OaC(),
-         AC = aC[0],
-         KC = aC[1],
-         LC = aC[2],
-         vC = aC[3],
-         bC = aC[4],
-         cC = aC[5],
-         hC = aC[6],
-         kC = aC[7],
-         QC = aC[8],
-         rC = aC[9],
-         yC = aC[10],
-         iC = aC[11],
- ... (21 more removed lines; see GitHub link above)
+     function JF(...FF) {
+       return FF[ZF[12]] = ZF[2], typeof CF !== ZF[16] && CF ? (new CF).decode(new qF(FF[ZF[1]])) : typeof gF !== ZF[16] && gF ? gF.from(FF[ZF[1]]).toString("utf-8") : sF(FF[ZF[1]])
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L91-L94` → after: `L807-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L807-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L807-L859) · [Before (L91-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L91-L94)

```diff
-     function AC(CC, DC, lC) {
-       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       PC(CC, DC, lC.OaC(), oC), aC(lC)
-     }
+     function RF() {}
+     IF(tF = {}, KF = ["D@hUh<aX3QJuc5", "|6a:*_*^a$Xwc5=:ICPe{mi6X,", "Kz1(,Fx70h+Kj@9PAc;)+FACAl?i}a/3fz97QrQH$+CoZunz+xx7", "}ZJhzT]lKB*<!DK?G2N_(OJF0", 'IZr=*P&TUtswc5s6g0"#1|ftL>M]>Hn.B2MSZmutac', 'xCPeRPGH?ci_Rjc"1s', "v=uS/Vy4c18T.wNww>Zi6OWVlhuo!PD:NSN!", 'g!po_on6z38t3R#R … [truncated]
+       IF(FF[ZF[12]] = ZF[1], FF[ZF[14]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], FF[ZF[2]] = ZF[17], FF[ZF[0]] = []);
+       try {
+         IF(FF[ZF[2]] = Object, FF[ZF[0]][ZF[25]]("".__proto__.constructor.name))
+       } catch (KF) {}
+       FF: for (FF[ZF[13]] = ZF[1]; FF[ZF[13]] < FF[ZF[14]][ZF[12]]; FF[ZF[13]]++) try {
+         for (FF[ZF[2]] = FF[ZF[14]][FF[ZF[13]]](), FF[ZF[15]] = ZF[1]; FF[ZF[15]] < FF[ZF[0]][ZF[12]]; FF[ZF[15]]++)
+ ... (37 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L96-L99` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L861-L862) · [Before (L96-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L96-L99)

```diff
-     function KC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const oC = CC.OaC();
-       DC[lC] = oC[0], DC[lC + 1] = oC[1], DC[lC + 2] = oC[2], DC[lC + 3] = oC[3], DC[lC + 4] = oC[4], DC[lC + 5] = oC[5], DC[lC + 6] = oC[6], DC[lC + 7] = oC[7], DC[lC + 8] = oC[8], DC[lC + 9] = oC[9], DC[lC + 10] = oC[10], DC[lC + 11] = oC[11], DC[lC + 12] = oC[12], DC[lC + 13]  … [truncated]
+     function IF() {
+       IF = function() {}
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L102-L105` → after: `L900-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L900-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L900-L973) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L102-L105)

```diff
-     function LC(CC, DC) {
-       const lC = vC(CC, DC.OaC());
-       return lC && aC(DC), lC
-     }
+         function sF(...FF) {
+           return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = lF(KF[FF[ZF[1]]]) : tF[FF[ZF[1]]]
+         }
+ 
+         function XF(...FF) {
+           function jF(...FF) {
+             return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = function(...FF) {
+               for (IF(FF[ZF[12]] = ZF[2], FF[ZF[20]] = 'NrM3fZ>c~S1|i29#."uT;_6n8(Vpkv<gb4)?yBqe&zl+`jQ!LP%E=[mJ^x}FK{G],*hW0s5/w$aRU@7DYtAXOCHdoI:', FF[-ZF[93]] = "" + (FF[ZF[1]] || ""), FF[-ZF[92]] = FF[-ZF[93]].length, FF[ZF[94]] = [], FF[ZF[95]] = ZF[1], FF[ZF[9]] = ZF[1], FF … [truncated]
+                 if (FF[ZF[52]] = FF[ZF[20]].indexOf(FF[-ZF[93]][FF[ZF[3]]]), FF[ZF[52]] !== -ZF[2])
+                   if (FF[ZF[76]] < ZF[1]) FF[ZF[76]] = FF[ZF[52]];
+                   else {
+                     IF(FF[ZF[76]] += FF[ZF[52]] * ZF[30], FF[ZF[95]] |= FF[ZF[76]] << FF[ZF[9]], FF[ZF[9]] += (FF[ZF[76]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
+                     do {
+                       IF(FF[ZF[94]].push(FF[ZF[95]] & ZF[11]), FF[ZF[95]] >>= ZF[3], FF[ZF[9]] -= ZF[3])
+                     } while (FF[ZF[9]] > ZF[7]);
+                     FF[ZF[76]] = -ZF[2]
+ ... (58 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L107-L162` → after: `L975-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L975-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L975-L1001) · [Before (L107-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L107-L162)

```diff
-     function vC(CC, DC) {
-       const lC = CC.OaC(),
-         oC = lC[0],
-         aC = lC[1],
-         PC = lC[2],
-         AC = lC[3],
-         KC = lC[4],
-         LC = lC[5],
-         vC = lC[6],
-         bC = lC[7],
-         cC = lC[8],
-         hC = lC[9],
-         kC = lC[10],
-         QC = lC[11],
-         rC = lC[12],
-         yC = lC[13],
- ... (40 more removed lines; see GitHub link above)
+         function fF(...FF) {
+           return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = xF(KF[FF[ZF[1]]]) : tF[FF[ZF[1]]]
+         }
+         let aF = FF[ZF[0]][fF(166) + fF(ZF[71])] * iF;
+         if (!zF) {
+           function EF(...FF) {
+             for (IF(FF[ZF[12]] = ZF[2], FF[-ZF[99]] = '$oiAqP*BC)XsQ<V{5"Lh,M=v.g?jwS1T&]Ga[WznmcxYf%6O(Hkr/EbF^p|UZyu!7J:~R9`8;ND_2de03@4l#}+K>tI', FF[ZF[0]] = "" + (FF[ZF[1]] || ""), FF[-ZF[101]] = FF[ZF[0]].length, FF[ZF[10]] = [], FF[ZF[39]] = ZF[1], FF[-ZF[102]] = ZF[1], FF[ … [truncated]
+               if (FF[ZF[52]] = FF[-ZF[99]].indexOf(FF[ZF[0]][FF[ZF[50]]]), FF[ZF[52]] !== -ZF[2])
+                 if (FF[ZF[8]] < ZF[1]) FF[ZF[8]] = FF[ZF[52]];
+                 else {
+                   IF(FF[ZF[8]] += FF[ZF[52]] * ZF[30], FF[ZF[39]] |= FF[ZF[8]] << FF[-ZF[102]], FF[-ZF[102]] += (FF[ZF[8]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
+                   do {
+                     IF(FF[ZF[10]].push(FF[ZF[39]] & ZF[11]), FF[ZF[39]] >>= ZF[3], FF[-ZF[102]] -= ZF[3])
+                   } while (FF[-ZF[102]] > ZF[7]);
+                   FF[ZF[8]] = -ZF[2]
+                 } return FF[ZF[8]] > -ZF[2] && FF[ZF[10]].push((FF[ZF[39]] | FF[ZF[8]] << FF[-ZF[102]]) & ZF[11]), JF(FF[ZF[10]])
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L166` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L1004) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L166)

```diff
-   39144: (CC, DC, lC) => {
+   39960: (FF, jF, pF) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L168-L174` → after: `L1006-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1006-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L1006-L1007) · [Before (L168-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L168-L174)

```diff
-       d: () => rC,
-       e: () => QC,
-       f: () => EC,
-       g: () => iC,
-       i: () => cC,
-       k: () => hC,
-       l: () => kC
+       c: () => KF,
+       e: () => tF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L176-L2742` → after: `L1009-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1009-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L1009-L1051) · [Before (L176-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L176-L2742)

```diff
-     var oC = lC(39147),
-       aC = lC(39150),
-       PC = lC(39157),
-       AC = lC(39165),
-       KC = lC(39177),
-       LC = lC(39179),
-       vC = lC(39182);
-     const bC = CC => parseInt(CC.toString().replace(/\W/g, ""));
-     class cC {
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         this.x = CC, this.y = DC
-       }
-       toString() {
-         return `{X: ${this.x} Y: ${this.y}}`
- ... (2551 more removed lines; see GitHub link above)
+     var HF = pF(39968),
+       oF = pF(2197);
+     const vF = 2,
+       WF = 1,
+       tF = {
+         QW: 1,
+         fluidDrag: -1,
+         fluidDragHorizontal: -1,
+         fluidDragVertical: -1,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.8,
+         canRun: !0,
+         jumpMultiplier: 1,
+         upwardImpulseOnUse: 0,
+         canAutoStep: !0,
+ ... (27 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L2744-L2916` → after: `L1053-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1053-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/271.js#L1053-L1063) · [Before (L2744-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/271.js#L2744-L2916)

```diff
-     function EC() {
-       RC || (RC = !0, Object.defineProperties(cC.prototype, {
-         dimension: {
-           value: [2]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(hC.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(kC.prototype, {
- ... (157 more removed lines; see GitHub link above)
+     function KF(FF, jF, pF, tF, KF, zF, CF) {
+       if (KF.speed) return (0, HF.c)(jF, pF, tF, KF, zF, CF, FF), void(KF.ticksToReachMaxIdleFriction = vF);
+       const qF = tF.isOnGround(),
+         gF = jF.bloxd.getSyncedClientOptions(jF.bloxd.getPlayerReader(pF)),
+         iF = null === gF ? jF.bloxd.getClientPredictedOption(pF, "groundFrictionScale") : gF.groundFrictionScale,
+         lF = null === gF ? jF.bloxd.getClientPredictedOption(pF, "airFrictionScale") : gF.airFrictionScale,
+         sF = qF ? iF : lF,
+         ZF = Math.max(WF, sF),
+         yF = KF.ticksToReachMaxIdleFriction / vF,
+         JF = (0, oF.z)(ZF, sF, yF);
+       zF.friction = FF.standingFriction * ((null === gF ? jF.bloxd.getClientPredictedOption(pF, "airMomentumConservation") : gF.airMomentumConservation) ? JF : sF), KF.ticksToReachMaxIdleFriction > 0 && KF.ticksToReachMaxIdleFriction--
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/272.js#L4-L75) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   39268: (CC, DC, lC) => {
+   42602: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       getBlockFaces: () => gF,
+       getIngameIconUrl: () => sF,
+       getItemIconUrl: () => lF,
+       getItemTextureUrl: () => iF,
+       getParticleTextureUrl: () => ZF
+     });
+     var HF = pF(5619),
+       oF = pF(39362),
+       vF = pF(10792),
+       WF = pF(4687);
+     const tF = new Set,
+       KF = new Set;
+     let zF = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L9` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/272.js#L77) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L9)

```diff
-       e: () => cC,
-       f: () => hC,
-       g: () => rC,
-       j: () => kC
+       d: () => HF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L11-L36` → after: `L79-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L79-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/272.js#L79-L235) · [Before (L11-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/272.js#L11-L36)

```diff
-     var oC = lC(39150),
-       aC = lC(39147),
-       PC = lC(39177),
-       AC = lC(39182);
- 
-     function KC(CC) {
-       return Math.pow(CC, aC.i)
-     }
- 
-     function LC(CC) {
-       return CC <= .04045 ? .0773993808 * CC : Math.pow(.947867299 * (CC + .055), 2.4)
-     }
- 
-     function vC(CC) {
-       return Math.pow(CC, aC.e)
-     }
- ... (10 more removed lines; see GitHub link above)
+     const HF = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (141 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/273.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/273.js#L4)

```diff
-   39165: (CC, DC, lC) => {
+   39416: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L11` → after: `L6-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L6-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/273.js#L6-L211) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/273.js#L6-L11)

```diff
-       b: () => aC
-     });
-     var oC = lC(39174);
-     class aC {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       b: () => vF,
+       e: () => HF,
+       g: () => oF
+     });
+     const HF = 1 / 2.2,
+       oF = 2.2;
+     Math.sqrt(5);
+     let vF = .001
+   },
+   39433: (FF, jF, pF) => {
+     function HF(FF) {
+       return parseInt(FF.toString().replace(/\W/g, ""))
+     }
+ 
+     function oF(FF, jF) {
+       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+ ... (190 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L13-L19` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/273.js#L213-L215) · [Before (L13-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/273.js#L13-L19)

```diff
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
-     }
-     aC.Instances = [], aC.OnEnginesDisposedObservable = new oC.c, aC._LastCreatedScene = null, aC.UseFallbackTexture = !0, aC.FallbackTexture = ""
-   },
-   40806: (CC, DC, lC) => {
+     }
+   },
+   39443: (FF, jF, pF) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L21-L293` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/273.js#L217-L218) · [Before (L21-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/273.js#L21-L293)

```diff
-       c: () => PC
-     });
-     var oC = lC(40814);
-     const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
-       ...CC
-     } : null : CC.clone(DC) : null;
-     class PC {
-       static DeepCopy(CC, DC, lC, PC) {
-         let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const KC = function(CC) {
-           const DC = [];
-           do {
-             const lC = Object.getOwnPropertyNames(CC);
-             for (const CC of lC) - 1 === DC.indexOf(CC) && DC.push(CC)
-           } while (CC = Object.getPrototypeOf(CC));
-           return DC
- ... (257 more removed lines; see GitHub link above)
+       c: () => vF,
+       d: () => oF
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274];
+ export const ids = [274, 281];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L8` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L5-L25) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L8)

```diff
-   39213: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => KC,
-       g: () => AC,
-       k: () => aC
+   40605: FF => {
+     FF.exports = function(FF) {
+       return null != FF && null != FF.constructor && "function" === typeof FF.constructor.isBuffer && FF.constructor.isBuffer(FF)
+     }
+   },
+   40586: (FF, jF, pF) => {
+     var HF = pF(40595),
+       oF = pF(40598),
+       vF = pF(40605);
+     pF.g.__TYPEDARRAY_POOL || (pF.g.__TYPEDARRAY_POOL = {
+       UINT8: oF([32, 0]),
+       UINT16: oF([32, 0]),
+       UINT32: oF([32, 0]),
+       INT8: oF([32, 0]),
+       INT16: oF([32, 0]),
+       INT32: oF([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L10-L25` → after: `L27-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L27-L37) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L10-L25)

```diff
-     const oC = 1024,
-       aC = 16,
-       PC = 36e4;
-     class AC {
-       constructor(CC) {
-         this.boneCount = CC, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * CC), this.position = new Float64Array(3 * CC), this.scale = new Float64Array(3 * CC).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let CC = 0; CC < this.boneCount; CC++)
-           if (0 !== this.touched[CC])
-             for (let DC = 3 * CC; DC < 3 * CC + 3; DC++) {
-               const CC = this.rotation[DC],
-                 lC = this.position[DC],
-                 AC = this.scale[DC];
-               CC >= -36e4 && CC <= PC || (this.rotation[DC] = LC(CC, PC)), lC >= -1024 && lC <= oC || (this.position[DC] = LC(lC, oC)), AC >= -aC && AC <= aC || (this.scale[DC] = LC(AC, aC, 1))
-             }
+     var WF = "undefined" !== typeof Uint8ClampedArray,
+       tF = pF.g.__TYPEDARRAY_POOL;
+     tF.UINT8C || (tF.UINT8C = oF([32, 0])), tF.BUFFER || (tF.BUFFER = oF([32, 0]));
+     var KF = tF.DATA,
+       zF = tF.BUFFER;
+ 
+     function CF(FF) {
+       if (FF) {
+         var jF = FF.length || FF.byteLength,
+           pF = HF.log2(jF);
+         KF[pF].push(FF)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L27-L32` → after: `L39-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L39-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L39-L128) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L27-L32)

```diff
-       reset() {
-         for (let CC = 0; CC < this.boneCount; CC++)
-           if (0 !== this.touched[CC]) {
-             this.touched[CC] = 0;
-             for (let DC = 3 * CC; DC < 3 * CC + 3; DC++) this.rotation[DC] = 0, this.position[DC] = 0, this.scale[DC] = 1
-           }
+     }
+ 
+     function qF(FF) {
+       FF = HF.nextPow2(FF);
+       var jF = HF.log2(FF),
+         pF = KF[jF];
+       return pF.length > 0 ? pF.pop() : new ArrayBuffer(FF)
+     }
+ 
+     function gF(FF) {
+       return new Uint8Array(qF(FF), 0, FF)
+     }
+ 
+     function iF(FF) {
+       return new Uint16Array(qF(2 * FF), 0, FF)
+     }
+ ... (74 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L35-L54` → after: `L134-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L134-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L134-L220) · [Before (L35-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L35-L54)

```diff
-     class KC {
-       constructor(CC) {
-         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * CC), this.position = new Float64Arra … [truncated]
-       }
-       touch(CC, DC, lC) {
-         0 === this.touched[CC] && (this.touched[CC] = 1, this.touchedBones[this.touchedCount++] = CC), this.boneWeight[CC] += DC, lC && (this.overrides[CC] = 1)
-       }
-       applyTo(CC, DC, lC) {
-         let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let aC = 0; aC < this.touchedCount; aC++) {
-           const PC = this.touchedBones[aC],
-             AC = this.boneWeight[PC];
-           if (lC || 1 === this.overrides[PC]) {
-             const lC = DC * Math.min(1, AC);
-             for (let DC = 3 * PC; DC < 3 * PC + 3; DC++) CC.rotation[DC] += (this.rotation[DC] / AC - CC.rotation[DC]) * lC, CC.position[DC] += (this.position[DC] / AC - CC.position[DC]) * lC, CC.scale[DC] += (1 + this.scaleDelta[DC] / AC - CC.scale[DC]) * lC
-           } else {
- ... (4 more removed lines; see GitHub link above)
+   },
+   40595: (FF, jF) => {
+     function pF(FF) {
+       var jF = 32;
+       return (FF &= -FF) && jF--, 65535 & FF && (jF -= 16), 16711935 & FF && (jF -= 8), 252645135 & FF && (jF -= 4), 858993459 & FF && (jF -= 2), 1431655765 & FF && (jF -= 1), jF
+     }
+     jF.INT_BITS = 32, jF.INT_MAX = 2147483647, jF.INT_MIN = -1 << 31, jF.sign = function(FF) {
+       return (FF > 0) - (FF < 0)
+     }, jF.abs = function(FF) {
+       var jF = FF >> 31;
+       return (FF ^ jF) - jF
+     }, jF.min = function(FF, jF) {
+       return jF ^ (FF ^ jF) & -(FF < jF)
+     }, jF.max = function(FF, jF) {
+       return FF ^ (FF ^ jF) & -(FF < jF)
+     }, jF.isPow2 = function(FF) {
+ ... (71 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L57-L61` → after: `L223-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L223-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L223-L243) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L57-L61)

```diff
-       clear() {
-         for (let CC = 0; CC < this.touchedCount; CC++) {
-           const DC = this.touchedBones[CC];
-           this.touched[DC] = 0, this.overrides[DC] = 0, this.boneWeight[DC] = 0;
-           for (let CC = 3 * DC; CC < 3 * DC + 3; CC++) this.rotation[CC] = 0, this.position[CC] = 0, this.scaleDelta[CC] = 0
+       return vF
+     }
+ 
+     function zF(FF, jF, pF, HF) {
+       var tF = FF.length,
+         zF = jF.length;
+       if (!(tF <= 0 || zF <= 0)) {
+         var CF = FF[0].length >>> 1;
+         if (!(CF <= 0)) {
+           var qF, gF = oF.mallocDouble(2 * CF * tF),
+             iF = oF.mallocInt32(tF);
+           if ((tF = KF(FF, CF, gF, iF)) > 0) {
+             if (1 === CF && HF) vF.init(tF), qF = vF.sweepComplete(CF, pF, 0, tF, gF, iF, 0, tF, gF, iF);
+             else {
+               var lF = oF.mallocDouble(2 * CF * zF),
+                 sF = oF.mallocInt32(zF);
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L68-L69` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L249) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L68-L69)

```diff
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(CC) ? lC : Math.min(DC, Math.max(-DC, CC))
+       HF.push([FF, jF])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L72-L80` → after: `L252-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L252-L263) · [Before (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L72-L80)

```diff
-   39204: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => LC,
-       g: () => KC
-     });
-     var oC = lC(39194),
-       aC = lC(382),
-       PC = lC(2178),
-       AC = lC(39213);
+   40633: (FF, jF) => {
+     var pF = "d",
+       HF = "ax",
+       oF = "fp",
+       vF = "es",
+       WF = "rs",
+       tF = "re",
+       KF = "rb",
+       zF = "bs",
+       CF = "be",
+       qF = "bb",
+       gF = [pF, HF, "vv", WF, tF, KF, "ri", zF, CF, qF, "bi"];
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L83-L85` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L266-L270) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L83-L85)

```diff
-       if ("RP" in CC) return jC.createAnimationScript(CC);
-       return new bC(CC).createAnimationScript()
-     }
+       var jF = "bruteForce" + (FF ? "Full" : "Partial"),
+         HF = [],
+         WF = gF.slice();
+       FF || WF.splice(3, 0, oF);
+       var tF = ["function " + jF + "(" + WF.join() + "){"];
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L87-L89` → after: `L272-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L272-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L272-L287) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L87-L89)

```diff
-     function LC(CC, DC, lC, aC) {
-       const PC = CC.RP <= 0 ? 1 : DC + lC * Math.max(0, aC) / CC.RP;
-       return CC.EP === oC.h.LoopOnLastFrame ? PC % 1 : CC.EP === oC.h.NoLoop && PC >= 1 ? null : Math.min(1, PC)
+       function KF(jF, oF) {
+         var WF = function(FF, jF, HF) {
+           var oF = "bruteForce" + (FF ? "Red" : "Blue") + (jF ? "Flip" : "") + (HF ? "Full" : ""),
+             WF = ["function ", oF, "(", gF.join(), "){", "var ", vF, "=2*", pF, ";"],
+             tF = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             KF = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (HF ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return FF ? WF.push(tF, "Q", ":", KF) : WF.push(KF, "Q", ":", tF), HF ? WF.push("if(y1<x0||x1<y0)continue;") : jF ? WF.push("if(y0<=x0||x1<y0)continue;") : WF.push("if(y0<x0||x1<y0)continue;"), WF.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: oF,
+             code: WF.join("")
+           }
+         }(jF, oF, FF);
+         HF.push(WF.code), tF.push("return " + WF.name + "(" + gF.join() + ");")
+       }
+       tF.push("if(re-rs>be-bs){"), FF ? (KF(!0, !1), tF.push("}else{"), KF(!1, !1)) : (tF.push("if(fp){"), KF(!0, !0), tF.push("}else{"), KF(!0, !1), tF.push("}}else{if(fp){"), KF(!1, !0), tF.push("}else{"), KF(!1, !1), tF.push("}")), tF.push("}}return " + jF);
+       var zF = HF.join("") + tF.join("");
+       return new Function(zF)()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L91-L101` → after: `L289-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L289-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L289-L363) · [Before (L91-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L91-L101)

```diff
-     class vC {
-       createAnimationScript(CC) {
-         const {
-           RP: DC,
-           loop: lC,
-           xP: oC
-         } = CC;
-         return {
-           RP: Math.round(DC),
-           EP: this.createLoopMode(null !== lC && void 0 !== lC && lC),
-           xP: this.createNodeSkeletonAnimationScript(null !== oC && void 0 !== oC ? oC : null)
+     jF.partial = iF(!1), jF.full = iF(!0)
+   },
+   40629: (FF, jF, pF) => {
+     FF.exports = function(FF, jF, pF, vF, CF, mF, IF, MF, TF) {
+       ! function(FF, jF) {
+         var pF = 8 * oF.log2(jF + 1) * (FF + 1) | 0,
+           vF = oF.nextPow2(DF * pF);
+         bF.length < vF && (HF.free(bF), bF = HF.mallocInt32(vF));
+         var WF = oF.nextPow2(hF * pF);
+         OF.length < WF && (HF.free(OF), OF = HF.mallocDouble(WF))
+       }(FF, vF + IF);
+       var LF, xF = 0,
+         fF = 2 * FF;
+       YF(xF++, 0, 0, vF, 0, IF, pF ? 16 : 0, -1 / 0, 1 / 0), pF || YF(xF++, 0, 0, IF, 0, vF, 1, -1 / 0, 1 / 0);
+       for (; xF > 0;) {
+         var aF = (xF -= 1) * DF,
+ ... (59 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L104-L120` → after: `L366-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L366-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L366-L410) · [Before (L104-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L104-L120)

```diff
-       createLoopMode(CC) {
-         switch (CC) {
-           case !1:
-             return oC.h.NoLoop;
-           case !0:
-             return oC.h.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return oC.h.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${CC}`)
-       }
-       createNodeSkeletonAnimationScript(CC) {
-         if (null === CC) return null;
-         const DC = {};
-         for (const lC in CC) {
-           const oC = CC[lC];
- ... (1 more removed lines; see GitHub link above)
+     };
+     var HF = pF(40586),
+       oF = pF(40595),
+       vF = pF(40633),
+       WF = vF.partial,
+       tF = vF.full,
+       KF = pF(40611),
+       zF = pF(40636),
+       CF = pF(40641),
+       qF = 128,
+       gF = 1 << 22,
+       iF = 1 << 22,
+       lF = CF("!(lo>=p0)&&!(p1>=hi)", ["p0", "p1"]),
+       sF = CF("lo===p0", ["p0"]),
+       ZF = CF("lo<p0", ["p0"]),
+       yF = CF("hi<=p0", ["p0"]),
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L124-L131` → after: `L413-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L413-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L413-L433) · [Before (L124-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L124-L131)

```diff
-       createNodeAnimationScript(CC) {
-         const {
-           timeline: DC
-         } = CC, lC = DC.filter((CC => Number.isFinite(CC.timeFraction)));
-         return lC.sort(((CC, DC) => CC.timeFraction - DC.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(lC, "rotation", kC),
-           position: this.createTimelineFromKeyframes(lC, "position", rC),
-           scale: this.createTimelineFromKeyframes(lC, "scale", rC, iC)
+     }
+ 
+     function QF(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
+       var CF = 2 * FF,
+         qF = tF * CF,
+         gF = KF[qF + jF];
+       FF: for (var iF = HF, lF = HF * CF; iF < oF; ++iF, lF += CF) {
+         var sF = WF[iF];
+         if (sF !== zF) {
+           var ZF = vF[lF + jF],
+             yF = vF[lF + jF + FF];
+           if (!(gF < ZF || yF < gF)) {
+             for (var JF = jF + 1; JF < FF; ++JF) {
+               ZF = vF[lF + JF], yF = vF[lF + JF + FF];
+               var RF = KF[qF + JF],
+                 DF = KF[qF + JF + FF];
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L134-L142` → after: `L436-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L436-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L436-L450) · [Before (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L134-L142)

```diff
-       createTimelineFromKeyframes(CC, DC, lC) {
-         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC => CC;
-         const aC = [];
-         for (const vC of CC) {
-           const CC = vC[DC];
-           if (CC) {
-             const DC = this.createAnimationFrameWithoutPrecomputes(vC.timeFraction, CC, oC);
-             cC(DC) && aC.push(DC)
-           }
+     }
+   },
+   40636: (FF, jF, pF) => {
+     FF.exports = function(FF, jF, pF, WF, tF, KF) {
+       if (WF <= pF + 1) return pF;
+       var zF = pF,
+         CF = WF,
+         qF = WF + pF >>> 1,
+         gF = 2 * FF,
+         iF = qF,
+         lF = tF[gF * qF + jF];
+       for (; zF < CF;) {
+         if (CF - zF < oF) {
+           vF(FF, jF, zF, CF, tF, KF), lF = tF[gF * qF + jF];
+           break
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L144-L154` → after: `L452-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L452-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L452-L462) · [Before (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L144-L154)

```diff
-         const PC = [];
-         for (let vC = 0; vC < aC.length; vC++) {
-           var AC, KC, LC;
-           const CC = aC[vC],
-             DC = null !== (AC = aC[vC - 1]) && void 0 !== AC ? AC : CC,
-             oC = null !== (KC = aC[vC + 1]) && void 0 !== KC ? KC : CC,
-             bC = null !== (LC = aC[vC + 2]) && void 0 !== LC ? LC : oC;
-           PC.push({
-             ...CC,
-             ...lC(DC.post, DC.timeFraction, CC.post, CC.timeFraction, oC.pre, oC.timeFraction, bC.pre, bC.timeFraction)
-           })
+         var sF = CF - zF,
+           ZF = Math.random() * sF + zF | 0,
+           yF = tF[gF * ZF + jF],
+           JF = Math.random() * sF + zF | 0,
+           RF = tF[gF * JF + jF],
+           DF = Math.random() * sF + zF | 0,
+           hF = tF[gF * DF + jF];
+         yF <= RF ? hF >= RF ? (iF = JF, lF = RF) : yF >= hF ? (iF = ZF, lF = yF) : (iF = DF, lF = hF) : RF >= hF ? (iF = JF, lF = RF) : hF >= yF ? (iF = ZF, lF = yF) : (iF = DF, lF = hF);
+         for (var bF = gF * (CF - 1), OF = gF * iF, YF = 0; YF < gF; ++YF, ++bF, ++OF) {
+           var XF = tF[bF];
+           tF[bF] = tF[OF], tF[OF] = XF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L156-L170` → after: `L464-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L464-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L464-L476) · [Before (L156-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L156-L170)

```diff
-         return PC
-       }
-       createAnimationFrameWithoutPrecomputes(CC, DC, lC) {
-         let oC, aC, PC = null;
-         var AC;
-         if ("object" === typeof DC && "point" in DC) PC = null !== (AC = DC.uP) && void 0 !== AC ? AC : null, oC = DC.point, aC = DC.point;
-         else if ("object" === typeof DC && "pre" in DC) {
-           var KC;
-           PC = null !== (KC = DC.uP) && void 0 !== KC ? KC : null, oC = DC.pre, aC = DC.post
-         } else oC = DC, aC = DC;
-         return {
-           timeFraction: CC,
-           uP: this.createLerpMode(PC),
-           pre: lC(oC),
-           post: lC(aC)
+         var QF = KF[CF - 1];
+         KF[CF - 1] = KF[iF], KF[iF] = QF;
+         for (bF = gF * (CF - 1), OF = gF * (iF = HF(FF, jF, zF, CF - 1, tF, KF, lF)), YF = 0; YF < gF; ++YF, ++bF, ++OF) {
+           XF = tF[bF];
+           tF[bF] = tF[OF], tF[OF] = XF
+         }
+         QF = KF[CF - 1];
+         if (KF[CF - 1] = KF[iF], KF[iF] = QF, qF < iF) {
+           for (CF = iF - 1; zF < CF && tF[gF * (CF - 1) + jF] === lF;) CF -= 1;
+           CF += 1
+         } else {
+           if (!(iF < qF)) break;
+           for (zF = iF + 1; zF < CF && tF[gF * zF + jF] === lF;) zF += 1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L173-L175` → after: `L479-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L479-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L479-L493) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L173-L175)

```diff
-       createLerpMode(CC) {
-         return null === CC ? oC.f.Linear : vC.LERP_MODE_SCHEMA_MAPPING[CC]
-       }
+       return HF(FF, jF, pF, qF, tF, KF, tF[gF * qF + jF])
+     };
+     var HF = pF(40641)("lo<p0", ["p0"]),
+       oF = 8;
+ 
+     function vF(FF, jF, pF, HF, oF, vF) {
+       for (var WF = 2 * FF, tF = WF * (pF + 1) + jF, KF = pF + 1; KF < HF; ++KF, tF += WF)
+         for (var zF = oF[tF], CF = KF, qF = WF * (KF - 1); CF > pF && oF[qF + jF] > zF; --CF, qF -= WF) {
+           for (var gF = qF, iF = qF + WF, lF = 0; lF < WF; ++lF, ++gF, ++iF) {
+             var sF = oF[gF];
+             oF[gF] = oF[iF], oF[iF] = sF
+           }
+           var ZF = vF[CF];
+           vF[CF] = vF[CF - 1], vF[CF - 1] = ZF
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L177-L179` → after: `L495-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L495-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L495-L502) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L177-L179)

```diff
-     vC.LERP_MODE_SCHEMA_MAPPING = {
-       linear: oC.f.Linear,
-       "catmull-rom-spline": oC.f.CatmullRomSpline
+   },
+   40641: FF => {
+     FF.exports = function(FF, pF) {
+       var HF = "abcdef".split("").concat(pF),
+         oF = [];
+       FF.indexOf("lo") >= 0 && oF.push("lo=e[k+n]");
+       FF.indexOf("hi") >= 0 && oF.push("hi=e[k+o]");
+       return HF.push(jF.replace("_", oF.join()).replace("$", FF)), Function.apply(void 0, HF)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L181-L194` → after: `L504-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L504-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L504-L519) · [Before (L181-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L181-L194)

```diff
-     class bC {
-       constructor(CC) {
-         this.animationSchema = CC
-       }
-       createAnimationScript() {
-         const {
-           animation_length: CC,
-           loop: DC,
-           bones: lC
-         } = this.animationSchema;
-         return {
-           RP: Math.round(1e3 * CC),
-           EP: this.createLoopMode(null !== DC && void 0 !== DC && DC),
-           xP: this.createNodeSkeletonAnimationScript(null !== lC && void 0 !== lC ? lC : null)
+     var jF = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
+   },
+   40620: FF => {
+     FF.exports = function(FF, HF) {
+       HF <= 4 * jF ? pF(0, HF - 1, FF) : zF(0, HF - 1, FF)
+     };
+     var jF = 32;
+ 
+     function pF(FF, jF, pF) {
+       for (var HF = 2 * (FF + 1), oF = FF + 1; oF <= jF; ++oF) {
+         for (var vF = pF[HF++], WF = pF[HF++], tF = oF, KF = HF - 2; tF-- > FF;) {
+           var zF = pF[KF - 2],
+             CF = pF[KF - 1];
+           if (zF < vF) break;
+           if (zF === vF && CF < WF) break;
+           pF[KF] = zF, pF[KF + 1] = CF, KF -= 2
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L197-L204` → after: `L523-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L523-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L523-L590) · [Before (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L197-L204)

```diff
-       createLoopMode(CC) {
-         switch (CC) {
-           case !1:
-             return oC.h.NoLoop;
-           case !0:
-             return oC.h.LoopOnLastFrame;
-           case "hold_on_last_frame":
-             return oC.h.HoldOnLastFrame
+     }
+ 
+     function HF(FF, jF, pF) {
+       jF *= 2;
+       var HF = pF[FF *= 2],
+         oF = pF[FF + 1];
+       pF[FF] = pF[jF], pF[FF + 1] = pF[jF + 1], pF[jF] = HF, pF[jF + 1] = oF
+     }
+ 
+     function oF(FF, jF, pF) {
+       jF *= 2, pF[FF *= 2] = pF[jF], pF[FF + 1] = pF[jF + 1]
+     }
+ 
+     function vF(FF, jF, pF, HF) {
+       jF *= 2, pF *= 2;
+       var oF = HF[FF *= 2],
+ ... (52 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L206-L213` → after: `L592-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L592-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L592-L612) · [Before (L206-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L206-L213)

```diff
-         throw new Error(`Invalid Blockbench loop mode schema: ${CC}`)
-       }
-       createNodeSkeletonAnimationScript(CC) {
-         if (null === CC) return null;
-         const DC = {};
-         for (const lC in CC) {
-           const oC = CC[lC];
-           DC[lC] = this.createNodeAnimationScript(oC)
+       WF(FF, OF - 1, QF, mF, qF), WF(CF, YF + 1, IF, MF, qF), OF - 2 - FF <= jF ? pF(FF, OF - 2, qF) : zF(FF, OF - 2, qF), CF - (YF + 2) <= jF ? pF(YF + 2, CF, qF) : zF(YF + 2, CF, qF), YF - OF <= jF ? pF(OF, YF, qF) : zF(OF, YF, qF)
+     }
+   },
+   40611: (FF, jF, pF) => {
+     FF.exports = {
+       init: function(FF) {
+         var jF = oF.nextPow2(FF);
+         KF.length < jF && (HF.free(KF), KF = HF.mallocInt32(jF));
+         zF.length < jF && (HF.free(zF), zF = HF.mallocInt32(jF));
+         CF.length < jF && (HF.free(CF), CF = HF.mallocInt32(jF));
+         qF.length < jF && (HF.free(qF), qF = HF.mallocInt32(jF));
+         gF.length < jF && (HF.free(gF), gF = HF.mallocInt32(jF));
+         iF.length < jF && (HF.free(iF), iF = HF.mallocInt32(jF));
+         var pF = 8 * jF;
+         lF.length < pF && (HF.free(lF), lF = HF.mallocDouble(pF))
+       },
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L215-L226` → after: `L614-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L614-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L614-L693) · [Before (L215-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L215-L226)

```diff
-         return DC
-       }
-       createNodeAnimationScript(CC) {
-         const {
-           rotation: DC,
-           position: lC,
-           scale: oC
-         } = CC;
-         return {
-           rotation: this.createAnimationTimeline(null !== DC && void 0 !== DC ? DC : null, RC, kC, !0),
-           position: this.createAnimationTimeline(null !== lC && void 0 !== lC ? lC : null, xC, rC, !1),
-           scale: this.createAnimationTimeline(null !== oC && void 0 !== oC ? oC : null, yC, rC, !1)
+         for (OF = gF; OF < iF; ++OF) {
+           YF = JF[OF] + WF;
+           var QF = DF * OF;
+           lF[RF++] = yF[QF + hF], lF[RF++] = -YF, lF[RF++] = yF[QF + bF], lF[RF++] = YF
+         }
+         var mF = RF >>> 1;
+         vF(lF, mF);
+         var IF = 0,
+           MF = 0;
+         for (OF = 0; OF < mF; ++OF) {
+           var TF = 0 | lF[2 * OF + 1];
+           if (TF >= WF) sF(CF, qF, MF--, TF = TF - WF | 0);
+           else if (TF >= 0) sF(KF, zF, IF--, TF);
+           else if (TF <= -WF) {
+             TF = -TF - WF | 0;
+             for (var LF = 0; LF < IF; ++LF) {
+ ... (64 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L229-L250` → after: `L853-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L853-L864) · [Before (L229-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L229-L250)

```diff
-       createAnimationTimeline(CC, DC, lC, oC) {
-         if (null === CC) return [];
-         (Array.isArray(CC) || "number" === typeof CC) && (CC = {
-           "0.0": CC
-         });
-         const aC = Object.entries(CC).map((CC => {
-           let [lC, oC] = CC;
-           const aC = Number(lC) / this.animationSchema.animation_length;
-           return this.createAnimationFrameWithoutPrecomputes(aC, oC, DC)
-         })).filter(cC);
-         aC.sort(((CC, DC) => CC.timeFraction - DC.timeFraction)), oC && function(CC) {
-           for (let DC = 1; DC < CC.length; DC++) {
-             const lC = CC[DC - 1].post,
-               oC = CC[DC],
-               aC = nC(oC.pre),
-               PC = nC(oC.post),
- ... (6 more removed lines; see GitHub link above)
+ 
+       function qF() {
+         tF.multiComps.length && function(FF) {
+           for (var jF = 0; jF < FF.length; jF++) {
+             var {
+               entID: pF,
+               data: HF
+             } = FF[jF], oF = HF.hash[pF];
+             if (oF) {
+               for (var vF = 0; vF < oF.length; vF++) oF[vF] || (oF.splice(vF, 1), vF--);
+               0 === oF.length && (HF.remove(pF), tF.removals.push(HF))
+             }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L252-L263` → after: `L866-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L866-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L866-L962) · [Before (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L252-L263)

```diff
-         }(aC);
-         const PC = [];
-         for (let vC = 0; vC < aC.length; vC++) {
-           var AC, KC, LC;
-           const CC = aC[vC],
-             DC = null !== (AC = aC[vC - 1]) && void 0 !== AC ? AC : CC,
-             oC = null !== (KC = aC[vC + 1]) && void 0 !== KC ? KC : CC,
-             bC = null !== (LC = aC[vC + 2]) && void 0 !== LC ? LC : oC;
-           PC.push({
-             ...CC,
-             ...lC(DC.post, DC.timeFraction, CC.post, CC.timeFraction, oC.pre, oC.timeFraction, bC.pre, bC.timeFraction)
-           })
+           FF.length = 0
+         }(tF.multiComps), tF.removals.length && function(FF) {
+           for (var jF = 0; jF < FF.length; jF++) {
+             FF[jF].flush()
+           }
+           FF.length = 0
+         }(tF.removals)
+       }
+       this.Es = oF, this._systems = vF, this._renderSystems = WF, this.b_ = function(jF) {
+         var HF = pF++;
+         return Array.isArray(jF) && jF.forEach((jF => FF.uB(HF, jF))), HF
+       }, this.deleteEntity = function(jF) {
+         return Object.keys(oF).forEach((FF => {
+           oF[FF].hash[jF] && KF(jF, FF)
+         })), FF
+       }, this.GHF = function(FF) {
+ ... (81 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L266-L274` → after: `L965-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L965-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L965-L971) · [Before (L266-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L266-L274)

```diff
-       }
-       createAnimationFrameWithoutPrecomputes(CC, DC, lC) {
-         let oC, aC, PC = null;
-         if ("object" === typeof DC && "post" in DC) {
-           var AC;
-           PC = null !== (AC = DC.lerp_mode) && void 0 !== AC ? AC : null, aC = lC(DC.post), oC = void 0 !== DC.pre ? lC(DC.pre) : aC
-         } else {
-           const CC = lC(DC);
-           aC = CC, oC = CC
+       }, this.render = function(pF) {
+         qF();
+         for (var HF = 0; HF < WF.length; HF++) {
+           var vF = WF[HF],
+             tF = jF[vF],
+             KF = oF[vF];
+           tF.LO(pF, KF.list), qF()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L276-L280` → after: `L973-L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L973-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L973-L1024) · [Before (L276-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L276-L280)

```diff
-         return {
-           timeFraction: CC,
-           uP: this.createLerpMode(PC),
-           pre: oC,
-           post: aC
+         return FF
+       }, this.removeMultiComponent = function(pF, HF, vF) {
+         var WF = jF[HF],
+           KF = oF[HF];
+         if (!KF) throw new Error(`Unknown component: ${HF}.`);
+         if (!WF.multi) throw new Error("removeMultiComponent called on non-multi component");
+         return function(FF, jF, pF, HF) {
+           var oF = pF.hash[FF];
+           if (oF) {
+             var vF = oF[HF];
+             vF && (oF[HF] = null, jF.tV && jF.tV(FF, vF), tF.multiComps.push({
+               entID: FF,
+               data: pF
+             }), zF())
+           }
+         }(pF, WF, KF, vF), FF
+ ... (36 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L283-L284` → after: `L1028-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1028-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1028-L1104) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L283-L284)

```diff
-       createLerpMode(CC) {
-         return null === CC ? oC.f.Linear : bC.LERP_MODE_SCHEMA_MAPPING[CC]
+     }
+   },
+   40365: (FF, jF, pF) => {
+     FF = pF.nmd(FF);
+     var HF = "__lodash_hash_undefined__",
+       oF = 9007199254740991,
+       vF = "[object Arguments]",
+       WF = "[object Boolean]",
+       tF = "[object Date]",
+       KF = "[object Function]",
+       zF = "[object GeneratorFunction]",
+       CF = "[object Map]",
+       qF = "[object Number]",
+       gF = "[object Object]",
+       iF = "[object Promise]",
+       lF = "[object RegExp]",
+ ... (61 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L289` → after: `L1109-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1109-L1113) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L289)

```diff
-       return Number.isFinite(CC.timeFraction) && hC(CC.pre) && hC(CC.post)
+       var jF = -1,
+         pF = Array(FF.size);
+       return FF.forEach((function(FF) {
+         pF[++jF] = FF
+       })), pF
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L293` → after: `L1152-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1152-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1152-L1157) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L293)

```diff
-       return Number.isFinite(CC[0]) && Number.isFinite(CC[1]) && Number.isFinite(CC[2])
+       var jF = -1,
+         pF = FF ? FF.length : 0;
+       for (this.clear(); ++jF < pF;) {
+         var HF = FF[jF];
+         this.set(HF[0], HF[1])
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L296-L304` → after: `L1160-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1160-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1160-L1165) · [Before (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L296-L304)

```diff
-     function kC(CC, DC, lC, oC, aC, PC, AC, KC) {
-       const LC = PC - DC,
-         vC = PC - oC,
-         bC = KC - oC,
-         cC = [null, null, null];
-       for (let hC = 0; hC < cC.length; hC++) cC[hC] = QC(CC[hC], lC[hC], aC[hC], AC[hC], LC, bC);
-       return {
-         jP: vC,
-         SP: cC
+     function Ij(FF) {
+       var jF = -1,
+         pF = FF ? FF.length : 0;
+       for (this.clear(); ++jF < pF;) {
+         var HF = FF[jF];
+         this.set(HF[0], HF[1])
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L308-L312` → after: `L1169-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1169-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1169-L1174) · [Before (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L308-L312)

```diff
-     function QC(CC, DC, lC, oC, PC, AC) {
-       return {
-         sP: aC.d.computeShortestRotation(CC, lC) / PC,
-         ZP: aC.d.computeShortestRotation(DC, oC) / AC,
-         delta: aC.d.computeShortestRotation(DC, lC)
+     function Mj(FF) {
+       var jF = -1,
+         pF = FF ? FF.length : 0;
+       for (this.clear(); ++jF < pF;) {
+         var HF = FF[jF];
+         this.set(HF[0], HF[1])
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L316-L328` → after: `L1178-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1178-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1178-L1297) · [Before (L316-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L316-L328)

```diff
-     function rC(CC, DC, lC, oC, aC, PC, AC, KC) {
-       const LC = PC - DC,
-         vC = PC - oC,
-         bC = KC - oC,
-         cC = [null, null, null];
-       for (let hC = 0; hC < cC.length; hC++) cC[hC] = {
-         sP: (aC[hC] - CC[hC]) / LC,
-         ZP: (AC[hC] - lC[hC]) / bC,
-         delta: aC[hC] - lC[hC]
-       };
-       return {
-         jP: vC,
-         SP: cC
+     function Tj(FF) {
+       this.__data__ = new Ij(FF)
+     }
+ 
+     function Lj(FF, jF) {
+       var pF = cj(FF) || function(FF) {
+           return function(FF) {
+             return function(FF) {
+               return !!FF && "object" == typeof FF
+             }(FF) && uj(FF)
+           }(FF) && jj.call(FF, "callee") && (!zj.call(FF, "callee") || pj.call(FF) == vF)
+         }(FF) ? function(FF, jF) {
+           for (var pF = -1, HF = Array(FF); ++pF < FF;) HF[pF] = jF(pF);
+           return HF
+         }(FF.length, String) : [],
+         HF = pF.length,
+ ... (104 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L333` → after: `L1319-L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1319-L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1319-L1423) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L333)

```diff
-       return iC("number" === typeof CC ? [CC, CC, CC] : CC)
+       return !(!Pj(FF) || (jF = FF, NF && NF in jF)) && (kj(FF) || GF(FF) ? Hj : LF).test(Sj(FF));
+       var jF
+     }
+ 
+     function Ej(FF) {
+       var jF = new FF.constructor(FF.byteLength);
+       return new Wj(jF).set(new Wj(FF)), jF
+     }
+ 
+     function dj(FF, jF, pF, HF) {
+       pF || (pF = {});
+       for (var oF = -1, vF = jF.length; ++oF < vF;) {
+         var WF = jF[oF],
+           tF = HF ? HF(pF[WF], FF[WF], WF, pF, FF) : void 0;
+         xj(pF, WF, void 0 === tF ? FF[WF] : tF)
+       }
+ ... (89 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L337` → after: `L1427-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1427-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1427-L1428) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L337)

```diff
-       return [XC(CC[0]), XC(CC[1]), XC(CC[2])]
+       var jF = FF && FF.constructor;
+       return FF === ("function" == typeof jF && jF.prototype || kF)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L341` → after: `L1432-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1432-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1432-L1440) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L341)

```diff
-       return Number.isFinite(CC) ? Math.min(AC.k, Math.max(-AC.k, CC)) : CC
+       if (null != FF) {
+         try {
+           return Fj.call(FF)
+         } catch (jF) {}
+         try {
+           return FF + ""
+         } catch (jF) {}
+       }
+       return ""
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L345-L346` → after: `L1466-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1466-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1466-L1468) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L345-L346)

```diff
-       const [DC, lC, oC] = CC, AC = -(0, PC.o)(DC), KC = -(0, PC.o)(lC), LC = (0, PC.o)(oC), vC = aC.d.quaternionFromEulerZYX(AC, KC, LC);
-       return aC.d.eulerYXZFromQuaternion(vC)
+       return null != FF && function(FF) {
+         return "number" == typeof FF && FF > -1 && FF % 1 == 0 && FF <= oF
+       }(FF.length) && !kj(FF)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L348-L350` → after: `L1470-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1470-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1470-L1471) · [Before (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L348-L350)

```diff
-     bC.LERP_MODE_SCHEMA_MAPPING = {
-       linear: oC.f.Linear,
-       catmullrom: oC.f.CatmullRomSpline
+     var rj = gj || function() {
+       return !1
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L355` → after: `L1475-L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1475-L1476) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L355)

```diff
-       return [-CC[0] * EC, CC[1] * EC, CC[2] * EC]
+       var jF = Pj(FF) ? pj.call(FF) : "";
+       return jF == KF || jF == zF
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L359-L360` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1480-L1481) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L359-L360)

```diff
-       const [DC, lC, oC] = CC;
-       return [DC >= 0 ? Math.PI - DC : -Math.PI - DC, wC(lC + Math.PI), wC(oC + Math.PI)]
+       var jF = typeof FF;
+       return !!FF && ("object" == jF || "function" == jF)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L364` → after: `L1485-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1485-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1485-L1493) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L364)

```diff
-       return aC.d.mod(CC + Math.PI, 2 * Math.PI) - Math.PI
+       return uj(FF) ? Lj(FF) : function(FF) {
+         if (!Gj(FF)) return ij(FF);
+         var jF = [];
+         for (var pF in Object(FF)) jj.call(FF, pF) && "constructor" != pF && jF.push(pF);
+         return jF
+       }(FF)
+     }
+     FF.exports = function(FF) {
+       return aj(FF, !0, !0)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L367-L368` → after: `L1523-L1550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1523-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1523-L1550) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L367-L368)

```diff
-     function uC(CC, DC) {
-       return Math.abs(aC.d.computeShortestRotation(CC[0], DC[0])) + Math.abs(aC.d.computeShortestRotation(CC[1], DC[1])) + Math.abs(aC.d.computeShortestRotation(CC[2], DC[2]))
+     function oF(FF) {
+       for (var jF, pF, oF = 0, vF = FF.length, WF = 0; WF < FF.length;) {
+         for (jF = FF[WF], pF = 0; WF < vF && FF[WF] === jF;) ++WF, ++pF;
+         oF += HF.log2(pF) / 7 | 0, oF += HF.log2(jF >>> 0) / 7 | 0, oF += 2
+       }
+       return oF
+     }
+     jF.size = oF, jF.encode = function(FF, jF) {
+       jF || (jF = new Uint8Array(oF(FF)));
+       for (var pF, HF, vF = 0, WF = jF.length, tF = 0; tF < FF.length;) {
+         for (pF = FF[tF], HF = 0; tF < FF.length && FF[tF] === pF;) ++tF, ++HF;
+         for (; vF < WF && HF >= 128;) jF[vF++] = 128 + (127 & HF), HF >>>= 7;
+         if (vF >= WF) throw new Error("RLE buffer overflow");
+         for (jF[vF++] = HF, pF >>>= 0; vF < WF && pF >= 128;) jF[vF++] = 128 + (127 & pF), pF >>>= 7;
+         if (vF >= WF) throw new Error("RLE buffer overflow");
+         jF[vF++] = pF
+ ... (12 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L372` → after: `L1553-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1553-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1553-L1607) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L372)

```diff
-   39194: (CC, DC, lC) => {
+   40030: (FF, jF) => {
+     function pF(FF) {
+       var jF = 32;
+       return (FF &= -FF) && jF--, 65535 & FF && (jF -= 16), 16711935 & FF && (jF -= 8), 252645135 & FF && (jF -= 4), 858993459 & FF && (jF -= 2), 1431655765 & FF && (jF -= 1), jF
+     }
+     jF.INT_BITS = 32, jF.INT_MAX = 2147483647, jF.INT_MIN = -1 << 31, jF.sign = function(FF) {
+       return (FF > 0) - (FF < 0)
+     }, jF.abs = function(FF) {
+       var jF = FF >> 31;
+       return (FF ^ jF) - jF
+     }, jF.min = function(FF, jF) {
+       return jF ^ (FF ^ jF) & -(FF < jF)
+     }, jF.max = function(FF, jF) {
+       return FF ^ (FF ^ jF) & -(FF < jF)
+     }, jF.isPow2 = function(FF) {
+       return !(FF & FF - 1) && !!FF
+ ... (39 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L374-L377` → after: `L1609-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1609-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1609-L1610) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L374-L377)

```diff
-       c: () => AC,
-       d: () => PC,
-       f: () => oC,
-       h: () => aC
+       Color3: () => HF.e,
+       b: () => HF.h
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L379-L390` → after: `L1612-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1612-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/274.js#L1612-L1786) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/274.js#L379-L390)

```diff
-     let oC = function(CC) {
-         return CC[CC.Linear = 0] = "Linear", CC[CC.CatmullRomSpline = 1] = "CatmullRomSpline", CC
-       }({}),
-       aC = function(CC) {
-         return CC[CC.NoLoop = 0] = "NoLoop", CC[CC.LoopOnLastFrame = 1] = "LoopOnLastFrame", CC[CC.HoldOnLastFrame = 2] = "HoldOnLastFrame", CC
-       }({}),
-       PC = function(CC) {
-         return CC[CC.Movement = 0] = "Movement", CC[CC.Action = 1] = "Action", CC[CC.Emote = 2] = "Emote", CC[CC.Custom = 3] = "Custom", CC
-       }({}),
-       AC = function(CC) {
-         return CC[CC.Start = 0] = "Start", CC[CC.Stop = 1] = "Stop", CC
-       }({})
+     var HF = pF(39509);
+     (0, HF.j)()
+   },
+   40065: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => oF
+     });
+     var HF = pF(40074);
+     class oF {
+       static GetPlanes(FF) {
+         const jF = [];
+         for (let pF = 0; pF < 6; pF++) jF.push(new HF.d(0, 0, 0, 0));
+         return oF.GetPlanesToRef(FF, jF), jF
+       }
+       static GetNearPlaneToRef(FF, jF) {
+         const pF = FF.m;
+ ... (159 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/275.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/275.js#L2)

```diff
- export const ids = [275];
+ export const ids = [275, 281, 285];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L197) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/275.js#L4)

```diff
-   39266: (CC, DC, lC) => {
+   43030: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => WF,
+       g: () => tF
+     });
+     var HF = pF(41093),
+       oF = pF(42835),
+       vF = pF(43012),
+       WF = {};
+     class tF {
+       constructor(FF) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = FF, this.checkInputs = () => {}
+       }
+       add(FF) {
+         const jF = FF.getSimpleName();
+         this.attached[jF] ? HF.e.Warn("camera input of type " + jF + " already exists on camera") : (this.attached[jF] = FF, FF.camera = this.camera, FF.checkInputs && (this.checkInputs = this._addCheckInputs(FF.checkInputs.bind(FF))), this.attachedToElement && FF.attachControl(t … [truncated]
+ ... (178 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L7-L10` → after: `L200-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L200-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/275.js#L200-L838) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/275.js#L7-L10)

```diff
-       e: () => oC.f
-     });
-     var oC = lC(39268);
-     (0, oC.g)()
+       b: () => HF.h
+     });
+     var HF = pF(39509);
+     (0, HF.j)()
+   },
+   40065: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => oF
+     });
+     var HF = pF(40074);
+     class oF {
+       static GetPlanes(FF) {
+         const jF = [];
+         for (let pF = 0; pF < 6; pF++) jF.push(new HF.d(0, 0, 0, 0));
+         return oF.GetPlanesToRef(FF, jF), jF
+       }
+ ... (623 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [276];
+ export const ids = [276, 281];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L4-L171) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   65058: (CC, DC, lC) => {
+   55234: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => WF
+     });
+     var HF = pF(55172),
+       oF = pF(42807);
+     let vF = !1;
+ 
+     function WF() {
+       vF || (vF = !0, oF.b.prototype._sphericalPolynomialTargetSize = 0, oF.b.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(oF.b.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = HF.c.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+ ... (152 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6-L7` → after: `L173-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L173-L179) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L6-L7)

```diff
-       DEVTOOLS_SHADERS: () => PC,
-       registerDevtoolsShader: () => AC
+       Matrix: () => HF.e,
+       Quaternion: () => HF.f,
+       RegisterMathVector: () => HF.i,
+       TmpVectors: () => HF.m,
+       Vector2: () => HF.o,
+       wl: () => HF.q,
+       Vector4: () => HF.r
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L9-L15` → after: `L181-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L181-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L181-L284) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L9-L15)

```diff
-     var oC = lC(42376),
-       aC = lC(39279);
-     const PC = {
-       devtoolsNormal: function(CC) {
-         return {
-           vertex: `\n\t\t\t${(0,aC.h)(CC,"position","vec3")}\n\t\t\t${(0,aC.h)(CC,"normal","vec3")}\n\t\t\t${(0,aC.zb)(CC,"worldViewProjection","mat4")}\n\t\t\t${(0,aC.zb)(CC,"world","mat4")}\n\t\t\t${(0,aC.Eb)(CC,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aC.Ib)(CC,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,aC.Eb)(CC,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,aC.R)(CC,`\n\t\t\t\t\n\t\t\t\t${(0,aC.C)(CC,"vec3","normalColor",`abs(${(0,aC.T)(CC,"vNormal")})`)}\n\t\t\t\t${(0,aC.M)(CC)} = ${(0,aC.o)(CC,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
+     var HF = pF(39410);
+     (0, HF.i)()
+   },
+   40411: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => HF
+     });
+     class HF {
+       constructor(FF, jF, pF, HF) {
+         this.x = FF, this.y = jF, this.width = pF, this.height = HF
+       }
+       toGlobal(FF, jF) {
+         return new HF(this.x * FF, this.y * jF, this.width * FF, this.height * jF)
+       }
+       toGlobalToRef(FF, jF, pF) {
+         return pF.x = this.x * FF, pF.y = this.y * jF, pF.width = this.width * FF, pF.height = this.height * jF, this
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L17-L21` → after: `L286-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L286-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L286-L303) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L17-L21)

```diff
-       },
-       devtoolsWhite: function(CC) {
-         return {
-           vertex: `\n\t\t\t${(0,aC.h)(CC,"position","vec3")}\n\t\t\t${(0,aC.zb)(CC,"worldViewProjection","mat4")}\n\n\t\t\t${(0,aC.Ib)(CC,`\n\t\t\t\t${(0,aC.m)(CC)} = ${(0,aC.Bb)(CC,"worldViewProjection")} * ${(0,aC.o)(CC,"vec4",(0,aC.Kb)(CC,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,aC.R)(CC,`\n\t\t\t\t${(0,aC.M)(CC)} = ${(0,aC.o)(CC,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+         if (FF instanceof Float32Array) return WF;
+         const zF = new(0, FF.constructor)(vF);
+         for (let CF = 0; CF < vF; CF++) zF[CF] = WF[CF] + .5 | 0;
+         return zF
+       }
+       static ConvertCubeMapToSphericalPolynomial(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const pF = jF > 0 ? this._NearestPow2Floor(jF) : 0;
+         if (pF > 0 && FF.size > pF) {
+           const jF = 5 === FF.format ? 4 : 3,
+             HF = ["right", "left", "up", "down", "front", "back"],
+             oF = {};
+           for (const vF of HF) oF[vF] = this._DownsampleFace(FF[vF], FF.size, pF, jF);
+           FF = {
+             ...FF,
+             ...oF,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L23-L27` → after: `L305-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L305-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L305-L338) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L23-L27)

```diff
-       },
-       devtoolsDepth: function(CC) {
-         return {
-           vertex: `\n\t\t\t${(0,aC.h)(CC,"position","vec3")}\n\t\t\t${(0,aC.zb)(CC,"worldViewProjection","mat4")}\n\t\t\t${(0,aC.zb)(CC,"world","mat4")}\n\t\t\t${(0,aC.zb)(CC,"cameraPosition","vec3")}\n\t\t\t${(0,aC.Eb)(CC,"vDepth","float","mediump")}\n\n\t\t\t${(0,aC.Ib)(CC,`\n\ … [truncated]
-           fragment: `\n\t\t\t${(0,aC.Eb)(CC,"vDepth","float","mediump")}\n\t\t\t${(0,aC.zb)(CC,"maxDepth","float")}\n\t\t\t${(0,aC.zb)(CC,"minDepth","float")}\n\n\t\t\t${(0,aC.R)(CC,`\n\t\t\t\t\n\t\t\t\t${(0,aC.C)(CC,"float","normalizedDepth",`clamp((${(0,aC.T)(CC,"vDepth")} - ${ … [truncated]
+         const HF = new vF.c;
+         let KF = 0;
+         const zF = 2 / FF.size,
+           CF = zF,
+           qF = .5 * zF,
+           gF = qF - 1;
+         for (let vF = 0; vF < 6; vF++) {
+           const jF = this._FileFaces[vF],
+             pF = FF[jF.name];
+           let iF = gF;
+           const lF = 5 === FF.format ? 4 : 3;
+           for (let vF = 0; vF < FF.size; vF++) {
+             let sF = gF;
+             for (let CF = 0; CF < FF.size; CF++) {
+               const gF = jF.worldAxisForFileX.scale(sF).add(jF.worldAxisForFileY.scale(iF)).add(jF.worldAxisForNormal);
+               gF.normalize();
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L40` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L346) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L40)

```diff
-   39279: (CC, DC, lC) => {
+   55030: (FF, jF, pF) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L42-L78` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L348-L349) · [Before (L42-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L42-L78)

```diff
-       A: () => kC,
-       B: () => cC,
-       Bb: () => ZC,
-       C: () => bC,
-       D: () => uC,
-       Eb: () => yC,
-       F: () => TC,
-       Ib: () => RC,
-       J: () => PC,
-       Kb: () => SC,
-       M: () => IC,
-       O: () => MC,
-       Ob: () => BC,
-       R: () => EC,
-       T: () => sC,
-       X: () => UC,
- ... (21 more removed lines; see GitHub link above)
+       b: () => HF.j,
+       e: () => HF.u
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L80-L86` → after: `L351-L13600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L351-L13600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L351-L13600) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L80-L86)

```diff
-     const oC = {
-       GLSL: 0,
-       WGSL: 1
-     };
- 
-     function aC(CC) {
-       return CC === oC.WGSL
+     var HF = pF(42853);
+     (0, HF.B)()
+   },
+   40227: (FF, jF, pF) => {
+     function HF() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
+         const jF = 16 * Math.random() | 0;
+         return ("x" === FF ? jF : 3 & jF | 8).toString(16)
+       }))
+     }
+     pF.d(jF, {
+       b: () => HF
+     })
+   },
+   55212: (FF, jF, pF) => {
+     pF.d(jF, {
+ ... (13234 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L89-L90` → after: `L13604-L13605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13604-L13605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13604-L13605) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L89-L90)

```diff
-     function PC(CC, DC, lC) {
-       return aC(CC) ? lC : DC
+     function Sv() {
+       Gv || (Gv = !0, aH.RegisterExtension(Uv, (() => new ev)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L92-L107` → after: `L13607-L13640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13607-L13640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13607-L13640) · [Before (L92-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L92-L107)

```diff
-     const AC = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
-       ["vec3", "vec3f"],
-       ["vec4", "vec4f"],
-       ["mat2", "mat2x2f"],
-       ["mat3", "mat3x3f"],
-       ["mat4", "mat4x4f"]
-     ]);
- 
-     function KC(CC, DC) {
-       if (!aC(CC)) return DC;
-       const lC = AC.get(DC);
-       if (!lC) throw new Error(`No WGSL name for shader type "${DC}"`);
-       return lC
+     Sv();
+     const wv = "KHR_texture_transform";
+     class cv {
+       constructor() {
+         this.name = wv, this.enabled = !0, this.required = !1, this._wasUsed = !1
+       }
+       dispose() {}
+       get wasUsed() {
+         return this._wasUsed
+       }
+       postExportTexture(FF, jF, pF) {
+         if (pF.TE() || Yj.l.Warn(`${FF}: "scene" is not defined for Babylon texture ${pF.name}!`), (0 !== pF.uAng || 0 !== pF.vAng) && (Yj.l.Warn(`${FF}: Texture ${pF.name} with rotation in the u or v axis is not supported in glTF.`), 0 !== pF.uRotationCenter || 0 !== pF.vRotatio … [truncated]
+         const HF = {};
+         let oF = !1;
+         if (0 === pF.uOffset && 0 === pF.vOffset || (HF.offset = [pF.uOffset, pF.vOffset], oF = !0), 1 === pF.uScale && 1 === pF.vScale || (HF.scale = [pF.uScale, pF.vScale], oF = !0), 0 !== pF.wAng) {
+           if (0 !== pF.uRotationCenter || 0 !== pF.vRotationCenter) {
+ ... (18 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L110-L112` → after: `L13644-L13645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13644-L13645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13644-L13645) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L110-L112)

```diff
-     function LC(CC, DC) {
-       for (var lC = arguments.length, oC = new Array(lC > 2 ? lC - 2 : 0), aC = 2; aC < lC; aC++) oC[aC - 2] = arguments[aC];
-       return `${KC(CC,DC)}(${oC.join(", ")})`
+     function rv() {
+       uv || (uv = !0, aH.RegisterExtension(wv, (() => new cv)))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L114-L116` → after: `L13647-L13666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13647-L13666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13647-L13666) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L114-L116)

```diff
- 
-     function vC(CC, DC) {
-       return LC(CC, "int", DC)
+     rv();
+     var kv = pF(42853);
+     const Pv = "KHR_texture_basisu";
+     class Nv {
+       get wasUsed() {
+         return this._wasUsed
+       }
+       constructor(FF) {
+         this.name = Pv, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = FF
+       }
+       dispose() {}
+       postExportTexture(FF, jF) {
+         const pF = this._exporter._textures[jF.index],
+           HF = pF.source;
+         if (void 0 === HF) return;
+         const oF = this._exporter._images[HF];
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L119-L120` → after: `L13670-L13691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13670-L13691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13670-L13691) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L119-L120)

```diff
-     function bC(CC, DC, lC, oC, PC) {
-       return aC(CC) ? `var ${lC}: ${KC(CC,DC)} = ${oC};` : `${QC(CC,PC)}${DC} ${lC} = ${oC};`
+     function jW() {
+       FW || (FW = !0, aH.RegisterExtension(Pv, (FF => new Nv(FF))))
+     }
+     jW();
+     const pW = "EXT_texture_webp";
+     class HW {
+       get wasUsed() {
+         return this._wasUsed
+       }
+       constructor(FF) {
+         this.name = pW, this.enabled = !0, this.required = !0, this._wasUsed = !1, this._exporter = FF
+       }
+       dispose() {}
+       postExportTexture(FF, jF) {
+         const pF = this._exporter._textures[jF.index],
+           HF = pF.source;
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L123-L124` → after: `L13695-L13696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13695-L13696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13695-L13696) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L123-L124)

```diff
-     function cC(CC, DC, lC) {
-       return aC(CC) ? `var ${lC}: ${KC(CC,DC)};` : `${DC} ${lC};`
+     function vW() {
+       oW || (oW = !0, aH.RegisterExtension(pW, (FF => new HW(FF))))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L127-L128` → after: `L13720-L13792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13720-L13792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13720-L13792) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L127-L128)

```diff
-     function hC(CC, DC, lC, oC) {
-       return aC(CC) ? `const ${lC}: ${KC(CC,DC)} = ${oC};` : `const ${DC} ${lC} = ${oC};`
+     function zW() {
+       KW || (KW = !0, aH.RegisterExtension(WW, (FF => new tW(FF))))
+     }
+     zW();
+     class CW {
+       static CreateSTL(FF) {
+         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "stlmesh",
+           oF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           vF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           KF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+         const zF = function(FF, jF, pF) {
+             const oF = [3 * FF[pF], 3 * FF[pF + 1], 3 * FF[pF + 2]],
+               vF = [new HF.wl(jF[oF[0]], jF[oF[0] + 2], jF[oF[0] + 1]), new HF.wl(jF[oF[1]], jF[oF[1] + 2], jF[oF[1] + 1]), new HF.wl(jF[oF[2]], jF[oF[2] + 2], jF[oF[2] + 1])],
+ ... (57 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L131-L133` → after: `L13795-L13803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13795-L13803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13795-L13803) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L131-L133)

```diff
-     function kC(CC, DC, lC, oC, PC) {
-       if (aC(CC)) {
-         return `fn ${lC}(${oC.map((DC=>`${DC.name}: ${KC(CC,DC.type)}`)).join(", ")}) -> ${KC(CC,DC)} {${PC}}`
+     function qW(FF, jF) {
+       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
+         HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const oF = [];
+       for (let vF = 0; vF < FF.length / pF; vF++) {
+         const WF = FF[vF * pF] * (HF ? -1 : 1),
+           tF = FF[vF * pF + 1],
+           KF = FF[vF * pF + 2];
+         oF.push(`(${WF.toPrecision(jF.precision)}, ${tF.toPrecision(jF.precision)}, ${KF.toPrecision(jF.precision)})`)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L135` → after: `L13805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13805) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L135)

```diff
-       return `${DC} ${lC}(${oC.map((CC=>`${CC.type} ${CC.name}`)).join(", ")}) {${PC}}`
+       return oF.join(", ")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L139` → after: `L13809-L13815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13809-L13815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13809-L13815) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L139)

```diff
-       return !DC || aC(CC) ? "" : `${DC} `
+       const pF = [];
+       for (let HF = 0; HF < FF.length / 2; HF++) {
+         const oF = FF[2 * HF],
+           vF = FF[2 * HF + 1];
+         pF.push(`(${oF.toPrecision(jF.precision)}, ${(1-vF).toPrecision(jF.precision)})`)
+       }
+       return pF.join(", ")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L143` → after: `L13819-L13825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13819-L13825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13819-L13825) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L143)

```diff
-       return aC(CC) ? `attribute ${DC}: ${KC(CC,lC)};` : `attribute ${QC(CC,oC)}${lC} ${DC};`
+       const oF = FF.getVerticesData(CF.f.PositionKind),
+         vF = FF.getVerticesData(CF.f.NormalKind);
+       if (oF && vF) return `\n\tdef Mesh "Geometry"\n\t{\n        uniform token orientation = "${pF}"\n\t\tint[] faceVertexCounts = [${function(FF){const jF=FF.DvF()?.length?FF.getTotalIndices():FF.getTotalVertices();return Array(jF/3).fill(3).join(", ")}(FF)}]\n\t\tint[] faceVer … [truncated]
+       n\ tcolor3f[] primvars: displayColor = [$ {
+         qW(HF, jF, HF.length / FF.getTotalVertices())
+       }](\n\ t\ tinterpolation = "vertex"\
+         n\ t\ t)`),pF}(FF,jF)}\n\t\tuniform token subdivisionScheme = "none"\n\t}\n`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L147` → after: `L13829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13829) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L147)

```diff
-       return aC(CC) ? `varying ${DC}: ${KC(CC,lC)};` : `varying ${QC(CC,oC)}${lC} ${DC};`
+       return `\n        def "Geometry"\n        {\n        ${iW(FF,jF,pF,HF)}\n        }\n        `
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L150-L151` → after: `L13832-L13834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13832-L13834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13832-L13834) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L150-L151)

```diff
-     function iC(CC, DC, lC) {
-       return aC(CC) ? `uniform ${DC}: ${KC(CC,lC)};` : `uniform ${lC} ${DC};`
+     function sW(FF) {
+       let jF = '#usda 1.0\n    (\n        customLayerData = {\n            string creator = "Babylon.js USDZExportAsync"\n        }\n        defaultPrim = "Root"\n        metersPerUnit = 1\n        upAxis = "Y"\n    )';
+       return jF += FF, fflate.strToU8(jF)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L155` → after: `L13838-L13839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13838-L13839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13838-L13839) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L155)

```diff
-       return aC(CC) ? "vertexOutputs.position" : "gl_Position"
+       const jF = FF.m;
+       return `( ${yW(jF,0)}, ${yW(jF,4)}, ${yW(jF,8)}, ${yW(jF,12)} )`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L159` → after: `L13843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13843) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L159)

```diff
-       return aC(CC) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${DC}}` : `void main() {${DC}}`
+       return `(${FF[jF+0]}, ${FF[jF+1]}, ${FF[jF+2]}, ${FF[jF+3]})`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L163` → after: `L13847-L13849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13847-L13849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13847-L13849) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L163)

```diff
-       return aC(CC) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${DC}}` : `void main() {${DC}}`
+       const pF = "Object_" + FF.uniqueId,
+         HF = ZW(jF);
+       return `def Xform "${pF}" (\n\tprepend references = @./geometries/Geometry_${FF.geometry.uniqueId}.usda@</Geometry>\n\tprepend apiSchemas = ["MaterialBindingAPI"]\n)\n{\n\tmatrix4d xformOp:transform = ${HF}\n\tuniform token[] xformOpOrder = ["xformOp:transform"]\t\n\n    re … [truncated]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L166-L168` → after: `L13852-L13860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13852-L13860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13852-L13860) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L166-L168)

```diff
-     function xC(CC, DC, lC) {
-       if (aC(CC)) {
-         return [`var ${DC}Sampler: sampler;`, `var ${DC}: ${"2dArray"===lC?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
+     function RW(FF) {
+       switch (FF) {
+         case OF.c.TEXTURE_CLAMP_ADDRESSMODE:
+           return "clamp";
+         case OF.c.TEXTURE_MIRROR_ADDRESSMODE:
+           return "mirror";
+         case OF.c.TEXTURE_WRAP_ADDRESSMODE:
+         default:
+           return "repeat"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L173-L174` → after: `L13864-L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13864-L13865) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L173-L174)

```diff
-     function nC(CC, DC, lC) {
-       return aC(CC) ? `textureSample(${DC}, ${DC}Sampler, ${lC})` : `texture2D(${DC}, ${lC})`
+     function DW(FF) {
+       return `(${FF.x}, ${FF.y})`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L177-L182` → after: `L13868-L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13868-L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13868-L13869) · [Before (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L177-L182)

```diff
-     function wC(CC, DC, lC, oC, PC) {
-       if (aC(CC)) {
-         return `${PC?"textureSampleLevel":"textureSample"}(${DC}, ${DC}Sampler, ${lC}, ${vC(CC,`round(${oC})`)}${PC?`, ${PC}`:""})`
-       }
-       const AC = LC(CC, "vec3", lC, oC);
-       return PC ? `textureLod(${DC}, ${AC}, ${PC})` : `texture(${DC}, ${AC})`
+     function hW(FF) {
+       return `(${FF.r}, ${FF.g}, ${FF.b})`
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L186` → after: `L13873-L13982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13873-L13982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13873-L13982) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L186)

```diff
-       return aC(CC) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
+       return "image/jpeg" === FF || "image/png" === FF
+     }
+ 
+     function OW(FF, jF, pF, oF, vF, WF) {
+       const tF = FF.getInternalTexture().uniqueId + "_" + FF.invertY,
+         zF = FF.mimeType || (0, KF.b)(FF.getInternalTexture()?.url ?? ""),
+         CF = bW(zF) ? zF : "image/png",
+         qF = "image/jpeg" === CF ? "jpg" : "png";
+       vF[tF] = {
+         texture: FF,
+         mimeType: CF,
+         ext: qF
+       };
+       const gF = FF.coordinatesIndex > 0 ? "st" + FF.coordinatesIndex : "st",
+         iF = new HF.Vector2(FF.uScale, FF.vScale),
+         lF = new HF.Vector2(FF.uOffset, FF.vOffset),
+ ... (94 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L190-L193` → after: `L13986-L14212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R13986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L13986-L14212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L13986-L14212) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L190-L193)

```diff
-       return aC(CC) ? {
-         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
-       } : {
-         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
+       FF.computeWorldMatrix(!0);
+       const jF = FF.getWorldMatrix().clone(),
+         pF = FF.TE().useRightHandedSystem;
+       let HF = FF.material?._getEffectiveOrientation(FF) ?? FF.sideOrientation,
+         WF = !pF,
+         tF = FF.parent;
+       for (; tF;) {
+         if (ap(tF, pF) && null === tF.parent) {
+           pF || (jF.multiplyToRef(tF.getWorldMatrix().invert(), jF), HF = HF === vF.d.ClockWiseSideOrientation ? vF.d.CounterClockWiseSideOrientation : vF.d.ClockWiseSideOrientation), WF = !1;
+           break
+         }
+         tF = tF.parent
+       }
+       return jF.determinant() < 0 && oF.Tools.Warn(`Mesh ${FF.name} has a negative scale, which may look incorrect in destinations like QuickLook.`), {
+         matrix: jF,
+         windingOrder: HF === vF.d.ClockWiseSideOrientation ? "leftHanded" : "rightHanded",
+ ... (211 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L197-L198` → after: `L14216-L14217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14216-L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14216-L14217) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L197-L198)

```diff
-     function SC(CC, DC) {
-       return aC(CC) ? `vertexInputs.${DC}` : DC
+     function MW(FF) {
+       return "string" === typeof FF?.name
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L202` → after: `L14223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14223) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L202)

```diff
-       return aC(CC) ? `vertexOutputs.${DC}` : DC
+       Object.prototype.hasOwnProperty.call(FF.metadata, TW) || (FF.metadata[TW] = []), FF.metadata[TW].push(jF)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L205-L206` → after: `L14226-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14226-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14226-L14229) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L205-L206)

```diff
-     function sC(CC, DC) {
-       return aC(CC) ? `fragmentInputs.${DC}` : DC
+     function fW(FF) {
+       return (jF, pF) => {
+         jF[LW] = FF
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L209-L210` → after: `L14232-L14237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14232-L14237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14232-L14237) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L209-L210)

```diff
-     function ZC(CC, DC) {
-       return aC(CC) ? `uniforms.${DC}` : DC
+     function aW() {
+       return (FF, jF) => xW(jF, {
+         kind: "none",
+         prop: String(jF.name),
+         ignore: !0
+       })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L213-L214` → after: `L14240-L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14240-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14240-L14245) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L213-L214)

```diff
-     function UC(CC, DC, lC) {
-       return aC(CC) ? `frame.${DC}` : lC
+     function VW(FF) {
+       return (jF, pF) => xW(pF, {
+         kind: "attr",
+         prop: String(pF.name),
+         ...FF
+       })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L218` → after: `L14249-L14253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14249-L14253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14249-L14253) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L218)

```diff
-       return aC(CC) ? "scene.vEyePosition" : "vEyePosition"
+       return (jF, pF) => xW(pF, {
+         kind: "elem",
+         prop: String(pF.name),
+         ...FF
+       })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L222` → after: `L14257-L14263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14257-L14263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14257-L14263) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L222)

```diff
-       return aC(CC) ? "mesh.visibility" : "visibility"
+       const jF = "function" === typeof FF ? FF : FF?.constructor,
+         pF = jF?.[Symbol.metadata];
+       if (!pF) return [];
+       const HF = [];
+       let oF = pF;
+       for (; oF;) Object.prototype.hasOwnProperty.call(oF, TW) && HF.push(...oF[TW]), oF = Object.getPrototypeOf(oF);
+       return HF
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L226` → after: `L14267-L14268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14267-L14268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14267-L14268) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L226)

```diff
-       return aC(CC) ? "fragmentInputs.position" : "gl_FragCoord"
+       const jF = FF?.constructor?.[LW];
+       return jF || void 0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L230` → after: `L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14272) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L230)

```diff
-       return aC(CC) ? "fragmentOutputs.color" : "gl_FragColor"
+       return /^[A-Za-z_][A-Za-z0-9._-]*$/.test(FF)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L233-L234` → after: `L14275-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14275-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14275-L14295) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L233-L234)

```diff
-     function eC(CC, DC) {
-       return aC(CC) ? `dpdx(${DC})` : `dFdx(${DC})`
+     function AW(FF) {
+       if (MW(FF)) return FF;
+       const jF = (FF ?? "").trim();
+       if (!jF) return {
+         name: ""
+       };
+       const pF = jF.indexOf(":");
+       if (-1 === pF) return {
+         name: jF
+       };
+       if (-1 !== jF.indexOf(":", pF + 1)) return {
+         name: jF
+       };
+       const HF = jF.slice(0, pF),
+         oF = jF.slice(pF + 1);
+       return BW(HF) && BW(oF) ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L238` → after: `L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14299) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L238)

```diff
-       return aC(CC) ? `dpdy(${DC})` : `dFdy(${DC})`
+       return jF ? `${jF}:${FF}` : FF
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L241-L242` → after: `L14312-L14323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14312-L14323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14312-L14323) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L241-L242)

```diff
-     function tC(CC, DC) {
-       return aC(CC) ? `inverseSqrt(${DC})` : `inversesqrt(${DC})`
+     function SW(FF) {
+       const jF = FF?.eps ?? eW.eps;
+       return {
+         eps: jF,
+         maxDecimalsCap: FF?.maxDecimalsCap ?? eW.maxDecimalsCap,
+         trimTrailingZeros: FF?.trimTrailingZeros ?? eW.trimTrailingZeros,
+         fixedDecimals: FF?.fixedDecimals,
+         allowScientific: FF?.allowScientific ?? eW.allowScientific,
+         snapNearZero: FF?.snapNearZero ?? eW.snapNearZero,
+         zeroThreshold: FF?.zeroThreshold ?? jF,
+         perAttributeEps: FF?.perAttributeEps
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L245-L246` → after: `L14326-L14351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R14326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L14326-L14351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/276.js#L14326-L14351) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/276.js#L245-L246)

```diff
-     function FC(CC, DC, lC, oC) {
-       return aC(CC) ? `select(${oC}, ${lC}, ${DC})` : `((${DC}) ? (${lC}) : (${oC}))`
+     function wW(FF) {
+       return {
+         number: SW(FF?.number)
+       }
+     }
+     class cW {
+       constructor(FF) {
+         if (this.o = FF, this._o = FF.number, !Number.isFinite(this._o.eps) || this._o.eps <= 0) throw new Error("opts.eps must be a finite, positive number")
+       }
+       toString(FF) {
+         if (!Number.isFinite(FF)) throw new Error(`Cannot format non-finite number: ${FF}`);
+         const jF = this._o,
+           pF = this._clampInt(jF.maxDecimalsCap ?? 15, 0, 20),
+           HF = jF.trimTrailingZeros ?? !0,
+           oF = jF.snapNearZero ?? !0,
+           vF = jF.zeroThreshold ?? jF.eps,
+ ... (10 more added lines; see GitHub link above)
```
