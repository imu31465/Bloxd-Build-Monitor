# Changed — Bundle Modifications Report (Part 017 / 077)

- **Updated at**: `2026-12-02T00:22 JST`
- **Part**: `17 / 77` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (u1vbvt.471173eb → pvr3rl.a3e107be · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L156` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L61) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L156)

```diff
-   41241: (CC, DC, lC) => {
+   40074: (FF, jF, pF) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L158` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L63) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L158)

```diff
-       e: () => PC
+       d: () => oF
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L160-L168` → after: `L65-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L65-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L65-L142) · [Before (L160-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L160-L168)

```diff
-     var oC = lC(39136),
-       aC = lC(39960);
- 
-     function PC(CC, DC) {
-       var lC;
-       CC.blendMode = DC.blendMode, CC.minLifeTime = DC.minLifeTime, CC.maxLifeTime = DC.maxLifeTime, CC.minSize = DC.minSize, CC.maxSize = DC.maxSize, CC.minEmitPower = DC.minEmitPower, CC.maxEmitPower = DC.maxEmitPower;
-       const PC = null !== (lC = DC.gravity) && void 0 !== lC ? lC : [0, 0, 0];
-       CC.gravity = new oC.tQ(PC[0], PC[1], PC[2]);
-       for (const oC of DC.colorGradients) CC.addColorGradient(oC.timeFraction, (0, aC.j)(oC.minColor), oC.maxColor ? (0, aC.j)(oC.maxColor) : void 0)
+     var HF = pF(39410);
+     class oF {
+       constructor(FF, jF, pF, oF) {
+         this.normal = new HF.q(FF, jF, pF), this.d = oF
+       }
+       RvF() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new oF(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let FF = this.normal.getHashCode();
+ ... (62 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L171` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L146) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L171)

```diff
-   40869: (CC, DC, lC) => {
+   41087: (FF, jF, pF) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L173-L178` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L148) · [Before (L173-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L173-L178)

```diff
-       e: () => EC,
-       f: () => wC,
-       h: () => nC,
-       l: () => jC,
-       p: () => SC,
-       t: () => RC
+       b: () => vF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L180-L236` → after: `L150-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L150-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L150-L181) · [Before (L180-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L180-L236)

```diff
-     var oC = lC(368),
-       aC = lC(40886),
-       PC = lC(4060),
-       AC = lC(4069),
-       KC = lC(40877),
-       LC = lC(40882),
-       vC = lC(22),
-       bC = lC(137),
-       cC = lC(4159),
-       hC = lC(125),
-       kC = lC(152),
-       QC = lC(46),
-       rC = lC(346),
-       yC = lC(5096),
-       iC = lC(143);
-     const XC = {
- ... (41 more removed lines; see GitHub link above)
+     var HF = pF(41093);
+     const oF = (FF, jF, pF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : pF && "object" === typeof FF ? {
+       ...FF
+     } : null : FF.clone(jF) : null;
+     class vF {
+       static DeepCopy(FF, jF, pF, vF) {
+         let WF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const tF = function(FF) {
+           const jF = [];
+           do {
+             const pF = Object.getOwnPropertyNames(FF);
+             for (const FF of pF) - 1 === jF.indexOf(FF) && jF.push(FF)
+           } while (FF = Object.getPrototypeOf(FF));
+           return jF
+         }(FF);
+         for (const zF of tF) {
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L238-L241` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L183) · [Before (L238-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L238-L241)

```diff
-             const CC = (0, aC.e)(yC);
-             (0, hC.setWebGpuFallbackReason)(CC ? XC[CC] : bC);
-             const DC = null === yC || void 0 === yC ? void 0 : yC.fallbackReason;
-             return "string" === typeof DC ? (console.warn(`Lite could not start, falling back to WebGL: ${String(yC)}`), DC) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", yC), "it failed to start (see the console)")
+             HF.e.Warn(KF.message)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L243-L254` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L185) · [Before (L243-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L243-L254)

```diff
-         }(CC, DC, "setting" === lC.source, lC.choice);
-         if ("lite" === lC.choice && QC.i.setItem(iC.v, "string" === typeof KC), "string" !== typeof KC) return vC.e.followGameGpu((0, kC.m)()), (0, hC.setWebGpuFallbackReason)("none"), (0, AC.q)(lC), (0, PC.A)(KC), {
-           lite: KC
-         };
-         bC = (0, AC.e)(lC.choice, [KC]), CC.replaceWith(CC.cloneNode(!1))
-       } else "lite" === lC.requested ? (0, hC.setWebGpuFallbackReason)("load_failed") : "default" === lC.source && DC.webGpuDefaultOffReason ? (0, hC.setWebGpuFallbackReason)(DC.webGpuDefaultOffReason) : (0, hC.setWebGpuFallbackReason)("not_requested");
-       return (0, AC.q)({
-         ...lC,
-         choice: "webgl2",
-         fallbackReason: bC
-       }), vC.e.followGameGpu(null), {
-         lite: null
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L257` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L188-L189) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L257)

```diff
- 
+   },
+   40227: (FF, jF, pF) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L259-L278` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L191-L193) · [Before (L259-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L259-L278)

```diff
-       return Promise.all([lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(306), lC.e(316), lC.e(305), lC.e(299), lC.e(300), lC.e(284), lC.e(0)]).then((() => lC(54396)))
-     }
-     async function nC() {
-       return (await xC()).createSceneParticleSystem
-     }
-     async function wC() {
-       Promise.all([lC.e(296), lC.e(626)]).then((() => lC(54477))).then((CC => {
-         CC.installImageBitmapTextureLoader()
-       })).catch((() => {}));
-       const [CC, DC] = await Promise.all([xC(), Promise.all([lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(306), lC.e(316), lC.e(305), lC.e(299), lC.e(300), lC.e(284), lC.e(0)]).then((() => lC(54493))), Promise.all([lC.e(296), lC.e(2 … [truncated]
-       return (0, KC.c)(DC.SkyMaterial), CC.default
-     }
- 
-     function uC(CC) {
-       return "lite" === (0, AC.o)((0, AC.l)(CC, !1)).choice && (0, hC.getWebGpuSupported)() && !QC.i.getItem(iC.v)
-     }
- ... (4 more removed lines; see GitHub link above)
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
+         const jF = 16 * Math.random() | 0;
+         return ("x" === FF ? jF : 3 & jF | 8).toString(16)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L530-L557` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L197-L198) · [Before (L530-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L530-L557)

```diff
-       b: () => vC,
-       c: () => KC,
-       g: () => LC
-     });
-     var oC = lC(39425),
-       aC = lC(39313);
-     const PC = new Set;
-     let AC = null;
- 
-     function KC(CC) {
-       AC = CC
-     }
- 
-     function LC(CC) {
-       if (!AC) throw new Error("No SkyMaterial: WebGL2's backend installs it");
-       return new AC("sky", CC)
- ... (12 more removed lines; see GitHub link above)
+       b: () => HF
+     })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L559` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L200) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L559)

```diff
-   40977: (CC, DC, lC) => {
+   41093: (FF, jF, pF) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L561-L572` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L202) · [Before (L561-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L561-L572)

```diff
-       A: () => OC,
-       C: () => gC,
-       D: () => HC,
-       G: () => lD,
-       K: () => cD,
-       d: () => JC,
-       g: () => qC,
-       k: () => YC,
-       o: () => VC,
-       p: () => bD,
-       t: () => PD,
-       x: () => aD
+       e: () => HF
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L574-L730` → after: `L204-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L204-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L204-L210) · [Before (L574-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L574-L730)

```diff
-     var oC = lC(1312),
-       aC = lC(1386),
-       PC = lC(368),
-       AC = lC(1589),
-       KC = lC(5516),
-       LC = lC(5546),
-       vC = lC(2551),
-       bC = lC(39332),
-       cC = lC(39327),
-       hC = lC(39998),
-       kC = lC(39608),
-       QC = lC(39472),
-       rC = lC(39260),
-       yC = lC(40980),
-       iC = lC(40030),
-       XC = lC(40820),
- ... (141 more removed lines; see GitHub link above)
+     class HF {
+       static _CheckLimit(FF, jF) {
+         let pF = HF._LogLimitOutputs[FF];
+         return pF ? pF.current++ : (pF = {
+           limit: jF,
+           current: 1
+         }, HF._LogLimitOutputs[FF] = pF), pF.current <= pF.limit
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L732-L744` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L212-L217) · [Before (L732-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L732-L744)

```diff
-       return "entityName" in CC.str ? (0, nC.f)(CC.str.entityName, wC.e.shown) : ""
-     }
- 
-     function YC(CC, DC) {
-       if ((0, xC.O)(CC) || 0 === CC.length) return {
-         width: 0,
-         height: 0,
-         sizeCache: []
-       };
-       let lC = 0;
-       for (const AC of CC) {
-         const CC = vD(AC);
-         lC = Math.max(lC, CC)
+       static _GenerateLimitMessage(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const pF = HF._LogLimitOutputs[FF];
+         if (!pF || !HF.MessageLimitReached) return;
+         const oF = this._Levels[jF];
+         pF.current === pF.limit && HF[oF.name](HF.MessageLimitReached.replace(/%LIMIT%/g, "" + pF.limit).replace(/%TYPE%/g, oF.name ?? ""))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L746-L756` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L219-L220) · [Before (L746-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L746-L756)

```diff
-       const oC = lC + qC.VERTICAL_PADDING,
-         aC = [];
-       let PC = 0;
-       PC += CD(void 0, CC[0]);
-       for (let AC = 0; AC < CC.length; AC++) {
-         const lC = CC[AC],
-           oC = {
-             x: PC,
-             width: 0
-           };
-         PC += NC(lC, DC), PC += CD(lC, CC[AC + 1]), oC.width = PC - oC.x, aC.push(oC)
+       static _AddLogEntry(FF) {
+         HF._LogCache = FF + HF._LogCache, HF.OnNewCacheEntry && HF.OnNewCacheEntry(FF)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L758-L761` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L222-L225) · [Before (L758-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L758-L761)

```diff
-       return {
-         width: PC,
-         height: oC,
-         sizeCache: aC
+       static _FormatMessage(FF) {
+         const jF = FF => FF < 10 ? "0" + FF : "" + FF,
+           pF = new Date;
+         return "[" + jF(pF.getHours()) + ":" + jF(pF.getMinutes()) + ":" + jF(pF.getSeconds()) + "]: " + FF
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L763-L801` → after: `L227-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L227-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L227-L239) · [Before (L763-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L763-L801)

```diff
-     }
- 
-     function NC(CC, DC) {
-       if (WC(CC)) return vD(CC);
-       if (mC(CC)) return function(CC) {
-         const DC = GC(CC);
-         if (!DC) return FC;
-         const [lC, oC] = DC.icon;
-         return FC * (lC / oC)
-       }(CC.icon) + qC.HORIZONTAL_PADDING;
-       const lC = fC(CC);
-       return function(CC, DC, lC) {
-         return lC.font = DC, lC.measureText(CC).width
-       }(zC(CC), lC, DC)
-     }
- 
- ... (23 more removed lines; see GitHub link above)
+       static _LogDisabled(FF, jF) {}
+       static _LogEnabled() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           jF = arguments.length > 1 ? arguments[1] : void 0,
+           pF = arguments.length > 2 ? arguments[2] : void 0;
+         const oF = Array.isArray(jF) ? jF[0] : jF;
+         if (void 0 !== pF && !HF._CheckLimit(oF, pF)) return;
+         const vF = HF._FormatMessage(oF),
+           WF = this._Levels[FF],
+           tF = Array.isArray(jF) ? jF.slice(1) : [];
+         WF.logFunc && WF.logFunc("BJS - " + vF, ...tF);
+         const KF = `<div style='color:${WF.color}'>${vF}</div><br>`;
+         HF._AddLogEntry(KF), HF._GenerateLimitMessage(oF, FF)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L803-L887` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L241-L242) · [Before (L803-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L803-L887)

```diff
-     }
- 
-     function PD(CC, DC, lC, oC, aC, AC) {
-       var cC;
-       let hC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : oD;
-       if (WC(CC)) {
-         const oC = vD(CC);
-         return function(CC, DC, lC, oC, aC) {
-           var PC;
-           let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : oD;
-           const cC = (0, bC.g)(aC);
-           lC += qC.VERTICAL_PADDING / 2;
-           const hC = AC(),
-             kC = (0, ZC.j)(CC.icon),
-             QC = CC => {
-               if (hC === AC())
- ... (69 more removed lines; see GitHub link above)
+       static get LogCache() {
+         return HF._LogCache
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L889-L909` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L244-L245) · [Before (L889-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L889-L909)

```diff
-       const kC = (0, bC.g)(aC);
-       if (mC(CC)) {
-         const aC = null !== AC && void 0 !== AC ? AC : NC(CC, kC);
-         return function(CC, DC, lC, oC, aC, PC) {
-           var AC, KC;
-           PC.fillStyle = CC.mainRGB, PC.fillRect(DC, lC, oC, aC);
-           const LC = GC(CC.icon);
-           if (!LC) return;
-           const vC = (null === (AC = CC.nameTag) || void 0 === AC ? void 0 : AC.iconRGB) || "white",
-             bC = (null === (KC = CC.nameTag) || void 0 === KC ? void 0 : KC.iconShadowRGB) || "black",
-             [cC, hC, , , kC] = LC.icon,
-             QC = "string" === typeof kC ? kC : kC.join(" "),
-             rC = FC / hC,
-             yC = DC + (oC - cC * rC) / 2,
-             iC = lC + (aC - FC) / 2,
-             XC = new Path2D(QC),
- ... (5 more removed lines; see GitHub link above)
+       static ClearLogCache() {
+         HF._LogCache = "", HF._LogLimitOutputs = {}, HF.errorsCount = 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L911-L1039` → after: `L247-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L247-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L247-L254) · [Before (L911-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L911-L1039)

```diff
-       const QC = zC(CC);
-       if (0 === QC.length) return 0;
-       const rC = fC(CC);
-       kC.font = rC;
-       const yC = null !== AC && void 0 !== AC ? AC : NC(CC, kC),
-         iC = HC(CC) && null !== (cC = (0, PC.Zb)(CC.style)) && void 0 !== cC ? cC : "white";
-       let RC = lC + oC;
-       return RC -= qC.VERTICAL_PADDING, RC += HC(CC) ? 5 : 0,
-         function(CC, DC, lC, oC, aC, PC, AC) {
-           let KC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : qC.TEXT_SHADOW_WIDTH;
-           for (const LC of [-1, 1])
-             for (const aC of [-1, 1]) KD(AC, CC, DC + KC * LC, lC + KC * aC, oC, PC);
-           KD(AC, CC, DC, lC, oC, aC)
-         }(QC, DC, RC, rC, iC, "black", kC), yC
-     }
- 
- ... (113 more removed lines; see GitHub link above)
+       static set LogLevels(FF) {
+         HF.Log = HF._LogDisabled, HF.Warn = HF._LogDisabled, HF.Error = HF._LogDisabled;
+         const jF = [HF.MessageLogLevel, HF.WarningLogLevel, HF.ErrorLogLevel];
+         for (const pF of jF)
+           if ((FF & pF) === pF) {
+             const FF = this._Levels[pF];
+             HF[FF.name] = HF._LogEnabled.bind(HF, pF)
+           }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1042-L1062` → after: `L257-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L257-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/286.js#L257-L269) · [Before (L1042-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/286.js#L1042-L1062)

```diff
- 
-     function vC(CC, DC) {
-       CC.diffuseTexture.sampler.noMipmap || (0, aC.s)(CC, PC.g, {
-         lodBias: PC.d[DC]
-       })
-     }
-   },
-   40886: (CC, DC, lC) => {
-     function oC(CC, DC) {
-       return "object" === typeof CC && null !== CC ? Object.assign(CC, {
-         startStep: DC
-       }) : CC
-     }
- 
-     function aC(CC) {
-       return "object" === typeof CC && null !== CC && "startStep" in CC ? CC.startStep : null
- ... (5 more removed lines; see GitHub link above)
+     HF.NoneLogLevel = 0, HF.MessageLogLevel = 1, HF.WarningLogLevel = 2, HF.ErrorLogLevel = 4, HF.AllLogLevel = 7, HF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", HF._LogCache = "", HF._LogLimitOutputs = {}, HF._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+       logFunc: console.error,
+       name: "Error"
+     }], HF.errorsCount = 0, HF.Log = HF._LogEnabled.bind(HF, HF.MessageLogLevel), HF.Warn = HF._LogEnabled.bind(HF, HF.WarningLogLevel), HF.Error = HF._LogEnabled.bind(HF, HF.ErrorLogLevel)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (81 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   43386: (CC, DC, lC) => {
+   40829: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L6-L7)

```diff
-       b: () => PC,
-       c: () => AC
+       b: () => WF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9-L13` → after: `L8-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L8-L39) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L9-L13)

```diff
-     var oC = lC(2223);
-     let aC = !1;
- 
-     function PC() {
-       aC = !0
+     var HF = pF(40836);
+     const oF = [0, 0, 0];
+     class vF {
+       constructor(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF;
+         this.pool = FF, this.origin = jF, this.count = 0, this.free = []
+       }
+       take() {
+         var FF;
+         const jF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.count++;
+         return jF >= this.pool.Nq && this.pool.grow(Math.max(2 * this.pool.Nq, jF + 1)), this.hide(jF), jF
+       }
+       release(FF) {
+         this.hide(FF), this.free.push(FF)
+       }
+       write(FF, jF, pF, oF) {
+ ... (16 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L15-L17` → after: `L41-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L41-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L41-L71) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L15-L17)

```diff
- 
-     function AC() {
-       aC && (aC = !1, (0, oC.d)())
+     class WF {
+       constructor(FF, jF, pF) {
+         this.api = FF, this.model = jF, this.initialCapacity = pF, this.kinds = new Map, this.origin = [0, 0, 0]
+       }
+       kindOf(FF) {
+         let jF = this.kinds.get(FF);
+         if (void 0 === jF) {
+           const pF = this.api.createInstancePool({
+             ...this.model,
+             item: FF
+           }, this.initialCapacity);
+           null === pF || void 0 === pF || pF.setOrigin(this.origin[0], this.origin[1], this.origin[2]), jF = pF && new vF(pF, this.origin), this.kinds.set(FF, jF)
+         }
+         return jF
+       }
+       follow(FF) {
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L20` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L74) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L20)

```diff
-   43234: (CC, DC, lC) => {
+   40853: (FF, jF, pF) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L31-L39` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L77-L78) · [Before (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L31-L39)

```diff
-       h: () => FC,
-       k: () => BC,
-       l: () => fC,
-       o: () => sC,
-       p: () => SC,
-       t: () => tC,
-       u: () => TC,
-       y: () => IC,
-       z: () => MC
+       e: () => tF,
+       f: () => KF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L41-L62` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L80-L82) · [Before (L41-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L41-L62)

```diff
-     var oC = lC(1642),
-       aC = lC(29),
-       PC = lC(1438),
-       AC = lC(3533),
-       KC = lC(5949),
-       LC = lC(5912),
-       vC = lC(4939);
-     let bC, cC = !1,
-       hC = !1,
-       kC = !1,
-       QC = !1;
-     const rC = 1300,
-       yC = 3e3;
-     let iC = 0,
-       XC = !1,
-       RC = !1,
- ... (6 more removed lines; see GitHub link above)
+     const HF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       oF = [0, 1, 2, 0, 2, 3],
+       vF = [4, 5];
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L64-L65` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L84-L85) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L64-L65)

```diff
-     function SC() {
-       return cC
+     function WF(FF, jF, pF, HF, oF) {
+       for (let WF = 0; WF < 6; WF++) vF.includes(WF) === oF && zF(FF, jF, pF, HF, WF)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L68-L69` → after: `L88-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L88-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L88-L115) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L68-L69)

```diff
-     function BC() {
-       return RC
+     function tF(FF, jF, pF, HF) {
+       for (let oF = 0; oF < 6; oF++) zF(FF, jF, pF, HF, oF)
+     }
+ 
+     function KF(FF, jF, pF, vF, WF) {
+       for (let tF = 0; tF < 6; tF++)
+         for (const KF of [0, 1]) {
+           const [zF, CF, qF] = [KF + 2, KF + 1, (KF + 3) % 4], gF = FF.length / 3;
+           for (const [jF, oF] of [
+               [KF, CF],
+               [zF, CF],
+               [zF, qF],
+               [KF, qF]
+             ])
+             for (let KF = 0; KF < 3; KF++) {
+               const zF = HF[3 * (4 * tF + jF) + KF],
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L77` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L599) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L77)

```diff
-       return (0, PC.z)() && !wC
+       return WF ? oF.length : vF
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L81-L85` → after: `L603-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L603-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L603-L622) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L81-L85)

```diff
-       let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (CC !== wC) {
-         wC = CC;
-         for (const CC of [...jC]) CC(wC);
-         DC && HC()
+       var jF, pF;
+       return null !== (jF = null === (pF = oF[FF - 1]) || void 0 === pF ? void 0 : pF.reactorTier) && void 0 !== jF ? jF : 0
+     }
+ 
+     function gF(FF, jF) {
+       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qF(FF) > 0;
+       return pF && !WF ? "hidden" : FF <= jF ? "open" : pF ? jF < 5 ? "hidden" : jF < vF ? "teaser" : "locked" : "locked"
+     }
+ 
+     function iF(FF, jF) {
+       let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const {
+         kind: HF,
+         n: oF
+       } = ZF(FF);
+       return {
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L90-L91` → after: `L636-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L636-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L636-L652) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L90-L91)

```diff
-       return jC.add(CC), () => {
-         jC.delete(CC)
+       const jF = qF(FF);
+       if (jF > 0) return {
+         kind: "atomic",
+         n: jF,
+         short: `A${jF}`
+       };
+       const pF = function(FF) {
+         return FF >= 6 && FF <= 10 ? FF - 6 + 1 : 0
+       }(FF);
+       return pF > 0 ? {
+         kind: "stage",
+         n: pF,
+         short: `S${pF}`
+       } : {
+         kind: "tier",
+         n: FF,
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L95-L96` → after: `L656-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L656-L657) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L95-L96)

```diff
-     function dC() {
-       (0, KC.h)(AC.v.Menu, (0, PC.z)() ? 0 : AC.v.Menu)
+     function yF(FF) {
+       return oF[Math.max(1, Math.min(FF, oF.length)) - 1]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L99-L100` → after: `L660-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L660-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L660-L664) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L99-L100)

```diff
-     function MC() {
-       RC = !1, EC = 0, dC(), HC()
+     function JF(FF, jF) {
+       return FF < jF ? function(FF) {
+         var jF;
+         return null !== (jF = oF[FF]) && void 0 !== jF ? jF : null
+       }(FF) : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L104-L106` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L672-L673) · [Before (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L104-L106)

```diff
-       return uC.add(CC), () => {
-         uC.delete(CC)
-       }
+       var jF;
+       return null !== (jF = FF.baf2CoreOpen) && void 0 !== jF ? jF : vF
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L110` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L678) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L110)

```diff
-       hC = !1, CC !== cC && (cC = CC, QC = !1, clearTimeout(bC), kC = !cC && nC, cC ? (XC = !1, RC = !1, EC = 0) : ZC() && !nC && (RC = !0), nC = !1, cC && !ZC() && gC(), YC(), kC && HC())
+       return YF.includes(FF)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L114` → after: `L685-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L685-L686) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L114)

```diff
-       CC !== XC && (XC = CC, CC || HC())
+       var jF;
+       return null !== (jF = mF[FF]) && void 0 !== jF ? jF : ["Workbench"]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L117-L118` → after: `L689-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L689-L690) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L117-L118)

```diff
-     function tC() {
-       hC = !1, QC || !0 !== (0, vC.l)() || (QC = !0, clearTimeout(bC), bC = setTimeout(JC, rC))
+     function MF(FF) {
+       return IF(FF)[0]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L121-L122` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L696-L697) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L121-L122)

```diff
-     function FC() {
-       return (!hC || performance.now() - iC > yC) && (hC = (0, LC.F)().lockPointer(), iC = performance.now()), hC
+     function xF(FF) {
+       return "on" === FF
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L125-L126` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L722-L723) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L125-L126)

```diff
-     function JC() {
-       OC() && VC() && FC()
+     function UF(FF) {
+       return `lifeform:${(0,fF.De)(FF)}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L129-L130` → after: `L726-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L726-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L726-L736) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L129-L130)

```diff
-     function OC() {
-       return ZC() && !cC && !XC && !(0, oC.i)()
+     function eF(FF) {
+       if (!FF) return null;
+       if (FF.startsWith(BF)) {
+         const jF = FF.slice(6);
+         return EF.includes(jF) ? jF : null
+       }
+       if (FF.endsWith(AF)) {
+         const jF = FF.slice(0, -14);
+         return void 0 !== VF[jF] ? jF : null
+       }
+       return null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L133-L134` → after: `L739-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L739-L740) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L133-L134)

```diff
-     function VC() {
-       return kC && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, vC.d)()
+     function GF(FF) {
+       return !0 === FF.mobFarm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L137-L138` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L743-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L743-L744) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L137-L138)

```diff
-     function HC() {
-       ZC() ? OC() && !RC && VC() && FC() : cC && !nC && gC()
+     function SF(FF, jF) {
+       return dF[VF[jF]] * FF.opMs / 1e3
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L141-L142` → after: `L750-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L750-L752) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L141-L142)

```diff
-     function WC() {
-       RC ? (0, vC.h)() ? GC() : EC = xC : HC()
+     function rF(FF) {
+       const jF = oF.findIndex((jF => jF.unlocks.includes(FF)));
+       return jF < 0 ? 1 : jF + 1
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L145-L146` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L755-L756) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L145-L146)

```diff
-     function mC() {
-       EC > 0 && 0 === --EC && GC()
+     function kF(FF) {
+       return Math.floor(FF).toLocaleString("en-US")
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L149-L150` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L763-L764) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L149-L150)

```diff
-     function fC() {
-       EC = 0
+     function pj(FF, jF, pF) {
+       return `${NF} ${FF} ${jF} ${pF}`
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L153-L154` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L767-L768) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L153-L154)

```diff
-     function GC() {
-       OC() && !0 === (0, vC.l)() && FC()
+     function Hj(FF, jF, pF) {
+       return `${Fj} ${FF} ${jF} ${pF}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L157-L158` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L771-L772) · [Before (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L157-L158)

```diff
-     function gC() {
-       nC = !0, (0, LC.F)().unlockPointer()
+     function oj(FF) {
+       return `${Fj} ${FF}`
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L161-L164` → after: `L779-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L779-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L779-L801) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L161-L164)

```diff
-     function zC() {
-       hC = !1, kC = !1, QC = !1, clearTimeout(bC), XC = !1, RC = !1, EC = 0, nC = !1;
-       const CC = cC;
-       cC = !1, CC && YC()
+     function Wj(FF) {
+       const jF = vj.find((jF => {
+         let [pF] = jF;
+         return FF.startsWith(pF)
+       }));
+       if (!jF) return null;
+       const [pF, HF] = jF, [oF, vF, ...WF] = FF.slice(pF.length).trim().split(" "), tF = Number(oF);
+       if (!Number.isSafeInteger(tF) || tF <= 0) return null;
+       if ("put" === HF && void 0 === vF) return {
+         kind: "putAll",
+         seq: tF
+       };
+       const KF = function(FF) {
+         if (jj.includes(FF)) return FF;
+         const jF = Number(FF);
+         return /^\d+$/.test(FF) && Number.isSafeInteger(jF) && jF > 0 ? jF : null
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L167-L169` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L804-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L804-L806) · [Before (L167-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L167-L169)

```diff
-     function YC() {
-       for (const CC of [...uC]) CC(cC);
-       aC.h.zb("pointerLockUpdate", cC)
+     function tj(FF, jF) {
+       const pF = "number" === typeof FF ? FF : "one" === FF ? 1 : "stack" === FF ? 99 : jF;
+       return Math.min(jF, pF)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L186-L187` → after: `L809-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L809-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L809-L811) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L186-L187)

```diff
-     function AC(CC) {
-       oC = CC
+     function Kj(FF, jF) {
+       const pF = FF => "number" === typeof FF ? FF : "one" === FF ? 1 : 99;
+       return "fill" === FF || "fill" === jF ? "fill" : pF(FF) + pF(jF)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L190-L191` → after: `L814-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L814-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L814-L830) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L190-L191)

```diff
-     function KC() {
-       return oC
+     function zj(FF, jF) {
+       const pF = Wj(FF),
+         HF = Wj(jF),
+         oF = pF && HF ? function(FF, jF) {
+           return "take" === FF.kind || "take" === jF.kind ? "take" === FF.kind && "take" === jF.kind && FF.item === jF.item ? {
+             ...jF,
+             mode: Kj(FF.mode, jF.mode)
+           } : null : "putAll" === FF.kind || "putAll" === jF.kind ? {
+             kind: "putAll",
+             seq: jF.seq
+           } : FF.item === jF.item ? {
+             ...jF,
+             mode: Kj(FF.mode, jF.mode)
+           } : null
+         }(pF, HF) : null;
+       return oF ? "putAll" === (vF = oF).kind ? oj(vF.seq) : "put" === vF.kind ? Hj(vF.seq, vF.mode, vF.item) : pj(vF.seq, vF.mode, vF.item) : null;
+ ... (1 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L194-L195` → after: `L834-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L834-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L834-L836) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L194-L195)

```diff
-     function LC(CC) {
-       aC = CC
+     function qj(FF, jF) {
+       for (var pF = arguments.length, HF = new Array(pF > 2 ? pF - 2 : 0), oF = 2; oF < pF; oF++) HF[oF - 2] = arguments[oF];
+       return [Cj, FF[0], FF[1], FF[2], jF, ...HF].join(" ")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L198-L199` → after: `L876-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L876-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L876-L882) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L198-L199)

```diff
-     function vC() {
-       return aC
+     function Xj(FF) {
+       return {
+         input: Oj,
+         inputAmount: 1,
+         output: FF,
+         outputAmount: 1
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L203` → after: `L1117-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1117-L1118) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L203)

```diff
-       PC = CC
+       var jF, pF;
+       return null !== (jF = null !== (pF = FF.fuelSlot) && void 0 !== pF ? pF : FF.couplerSlot) && void 0 !== jF ? jF : null
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L206` → after: `L1121-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1121-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1121-L1144) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L206)

```diff
-     function cC() {
+     function Uj(FF) {
+       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       if (!FF.couplable) throw new Error(`${FF.kind} takes no Power Coupler`);
+       let pF = Bj.get(FF);
+       pF || (pF = [], Bj.set(FF, pF));
+       let HF = pF[jF];
+       if (!HF) {
+         var oF;
+         const {
+           divisor: vF,
+           powerPerS: WF
+         } = nj[jF - 1], tF = FF.opMs / vF, KF = void 0 !== FF.fluidMade || void 0 !== FF.cryoMade ? FF.powerPerOp : WF * tF / 1e3;
+         HF = {
+           ...FF,
+           fuelSlot: null,
+           couplerSlot: null !== (oF = Aj(FF)) && void 0 !== oF ? oF : void 0,
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L210-L212` → after: `L1150-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1150-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1150-L1157) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L210-L212)

```diff
-     function hC() {
-       var CC, DC;
-       return !0 === (null === (CC = aC) || void 0 === CC || null === (DC = CC.currentViewer) || void 0 === DC ? void 0 : DC.inPlayback)
+     function Sj(FF, jF) {
+       if (null === jF || (pF = jF, !Yj.includes(pF))) return FF;
+       var pF;
+       let HF = Gj.get(jF);
+       return HF || (HF = {
+         ...FF,
+         recipes: [Xj(jF)]
+       }, Gj.set(jF, HF)), HF
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L214-L269` → after: `L1159-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1159-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1159-L1161) · [Before (L214-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L214-L269)

```diff
-   },
-   43380: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC,
-       f: () => PC,
-       i: () => KC
-     });
-     var oC = lC(43104),
-       aC = lC(38313);
- 
-     function PC(CC) {
-       if (CC.queries.drawCensus() < oC.sb.BYTES) return null;
-       const DC = CC.memoryData(CC.scratch(), oC.sb.BYTES, 4, "the draw census");
-       return null === DC ? null : {
-         terrainOpaque: oC.sb.terrainOpaque(DC, 0),
-         terrainTransparent: oC.sb.terrainTransparent(DC, 0),
- ... (40 more removed lines; see GitHub link above)
+ 
+     function wj(FF) {
+       return !0 === FF.synth
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L272-L305` → after: `L1281-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1281-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1281-L1305) · [Before (L272-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L272-L305)

```diff
-     function KC() {
-       const CC = (0, aC.h)();
-       return !0 === (null === CC || void 0 === CC ? void 0 : CC.isCoreRunning) ? function(CC) {
-         const DC = PC(CC);
-         if (null === DC) return [];
-         const {
-           terrainOpaque: lC,
-           terrainTransparent: oC,
-           terrainPack: aC,
-           earthSky: KC,
-           skyMeshes: LC,
-           regular: vC,
-           thin: bC,
-           line: cC,
-           text: hC,
-           particles: kC
- ... (18 more removed lines; see GitHub link above)
+     function kj(FF, jF) {
+       let pF = fj[FF];
+       if (jF.atomic && (pF = function(FF) {
+           const jF = aj[FF.kind];
+           if (!jF) return FF;
+           let pF = ej.get(FF.kind);
+           if (!pF) {
+             const HF = new Set(jF.map((FF => FF.input))),
+               oF = FF.recipes.filter((FF => !HF.has(FF.input)));
+             pF = {
+               ...FF,
+               recipes: [...oF, ...jF]
+             }, ej.set(FF.kind, pF)
+           }
+           return pF
+         }(pF)), pF.synth) return Sj(pF, jF.taught);
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L307-L321` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1307) · [Before (L307-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L307-L321)

```diff
-   },
-   43355: (CC, DC, lC) => {
-     lC.d(DC, {
-       b: () => QC,
-       d: () => hC,
-       f: () => kC
-     });
-     var oC = lC(2226),
-       aC = lC(1442),
-       PC = lC(38313),
-       AC = lC(43129),
-       KC = lC(43137),
-       LC = lC(43154);
-     const vC = new aC.b;
-     let bC = !1;
+     const Pj = ["Diamond", "Moonstone"];
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L324-L325` → after: `L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1310) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L324-L325)

```diff
-       const DC = (0, PC.h)();
-       return null !== DC && +CC === DC.api.localId
+       return new Set(FF.flatMap((FF => FF.bonus ? [FF.output, FF.bonus.item] : [FF.output])).filter((FF => !Pj.includes(FF))))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L328-L347` → after: `L1315-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1315-L1316) · [Before (L328-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L328-L347)

```diff
-     function hC() {
-       bC || (bC = !0, (0, LC.m)(AC.j, (CC => {
-         var DC, lC;
-         const oC = (0, KC.e)(AC.j, CC);
-         if (!(0, KC.b)(oC)) return;
-         const aC = oC;
-         cC(aC.CC) && kC(aC.DC, {
-           icon: aC.oC,
-           level: aC.PC,
-           displayName: null !== (DC = aC.lC) && void 0 !== DC ? DC : null,
-           durationMs: null !== (lC = aC.aC) && void 0 !== lC ? lC : null
-         })
-       })), (0, LC.m)(AC.H, (CC => {
-         const DC = (0, KC.e)(AC.H, CC);
-         if (!(0, KC.b)(DC)) return;
-         const lC = DC;
- ... (4 more removed lines; see GitHub link above)
+     function jp(FF) {
+       return null === FF.inputSlot && void 0 === FF.inputSlots && void 0 === FF.powerMade && void 0 === FF.fluidMade && !FF.treeCutter && void 0 === FF.table
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L350-L353` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1319-L1320) · [Before (L350-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L350-L353)

```diff
-     function kC(CC, DC) {
-       oC.e.update(CC, DC), vC.forEach((DC => {
-         DC(CC)
-       }))
+     function pp(FF) {
+       return !0 === FF.treeCutter
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L355-L358` → after: `L1322-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1322-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1322-L1326) · [Before (L355-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L355-L358)

```diff
-     const QC = {
-       localEffectUpdated: {
-         watch: CC => vC.add(CC)
-       }
+     const Hp = ["Voltite Cell"];
+ 
+     function op(FF) {
+       var jF, pF;
+       return null !== (jF = null === (pF = FF.fuels) || void 0 === pF ? void 0 : pF.some((FF => Hp.includes(FF)))) && void 0 !== jF && jF
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L360-L371` → after: `L1328-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1328-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1328-L1346) · [Before (L360-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L360-L371)

```diff
-   },
-   43364: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => bC
-     });
-     var oC = lC(5932),
-       aC = lC(5928),
-       PC = lC(43141),
-       AC = lC(43154);
-     const KC = new Set(oC.O),
-       LC = oC.O.map((CC => (new TextEncoder).encode(CC))),
-       vC = new Map;
+     const vp = {
+         Coal: 32e3,
+         Charcoal: 32e3,
+         ...Object.fromEntries(fF.bd.map((FF => [FF, 8e3]))),
+         ...Object.fromEntries(fF.Hd.map((FF => [FF, 2e3]))),
+         "Voltite Cell": 12e4
+       },
+       Wp = {
+         "Coal Deposit": "Coal",
+         "Iron Deposit": "Raw Iron",
+         "Stone Deposit": "Messy Stone",
+         "Copper Deposit": "Raw Copper",
+         "Gold Deposit": "Raw Gold",
+         "Voltite Deposit": "Raw Voltite",
+         "Uranium Deposit": "Raw Uranium"
+       },
+ ... (3 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L373` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1348) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L373)

```diff
-     function bC(CC, DC) {
+     function Kp(FF) {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L375-L382` → after: `L1350-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1350-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1350-L1387) · [Before (L375-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L375-L382)

```diff
-       return null === (lC = vC.get(CC)) || void 0 === lC ? void 0 : lC[DC]
-     }(0, AC.m)(oC.kc.NewOtherEntitySettings, (CC => {
-       CC.payloadKind === aC.hc.Msgpack && LC.some((DC => function(CC, DC) {
-         const lC = DC[0];
-         for (let oC = CC.indexOf(lC); - 1 !== oC && oC + DC.length <= CC.length; oC = CC.indexOf(lC, oC + 1)) {
-           let lC = 1;
-           for (; lC < DC.length && CC[oC + lC] === DC[lC];) lC++;
-           if (lC === DC.length) return !0
+       return null !== (jF = Object.keys(Wp).find((jF => Wp[jF] === FF))) && void 0 !== jF ? jF : null
+     }
+ 
+     function zp(FF) {
+       return mj.includes(FF)
+     }
+ 
+     function Cp(FF) {
+       return !0 !== FF.nuclear || tF()
+     }
+     var qp = pF(344);
+     var gp = pF(10890),
+       ip = pF(10806),
+       lp = pF(10893),
+       sp = pF(10886);
+     const Zp = "Reactor Controller",
+ ... (22 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L384-L414` → after: `L1389-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1389-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1389-L1407) · [Before (L384-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L384-L414)

```diff
-         return !1
-       }(CC.payload, DC))) && function(CC) {
-         if (null === CC || "object" !== typeof CC || null === CC.settings || "object" !== typeof CC.settings) return;
-         const DC = String(CC.eId),
-           lC = CC.settings;
-         let oC = vC.get(DC);
-         for (const aC in lC) {
-           if (!KC.has(aC)) continue;
-           const CC = lC[aC];
-           null === CC || void 0 === CC ? oC && delete oC[aC] : (oC ??= {}, oC[aC] = CC)
-         }
-         oC && vC.set(DC, oC)
-       }((0, PC.d)(CC.payload))
-     })), (0, AC.i)((() => {
-       vC.clear()
-     }))
- ... (15 more removed lines; see GitHub link above)
+       },
+       Op = "Reactor Frame",
+       Yp = "Reactor Glass",
+       Xp = {
+         edge: [Op],
+         cap: [Yp, yp],
+         wall: [Yp, yp],
+         inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
+         ctrl: [Zp]
+       },
+       Qp = {
+         edge: [Jp],
+         cap: [Jp],
+         wall: [Jp],
+         inside: [Jp],
+         ctrl: [Jp]
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L417` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1410) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L417)

```diff
-       return bC[CC]
+       return Ip.includes(Tp(FF))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L422` → after: `L1414-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1414-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1414-L1415) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L422)

```diff
-       return hC.add(CC)
+       const jF = FF.indexOf("|");
+       return jF < 0 ? FF : FF.slice(0, jF)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L426-L503` → after: `L1419-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1419-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1419-L1420) · [Before (L426-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L426-L503)

```diff
-       hC.callEach(CC, "a roster listener")
-     }(0, LC.m)(AC.Q, (CC => {
-       const DC = (0, KC.e)(AC.Q, CC);
-       if (void 0 === DC) return;
-       const lC = DC.Go.some((CC => {
-           let {
-             zo: DC,
-             Yo: lC
-           } = CC;
-           return null !== lC && vC.has(DC) && vC.getName(DC) !== lC
-         })),
-         {
-           added: oC,
-           removed: PC,
-           settingChanges: LC
-         } = vC.apply(DC),
- ... (62 more removed lines; see GitHub link above)
+       return Tp(FF) === Zp ? "reactor" : null
+     }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L506-L512` → after: `L1423-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1423-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1423-L1465) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L506-L512)

```diff
-       let {
-         deadEId: DC,
-         killerEId: lC,
-         killerLifeformType: oC,
-         withItem: aC,
-         killstreak: PC
-       } = CC;
+       return Tp(FF) !== yp ? null : FF.endsWith("|Water") ? "water" : FF.endsWith("|Waste") ? "waste" : "fuel"
+     }
+ 
+     function fp(FF) {
+       const jF = xp(FF);
+       return null === jF ? null : Ep(Dp[Rp[(Rp.indexOf(jF) + 1) % Rp.length]], function(FF) {
+         return FF.includes(ap)
+       }(FF))
+     }
+     const ap = "|meta|rot1|Formed",
+       Vp = new Set([Op, Yp, yp]);
+ 
+     function Ep(FF, jF) {
+       var pF;
+       const HF = Tp(FF);
+       if (!Vp.has(HF)) return FF;
+ ... (27 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L514-L522` → after: `L1467-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1467-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1467-L1473) · [Before (L514-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L514-L522)

```diff
-         killer: EC({
-           eId: lC,
-           lifeformType: oC
-         }),
-         victim: EC({
-           eId: DC
-         }),
-         withItem: aC,
-         killstreak: PC
+         ctrl: [FF[0], FF[1], FF[2]],
+         rot: hp[jF] ? jF : 1,
+         w: pF,
+         h: HF,
+         d: oF,
+         cu: vF[0],
+         cv: vF[1]
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L527-L531` → after: `L1494-L1623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1494-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1494-L1623) · [Before (L527-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L527-L531)

```diff
-       let {
-         killer: DC,
-         victim: lC,
-         withItem: oC
-       } = CC;
+       return FF.w * FF.h * FF.d
+     }
+ 
+     function rp(FF) {
+       const jF = Ap(FF.rot);
+       return [FF.ctrl[0] - jF[0] * FF.cu, FF.ctrl[1] - FF.cv, FF.ctrl[2] - jF[2] * FF.cu]
+     }
+ 
+     function kp(FF) {
+       return FF.cv * FF.d * FF.w + FF.cu
+     }
+ 
+     function Pp(FF, jF) {
+       const pF = jF % FF.w,
+         HF = Math.floor(jF / FF.w) % FF.d;
+       return [pF, Math.floor(jF / (FF.w * FF.d)), HF]
+ ... (114 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L533-L536` → after: `L1625-L1626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1625-L1626) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L533-L536)

```diff
-         killer: EC(DC),
-         victim: EC(lC),
-         withItem: oC,
-         killstreak: 0
+         dir: HF < 0 ? 0 : pF > 0 ? 1 : HF > 0 ? 2 : 3,
+         gt: oF
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L541` → after: `L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1649) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L541)

```diff
-       uC && SC((() => "killed" === CC.kind ? QC(CC.body) : rC(CC.body)))
+       return Math.max(48 + 16 * FF, yF(FF).machineAllowance)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L543-L544` → after: `L1651-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1651-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1651-L1659) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L543-L544)

```diff
-     const iC = "#2727f1",
-       XC = "#912c2c";
+     const OH = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];
+ 
+     function YH(FF) {
+       const jF = FF.split("|")[0];
+       return OH.includes(jF) ? "Solar Panel" : jF === lp.e ? "Fluid Pipe" : iH(jF) >= 0 ? "Collider" : (pF = jF, hH.includes(pF) ? jF : null);
+       var pF
+     }
+     const XH = "buildAFactory2Game:solarPanelDescription";
+     const QH = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L548` → after: `L1663-L1666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1663-L1666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1663-L1666) · [Before (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L548)

```diff
-       return cC.c.has(CC) ? null === (lC = cC.c.getSettings(CC)) || void 0 === lC ? void 0 : lC[DC] : (0, bC.c)(CC, DC)
+       return null !== (pF = QH.find((pF => {
+         var HF;
+         return (null !== (HF = FF.level(pF)) && void 0 !== HF ? HF : 0) >= jF
+       }))) && void 0 !== pF ? pF : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L551-L554` → after: `L1696-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1696-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1696-L1712) · [Before (L551-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L551-L554)

```diff
-     function EC(CC) {
-       var DC, lC, AC, KC, bC;
-       let {
-         eId: hC,
+     function aH(FF, jF) {
+       var pF, HF, oF;
+       let vF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jF;
+       if ("Solar Panel" === YH(jF)) return {
+         name: (0, fF.Ke)(FF.displayName("Solar Panel")),
+         detail: XH,
+         detailItem: null
+       };
+       const WF = jF.endsWith(" Ore"),
+         KF = (MH ??= new Set([...Object.keys((0, ip.g)()), ...Object.keys((0, lp.q)())].map((FF => FF.split("|")[0]))), MH).has(jF),
+         zF = WF || KF ? null : function(FF) {
+           var jF;
+           return FF.endsWith(" Log") && !FF.startsWith("Barkless ") ? "lookLog" : FF.endsWith(" Sapling") ? "lookSapling" : FF.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (jF = TH[FF]) && void 0 !== jF ? jF : null
+         }(jF);
+       if (!FF.isBlock(jF) || !WF && !KF && null === zF) return null;
+       const CF = null !== (pF = fH[jF]) && void 0 !== pF ? pF : (0, fF.Zb)(jF, null !== (HF = FF.displayName(vF)) && void 0 !== HF ? HF : FF.displayName(jF));
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L556-L579` → after: `L1714-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1714-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1714-L1741) · [Before (L556-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L556-L579)

```diff
-         colour: QC,
-         lifeformType: rC
-       } = CC;
-       if (void 0 === hC || null === hC || "" === hC) {
-         const CC = kC || null;
-         return {
-           id: null,
-           shownName: CC,
-           lifeformType: null === CC && null !== rC && void 0 !== rC ? rC : null,
-           colour: QC || null,
-           local: !1,
-           realName: null
-         }
-       }
-       const yC = String(hC),
-         EC = null === (DC = (0, vC.h)()) || void 0 === DC ? void 0 : DC.api,
- ... (8 more removed lines; see GitHub link above)
+         detail: `${IH}${zF}`,
+         detailItem: null
+       };
+       const qF = null !== (oF = LH[jF]) && void 0 !== oF ? oF : tF() ? xH[jF] : void 0;
+       if (KF && void 0 !== qF) return {
+         name: CF,
+         detail: `${IH}${qF}`,
+         detailItem: null
+       };
+       const gF = Wp[jF];
+       if (void 0 !== gF) return {
+         name: CF,
+         detail: `${IH}lookDeposit`,
+         detailItem: (0, fF.Zb)(gF, FF.displayName(gF))
+       };
+       const iF = FF.harvestLevel(jF);
+ ... (12 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L582-L587` → after: `L1744-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1744-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1744-L1746) · [Before (L582-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L582-L587)

```diff
-         id: yC,
-         shownName: uC,
-         lifeformType: null === uC && null !== (KC = null !== (bC = jC) && void 0 !== bC ? bC : rC) && void 0 !== KC ? KC : null,
-         colour: QC || RC(yC, "killfeedColour") || (xC ? iC : XC),
-         local: xC,
-         realName: nC
+         name: CF,
+         detail: (0, fF.Ke)(FF.description(jF)),
+         detailItem: null
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L597` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1751) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L597)

```diff
-       null === wC ? (nC.length === xC && nC.shift(), nC.push(CC)) : wC(CC())
+       return FF < gp.p - 24
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L600-L609` → after: `L1757-L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1757-L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1757-L1758) · [Before (L600-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L600-L609)

```diff
-     function BC() {
-       jC || (jC = !0, (0, kC.m)(AC.kc.PlayerKilled, (CC => {
-         const DC = (0, hC.f)(CC);
-         (0, hC.b)(DC) && SC((() => QC(DC)))
-       })), (0, kC.m)(AC.kc.CustomKillfeed, (CC => {
-         const DC = (0, hC.f)(CC);
-         (0, hC.b)(DC) && (0, hC.b)(DC.killer) && (0, hC.b)(DC.victim) && SC((() => rC(DC)))
-       })), (0, kC.i)((() => {
-         nC = []
-       })))
+     function BH(FF) {
+       return FF === dH || FF === nH
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L611-L613` → after: `L1760-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1760-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1760-L1761) · [Before (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L611-L613)

```diff
-     const sC = Object.freeze([0, 0, 0]),
-       ZC = [0, 0, 0],
-       UC = [0, 0, 0],
+     const AH = [...gp.F, "Belt Lift", "Belt Drop"];
+     const UH = ["Belt Lift", "Belt Drop"],
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L615-L632` → after: `L1763-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1763-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1763-L1835) · [Before (L615-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L615-L632)

```diff
-         kill: {
-           watch(CC) {
-             if (uC = !0, 0 === nC.length) return wC = CC, () => {
-               uC = !1, wC = null
-             };
-             const DC = setTimeout((() => {
-               const DC = nC;
-               nC = [], wC = CC;
-               for (const oC of DC) try {
-                 CC(oC())
-               } catch (lC) {
-                 console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", lC)
-               }
-             }), 0);
-             return () => {
-               clearTimeout(DC), uC = !1, wC = null
- ... (2 more removed lines; see GitHub link above)
+         leftRight: "leftFront",
+         leftFront: "frontRight",
+         frontRight: null
+       };
+ 
+     function GH(FF) {
+       return FF.split("|")[0]
+     }
+ 
+     function SH(FF) {
+       const jF = /\|rot(\d)/.exec(FF);
+       return jF ? Number(jF[1]) : 1
+     }
+ 
+     function wH(FF) {
+       return FF % 4 + 1
+ ... (57 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L636-L648` → after: `L1889-L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1889-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1889-L1920) · [Before (L636-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L636-L648)

```diff
-         localPos() {
-           const CC = (0, vC.h)();
-           if (null === CC) return sC;
-           const DC = CC.api.apiView;
-           for (let lC = 0; lC < 3; lC++) ZC[lC] = KC.v.localPos(DC, 0, lC);
-           return ZC
-         },
-         targetedBlockPos() {
-           const CC = (0, vC.h)();
-           if (null === CC || KC.v.targetBlockId(CC.api.apiView, 0) === KC.Xc) return null;
-           for (let DC = 0; DC < 3; DC++) UC[DC] = KC.v.targetBlock(CC.api.apiView, 0, DC);
-           return UC
-         }
+         Helmet: "Nova Helmet",
+         Chestplate: "Nova Chestplate",
+         Gauntlets: "Nova Gauntlets",
+         Leggings: "Nova Leggings",
+         Boots: "Nova Boots"
+       },
+       qo = Object.values(Co);
+ 
+     function go(FF, jF, pF) {
+       return Math.min(function(FF) {
+         return tF() && qF(FF) >= 5 ? 20 : 10
+       }(pF), Math.floor(function(FF, jF) {
+         return Math.max(0, FF) + (tF() ? Math.max(0, jF) : 0)
+       }(FF, jF) / 5))
+     }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L650-L654` → after: `L1922-L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1922-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1922-L1961) · [Before (L650-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L650-L654)

```diff
-   },
-   41112: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => oC
-     });
+     }
+     const so = {
+       6: "gearPerkStage1",
+       7: "gearPerkStage2",
+       8: "gearPerkStage3",
+       9: "gearPerkStage4",
+       10: "gearPerkStage5",
+       11: "gearPerkAtomic1",
+       12: "gearPerkAtomic2",
+       13: "gearPerkAtomic3",
+       14: "gearPerkAtomic4",
+       15: "gearPerkAtomic5"
+     };
+     var Zo = pF(39122),
+       yo = pF(3590),
+       Jo = pF(3581),
+ ... (24 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L657` → after: `L1964-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1964-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1964-L1981) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L657)

```diff
-         this.members = new Map
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
+         this.requestBook = FF, this.view = {
+           name: null,
+           rows: [],
+           reward: null,
+           goal: null,
+           pulse: 0,
+           itemNames: {},
+           side: null,
+           sideCameUpAt: 0,
+           tier: null,
+           core: null,
+           chapters: null,
+           also: [],
+           depth: null,
+           tutorial: "on",
+ ... (2 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L659-L678` → after: `L1983-L16883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1983-L16883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L1983-L16883) · [Before (L659-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L659-L678)

```diff
-       apply(CC) {
-         const DC = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const oC of CC.Go) {
-           let CC = this.members.get(oC.zo);
-           if (CC || (CC = {
-               name: null,
-               settings: {}
-             }, this.members.set(oC.zo, CC), DC.added.push(oC.zo)), null !== oC.Yo && (CC.name = oC.Yo), null !== oC.po || oC.Ca.length > 0) {
-             const lC = null === oC.po ? {} : JSON.parse(oC.po);
-             Object.assign(CC.settings, lC);
-             for (const DC of oC.Ca) delete CC.settings[DC], lC[DC] = void 0;
-             DC.settingChanges.push({
- ... (4 more removed lines; see GitHub link above)
+       get() {
+         return this.view
+       }
+       set(FF, jF) {
+         var pF, HF, oF, vF, WF, tF, KF, zF;
+         const CF = JSON.stringify(FF.baf2QuestName) === JSON.stringify(this.view.name),
+           qF = new Set(this.view.rows.filter((FF => FF.done)).map((FF => FF.id))),
+           gF = new Set(this.view.rows.filter((FF => FF.justFinished)).map((FF => FF.id))),
+           iF = FF.baf2QuestSide,
+           lF = null !== iF && !0 === FF.baf2QuestSideFocus;
+         let sF = !1,
+           ZF = 0;
+         const yF = FF.baf2QuestSteps.map((FF => {
+             const jF = co(FF, Eo.has(FF[0]) ? FF[0] : "" + ZF++),
+               pF = CF && jF.done && !qF.has(jF.id);
+             return jF.justFinished = pF || CF && jF.done && gF.has(jF.id), sF ||= pF, jF
+ ... (14885 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L680-L681` → after: `L16885-L16888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R16885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L16885-L16888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L16885-L16888) · [Before (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L680-L681)

```diff
-         for (const oC of CC.Da) {
-           const CC = this.members.get(oC);
+         return pF ? this.box : null
+       }
+       barsBox() {
+         if (this.barsStale) {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L683-L686` → after: `L16890-L16897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R16890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L16890-L16897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L16890-L16897) · [Before (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L683-L686)

```diff
-           if (CC) this.members.delete(oC), DC.removed.push({
-             playerId: oC,
-             name: null !== (lC = CC.name) && void 0 !== lC ? lC : void 0
-           })
+           this.barsStale = !1;
+           const jF = null === (FF = this.statBars[0]) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
+           this.bars = jF && jF.width > 0 && jF.height > 0 ? {
+             left: jF.left,
+             top: jF.top,
+             right: jF.right,
+             bottom: jF.bottom
+           } : null
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L688` → after: `L16899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R16899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L16899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L16899) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L688)

```diff
-         return DC
+         return this.bars
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L690-L691` → after: `L16901-L16914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R16901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L16901-L16914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L16901-L16914) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L690-L691)

```diff
-       has(CC) {
-         return this.members.has(CC)
+       toastBox(FF) {
+         var jF;
+         const pF = null !== (jF = this.toasts[0]) && void 0 !== jF ? jF : null;
+         if (pF !== this.toastEl || FF && pF) {
+           this.toastEl = pF;
+           const FF = null === pF || void 0 === pF ? void 0 : pF.getBoundingClientRect();
+           this.toast = FF && FF.width > 0 && FF.height > 0 ? {
+             left: FF.left,
+             top: FF.top,
+             right: FF.right,
+             bottom: FF.bottom
+           } : null
+         }
+         return this.toast
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L693-L694` → after: `L16916-L16926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R16916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L16916-L16926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L16916-L16926) · [Before (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L693-L694)

```diff
-       ids() {
-         return [...this.members.keys()]
+       liftAbove(FF, jF, pF) {
+         var HF;
+         const oF = this.anchorOf(FF);
+         if (!oF) return 0;
+         const vF = oF.x + pF + (null !== (HF = this.labelOffsets.get(FF)) && void 0 !== HF ? HF : 0),
+           {
+             halfWidth: WF,
+             labelled: tF
+           } = this.extentOf(FF),
+           KF = oF.y + this.em * (tF ? 6.2 : 3);
+         return KF < jF.top - 6 || vF + WF < jF.left - 6 || vF - WF > jF.right + 6 ? 0 : jF.top - 6 - KF
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L696` → after: `L16928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R16928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L16928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L16928) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L696)

```diff
-       getName(CC) {
+       watch(FF) {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L698` → after: `L16930-L16947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R16930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L16930-L16947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L16930-L16947) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L698)

```diff
-         return null !== (DC = null === (lC = this.members.get(CC)) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : void 0
+         this.tracker && this.sizes.unobserve(this.tracker), null === (jF = this.hud) || void 0 === jF || jF.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = FF, this.hud = null !== (pF = null === FF || void 0 === FF ? void 0 : FF.closest(". … [truncated]
+           passive: !0
+         }), this.hudStyle.observe(this.hud, {
+           attributes: !0,
+           attributeFilter: ["style", "class"]
+         }))
+       }
+       shiftLeftOf(FF, jF) {
+         var pF;
+         const HF = this.anchorOf(FF);
+         if (!HF) return 0;
+         const {
+           y: oF
+         } = HF, vF = HF.x + (null !== (pF = this.labelOffsets.get(FF)) && void 0 !== pF ? pF : 0), WF = this.em, {
+           halfWidth: tF,
+           labelled: KF
+ ... (2 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L700` → after: `L16949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R16949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L16949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L16949) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L700)

```diff
-       getSettings(CC) {
+       shiftOnScreen(FF) {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L702` → after: `L16951-L16956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R16951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L16951-L16956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L16951-L16956) · [Before (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L702)

```diff
-         return null === (DC = this.members.get(CC)) || void 0 === DC ? void 0 : DC.settings
+         const pF = this.anchorOf(FF);
+         if (!pF) return 0;
+         const {
+           halfWidth: HF
+         } = this.extentOf(FF), oF = pF.x + (null !== (jF = this.labelOffsets.get(FF)) && void 0 !== jF ? jF : 0), vF = oF + HF - (this.innerWidth - 6);
+         return vF > 0 ? -vF : Math.max(0, 6 - (oF - HF))
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L704` → after: `L16958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R16958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L16958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L16958) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L704)

```diff
-       getSetting(CC, DC) {
+       runLabelAside(FF, jF) {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L706` → after: `L16960-L17028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R16960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L16960-L17028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L16960-L17028) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L706)

```diff
-         return null === (lC = this.members.get(CC)) || void 0 === lC ? void 0 : lC.settings[DC]
+         let HF = null;
+         for (let WF = 0; WF < FF.children.length; WF++) FF.children[WF].classList.contains("DirectionArrowLabel") && (HF = FF.children[WF]);
+         if (!HF) return 0;
+         const oF = FF.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(FF) : null,
+           vF = (oF && this.api ? this.side.sideOf(this.api, {
+             x: oF.x / this.innerWidth * 100,
+             y: oF.y / this.innerHeight * 100
+           }, jF, this.project) : 0) * this.halfWidthOf(HF);
+         return vF !== (null !== (pF = this.sideLabels.get(HF)) && void 0 !== pF ? pF : 0) && (HF.style.transform = 0 === vF ? "" : `translateX(-50%) translateX(${vF}px)`, 0 === vF ? this.sideLabels.delete(HF) : this.sideLabels.set(HF, vF)), vF
+       }
+       extentOf(FF) {
+         let jF = this.em,
+           pF = !1;
+         for (let HF = 0; HF < FF.children.length; HF++) {
+           const oF = FF.children[HF],
+             vF = oF.classList.contains("DirectionArrowLabel");
+ ... (53 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L709` → after: `L17031-L17781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R17031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L17031-L17781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/287.js#L17031-L17781) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/287.js#L709)

```diff
-         this.members.clear()
+         this.picks.clear()
+       }
+       Di(FF, jF, pF) {
+         this.picks.set(FF, {
+           item: jF,
+           had: pF(jF)
+         }), this.select(FF, jF)
+       }
+     }(fo.m);
+ 
+     function FJ(FF) {
+       return jF => {
+         let pF = 0;
+         for (const HF of FF.getInventoryItems())(null === HF || void 0 === HF ? void 0 : HF.name) === jF && (pF += null === HF.amount ? 1 : Math.max(HF.amount, 0));
+         return pF
+       }
+ ... (735 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L15` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L4) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L15)

```diff
-   41628: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => aC
-     });
-     const oC = 1e3;
- 
-     function aC(CC, DC) {
-       const lC = performance.now() + CC;
-       return 0 !== DC && Math.abs(lC - DC) < oC ? DC : lC
-     }
-   },
-   41837: (CC, DC, lC) => {
+   54679: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L17` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L6) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L17)

```diff
-       default: () => hl
+       PostMatchWinners: () => sF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L19-L34` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L8-L9) · [Before (L19-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L19-L34)

```diff
-     var oC = lC(81);
-     const aC = "shootingLobby",
-       PC = {
-         Red: "#fc6464",
-         Blue: "#4f94f1"
-       };
- 
-     function AC(CC, DC) {
-       const lC = CC.reduce(((CC, DC) => CC + DC[5]), 0);
-       return 0 === lC ? 0 === CC.length ? 0 : Math.round(100 / CC.length) : Math.round(CC[DC][5] / lC * 100)
-     }
-     var KC = lC(29),
-       LC = lC(3597),
-       vC = lC(41620),
-       bC = lC(41611),
-       cC = lC(1214),
+     var HF = pF(51),
+       oF = pF(1233),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L36-L649` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L11-L18) · [Before (L36-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L36-L649)

```diff
-       kC = lC(2256),
-       QC = lC(1581),
-       rC = lC(1700),
-       yC = lC(5584),
-       iC = lC(6056),
-       XC = lC(38770),
-       RC = lC(1312),
-       EC = lC(382),
-       xC = lC(3468),
-       nC = lC(1396),
-       wC = lC(1431);
-     const uC = "shootingOverlays:";
- 
-     function jC(CC, DC) {
-       var lC;
-       return "tdm" === DC && ZC(CC) ? PC[CC] : null !== (lC = (0, EC.rb)(CC)) && void 0 !== lC ? lC : "#ffffff"
- ... (598 more removed lines; see GitHub link above)
+       WF = pF(36104),
+       tF = pF(54685),
+       KF = pF(54690),
+       zF = pF(2259),
+       CF = pF(1314),
+       qF = pF(38999),
+       gF = pF(39006),
+       iF = pF(1429);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L652-L675` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L21) · [Before (L652-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L652-L675)

```diff
-       var DC;
-       let {
-         store: lC,
-         votes: oC,
-         variation: aC
-       } = CC;
-       const PC = JC(lC, "lobby"),
-         AC = (0, kC.g)("localPlayerAlive"),
-         KC = (0, kC.e)("connectedGame", (CC => CC.replay));
-       if ("lobby" !== PC.wire[0] || KC) return null;
-       const LC = PC.wire;
-       return (0, wC.jsxs)(wC.Fragment, {
-         children: [(0, wC.jsx)(QD, {
-           wire: LC,
-           startsAt: PC.startsAt,
-           variation: aC
- ... (8 more removed lines; see GitHub link above)
+       return WF.f.openMobLineup(FF)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L679-L681` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L26) · [Before (L679-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L679-L681)

```diff
-         wire: DC,
-         startsAt: lC,
-         variation: aC
+         view: oF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L685-L692` → after: `L30-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L30-L43) · [Before (L685-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L685-L692)

```diff
-       } = (0, RC.E)(), [AC, KC] = (0, oC.useState)(null), [LC, vC] = (0, oC.useState)(null), bC = (0, fC.o)(AC, LC), [, cC, , hC, kC, rC, yC, iC, XC] = DC, {
-         isTouchScreen: EC
-       } = (0, GC.n)(["isTouchScreen"]);
-       return (0, wC.jsx)("div", {
-         ref: vC,
-         className: "ShootingLobbyStatusContainer",
-         style: null === bC ? void 0 : {
-           top: bC
+       } = (0, CF.C)(), sF = (0, zF.h)("players"), ZF = (0, HF.useRef)(null), yF = oF.winners.slice(0, (0, qF.p)(oF)), JF = oF.winners.length - yF.length, RF = (0, HF.useMemo)((() => yF.map((FF => ({
+         cosmetics: (0, qF.c)(FF, sF.byId),
+         size: .8,
+         nD: null,
+         animation: tF.h
+       })))), [oF.qq]), DF = (0, HF.useMemo)((() => ({
+         figures: RF,
+         shown: RF.map((() => !0))
+       })), [RF]);
+       return (0, KF.d)(ZF, lF, DF), (0, iF.jsxs)("div", {
+         className: "PostMatchWinners",
+         style: {
+           "--figures": yF.length,
+           "--teamColour": null !== (jF = null === (pF = yF[0]) || void 0 === pF ? void 0 : pF.colour) && void 0 !== jF ? jF : void 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L911-L914` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L46-L50) · [Before (L911-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L911-L914)

```diff
-           className: hC()("CubeWarfareClockTime", {
-             Urgent: oC < 60
-           }),
-           children: (0, XC.d)(oC)
+           className: "PostMatchWinnersTitle SmallTextBold",
+           children: void 0 !== oF.winningGroup && "coop" !== oF.qq.outcome ? (0, iF.jsx)(gF.g, {
+             qq: oF.qq,
+             group: oF.winningGroup
+           }) : WF(1 === oF.winners.length ? "postMatch:winner" : "postMatch:winners")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L916-L942` → after: `L52-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L52-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L52-L56) · [Before (L916-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L916-L942)

```diff
-           className: "CubeWarfareClockLabel",
-           children: lC
-         })]
-       })
-     }
- 
-     function wD(CC) {
-       const {
-         t: DC
-       } = (0, RC.E)(), lC = DC => CC.leaderboard.filter((CC => CC[2] === DC)), oC = {
-         team: "Red",
-         name: DC(BC.Red),
-         score: CC.redScore,
-         members: lC("Red")
-       }, aC = {
-         team: "Blue",
- ... (11 more removed lines; see GitHub link above)
+           className: "PostMatchWinnersStage",
+           children: (0, iF.jsx)("div", {
+             className: "PostMatchWinnersFigures MobPreview",
+             ref: ZF
+           })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L944-L961` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L58-L64) · [Before (L944-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L944-L961)

```diff
-           className: "CubeWarfareHeads",
-           children: lC.members.map((CC => {
-             let [DC, , , , , , lC] = CC;
-             return (0, wC.jsx)("span", {
-               className: hC()("CubeWarfareHead", {
-                 Dead: !lC
-               }),
-               children: (0, wC.jsx)(MC, {
-                 playerId: DC
-               })
-             }, DC)
-           }))
-         }), (0, wC.jsxs)("div", {
-           className: "CubeWarfareSideText",
-           children: [(0, wC.jsx)("div", {
-             className: "CubeWarfareSideName",
- ... (2 more removed lines; see GitHub link above)
+           className: "PostMatchWinnersNames",
+           children: yF.map((FF => (0, iF.jsxs)("div", {
+             className: vF()("PostMatchWinnersName", {
+               IsLocal: FF.isLocal
+             }),
+             children: [(0, iF.jsx)("span", {
+               className: "PostMatchWinnersNameText SmallTextBold",
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L963-L1004` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L66-L67) · [Before (L963-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L963-L1004)

```diff
-             })
-           }), (0, wC.jsx)("div", {
-             className: "CubeWarfareSideScore SmallTextBold",
-             children: lC.score
-           })]
-         }), (0, wC.jsx)(jD, {
-           score: lC.score,
-           target: CC.target
-         })]
-       });
-       return (0, wC.jsxs)(wC.Fragment, {
-         children: [KC(PC, "Left"), CC.clock, KC(AC, "Right")]
-       })
-     }
- 
-     function uD(CC) {
- ... (26 more removed lines; see GitHub link above)
+             }), (0, iF.jsx)(gF.b, {
+               row: FF
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1006-L1030` → after: `L69-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L69-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L69-L72) · [Before (L1006-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1006-L1030)

```diff
-           }), (0, wC.jsx)(jD, {
-             score: CC.myScore,
-             target: CC.target
-           })]
-         }), CC.clock, null !== aC && (0, wC.jsxs)("div", {
-           className: hC()("CubeWarfareSide", "Right", "Ffa"),
-           children: [(0, wC.jsxs)("div", {
-             className: "CubeWarfareSideText",
-             children: [(0, wC.jsxs)("div", {
-               className: "CubeWarfareSideName",
-               children: [(0, wC.jsx)("span", {
-                 className: "CubeWarfareSideLabel",
-                 children: null !== CC.second ? lC("cubeWarfareHud:second") : lC("cubeWarfareHud:leader")
-               }), (0, wC.jsx)("span", {
-                 className: "CubeWarfareSideWho",
-                 children: oC(aC[1])
- ... (9 more removed lines; see GitHub link above)
+           }, FF.index)))
+         }), JF > 0 && (0, iF.jsxs)("div", {
+           className: "PostMatchWinnersMore SmallTextBold",
+           children: ["+", JF]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1033-L1134` → after: `L75-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L75-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L75-L89) · [Before (L1033-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1033-L1134)

```diff
-     }
- 
-     function jD(CC) {
-       let {
-         score: DC,
-         target: lC
-       } = CC;
-       return (0, wC.jsx)("div", {
-         className: hC()("CubeWarfareStrip", {
-           Progress: lC > 0
-         }),
-         children: lC > 0 && (0, wC.jsx)("i", {
-           style: {
-             transform: `scaleX(${Math.min(1,DC/lC)})`
-           }
-         })
- ... (86 more removed lines; see GitHub link above)
+     }))
+   },
+   54690: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => vF
+     });
+     var HF = pF(51),
+       oF = pF(4049);
+ 
+     function vF(FF, jF, pF) {
+       const vF = (0, HF.useRef)(null),
+         {
+           width: WF,
+           height: tF
+         } = (0, oF.d)(FF);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1136-L1140` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L91-L93) · [Before (L1136-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1136-L1140)

```diff
-         const lC = CC - performance.now();
-         if (0 === CC || lC <= 0) return;
-         const oC = window.setTimeout(DC, lC);
-         return () => {
-           window.clearTimeout(oC)
+         const pF = jF(FF.current);
+         return vF.current = pF, () => {
+           pF.close(), vF.current = null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1144-L1244` → after: `L101-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L101-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L101-L109) · [Before (L1144-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1144-L1244)

```diff
-     const ZD = ["", "", "cubeWarfareHud:doubleKill", "cubeWarfareHud:tripleKill", "cubeWarfareHud:quadKill", "cubeWarfareHud:rampage"];
- 
-     function UD(CC) {
-       let {
-         store: DC
-       } = CC;
-       const lC = ID(JC(DC, "kill"), 2500),
-         oC = dC();
-       return lC ? (0, wC.jsx)(dD, {
-         victimName: oC(lC.wire[2]),
-         headshot: lC.wire[4],
-         killsThisLife: lC.wire[5],
-         gold: lC.wire[6]
-       }, lC.seq) : null
-     }
- 
- ... (85 more removed lines; see GitHub link above)
+   },
+   54685: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => gF,
+       g: () => qF,
+       h: () => KF
+     });
+     var HF = pF(39464),
+       oF = pF(41045);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1247-L1868` → after: `L112-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L112-L117) · [Before (L1247-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1247-L1868)

```diff
-       return sD(CC ? CC.at + DC : 0), CC && performance.now() - CC.at < DC ? CC : null
-     }
-     var eD = lC(3564);
- 
-     function qD() {
-       var CC, DC;
-       const lC = null === (CC = (0, eD.h)("currencyAmounts")) || void 0 === CC || null === (DC = CC.gold) || void 0 === DC ? void 0 : DC.amount,
-         [aC, PC] = (0, oC.useState)(0),
-         AC = (0, oC.useRef)(lC);
-       return (0, oC.useEffect)((() => {
-         void 0 !== lC && void 0 !== AC.current && lC > AC.current && PC((CC => CC + 1)), AC.current = lC
-       }), [lC]), void 0 === lC ? null : (0, wC.jsx)(mC.f, {
-         placement: "statBars",
-         children: (0, wC.jsxs)("div", {
-           className: hC()("CubeWarfareWallet SmallTextBold", {
-             Bump: aC > 0
- ... (606 more removed lines; see GitHub link above)
+       let [pF, HF, oF] = FF;
+       return [0, .5, 1].map((FF => ({
+         timeFraction: FF,
+         rotation: {
+           jW: "catmull-rom-spline",
+           point: [pF, HF, oF + (.5 === FF ? jF : 0)]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1870-L1876` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L119) · [Before (L1870-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1870-L1876)

```diff
-       }), [AC]), (0, oC.useEffect)((() => (0, LC.E)((CC => (0, wC.jsx)(gD, {
-         store: aC,
-         variation: PC,
-         state: CC
-       })))), [aC, PC]), (0, wC.jsx)(ol, {
-         store: aC
-       })
+       })))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1879-L1918` → after: `L122-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L122-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L122-L134) · [Before (L1879-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1879-L1918)

```diff
-     function vl(CC) {
-       return (0, wC.jsxs)(wC.Fragment, {
-         children: [(0, wC.jsx)(WD, {
-           ...CC
-         }), (0, wC.jsx)(Ll, {
-           ...CC
-         }), (0, wC.jsx)(kD, {
-           ...CC
-         })]
-       })
-     }
-     const bl = "CubeWarfareUi",
-       cl = "CubeWarfareFfa",
-       hl = function(CC, DC, lC, PC) {
-         let {
-           localPlayerId: AC
- ... (24 more removed lines; see GitHub link above)
+     function WF(FF, jF, pF) {
+       return {
+         rv: 3200,
+         loop: !0,
+         Pv: {
+           Root: {
+             timeline: [0, .5, 1].map((FF => ({
+               timeFraction: FF,
+               position: {
+                 jW: "catmull-rom-spline",
+                 point: [0, .5 === FF ? .18 : 0, 0]
+               }
+             })))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1920-L1922` → after: `L136-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L136-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L136-L143) · [Before (L1920-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1920-L1922)

```diff
-           onClose: () => {
-             var CC, DC, lC;
-             document.body.classList.remove(bl, cl), null === (CC = kC) || void 0 === CC || CC(), kC = null, null === (DC = QC) || void 0 === DC || DC.dispose(), QC = null, null === (lC = rC) || void 0 === lC || lC.dispose(), rC = null
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((FF => ({
+               timeFraction: FF,
+               rotation: {
+                 jW: "catmull-rom-spline",
+                 point: [0, .25 === FF ? .12 : .75 === FF ? -.12 : 0, 0]
+               }
+             })))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1924-L1926` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L145-L146) · [Before (L1924-L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1924-L1926)

```diff
-           onAfterRender: (CC, DC) => {
-             var lC;
-             null === (lC = QC) || void 0 === lC || lC.frame(DC.cameraHeading)
+           ArmLeftMesh: {
+             timeline: vF(FF, pF)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1928-L1930` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L148-L149) · [Before (L1928-L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1928-L1930)

```diff
-           onReceivedMessageFromServer: (CC, DC) => {
-             var lC;
-             (cC.nc(CC, DC), CC === aC) && (null === (lC = rC) || void 0 === lC || lC.onLobby(cC.get("lobby").wire))
+           ArmRightMesh: {
+             timeline: vF(jF, -pF)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1935-L1959` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L161) · [Before (L1935-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1935-L1959)

```diff
-   41620: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => PC
-     });
-     var oC = lC(81),
-       aC = lC(1431);
-     const PC = (0, oC.memo)((function(CC) {
-       let {
-         controller: DC
-       } = CC;
-       return (0, aC.jsxs)("div", {
-         className: "DamageFeedback",
-         ref: DC.bindElement,
-         children: [(0, aC.jsx)("div", {
-           className: "DamageFeedbackLow",
-           children: (0, aC.jsx)("div", {
- ... (9 more removed lines; see GitHub link above)
+   41045: (FF, jF, pF) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1961` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L163-L164) · [Before (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1961)

```diff
-       c: () => KC
+       e: () => oF,
+       i: () => vF
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L1963-L2195` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L166) · [Before (L1963-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L1963-L2195)

```diff
-     var oC = lC(29);
-     const aC = "DamageFeedbackArcsShown",
-       PC = .45,
-       AC = .2;
-     class KC {
-       constructor(CC, DC) {
-         let {
-           arcs: lC = !0,
-           edgeGlow: aC = !0,
-           lowHealthShade: PC = !0,
-           enabled: AC = !0
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.api = CC, this.localPlayerId = DC, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
-           frac: 0,
-           at: -1 / 0
-         }, this.maxHealth = null, this.ka = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = CC => {
- ... (217 more removed lines; see GitHub link above)
+     const HF = new WeakMap;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2198` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L169) · [Before (L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L2198)

```diff
-       return Math.abs(Math.atan2(Math.sin(CC - DC), Math.cos(CC - DC)))
+       return HF.set(FF, jF), FF
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2202-L2206` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/288.js#L173-L174) · [Before (L2202-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/288.js#L2202-L2206)

```diff
-       return Math.max(0, Math.min(1, CC))
-     }
- 
-     function bC(CC, DC) {
-       const lC = CC.indexOf(DC); - 1 !== lC && CC.splice(lC, 1)
+       var jF;
+       return null !== (jF = HF.get(FF)) && void 0 !== jF ? jF : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (70 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L4)

```diff
-   42025: (CC, DC, lC) => {
+   55010: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L6)

```diff
-       b: () => vC
+       e: () => vF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L16` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L20) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L16)

```diff
-     var oC = lC(5759);
-     const aC = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
- 
-     function PC(CC) {
-       return new Promise(((DC, lC) => {
-         CC.onsuccess = () => {
-           DC(CC.result)
-         }, CC.onerror = () => {
-           lC(CC.error)
+     var HF = pF(42920),
+       oF = pF(55013);
+     class vF {
+       constructor(FF, jF) {
+         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = pF, this.qKF = [], this._maxBlockCapacity = jF || 64, this._selectionContent = new HF.c(1024), this._creationFunc = FF
+       }
+       update(FF, jF, pF) {
+         oF.b._CreateBlocks(FF, jF, pF, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       ZvF(FF) {
+         for (let jF = 0; jF < this.blocks.length; jF++) {
+           this.blocks[jF].addEntry(FF)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L18-L29` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L22-L25) · [Before (L18-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L18-L29)

```diff
-       }))
-     }
- 
-     function AC(CC) {
-       return new Promise(((DC, lC) => {
-         CC.oncomplete = () => {
-           DC()
-         }, CC.onerror = () => {
-           lC(CC.error)
-         }, CC.onabort = () => {
-           var DC;
-           lC(null !== (DC = CC.error) && void 0 !== DC ? DC : new Error("IndexedDB transaction aborted"))
+       }
+       zB(FF) {
+         for (let jF = 0; jF < this.blocks.length; jF++) {
+           this.blocks[jF].removeEntry(FF)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L31-L35` → after: `L27-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L27-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L27-L48) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L31-L35)

```diff
-       }))
-     }
- 
-     function KC(CC) {
-       return IDBKeyRange.bound([CC], [CC, []])
+       }
+       select(FF, jF) {
+         this._selectionContent.reset();
+         for (let pF = 0; pF < this.blocks.length; pF++) {
+           this.blocks[pF].select(FF, this._selectionContent, jF)
+         }
+         return jF ? this._selectionContent.concat(this.qKF) : this._selectionContent.concatWithNoDuplicate(this.qKF), this._selectionContent
+       }
+       intersects(FF, jF, pF) {
+         this._selectionContent.reset();
+         for (let HF = 0; HF < this.blocks.length; HF++) {
+           this.blocks[HF].intersects(FF, jF, this._selectionContent, pF)
+         }
+         return pF ? this._selectionContent.concat(this.qKF) : this._selectionContent.concatWithNoDuplicate(this.qKF), this._selectionContent
+       }
+       intersectsRay(FF) {
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L37-L39` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L50-L54) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L37-L39)

```diff
- 
-     function LC(CC, DC) {
-       return IDBKeyRange.bound([CC, DC], [CC, DC, []])
+     vF.CreationFuncForMeshes = (FF, jF) => {
+       const pF = FF.KU();
+       !FF.isBlocked && pF.boundingBox.intersectsMinMax(jF.HKF, jF.pKF) && jF.entries.push(FF)
+     }, vF.CreationFuncForSubMeshes = (FF, jF) => {
+       FF.KU().boundingBox.intersectsMinMax(jF.HKF, jF.pKF) && jF.entries.push(FF)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L42-L43` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L64-L65) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L42-L43)

```diff
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       constructor(FF, jF, pF, HF, oF, vF) {
+         this.entries = [], this.gKF = new Array, this._capacity = pF, this._depth = HF, this._maxDepth = oF, this._creationFunc = vF, this._minPoint = FF, this._maxPoint = jF, this.gKF.push(FF.clone()), this.gKF.push(jF.clone()), this.gKF.push(FF.clone()), this.gKF[2].x = jF.x, t … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L45-L53` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L67-L68) · [Before (L45-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L45-L53)

```diff
-       get working() {
-         return !this.failed
-       }
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
-         }
+       get Nq() {
+         return this._capacity
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L55-L58` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L70-L71) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L55-L58)

```diff
-       putRecording(CC) {
-         this.write(["recordings"], (DC => {
-           DC.objectStore("recordings").put(CC)
-         }))
+       get HKF() {
+         return this._minPoint
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L60-L67` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L73-L74) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L60-L67)

```diff
-       putVideoSequence(CC, DC, lC) {
-         this.write(["recordings", "videoSequences"], (oC => {
-           oC.objectStore("recordings").put(CC), oC.objectStore("videoSequences").put({
-             recordingId: CC.recordingId,
-             segmentId: DC,
-             sequence: lC
-           })
-         }))
+       get pKF() {
+         return this._maxPoint
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L69-L74` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L76-L80) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L69-L74)

```diff
-       appendVideo(CC, DC) {
-         this.write(["videoHeaders", "videoChunks"], (lC => {
-           lC.objectStore("videoHeaders").put(CC);
-           const oC = lC.objectStore("videoChunks");
-           for (const CC of DC) oC.put(CC)
-         }))
+       addEntry(FF) {
+         if (this.blocks)
+           for (let jF = 0; jF < this.blocks.length; jF++) {
+             this.blocks[jF].addEntry(FF)
+           } else this._creationFunc(FF, this), this.entries.length > this.Nq && this._depth < this._maxDepth && this.createInnerBlocks()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L76-L83` → after: `L82-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L82-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L82-L85) · [Before (L76-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L76-L83)

```diff
-       putVideoProgress(CC, DC) {
-         this.write(["videoProgress", "videoChunks"], (lC => {
-           if (lC.objectStore("videoProgress").put(CC), DC > 0) {
-             const {
-               recordingId: oC,
-               segmentId: aC
-             } = CC;
-             lC.objectStore("videoChunks").delete(IDBKeyRange.bound([oC, aC, 0], [oC, aC, DC], !1, !0))
+       removeEntry(FF) {
+         if (this.blocks) {
+           for (let jF = 0; jF < this.blocks.length; jF++) {
+             this.blocks[jF].removeEntry(FF)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L85-L90` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L87-L90) · [Before (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L85-L90)

```diff
-         }))
-       }
-       removeVideoChunks(CC, DC) {
-         this.write(["videoChunks"], (lC => {
-           lC.objectStore("videoChunks").delete(LC(CC, DC))
-         }))
+           return
+         }
+         const jF = this.entries.indexOf(FF);
+         jF > -1 && this.entries.splice(jF, 1)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L92-L95` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L92-L96) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L92-L95)

```diff
-       removeVideo(CC, DC) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (lC => {
-           lC.objectStore("videoHeaders").delete([CC, DC]), lC.objectStore("videoChunks").delete(LC(CC, DC)), lC.objectStore("videoSequences").delete([CC, DC]), lC.objectStore("videoProgress").delete([CC, DC])
-         }))
+       addEntries(FF) {
+         for (let jF = 0; jF < FF.length; jF++) {
+           const pF = FF[jF];
+           this.addEntry(pF)
+         }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L97-L100` → after: `L98-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L98-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L98-L107) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L97-L100)

```diff
-       putTelemetry(CC) {
-         this.write(["telemetry"], (DC => {
-           DC.objectStore("telemetry").put(CC)
-         }))
+       select(FF, jF, pF) {
+         if (oF.d.IsInFrustum(this.gKF, FF)) {
+           if (this.blocks) {
+             for (let HF = 0; HF < this.blocks.length; HF++) {
+               this.blocks[HF].select(FF, jF, pF)
+             }
+             return
+           }
+           pF ? jF.concat(this.entries) : jF.concatWithNoDuplicate(this.entries)
+         }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L102-L105` → after: `L109-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L109-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L109-L118) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L102-L105)

```diff
-       removeTelemetry(CC, DC) {
-         this.write(["telemetry"], (lC => {
-           lC.objectStore("telemetry").delete([CC, DC])
-         }))
+       intersects(FF, jF, pF, HF) {
+         if (oF.d.IntersectsSphere(this._minPoint, this._maxPoint, FF, jF)) {
+           if (this.blocks) {
+             for (let oF = 0; oF < this.blocks.length; oF++) {
+               this.blocks[oF].intersects(FF, jF, pF, HF)
+             }
+             return
+           }
+           HF ? pF.concat(this.entries) : pF.concatWithNoDuplicate(this.entries)
+         }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L107-L110` → after: `L120-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L120-L129) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L107-L110)

```diff
-       putDom(CC) {
-         this.write(["dom"], (DC => {
-           DC.objectStore("dom").put(CC)
-         }))
+       intersectsRay(FF, jF) {
+         if (FF.intersectsBoxMinMax(this._minPoint, this._maxPoint)) {
+           if (this.blocks) {
+             for (let pF = 0; pF < this.blocks.length; pF++) {
+               this.blocks[pF].intersectsRay(FF, jF)
+             }
+             return
+           }
+           jF.concatWithNoDuplicate(this.entries)
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L112-L119` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L131-L132) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L112-L119)

```diff
-       queueDom(CC, DC, lC) {
-         this.write(["recordings", "dom", "domTail"], (oC => {
-           oC.objectStore("recordings").put(CC), oC.objectStore("dom").put(DC), oC.objectStore("domTail").delete(LC(DC.recordingId, lC))
-         }), (oC => {
-           console.warn(`Session replay couldn't journal page recording chunk ${DC.sequence}; a closing tab may lose it.`, oC), this.write(["recordings", "domTail"], (oC => {
-             oC.objectStore("recordings").put(CC), oC.objectStore("domTail").delete(LC(DC.recordingId, lC))
-           }))
-         }))
+       createInnerBlocks() {
+         vF._CreateBlocks(this._minPoint, this._maxPoint, this.entries, this._capacity, this._depth, this._maxDepth, this, this._creationFunc), this.entries.splice(0)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L121-L124` → after: `L134-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L134-L144) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L121-L124)

```diff
-       putDomTail(CC) {
-         this.tailRecordings.add(CC.recordingId), this.write(["domTail"], (DC => {
-           DC.objectStore("domTail").put(CC)
-         }))
+       static _CreateBlocks(FF, jF, pF, oF, WF, tF, KF, zF) {
+         KF.blocks = new Array;
+         const CF = new HF.q((jF.x - FF.x) / 2, (jF.y - FF.y) / 2, (jF.z - FF.z) / 2);
+         for (let HF = 0; HF < 2; HF++)
+           for (let jF = 0; jF < 2; jF++)
+             for (let qF = 0; qF < 2; qF++) {
+               const gF = FF.add(CF.multiplyByFloats(HF, jF, qF)),
+                 iF = FF.add(CF.multiplyByFloats(HF + 1, jF + 1, qF + 1)),
+                 lF = new vF(gF, iF, oF, WF + 1, tF, zF);
+               lF.addEntries(pF), KF.blocks.push(lF)
+             }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L126-L129` → after: `L146-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L146-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L146-L161) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L126-L129)

```diff
-       removeDomTail(CC, DC) {
-         this.write(["domTail"], (lC => {
-           lC.objectStore("domTail").delete(LC(CC, DC))
-         }))
+     }
+   },
+   55017: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => CF
+     });
+     var HF = pF(42907),
+       oF = pF(39410),
+       vF = pF(43213),
+       WF = pF(54961),
+       tF = pF(42972),
+       KF = pF(39427),
+       zF = pF(55010);
+     class CF {
+       constructor(FF) {
+         this.name = tF.e.NAME_OCTREE, this.checksIsEnabled = !0, this._tempRay = new WF.A(oF.q.Zero(), new oF.q(1, 1, 1)), (FF = FF || KF.e.LastCreatedScene) && (this.CZ = FF, this.CZ.getActiveMeshCandidates = () => this.getActiveMeshCandidates(), this.CZ.getActiveSubMeshCandidat … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L131-L133` → after: `L163-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L163-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L163-L171) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L131-L133)

```diff
-       removeDom(CC, DC) {
-         this.write(["dom"], (lC => {
-           lC.objectStore("dom").delete([CC, DC])
+       register() {
+         this.CZ.onMeshRemovedObservable.add((FF => {
+           const jF = this.CZ.selectionOctree;
+           if (void 0 !== jF && null !== jF) {
+             const pF = jF.qKF.indexOf(FF); - 1 !== pF && jF.qKF.splice(pF, 1)
+           }
+         })), this.CZ.onMeshImportedObservable.add((FF => {
+           const jF = this.CZ.selectionOctree;
+           void 0 !== jF && null !== jF && jF.ZvF(FF)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L136-L138` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L174-L175) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L136-L138)

```diff
-       async listRecordings() {
-         const CC = await this.open();
-         return await PC(CC.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       getActiveMeshCandidates() {
+         return this.CZ.JKF?.select(this.CZ.frustumPlanes) || this.CZ._getDefaultMeshCandidates()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L140-L158` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L177-L179) · [Before (L140-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L140-L158)

```diff
-       async read(CC) {
-         const DC = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
-           lC = KC(CC.recordingId),
-           oC = CC => PC(DC.objectStore(CC).getAll(lC)),
-           [aC, AC, LC, vC, bC, cC, hC] = await Promise.all([oC("videoHeaders"), oC("videoChunks"), oC("videoSequences"), oC("videoProgress"), oC("telemetry"), oC("dom"), oC("domTail")]);
-         return {
-           recording: CC,
-           telemetry: bC,
-           dom: cC,
-           domTails: hC,
-           video: aC.map((CC => {
-             var DC, lC, oC;
-             return {
-               header: CC,
-               sequence: null !== (DC = null === (lC = LC.find((DC => DC.segmentId === CC.segmentId))) || void 0 === lC ? void 0 : lC.sequence) && void 0 !== DC ? DC : null,
-               progress: null !== (oC = vC.find((DC => DC.segmentId === CC.segmentId))) && void 0 !== oC ? oC : null,
- ... (3 more removed lines; see GitHub link above)
+       getActiveSubMeshCandidates(FF) {
+         if (FF._submeshesOctree && FF.useOctreeForRenderingSelection) {
+           return FF._submeshesOctree.select(this.CZ.frustumPlanes)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L161-L198` → after: `L183-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L183-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L183-L188) · [Before (L161-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L161-L198)

```diff
-       async deleteRecording(CC) {
-         const DC = (await this.open()).transaction([...aC], "readwrite");
-         DC.objectStore("recordings").delete(CC);
-         for (const lC of aC.slice(1)) DC.objectStore(lC).delete(KC(CC));
-         await AC(DC)
-       }
-       async forgetSent(CC, DC) {
-         const lC = (await this.open()).transaction([...aC], "readwrite"),
-           {
-             recordingId: oC
-           } = CC;
-         lC.objectStore("recordings").put(CC);
-         for (const aC of DC.videoSegmentIds) lC.objectStore("videoHeaders").delete([oC, aC]), lC.objectStore("videoChunks").delete(LC(oC, aC)), lC.objectStore("videoSequences").delete([oC, aC]), lC.objectStore("videoProgress").delete([oC, aC]);
-         for (const aC of DC.telemetrySequences) lC.objectStore("telemetry").delete([oC, aC]);
-         for (const aC of DC.domSequences) lC.objectStore("dom").delete([oC, aC]);
-         for (const aC of DC.domTailChunks) lC.objectStore("domTail").delete(LC(oC, aC));
- ... (22 more removed lines; see GitHub link above)
+       getIntersectingSubMeshCandidates(FF, jF) {
+         if (FF._submeshesOctree && FF.useOctreeForPicking) {
+           WF.A.TransformToRef(jF, FF.getWorldMatrix(), this._tempRay);
+           return FF._submeshesOctree.intersectsRay(this._tempRay)
+         }
+         return this.CZ._getDefaultSubMeshCandidates(FF)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L200-L247` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L190-L195) · [Before (L200-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L200-L247)

```diff
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const CC = CC => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", CC)
-         };
-         try {
-           const DC = this.db.transaction(["domTail"], "readwrite");
-           for (const CC of this.tailRecordings) DC.objectStore("domTail").delete(KC(CC));
-           AC(DC).catch(CC)
-         } catch (DC) {
-           CC(DC)
-         }
-       }
-       open() {
-         return this.opening ??= new Promise(((CC, DC) => {
-           const lC = indexedDB.open(oC.l, 4);
- ... (32 more removed lines; see GitHub link above)
+       getCollidingSubMeshCandidates(FF, jF) {
+         if (FF._submeshesOctree && FF.useOctreeForCollisions) {
+           const pF = jF._velocityWorldLength + Math.max(jF._radius.x, jF._radius.y, jF._radius.z);
+           return FF._submeshesOctree.intersects(jF._basePointWorld, pF)
+         }
+         return this.CZ._getDefaultSubMeshCandidates(FF)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L251` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L224) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L251)

```diff
-   41991: (CC, DC, lC) => {
+   54961: (FF, jF, pF) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L253-L255` → after: `L226-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L226-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L226-L235) · [Before (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L253-L255)

```diff
-       b: () => LC,
-       e: () => PC,
-       i: () => KC
+       A: () => qF,
+       d: () => MF,
+       g: () => sF,
+       i: () => lF,
+       m: () => iF,
+       o: () => mF,
+       p: () => QF,
+       r: () => OF,
+       u: () => XF,
+       w: () => YF
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L257-L264` → after: `L237-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L237-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L237-L246) · [Before (L257-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L257-L264)

```diff
-     var oC = lC(41986);
-     const aC = new TextEncoder;
- 
-     function PC(CC, DC) {
-       return new Blob([aC.encode(`${JSON.stringify(CC)}\n`), DC], {
-         type: "text/plain"
-       })
-     }
+     var HF = pF(39416),
+       oF = pF(39410),
+       vF = pF(39420),
+       WF = pF(43086),
+       tF = pF(42938),
+       KF = pF(39427),
+       zF = pF(42991);
+     const CF = {
+       internalPickerForMesh: void 0
+     };
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L267-L284` → after: `L249-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L249-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L249-L309) · [Before (L267-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L267-L284)

```diff
-         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = CC, this.relay = DC, this.nowMs = lC, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(CC, DC, lC, aC, AC) {
-         if (this.goesDirect(DC, lC)) return null;
-         const KC = PC({
-             token: this.token,
-             contentType: lC,
-             target: CC
-           }, DC),
-           LC = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
-             },
-             body: KC,
- ... (2 more removed lines; see GitHub link above)
+         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HF.b;
+         this.origin = FF, this.direction = jF, this.length = pF, this.epsilon = oF
+       }
+       clone() {
+         return new qF(this.origin.clone(), this.direction.clone(), this.length)
+       }
+       intersectsBoxMinMax(FF, jF) {
+         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const HF = qF._TmpVector3[0].FpF(FF.x - pF, FF.y - pF, FF.z - pF),
+           oF = qF._TmpVector3[1].FpF(jF.x + pF, jF.y + pF, jF.z + pF);
+         let vF, WF, tF, KF, zF = 0,
+           CF = Number.MAX_VALUE;
+         if (Math.abs(this.direction.x) < 1e-7) {
+           if (this.origin.x < HF.x || this.origin.x > oF.x) return !1
+         } else if (vF = 1 / this.direction.x, WF = (HF.x - this.origin.x) * vF, tF = (oF.x - this.origin.x) * vF, tF === -1 / 0 && (tF = 1 / 0), WF > tF && (KF = WF, WF = tF, tF = KF), zF = Math.max(WF, zF), CF = Math.min(tF, CF), zF > CF) return !1;
+ ... (45 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L286-L292` → after: `L311-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L311-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L311-L348) · [Before (L286-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L286-L292)

```diff
-         try {
-           const CC = DC.byteLength <= oC.d ? await oC.f.fetch(this.relay.url, LC, KC.size, lC) : await fetch(this.relay.url, LC);
-           if (!CC.ok) throw new Error(`HTTP ${CC.status}`);
-           if (vC = await CC.json(), "refused" !== vC.outcome && ("forwarded" !== vC.outcome || !Number.isInteger(vC.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(vC)}`)
-         } catch (bC) {
-           if (!0 === (null === AC || void 0 === AC ? void 0 : AC.aborted)) throw bC;
-           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", bC), this.skipUntilMs = this.nowMs() + 12e4, null
+         const pF = oF.q.Dot(FF.normal, this.direction);
+         if (Math.abs(pF) < 9.99999997475243e-7) return null;
+         {
+           const HF = oF.q.Dot(FF.normal, this.origin);
+           return jF = (-FF.d - HF) / pF, jF < 0 ? jF < -9.99999997475243e-7 ? null : 0 : jF
+         }
+       }
+       intersectsAxis(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         switch (FF) {
+           case "y": {
+             const FF = (this.origin.y - jF) / this.direction.y;
+             return FF > 0 ? null : new oF.q(this.origin.x + this.direction.x * -FF, jF, this.origin.z + this.direction.z * -FF)
+           }
+           case "x": {
+             const FF = (this.origin.x - jF) / this.direction.x;
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L294` → after: `L350-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L350-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L350-L398) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L294)

```diff
-         return "refused" === vC.outcome ? (console.info(`Session replay's part joiner refused to relay (${vC.reason}); uploading straight to storage.`), this.refused = !0, null) : vC.status
+         return pF.sort(this._comparePickingInfo), pF
+       }
+       _comparePickingInfo(FF, jF) {
+         return FF.distance < jF.distance ? -1 : FF.distance > jF.distance ? 1 : 0
+       }
+       intersectionSegment(FF, jF, pF) {
+         const HF = this.origin,
+           vF = oF.m.wl[0],
+           WF = oF.m.wl[1],
+           tF = oF.m.wl[2],
+           KF = oF.m.wl[3];
+         jF.subtractToRef(FF, vF), this.direction.scaleToRef(qF._Rayl, tF), HF.addToRef(tF, WF), FF.subtractToRef(HF, KF);
+         const zF = oF.q.Dot(vF, vF),
+           CF = oF.q.Dot(vF, tF),
+           gF = oF.q.Dot(tF, tF),
+           iF = oF.q.Dot(vF, KF),
+ ... (33 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L296-L303` → after: `L400-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L400-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L400-L405) · [Before (L296-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L296-L303)

```diff
-       beacon(CC, DC, lC, oC) {
-         if (this.goesDirect(DC, lC)) return null;
-         const aC = PC({
-           token: this.token,
-           contentType: lC,
-           target: CC
-         }, DC);
-         return oC.sendUploadBeacon(this.relay.url, aC, aC.size)
+       static CreateFromToToRef(FF, jF, pF) {
+         let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oF.e.IdentityReadOnly;
+         pF.origin.wT(FF);
+         const vF = jF.subtractToRef(FF, pF.direction),
+           WF = Math.sqrt(vF.x * vF.x + vF.y * vF.y + vF.z * vF.z);
+         return pF.length = WF, pF.direction.normalize(), qF.TransformToRef(pF, HF, pF)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L305-L306` → after: `L407-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L407-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L407-L430) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L305-L306)

```diff
-       goesDirect(CC, DC) {
-         return this.refused || this.nowMs() < this.skipUntilMs || CC.byteLength > this.relay.maxBytes || "video/mp4" === DC
+       static Transform(FF, jF) {
+         const pF = new qF(new oF.q(0, 0, 0), new oF.q(0, 0, 0));
+         return qF.TransformToRef(FF, jF, pF), pF
+       }
+       static TransformToRef(FF, jF, pF) {
+         oF.q.TransformCoordinatesToRef(FF.origin, jF, pF.origin), oF.q.TransformNormalToRef(FF.direction, jF, pF.direction), pF.length = FF.length, pF.epsilon = FF.epsilon;
+         const HF = pF.direction,
+           vF = HF.length();
+         if (0 !== vF && 1 !== vF) {
+           const FF = 1 / vF;
+           HF.x *= FF, HF.y *= FF, HF.z *= FF, pF.length *= vF
+         }
+         return pF
+       }
+       unprojectRayToRef(FF, jF, pF, HF, vF, WF, tF) {
+         const zF = oF.m.Matrix[0];
+ ... (8 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L310-L311` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L434-L437) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L310-L311)

```diff
-     function KC(CC) {
-       return void 0 === (null === CC || void 0 === CC ? void 0 : CC.relay) ? null : new AC(CC.token, CC.relay)
+     function gF(FF, jF, pF, HF, oF) {
+       let vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const WF = qF.Zero();
+       return iF(FF, jF, pF, HF, WF, oF, vF), WF
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L313-L320` → after: `L439-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L439-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L439-L454) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L313-L320)

```diff
-     class LC {
-       constructor() {
-         this.relays = new Map
-       }
-       for (CC) {
-         let DC = this.relays.get(CC.recordingId);
-         return void 0 === DC && (DC = KC(CC.partJoiner), this.relays.set(CC.recordingId, DC)), DC
-       }
+ 
+     function iF(FF, jF, pF, HF, vF, WF) {
+       let tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         KF = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const zF = FF.Gl();
+       if (!WF && !(WF = FF.activeCamera) && !(WF = FF.cameraToUseForPointers)) return FF;
+       const CF = WF.viewport,
+         qF = zF.getRenderHeight(),
+         {
+           x: gF,
+           y: iF,
+           width: lF,
+           height: sF
+         } = CF.toGlobal(zF.getRenderWidth(), qF),
+         ZF = 1 / zF.getHardwareScalingLevel();
+       return jF = jF * ZF - gF, pF = pF * ZF - (qF - iF - sF), vF.update(jF, pF, lF, sF, HF || oF.e.IdentityReadOnly, tF ? oF.e.IdentityReadOnly : WF.getViewMatrix(), WF.getProjectionMatrix(), KF), FF
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L334-L335` → after: `L457-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L457-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L457-L459) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L334-L335)

```diff
-     function KC(CC) {
-       return 6e4 + Math.ceil(CC / 16384 * 1e3)
+     function lF(FF, jF, pF, HF) {
+       const oF = qF.Zero();
+       return sF(FF, jF, pF, oF, HF), oF
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L338-L347` → after: `L462-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L462-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L462-L476) · [Before (L338-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L338-L347)

```diff
-     function LC(CC, DC, lC) {
-       const aC = new FormData;
-       let PC = DC.byteLength + AC;
-       for (const [AC, KC] of Object.entries(CC.fields)) aC.append(AC, KC), PC += (0, oC.j)(AC) + (0, oC.j)(KC);
-       return aC.append("file", new Blob([DC], {
-         type: lC
-       })), {
-         form: aC,
-         byteLength: PC
-       }
+     function sF(FF, jF, pF, HF, vF) {
+       if (!tF.d) return FF;
+       const WF = FF.Gl();
+       if (!vF && !(vF = FF.activeCamera) && !(vF = FF.cameraToUseForPointers)) throw new Error("Active camera not set");
+       const KF = vF.viewport,
+         zF = WF.getRenderHeight(),
+         {
+           x: CF,
+           y: qF,
+           width: gF,
+           height: iF
+         } = KF.toGlobal(WF.getRenderWidth(), zF),
+         lF = oF.e.Identity(),
+         sF = 1 / WF.getHardwareScalingLevel();
+       return jF = jF * sF - CF, pF = pF * sF - (zF - qF - iF), HF.update(jF, pF, gF, iF, lF, lF, vF.getProjectionMatrix()), FF
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L350-L351` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L479-L480) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L350-L351)

```diff
-     function vC(CC, DC, lC) {
-       return new PC.d(`Segment ${CC} failed with ${DC}${null===lC?"":` (${lC})`}`, DC, lC)
+     function ZF(FF, jF, pF, HF, oF, vF, WF, tF) {
+       return yF(FF, pF, HF, jF(HF, pF.enableDistantPicking), oF, vF, WF, tF)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L354-L355` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L483-L485) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L354-L355)

```diff
-     function bC(CC) {
-       if (CC < 200 || CC > 299) throw vC("POST", CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+     function yF(FF, jF, pF, HF, oF, vF, WF, tF) {
+       const KF = jF.intersects(HF, oF, WF, vF, pF, tF);
+       return KF && KF.hit ? !oF && null != FF && KF.distance >= FF.distance ? null : KF : null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L359` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L489) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L359)

```diff
-       if ((CC < 200 || CC > 299) && (!DC || 412 !== CC)) throw vC("PUT", CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+       return "InstancedLinesMesh" === FF || "LinesMesh" === FF ? jF.intersectionThreshold : 0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L361-L368` → after: `L491-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L491-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L491-L501) · [Before (L361-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L361-L368)

```diff
-     async function hC(CC) {
-       var DC, lC;
-       if (CC.ok) return null;
-       let oC;
-       try {
-         oC = await CC.text()
-       } catch (aC) {
-         return console.warn("Session replay couldn't read storage's error answer", aC), null
+ 
+     function RF(FF) {
+       const jF = FF.getClassName();
+       if ("GreasedLineMesh" === jF) return {
+         rawBoundingInfo: null,
+         intersectionThreshold: 0
+       };
+       const pF = FF.rawBoundingInfo;
+       return {
+         rawBoundingInfo: pF,
+         intersectionThreshold: pF ? JF(jF, FF) : 0
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L372-L440` → after: `L504-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L504-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L504-L507) · [Before (L372-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L372-L440)

```diff
-     class kC {
-       constructor(CC) {
-         var DC;
-         let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = CC, this.deadline = void 0, this.relay = void 0, this.deadline = lC.deadline, this.relay = null !== (DC = lC.relay) && void 0 !== DC ? DC : null
-       }
-       requestPutUrl(CC) {
-         return this.presign(CC)
-       }
-       requestPostTargets(CC) {
-         return this.presign(CC)
-       }
-       async presign(CC) {
-         const DC = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
- ... (53 more removed lines; see GitHub link above)
+ 
+     function DF(FF, jF, pF, HF, oF) {
+       const vF = FF(pF, jF.enableDistantPicking);
+       return vF.intersectsSphere(HF.DKF, oF) && vF.intersectsBox(HF.boundingBox, oF) ? vF : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L442-L446` → after: `L509-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L509-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L509-L547) · [Before (L442-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L442-L446)

```diff
-     class QC {
-       async requestPutUrl(CC) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
+ 
+     function hF(FF, jF, pF, HF, vF, WF) {
+       let KF = null;
+       const zF = !!(FF.activeCameras && FF.activeCameras.length > 1 && FF.cameraToUseForPointers !== FF.activeCamera),
+         qF = FF.cameraToUseForPointers || FF.activeCamera,
+         gF = CF.internalPickerForMesh || ZF,
+         iF = gF === ZF;
+       for (let tF = 0; tF < FF.meshes.length; tF++) {
+         const CF = FF.meshes[tF];
+         if (pF) {
+           if (!pF(CF, -1)) continue
+         } else if (!CF.isEnabled() || !CF.isVisible || !CF.gZ) continue;
+         const lF = zF && CF.isWorldMatrixCameraDependent(),
+           sF = CF.computeWorldMatrix(lF, qF);
+         if (CF.hasThinInstances && CF.LHF) {
+           const FF = gF(KF, jF, CF, sF, !0, !0, WF);
+ ... (23 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L449-L457` → after: `L550-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L550-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L550-L589) · [Before (L449-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L449-L457)

```diff
-       async requestPostTargets(CC) {
-         return {
-           targets: Array.from({
-             length: CC.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
+       return KF || new tF.d
+     }
+ 
+     function bF(FF, jF, pF, HF) {
+       if (!tF.d) return null;
+       const vF = [],
+         WF = !!(FF.activeCameras && FF.activeCameras.length > 1 && FF.cameraToUseForPointers !== FF.activeCamera),
+         KF = FF.cameraToUseForPointers || FF.activeCamera,
+         zF = CF.internalPickerForMesh || ZF,
+         qF = zF === ZF;
+       for (let tF = 0; tF < FF.meshes.length; tF++) {
+         const CF = FF.meshes[tF];
+         if (pF) {
+           if (!pF(CF, -1)) continue
+         } else if (!CF.isEnabled() || !CF.isVisible || !CF.gZ) continue;
+         const gF = WF && CF.isWorldMatrixCameraDependent(),
+ ... (24 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L460-L465` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L592) · [Before (L460-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L460-L465)

```diff
-       put() {
-         return Promise.resolve()
-       }
-       post() {
-         return Promise.resolve()
-       }
+       return vF
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L475-L476` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L595-L598) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L475-L476)

```diff
-     function PC() {
-       return aC()('(()=>{var CC={14:(CC,DC,lC)=>{function oC(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function aC(CC){return CC instanceof Uint8Array&&(!oC()||!Buffer.isBuffer(CC))}function PC(CC){return CC  … [truncated]
+     function OF(FF, jF, pF, HF, vF, WF) {
+       if (!tF.d) return null;
+       const KF = hF(FF, (HF => (FF._tempPickingRay || (FF._tempPickingRay = qF.Zero()), iF(FF, jF, pF, HF, FF._tempPickingRay, WF || null), FF._tempPickingRay)), HF, vF, !0);
+       return KF && (KF.ray = gF(FF, jF, pF, oF.e.Identity(), WF || null)), KF
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L478-L550` → after: `L600-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L600-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L600-L603) · [Before (L478-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L478-L550)

```diff
-     class AC {
-       constructor() {
-         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = CC, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(CC) {
-         return new Promise(((DC, lC) => {
-           var oC;
-           const aC = null !== (oC = this.worker) && void 0 !== oC ? oC : this.start();
-           if (null === aC) return void lC(this.failure);
-           const PC = this.nextId++;
-           this.waiting.set(PC, {
-             resolve: DC,
-             reject: lC
-           });
-           const AC = {
- ... (57 more removed lines; see GitHub link above)
+ 
+     function YF(FF, jF, pF, HF, vF, WF, tF) {
+       const KF = hF(FF, ((HF, oF) => (FF._tempPickingRay || (FF._tempPickingRay = qF.Zero()), iF(FF, jF, pF, HF, FF._tempPickingRay, WF || null, !1, oF), FF._tempPickingRay)), HF, vF, !1, tF);
+       return KF && (KF.ray = gF(FF, jF, pF, oF.e.Identity(), WF || null)), KF
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L559-L564` → after: `L606-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L606-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L606-L640) · [Before (L559-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L559-L564)

```diff
-     function aC(CC) {
-       const DC = (new TextEncoder).encode(CC);
-       return {
-         bytes: (0, oC.e)(DC),
-         inflatedBytes: DC.byteLength
-       }
+     function XF(FF, jF, pF, HF, vF) {
+       const WF = hF(FF, (pF => (FF._pickWithRayInverseMatrix || (FF._pickWithRayInverseMatrix = oF.e.Identity()), pF.invertToRef(FF._pickWithRayInverseMatrix), FF._cachedRayForTransform || (FF._cachedRayForTransform = qF.Zero()), qF.TransformToRef(jF, FF._pickWithRayInverseMatrix … [truncated]
+       return WF && (WF.ray = jF), WF
+     }
+ 
+     function QF(FF, jF, pF, HF, oF, vF) {
+       return bF(FF, (HF => gF(FF, jF, pF, HF, oF || null)), HF, vF)
+     }
+ 
+     function mF(FF, jF, pF, HF) {
+       return bF(FF, (pF => (FF._pickWithRayInverseMatrix || (FF._pickWithRayInverseMatrix = oF.e.Identity()), pF.invertToRef(FF._pickWithRayInverseMatrix), FF._cachedRayForTransform || (FF._cachedRayForTransform = qF.Zero()), qF.TransformToRef(jF, FF._pickWithRayInverseMatrix, FF … [truncated]
+     }
+ 
+     function IF(FF, jF) {
+       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
+         HF = arguments.length > 3 ? arguments[3] : void 0,
+ ... (19 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L567` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L644) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L567)

```diff
-   41995: (CC, DC, lC) => {
+   54957: (FF, jF, pF) => {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L569` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L646) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L569)

```diff
-       d: () => PC
+       e: () => vF.A
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L571-L578` → after: `L648-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L648-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L648-L671) · [Before (L571-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L571-L578)

```diff
-     const oC = 20;
-     let aC = Date.now() - performance.now();
- 
-     function PC() {
-       const CC = performance.now(),
-         DC = Date.now();
-       return Math.abs(DC - (CC + aC)) > oC && (aC = DC - CC), CC + aC
-     }
+     var HF = pF(42907),
+       oF = pF(43012),
+       vF = pF(54961);
+     let WF = !1;
+     WF || (WF = !0, (0, vF.d)(HF.e, oF.e), HF.e.prototype.createPickingRayToRef = function(FF, jF, pF, HF, oF) {
+       let WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       return (0, vF.m)(this, FF, jF, pF, HF, oF, WF, tF)
+     }, HF.e.prototype.createPickingRayInCameraSpace = function(FF, jF, pF) {
+       return (0, vF.i)(this, FF, jF, pF)
+     }, HF.e.prototype.createPickingRayInCameraSpaceToRef = function(FF, jF, pF, HF) {
+       return (0, vF.g)(this, FF, jF, pF, HF)
+     }, HF.e.prototype.pickWithBoundingInfo = function(FF, jF, pF, HF, oF) {
+       return (0, vF.r)(this, FF, jF, pF, HF, oF)
+     }, HF.e.prototype.Di = function(FF, jF, pF, HF, oF, WF) {
+       let tF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+ ... (8 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L580` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L673) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L580)

```diff
-   41976: (CC, DC, lC) => {
+   54967: (FF, jF, pF) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L584-L592` → after: `L677-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L677-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L677-L904) · [Before (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L584-L592)

```diff
-     var oC = lC(41980),
-       aC = lC(1321);
- 
-     function PC() {
-       return {
-         segmentUploadUrl: `${aC.clientSideServerUrls.indexUrl}${oC.i}`,
-         manifestUrl: `${aC.clientSideServerUrls.indexUrl}${oC.f}`
-       }
-     }
+     var HF = pF(42813),
+       oF = pF(42815),
+       vF = pF(39410),
+       WF = pF(43046),
+       tF = pF(54969),
+       KF = pF(43015),
+       zF = pF(39443);
+     let CF = (() => {
+         var FF;
+         let jF, pF, KF, zF, CF, qF, gF, iF, lF = tF.b,
+           sF = [],
+           ZF = [],
+           yF = [],
+           JF = [],
+           RF = [],
+           DF = [],
+ ... (212 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L594` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L906) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L594)

```diff
-   41986: (CC, DC, lC) => {
+   41126: (FF, jF, pF) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L598` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L910-L911) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L598)

```diff
-       j: () => aC
+       j: () => WF,
+       n: () => tF
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L600-L630` → after: `L913-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L913-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L913-L916) · [Before (L600-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L600-L630)

```diff
-     const oC = 32768;
- 
-     function aC(CC) {
-       return (new TextEncoder).encode(CC).byteLength
-     }
-     const PC = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(CC, DC, lC, oC) {
-         if (this.inFlightBytes + lC > 49152) return await fetch(CC, DC);
-         this.inFlightBytes += lC, this.countLabel(oC, 1);
-         const aC = () => {
-           this.inFlightBytes -= lC, this.countLabel(oC, -1)
-         };
-         let PC;
- ... (15 more removed lines; see GitHub link above)
+     var HF = pF(39509);
+     class oF {
+       constructor(FF, jF, pF) {
+         this.gradient = FF, this.color1 = jF, this.color2 = pF
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L632-L636` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L918-L919) · [Before (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L632-L636)

```diff
-       sendBeacon(CC, DC) {
-         const lC = aC(DC);
-         return !(this.inFlightBytes + lC > 57344) && this.beaconSent(navigator.sendBeacon(CC, new Blob([DC], {
-           type: "text/plain"
-         })), lC)
+       getColorToRef(FF) {
+         this.color2 ? HF.h.LerpToRef(this.color1, this.color2, Math.random(), FF) : FF.wT(this.color1)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L638-L639` → after: `L921-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L921-L924) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L638-L639)

```diff
-       sendUploadBeacon(CC, DC, lC) {
-         return !(this.inFlightBytes + lC > 40960) && this.beaconSent(navigator.sendBeacon(CC, DC), lC)
+     }
+     class vF {
+       constructor(FF, jF) {
+         this.gradient = FF, this.color = jF
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L641-L643` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L926-L929) · [Before (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L641-L643)

```diff
-       countLabel(CC, DC) {
-         var lC;
-         void 0 !== CC && this.inFlightLabels.set(CC, (null !== (lC = this.inFlightLabels.get(CC)) && void 0 !== lC ? lC : 0) + DC)
+     }
+     class WF {
+       constructor(FF, jF, pF) {
+         this.gradient = FF, this.factor1 = jF, this.factor2 = pF
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L645-L648` → after: `L931-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L931-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L931-L932) · [Before (L645-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L645-L648)

```diff
-       beaconSent(CC, DC) {
-         return CC && (this.inFlightBytes += DC, setTimeout((() => {
-           this.inFlightBytes -= DC
-         }), 1e4)), CC
+       getFactor() {
+         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L651-L676` → after: `L935-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L935-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L935-L946) · [Before (L651-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L651-L676)

```diff
-   },
-   42003: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => AC
-     });
-     var oC = lC(41986),
-       aC = lC(1331);
-     const PC = 6e4;
-     async function AC(CC, DC) {
-       const lC = JSON.stringify(DC);
-       try {
-         const DC = await oC.f.fetch(CC, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
- ... (10 more removed lines; see GitHub link above)
+     class tF {
+       static GetCurrentGradient(FF, jF, pF) {
+         if (jF[0].gradient > FF) return void pF(jF[0], jF[0], 1);
+         for (let oF = 0; oF < jF.length - 1; oF++) {
+           const HF = jF[oF],
+             vF = jF[oF + 1];
+           if (FF >= HF.gradient && FF <= vF.gradient) {
+             return void pF(HF, vF, (FF - HF.gradient) / (vF.gradient - HF.gradient))
+           }
+         }
+         const HF = jF.length - 1;
+         pF(jF[HF], jF[HF], 1)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L680` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L950) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L680)

```diff
-   42007: (CC, DC, lC) => {
+   41129: (FF, jF, pF) => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L682-L683` → after: `L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L952) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L682-L683)

```diff
-       d: () => KC,
-       f: () => LC
+       b: () => WF
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L685-L751` → after: `L954-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L954-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L954-L997) · [Before (L685-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L685-L751)

```diff
-     var oC = lC(41986);
-     const aC = 16384,
-       PC = 100,
-       AC = (0, oC.j)(',"domSegments":[]');
- 
-     function KC(CC, DC) {
-       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC;
-       const {
-         domSegments: KC,
-         ...LC
-       } = CC.manifest, vC = () => ({
-         ...CC,
-         manifest: {
-           ...LC,
-           videoSegments: [],
-           telemetrySegments: [],
- ... (51 more removed lines; see GitHub link above)
+     var HF = pF(39410),
+       oF = pF(39433),
+       vF = pF(41087);
+     class WF {
+       constructor() {
+         this.direction1 = new HF.q(0, 1, 0), this.direction2 = new HF.q(0, 1, 0), this.minEmitBox = new HF.q(-.5, -.5, -.5), this.maxEmitBox = new HF.q(.5, .5, .5)
+       }
+       startDirectionFunction(FF, jF, pF, vF) {
+         const WF = (0, oF.RandomRange)(this.direction1.x, this.direction2.x),
+           tF = (0, oF.RandomRange)(this.direction1.y, this.direction2.y),
+           KF = (0, oF.RandomRange)(this.direction1.z, this.direction2.z);
+         if (vF) return jF.x = WF, jF.y = tF, void(jF.z = KF);
+         HF.q.TransformNormalFromFloatsToRef(WF, tF, KF, FF, jF)
+       }
+       startPositionFunction(FF, jF, pF, vF) {
+         const WF = (0, oF.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
+ ... (28 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L754` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L1000) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L754)

```diff
-   41993: (CC, DC, lC) => {
+   41080: (FF, jF, pF) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L758-L761` → after: `L1005-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L1005-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L1005-L1091) · [Before (L758-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L758-L761)

```diff
-     class oC extends Error {
-       constructor(CC, DC) {
-         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(CC), this.status = DC, this.storageCode = lC
+     var HF = pF(39410),
+       oF = pF(39433),
+       vF = pF(41087);
+     class WF {
+       constructor() {
+         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.radius = FF, this.height = jF, this.radiusRange = pF, this.directionRandomizer = oF, this._tempVector = HF.q.Zero()
+       }
+       startDirectionFunction(FF, jF, pF, vF, WF) {
+         pF.position.subtractToRef(FF.getTranslation(), this._tempVector), this._tempVector.normalize(), HF.q.TransformNormalToRef(this._tempVector, WF, this._tempVector);
+         const tF = (0, oF.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
+         let KF = Math.atan2(this._tempVector.x, this._tempVector.z);
+         KF += (0, oF.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = tF, this._tempVector.x = Math.sin(KF), this._tempVector.z = Math.cos(KF), this._tempVector.normalize(), vF ? jF.wT(this._tempVector) : HF.q.TransformNormalFromFloatsToRef … [truncated]
+ ... (71 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L765` → after: `L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L1095) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L765)

```diff
-   41980: (CC, DC, lC) => {
+   54977: (FF, jF, pF) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L767-L771` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L1097) · [Before (L767-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L767-L771)

```diff
-       b: () => KC,
-       f: () => aC,
-       h: () => PC,
-       i: () => oC,
-       k: () => AC
+       e: () => Sj
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L773-L780` → after: `L1099-L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L1099-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L1099-L1749) · [Before (L773-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L773-L780)

```diff
-     const oC = "/index/replay/segment-upload-url",
-       aC = "/index/replay/manifest";
-     const PC = 65536;
- 
-     function AC(CC) {
-       return {
-         count: Math.ceil(CC.segmentDurationMs / CC.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * CC.bitrate / 8 * (CC.partDurationMs / 1e3)) + 32768
+     var HF = pF(41126),
+       oF = pF(39429),
+       vF = pF(39410),
+       WF = pF(42944),
+       tF = pF(54981),
+       KF = pF(39427),
+       zF = pF(43064),
+       CF = pF(39509),
+       qF = pF(41129),
+       gF = pF(41087),
+       iF = pF(39433);
+     class lF {
+       constructor() {
+         this.direction1 = new vF.q(0, 1, 0), this.direction2 = new vF.q(0, 1, 0)
+       }
+       startDirectionFunction(FF, jF, pF, HF) {
+ ... (635 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L783` → after: `L1752-L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L1752-L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/289.js#L1752-L4594) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/289.js#L783)

```diff
-     const KC = 432e5
+     YF._Count = 0;
+     var XF = pF(43701);
+     class QF {
+       get currentFrame() {
+         return this._currentFrame
+       }
+       get _evaluatedFrom() {
+         return this._playbackFrom
+       }
+       get _evaluatedTo() {
+         return this._playbackTo
+       }
+       get _evaluatedProgress() {
+         return this._playbackProgress
+       }
+       get _evaluatedSyncRoot() {
+ ... (2827 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   42055: (CC, DC, lC) => {
+   43698: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L7)

```diff
-       e: () => iv,
-       f: () => Wk
+       c: () => WF,
+       g: () => CF,
+       k: () => zF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L9-L175` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L10-L24) · [Before (L9-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L9-L175)

```diff
-     const oC = "0.9.4",
-       aC = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: oC
-       };
-     var PC = aC;
-     const AC = "$early_access_features",
-       KC = "$active_feature_flags",
-       LC = "$feature_flag_details",
-       vC = "$feature_flag_errors",
-       bC = "$feature_flag_evaluated_at",
-       cC = "$feature_flag_request_id",
-       hC = "$minimal_flag_called_events",
-       kC = "$enabled_feature_flags",
- ... (151 more removed lines; see GitHub link above)
+     var HF, oF = pF(39433),
+       vF = pF(39410);
+     ! function(FF) {
+       FF[FF.CW = 0] = "CW", FF[FF.CCW = 1] = "CCW"
+     }(HF || (HF = {}));
+     class WF {
+       static Interpolate(FF, jF, pF, HF, oF) {
+         if (0 === FF) return 0;
+         const vF = 1 - 3 * HF + 3 * jF,
+           WF = 3 * HF - 6 * jF,
+           tF = 3 * jF;
+         let KF = FF;
+         for (let zF = 0; zF < 5; zF++) {
+           const jF = KF * KF;
+           KF -= (vF * (jF * KF) + WF * jF + tF * KF - FF) * (1 / (3 * vF * jF + 2 * WF * KF + tF)), KF = Math.min(1, Math.max(0, KF))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L177-L251` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L26) · [Before (L177-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L177-L251)

```diff
-         return !1
-       },
-       wl = CC => void 0 === CC,
-       ul = CC => "[object String]" == Xl.call(CC),
-       jl = CC => ul(CC) && 0 === CC.trim().length,
-       Sl = CC => null === CC,
-       Bl = CC => wl(CC) || Sl(CC),
-       sl = CC => "[object Number]" == Xl.call(CC) && CC == CC,
-       Zl = CC => sl(CC) && CC > 0,
-       Ul = CC => "[object Boolean]" === Xl.call(CC),
-       Tl = CC => hl(bl, CC),
-       dl = CC => hl(cl, CC);
- 
-     function Ml(CC) {
-       return null === CC || "object" != typeof CC
-     }
- ... (59 more removed lines; see GitHub link above)
+         return 3 * Math.pow(1 - KF, 2) * KF * pF + 3 * (1 - KF) * Math.pow(KF, 2) * oF + Math.pow(KF, 3)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L254-L277` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L29) · [Before (L254-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L254-L277)

```diff
-     const Wl = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
-       ml = new Map,
-       fl = function(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-         if (!CC) return !1;
-         const lC = function(CC, DC) {
-             let lC = "";
-             for (let oC = 0; DC.length > oC; oC++) {
-               const CC = DC[oC];
-               lC += CC.length + ":" + CC
-             }
-             return CC.length + ":" + CC + "|" + DC.length + ":" + lC
-           }(CC, DC),
-           oC = ml.get(lC);
-         if (void 0 !== oC) return oC;
-         const aC = CC.toLowerCase(),
- ... (8 more removed lines; see GitHub link above)
+     class tF {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L279-L524` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L31) · [Before (L279-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L279-L524)

```diff
-         this._buckets = {}, this._onBucketRateLimited = CC._onBucketRateLimited, this._bucketSize = Gl(CC.bucketSize, 0, 100, CC._logger), this._refillRate = Gl(CC.refillRate, 0, this._bucketSize, CC._logger), this._refillInterval = Gl(CC.refillInterval, 0, 864e5, CC._logger)
-       }
-       _applyRefill(CC, DC) {
-         const lC = Math.floor((DC - CC.lastAccess) / this._refillInterval);
-         lC > 0 && (CC.tokens = Math.min(CC.tokens + lC * this._refillRate, this._bucketSize), CC.lastAccess = CC.lastAccess + lC * this._refillInterval)
-       }
-       consumeRateLimit(CC) {
-         var DC;
-         const lC = Date.now(),
-           oC = String(CC);
-         let aC = this._buckets[oC];
-         return aC ? this._applyRefill(aC, lC) : (aC = {
-           tokens: this._bucketSize,
-           lastAccess: lC
-         }, this._buckets[oC] = aC), 0 === aC.tokens || (aC.tokens--, 0 === aC.tokens && (null === (DC = this._onBucketRateLimited) || void 0 === DC || DC.call(this, CC)), 0 === aC.tokens)
-       }
- ... (230 more removed lines; see GitHub link above)
+         this._radians = FF, this._radians < 0 && (this._radians += 2 * Math.PI)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L526-L530` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L33-L34) · [Before (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L526-L530)

```diff
-       remainingMs() {
-         const CC = Date.now();
-         if (this._installedAt - 5e3 > CC) return this.reset(), 0;
-         const DC = Math.min(Ka, Math.max(0, this._until - CC));
-         return 0 === DC && this.reset(), DC
+       degrees() {
+         return 180 * this._radians / Math.PI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L532-L533` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L36-L37) · [Before (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L532-L533)

```diff
-       isOpen() {
-         return this.remainingMs() > 0
+       radians() {
+         return this._radians
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L535-L536` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L39-L42) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L535-L536)

```diff
-       reset() {
-         this._until = 0, this._installedAt = 0
+       static BetweenTwoPoints(FF, jF) {
+         const pF = jF.subtract(FF),
+           HF = Math.atan2(pF.y, pF.x);
+         return new tF(HF)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L538-L570` → after: `L44-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L44-L51) · [Before (L538-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L538-L570)

```diff
-       constructor() {
-         this._until = 0, this._installedAt = 0
-       }
-     };
-     const va = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
- 
-     function ba(CC, DC) {
-       return "string" == typeof(lC = CC) && va.test(lC) ? CC : DC();
-       var lC
-     }
- 
-     function ca(CC, DC) {
-       const lC = new Error(DC);
-       try {
-         Object.defineProperty(lC, "name", {
-           value: CC,
- ... (17 more removed lines; see GitHub link above)
+       static BetweenTwoVectors(FF, jF) {
+         let pF = FF.lengthSquared() * jF.lengthSquared();
+         if (0 === pF) return new tF(Math.PI / 2);
+         pF = Math.sqrt(pF);
+         let HF = FF.dot(jF) / pF;
+         HF = (0, oF.Clamp)(HF, -1, 1);
+         const vF = Math.acos(HF);
+         return new tF(vF)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L572-L637` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L53-L54) · [Before (L572-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L572-L637)

```diff
-     }
- 
-     function Qa(CC, DC) {
-       const lC = setTimeout(CC, DC);
-       return null != lC && lC.unref && (null == lC || lC.unref()), lC
-     }
- 
-     function ra(CC, DC, lC) {
-       return ya.apply(this, arguments)
-     }
- 
-     function ya() {
-       return (ya = Hl((function*(CC, DC, lC) {
-         let oC;
-         try {
-           return yield Promise.race([CC, new Promise(((CC, aC) => {
- ... (50 more removed lines; see GitHub link above)
+       static FromRadians(FF) {
+         return new tF(FF)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L639-L649` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L56-L57) · [Before (L639-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L639-L649)

```diff
-       return lC
-     }
- 
-     function Ea(CC) {
-       for (var DC = 1; arguments.length > DC; DC++) {
-         var lC = null != arguments[DC] ? arguments[DC] : {};
-         DC % 2 ? Ra(Object(lC), !0).forEach((function(DC) {
-           Xa(CC, DC, lC[DC])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : Ra(Object(lC)).forEach((function(DC) {
-           Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
-         }))
+       static FromDegrees(FF) {
+         return new tF(FF * Math.PI / 180)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L686-L690` → after: `L60-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L60-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L60-L74) · [Before (L686-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L686-L690)

```diff
- 
-     function Sa(CC, DC, lC) {
-       return CC && lC ? DC.length === Object.keys(lC).length && DC.every((DC => CC[DC] === lC[DC])) : CC === lC
-     }
-     var Ba = class {
+     class KF {
+       constructor(FF, jF, pF) {
+         this.startPoint = FF, this.midPoint = jF, this.endPoint = pF;
+         const HF = Math.pow(jF.x, 2) + Math.pow(jF.y, 2),
+           oF = (Math.pow(FF.x, 2) + Math.pow(FF.y, 2) - HF) / 2,
+           WF = (HF - Math.pow(pF.x, 2) - Math.pow(pF.y, 2)) / 2,
+           KF = (FF.x - jF.x) * (jF.y - pF.y) - (jF.x - pF.x) * (FF.y - jF.y);
+         this.centerPoint = new vF.o((oF * (jF.y - pF.y) - WF * (FF.y - jF.y)) / KF, ((FF.x - jF.x) * WF - (jF.x - pF.x) * oF) / KF), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = tF.BetweenTwoPoints(this.centerPoint, this.startPoint);
+         const zF = this.startAngle.degrees();
+         let CF = tF.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
+           qF = tF.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
+         CF - zF > 180 && (CF -= 360), CF - zF < -180 && (CF += 360), qF - CF > 180 && (qF -= 360), qF - CF < -180 && (qF += 360), this.orientation = CF - zF < 0 ? 0 : 1, this.angle = tF.FromDegrees(0 === this.orientation ? zF - qF : qF - zF)
+       }
+     }
+     class zF {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L692-L706` → after: `L76-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L76-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L76-L147) · [Before (L692-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L692-L706)

```diff
-         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = CC, this.stackParser = DC, this.modifiers = lC
-       }
-       buildFromUnknown(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const lC = DC && DC.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           oC = this.buildCoercingContext(lC, DC, 0).apply(CC),
-           aC = this.buildParsingContext(DC),
-           PC = this.parseStacktrace(oC, aC);
-         return {
-           $exception_list: this.convertToExceptionList(PC, lC),
-           $exception_level: "error"
+         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new vF.o(FF, jF))
+       }
+       addLineTo(FF, jF) {
+         if (this.closed) return this;
+         const pF = new vF.o(FF, jF),
+           HF = this._points[this._points.length - 1];
+         return this._points.push(pF), this._length += pF.subtract(HF).length(), this
+       }
+       addArcTo(FF, jF, pF, HF) {
+         let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const WF = this._points[this._points.length - 1],
+           tF = new vF.o(FF, jF),
+           zF = new vF.o(pF, HF),
+           CF = new KF(WF, tF, zF);
+         let qF = CF.angle.radians() / oF;
+ ... (56 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L709-L714` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L151-L152) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L709-L714)

```diff
-       modifyFrames(CC) {
-         var DC = this;
-         return Hl((function*() {
-           for (const lC of CC) lC.stacktrace && lC.stacktrace.frames && Rl(lC.stacktrace.frames) && (lC.stacktrace.frames = yield DC.applyModifiers(lC.stacktrace.frames));
-           return CC
-         }))()
+       close() {
+         return this.closed = !0, this
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L716-L722` → after: `L154-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L154-L158) · [Before (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L716-L722)

```diff
-       coerceFallback(CC) {
-         var DC;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (DC = CC.syntheticException) || void 0 === DC ? void 0 : DC.stack,
-           synthetic: !0
+       length() {
+         let FF = this._length;
+         if (this.closed) {
+           const jF = this._points[this._points.length - 1];
+           FF += this._points[0].subtract(jF).length()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L725-L735` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L162-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L162-L166) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L725-L735)

```diff
-       parseStacktrace(CC, DC) {
-         var lC;
-         let oC, aC;
-         if (null != CC.cause && (oC = this.parseStacktrace(CC.cause, DC)), "" != CC.stack && null != CC.stack) try {
-           aC = this.applyChunkIds(this.stackParser(CC.stack, CC.synthetic ? DC.skipFirstLines : 0), DC.chunkIdMap)
-         } catch (CC) {}
-         return Ea(Ea({}, CC), {}, {
-           cause: oC,
-           stack: aC,
-           errors: null === (lC = CC.errors) || void 0 === lC ? void 0 : lC.map((CC => this.parseStacktrace(CC, DC)))
-         })
+       area() {
+         const FF = this._points.length;
+         let jF = 0;
+         for (let pF = FF - 1, HF = 0; HF < FF; pF = HF++) jF += this._points[pF].x * this._points[HF].y - this._points[HF].x * this._points[pF].y;
+         return .5 * jF
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L737-L738` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L168-L169) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L737-L738)

```diff
-       applyChunkIds(CC, DC) {
-         return CC.map((CC => (CC.filename && DC && (CC.chunk_id = DC[CC.filename]), CC)))
+       getPoints() {
+         return this._points
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L740-L743` → after: `L171-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L171-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L171-L187) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L740-L743)

```diff
-       applyCoercers(CC, DC) {
-         for (const lC of this.coercers)
-           if (lC.match(CC)) return lC.coerce(CC, DC);
-         return this.coerceFallback(DC)
+       getPointAtLengthPosition(FF) {
+         if (FF < 0 || FF > 1) return vF.o.Zero();
+         const jF = FF * this.length();
+         let pF = 0;
+         for (let HF = 0; HF < this._points.length; HF++) {
+           const FF = (HF + 1) % this._points.length,
+             oF = this._points[HF],
+             WF = this._points[FF].subtract(oF),
+             tF = WF.length() + pF;
+           if (jF >= pF && jF <= tF) {
+             const FF = WF.normalize(),
+               HF = jF - pF;
+             return new vF.o(oF.x + FF.x * HF, oF.y + FF.y * HF)
+           }
+           pF = tF
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L745-L751` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L189-L190) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L745-L751)

```diff
-       applyModifiers(CC) {
-         var DC = this;
-         return Hl((function*() {
-           let lC = CC;
-           for (const CC of DC.modifiers) lC = yield CC(lC);
-           return lC
-         }))()
+       static StartingAt(FF, jF) {
+         return new zF(FF, jF)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L753` → after: `L192-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L192-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L192-L195) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L753)

```diff
-       convertToExceptionList(CC, DC) {
+     }
+     class CF {
+       static CreateQuadraticBezier(FF, jF, pF, HF) {
+         HF = HF > 2 ? HF : 3;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L755-L792` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L197-L199) · [Before (L755-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L755-L792)

```diff
-           oC = (CC, aC, PC) => {
-             var AC;
-             const KC = lC.length,
-               LC = void 0 === aC ? Ea(Ea({
-                 type: "string" == typeof DC.type && DC.type.length > 0 ? DC.type : "generic"
-               }, "boolean" == typeof DC.handled ? {
-                 handled: DC.handled
-               } : void 0 === DC.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof DC.synthetic ? DC.synthetic : CC.synthetic,
-                 exception_id: KC
-               }) : {
-                 type: "chained",
-                 source: PC,
-                 synthetic: CC.synthetic,
- ... (22 more removed lines; see GitHub link above)
+           WF = (FF, jF, pF, HF) => (1 - FF) * (1 - FF) * jF + 2 * FF * (1 - FF) * pF + FF * FF * HF;
+         for (let tF = 0; tF <= HF; tF++) oF.push(new vF.q(WF(tF / HF, FF.x, jF.x, pF.x), WF(tF / HF, FF.y, jF.y, pF.y), WF(tF / HF, FF.z, jF.z, pF.z)));
+         return new CF(oF)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L794-L808` → after: `L201-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L201-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L201-L206) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L794-L808)

```diff
-       getAggregateErrors(CC) {
-         try {
-           if (el(CC)) {
-             let lC = Object.getPrototypeOf(CC);
-             for (let oC = 0; lC && 100 > oC; oC++) {
-               var DC;
-               const oC = null === (DC = Object.getOwnPropertyDescriptor(lC, "constructor")) || void 0 === DC ? void 0 : DC.value;
-               if ("function" == typeof oC && "AggregateError" === oC.name) {
-                 const DC = CC.errors;
-                 return Rl(DC) ? DC : void 0
-               }
-               lC = Object.getPrototypeOf(lC)
-             }
-           }
-         } catch (CC) {}
+       static CreateCubicBezier(FF, jF, pF, HF, oF) {
+         oF = oF > 3 ? oF : 4;
+         const WF = [],
+           tF = (FF, jF, pF, HF, oF) => (1 - FF) * (1 - FF) * (1 - FF) * jF + 3 * FF * (1 - FF) * (1 - FF) * pF + 3 * FF * FF * (1 - FF) * HF + FF * FF * FF * oF;
+         for (let KF = 0; KF <= oF; KF++) WF.push(new vF.q(tF(KF / oF, FF.x, jF.x, pF.x, HF.x), tF(KF / oF, FF.y, jF.y, pF.y, HF.y), tF(KF / oF, FF.z, jF.z, pF.z, HF.z)));
+         return new CF(WF)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L810-L885` → after: `L208-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L208-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L208-L212) · [Before (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L810-L885)

```diff
-       buildCoercingContext(CC, DC) {
-         var lC = this;
-         let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           aC = 0,
-           PC = 0,
-           AC = !1;
-         const KC = new Set,
-           LC = [],
-           vC = {},
-           bC = function(CC, DC) {
-             let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const bC = cC(DC, oC),
-               hC = bC.apply;
-             if (bC.apply = DC => {
-                 LC.push(CC);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+       static CreateHermiteSpline(FF, jF, pF, HF, oF) {
+         const WF = [],
+           tF = 1 / oF;
+         for (let KF = 0; KF <= oF; KF++) WF.push(vF.q.Hermite(FF, jF, pF, HF, KF * tF));
+         return new CF(WF)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L887-L933` → after: `L214-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L214-L217) · [Before (L887-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L887-L933)

```diff
-     };
-     const sa = /^([a-z][a-z0-9.+-]+):/i,
-       Za = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
- 
-     function Ua(CC) {
-       if (!CC || "<anonymous>" === CC) return !1;
-       const DC = sa.exec(CC);
-       return !DC || Za.includes(DC[1].toLowerCase())
-     }
- 
-     function Ta(CC, DC, lC, oC, aC) {
-       const PC = {
-         platform: CC,
-         filename: DC,
-         function: "<anonymous>" === lC ? "?" : lC,
-         in_app: Ua(DC)
- ... (31 more removed lines; see GitHub link above)
+       static CreateCatmullRomSpline(FF, jF, pF) {
+         const HF = [],
+           oF = 1 / jF;
+         let WF = 0;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L935-L1045` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L219-L222) · [Before (L935-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L935-L1045)

```diff
-           if (lC[3] && lC[3].indexOf(" > eval") > -1) {
-             const CC = Fa.exec(lC[3]);
-             CC && (lC[1] = lC[1] || "eval", lC[3] = CC[1], lC[4] = CC[2], lC[5] = "")
-           }
-           let CC = lC[3],
-             oC = lC[1] || "?";
-           return [oC, CC] = da(oC, CC), Ta(DC, CC, oC, lC[4] ? +lC[4] : void 0, lC[5] ? +lC[5] : void 0)
-         }
-       },
-       Oa = /\(error: (.*)\)/;
- 
-     function Va(CC, DC) {
-       return CC.filename === DC.filename && CC.function === DC.function && CC.module === DC.module && CC.lineno === DC.lineno && CC.colno === DC.colno
-     }
- 
-     function Ha(CC) {
- ... (95 more removed lines; see GitHub link above)
+           const pF = FF.length;
+           for (let tF = 0; tF < pF; tF++) {
+             WF = 0;
+             for (let KF = 0; KF < jF; KF++) HF.push(vF.q.CatmullRom(FF[tF % pF], FF[(tF + 1) % pF], FF[(tF + 2) % pF], FF[(tF + 3) % pF], WF)), WF += oF
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1047-L1062` → after: `L224-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L224-L231) · [Before (L1047-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1047-L1062)

```diff
-         }
-         getType(CC) {
-           return CC.name || CC.constructor.name
-         }
-         getMessage(CC, DC) {
-           const lC = CC.message;
-           return String(lC.error && "string" == typeof lC.error.message ? lC.error.message : lC)
-         }
-         getStack(CC) {
-           try {
-             const DC = CC.stacktrace;
-             if ("string" == typeof DC && DC.length > 0) return DC;
-             const lC = CC.stack;
-             return "string" == typeof lC && lC.length > 0 ? lC : void 0
-           } catch (CC) {
-             return
+           HF.push(HF[0])
+         } else {
+           const pF = [];
+           pF.push(FF[0].clone()), pF.push(...FF), pF.push(FF[FF.length - 1].clone());
+           let tF = 0;
+           for (; tF < pF.length - 3; tF++) {
+             WF = 0;
+             for (let FF = 0; FF < jF; FF++) HF.push(vF.q.CatmullRom(pF[tF], pF[tF + 1], pF[tF + 2], pF[tF + 3], WF)), WF += oF
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1065-L1093` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L235) · [Before (L1065-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1065-L1093)

```diff
-       },
-       Na = class {
-         match(CC) {
-           return !!Il(CC, "ErrorEvent") && (null != CC.error || this._hasUsableMessage(CC))
-         }
-         coerce(CC, DC) {
-           var lC;
-           if (null != CC.error) return DC.apply(CC.error);
-           const oC = DC.apply(CC.message);
-           return Ea(Ea({}, oC), {}, {
-             stack: null !== (lC = this._buildLocationStack(CC)) && void 0 !== lC ? lC : oC.stack,
-             synthetic: !0
-           })
-         }
-         _hasUsableMessage(CC) {
-           return ul(CC.message) && CC.message.length > 0
- ... (13 more removed lines; see GitHub link above)
+         return new CF(HF)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1095-L1102` → after: `L237-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L237-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L237-L269) · [Before (L1095-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1095-L1102)

```diff
-       coerce(CC, DC) {
-         var lC;
-         const [oC, aC] = this.getInfos(CC);
-         return {
-           type: null != oC ? oC : "Error",
-           value: null != aC ? aC : CC,
-           stack: null === (lC = DC.syntheticException) || void 0 === lC ? void 0 : lC.stack,
-           synthetic: !0
+       static ArcThru3Points(FF, jF, pF) {
+         let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
+           oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         const tF = [],
+           KF = jF.subtract(FF),
+           zF = pF.subtract(jF),
+           qF = FF.subtract(pF),
+           gF = vF.q.Cross(KF, zF),
+           iF = gF.length();
+         if (iF < Math.pow(10, -8)) return new CF(tF);
+         const lF = KF.lengthSquared(),
+           sF = zF.lengthSquared(),
+           ZF = qF.lengthSquared(),
+           yF = gF.lengthSquared(),
+           JF = .5 * KF.length() * zF.length() * qF.length() / iF,
+ ... (17 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1256-L1296` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L274) · [Before (L1256-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1256-L1296)

```diff
-         this._entries = [], this._totalBytes = 0, this._config = cP(CC)
-       }
-       setConfig(CC) {
-         this._config = cP(CC), this._trimToMaxBytes()
-       }
-       add(CC) {
-         const DC = function(CC) {
-           let DC;
-           try {
-             DC = rl(CC)
-           } catch (CC) {
-             return
-           }
-           try {
-             const CC = JSON.parse(DC);
-             if (!xl(CC)) return;
- ... (25 more removed lines; see GitHub link above)
+         this._length = 0, this._points = FF, this._length = this._computeLength(FF)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1298-L1299` → after: `L276-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L276-L277) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1298-L1299)

```diff
-       getAttachable() {
-         return this._entries.map((CC => CC.step))
+       getPoints() {
+         return this._points
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1301-L1302` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L279-L280) · [Before (L1301-L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1301-L1302)

```diff
-       clear() {
-         this._entries = [], this._totalBytes = 0
+       length() {
+         return this._length
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1304-L1311` → after: `L282-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L282-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L282-L287) · [Before (L1304-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1304-L1311)

```diff
-       size() {
-         return this._entries.length
-       }
-       _trimToMaxBytes() {
-         for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
-           const CC = this._entries.shift();
-           CC && (this._totalBytes -= CC.bytes)
-         }
+       continue (FF) {
+         const jF = this._points[this._points.length - 1],
+           pF = this._points.slice(),
+           HF = FF.getPoints();
+         for (let oF = 1; oF < HF.length; oF++) pF.push(HF[oF].subtract(HF[0]).add(jF));
+         return new CF(pF)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1313-L1324` → after: `L289-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L289-L291) · [Before (L1313-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1313-L1324)

```diff
-     };
- 
-     function kP(CC, DC) {
-       if (!sl(CC) || 1 / 0 === CC || -1 / 0 === CC) return DC;
-       const lC = Math.floor(CC);
-       return 0 > lC ? DC : lC
-     }
-     const QP = CC => {
-       if ("string" != typeof CC) return CC;
-       try {
-         return JSON.parse(CC)
-       } catch (aC) {
+       _computeLength(FF) {
+         let jF = 0;
+         for (let pF = 1; pF < FF.length; pF++) jF += FF[pF].subtract(FF[pF - 1]).length();
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1554-L1556` → after: `L295-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L295-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L295-L306) · [Before (L1554-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1554-L1556)

```diff
- 
-     function vA(CC, DC) {
-       return CC.replace(qP, (lC => function(CC, DC) {
+   },
+   41087: (FF, jF, pF) => {
+     pF.d(jF, {
+       b: () => vF
+     });
+     var HF = pF(41093);
+     const oF = (FF, jF, pF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : pF && "object" === typeof FF ? {
+       ...FF
+     } : null : FF.clone(jF) : null;
+     class vF {
+       static DeepCopy(FF, jF, pF, vF) {
+         let WF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1558-L1573` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L308-L312) · [Before (L1558-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1558-L1573)

```diff
-           if (!CC.includes("://")) return [];
-           const DC = [...CC.matchAll(VP)].map((CC => CC.index)),
-             lC = [],
-             oC = {
-               query: !1,
-               fragment: !1,
-               fragmentQuery: !1
-             };
-           let aC = 0,
-             PC = !1,
-             AC = "";
-           for (let KC = 0; CC.length > KC && DC.length > aC; KC++) {
-             DC[aC] === KC && (KC > 0 && "=" !== AC && lC.push(KC), aC++);
-             const LC = CC[KC];
-             KA(LC, oC, AC) ? (AC = LC, PC = !0) : PC && "=&".includes(LC) && (AC = LC)
-           }
+           const jF = [];
+           do {
+             const pF = Object.getOwnPropertyNames(FF);
+             for (const FF of pF) - 1 === jF.indexOf(FF) && jF.push(FF)
+           } while (FF = Object.getPrototypeOf(FF));
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1859-L1861` → after: `L316-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L316-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L316-L331) · [Before (L1859-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1859-L1861)

```diff
-           let CC;
-           try {
-             CC = bC[lC]
+           if ("_" === zF[0] && (!vF || -1 === vF.indexOf(zF))) continue;
+           if (zF.endsWith("Observable")) continue;
+           if (pF && -1 !== pF.indexOf(zF)) continue;
+           const tF = FF[zF],
+             CF = typeof tF;
+           if ("function" !== CF) try {
+             if ("object" === CF)
+               if (tF instanceof Uint8Array) jF[zF] = Uint8Array.from(tF);
+               else if (tF instanceof Array) {
+               if (jF[zF] = [], tF.length > 0)
+                 if ("object" == typeof tF[0])
+                   for (let FF = 0; FF < tF.length; FF++) {
+                     const pF = oF(tF[FF], jF, WF); - 1 === jF[zF].indexOf(pF) && jF[zF].push(pF)
+                   } else jF[zF] = tF.slice(0)
+             } else jF[zF] = oF(tF, jF, WF);
+             else jF[zF] = tF
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1863` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L333) · [Before (L1863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1863)

```diff
-             CC = aa
+             HF.e.Warn(KF.message)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L1929-L2469` → after: `L338-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L338-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L338-L341) · [Before (L1929-L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L1929-L2469)

```diff
- 
-     function UA(CC, DC, lC, oC) {
-       const aC = Math.min(Math.max(0, DC - 1), 6),
-         PC = CC * Math.pow(2, aC);
-       return Math.round((void 0 === oC ? PC : Math.min(PC, Math.max(oC, CC))) * lC)
-     }
-     var TA = class {
-       constructor(CC, DC, lC, oC, aC) {
-         let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
-           AC = arguments.length > 6 ? arguments[6] : void 0;
-         var KC;
-         this._instance = CC, this._config = DC, this._logger = lC, this._getContext = oC, this._onReady = aC, this._waitForStoragePersist = PC, this._scopeName = AC, this._flushTimer = new sA((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance … [truncated]
-       }
-       clearQueue() {
-         this._queueGeneration++, this._instance.setPersistedProperty(Ll.LogsQueue, [])
-       }
- ... (525 more removed lines; see GitHub link above)
+   },
+   41093: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => HF
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2471-L2991` → after: `L343-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L343-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L343-L388) · [Before (L2471-L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L2471-L2991)

```diff
-     var pA = class CC {
-         constructor(CC) {
-           if (this.bytes = CC, 16 !== CC.length) throw new TypeError("not 128-bit length")
-         }
-         static fromFieldsV7(DC, lC, oC, aC) {
-           if (!Number.isInteger(DC) || !Number.isInteger(lC) || !Number.isInteger(oC) || !Number.isInteger(aC) || 0 > DC || 0 > lC || 0 > oC || 0 > aC || DC > 0xffffffffffff || lC > 4095 || oC > 1073741823 || aC > 4294967295) throw new RangeError("invalid field value");
-           const PC = new Uint8Array(16);
-           return PC[0] = DC / Math.pow(2, 40), PC[1] = DC / Math.pow(2, 32), PC[2] = DC / Math.pow(2, 24), PC[3] = DC / Math.pow(2, 16), PC[4] = DC / 256, PC[5] = DC, PC[6] = 112 | lC >>> 8, PC[7] = lC, PC[8] = 128 | oC >>> 24, PC[9] = oC >>> 16, PC[10] = oC >>> 8, PC[11] = oC, P … [truncated]
-         }
-         toString() {
-           let CC = "";
-           for (let DC = 0; this.bytes.length > DC; DC++) CC = CC + (this.bytes[DC] >>> 4).toString(16) + (15 & this.bytes[DC]).toString(16), 3 !== DC && 5 !== DC && 7 !== DC && 9 !== DC || (CC += "-");
-           if (36 !== CC.length) throw new Error("Invalid UUIDv7 was generated");
-           return CC
-         }
-         clone() {
- ... (505 more removed lines; see GitHub link above)
+     class HF {
+       static _CheckLimit(FF, jF) {
+         let pF = HF._LogLimitOutputs[FF];
+         return pF ? pF.current++ : (pF = {
+           limit: jF,
+           current: 1
+         }, HF._LogLimitOutputs[FF] = pF), pF.current <= pF.limit
+       }
+       static _GenerateLimitMessage(FF) {
+         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const pF = HF._LogLimitOutputs[FF];
+         if (!pF || !HF.MessageLimitReached) return;
+         const oF = this._Levels[jF];
+         pF.current === pF.limit && HF[oF.name](HF.MessageLimitReached.replace(/%LIMIT%/g, "" + pF.limit).replace(/%TYPE%/g, oF.name ?? ""))
+       }
+       static _AddLogEntry(FF) {
+ ... (30 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L2993-L12783` → after: `L390-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L390-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/290.js#L390-L408) · [Before (L2993-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/290.js#L2993-L12783)

```diff
-           if (NK(lC)) return pK(lC);
-         for (const lC of DC) {
-           try {
-             if ("pointer" !== (null == zD ? void 0 : zD.getComputedStyle(lC).getPropertyValue("cursor"))) break
-           } catch (CC) {
-             break
-           }
-           const DC = pK(lC);
-           if (DC.safeText || DC.ariaLabel) return DC
-         }
-         return pK(CC)
-       }(CC, KC)) || VK(KC, lC))
-     }
-     const oL = CC => !CC || UK(CC, "html") || !ZK(CC),
-       aL = (CC, DC) => {
-         if (!zD || oL(CC)) return {
- ... (9775 more removed lines; see GitHub link above)
+           if ((FF & pF) === pF) {
+             const FF = this._Levels[pF];
+             HF[FF.name] = HF._LogEnabled.bind(HF, pF)
+           }
+       }
+     }
+     HF.NoneLogLevel = 0, HF.MessageLogLevel = 1, HF.WarningLogLevel = 2, HF.ErrorLogLevel = 4, HF.AllLogLevel = 7, HF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", HF._LogCache = "", HF._LogLimitOutputs = {}, HF._Levels =  … [truncated]
+       color: "white",
+       logFunc: console.log,
+       name: "Log"
+     }, {
+       color: "orange",
+       logFunc: console.warn,
+       name: "Warn"
+     }, {}, {
+       color: "red",
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L12` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L17) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L12)

```diff
-   42337: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       playDocsSound: () => LC
-     });
-     var oC = lC(5990),
-       aC = lC(38480),
-       PC = lC(1321),
-       AC = lC(38488);
-     const KC = new Map;
+   41219: (FF, jF, pF) => {
+     var HF = {
+       "./cape_cow_cream.png": 29484,
+       "./cape_cow_normal.png": 29493,
+       "./cape_creator_level1.png": 29499,
+       "./cape_creator_level2.png": 29503,
+       "./cape_creator_level3.png": 29511,
+       "./cape_none.png": 29514,
+       "./cape_pig.png": 29517,
+       "./cape_sheep.png": 29524,
+       "./cape_super.png": 29531,
+       "./cape_super_inverted.png": 29535,
+       "./cape_youtuber.png": 29537
+     };
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L14-L39` → after: `L19-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L19-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/291.js#L19-L57) · [Before (L14-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/291.js#L14-L39)

```diff
-     function LC(CC, DC, lC, LC, vC) {
-       let bC, cC = 0;
-       if (DC) bC = new oC.Howl({
-         src: [`${PC.clientSideServerUrls.staticUrl}/sounds/music/${CC}.mp3`],
-         html5: !0,
-         volume: lC
-       });
-       else {
-         const DC = (0, aC.y)(CC);
-         cC = DC.ms / 1e3, bC = KC.get(CC), bC || (bC = new oC.Howl({
-           src: [...DC.src],
-           volume: 1
-         }), KC.set(CC, bC))
-       }
-       const hC = DC ? bC.play() : bC.play(AC.c);
-       bC.volume(lC, hC), LC > 0 && bC.seek(LC, hC);
- ... (10 more removed lines; see GitHub link above)
+     function oF(FF) {
+       var jF = vF(FF);
+       return pF(jF)
+     }
+ 
+     function vF(FF) {
+       if (!pF.o(HF, FF)) {
+         var jF = new Error("Cannot find module '" + FF + "'");
+         throw jF.code = "MODULE_NOT_FOUND", jF
+       }
+       return HF[FF]
+     }
+     oF.keys = function() {
+       return Object.keys(HF)
+     }, oF.resolve = vF, FF.exports = oF, oF.id = 41219
+   },
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L41-L42` → after: `L59-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L59-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/291.js#L59-L181) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/291.js#L41-L42)

```diff
-         iC = () => {
-           rC(!1)
+         half: [jF.width / 2, jF.height / 2, jF.depth / 2]
+       }
+     }
+     pF.d(jF, {
+       b: () => oF
+     })
+   },
+   41580: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => oF,
+       f: () => HF
+     });
+     const HF = 130,
+       oF = {
+         hat: {
+           hat_0_0: 141,
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L44-L45` → after: `L183-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L183-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/291.js#L183-L214) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/291.js#L44-L45)

```diff
-         XC = (DC, lC) => {
-           console.error(`Could not play docs sound ${CC}`, lC), rC(!0)
+         head: {
+           head_10_0: 139,
+           head_10_1: 139,
+           head_10_2: 139,
+           head_10_3: 139,
+           head_10_4: 139,
+           head_10_5: 139,
+           head_10_6: 139,
+           head_11_0: 156,
+           head_11_1: 156,
+           head_11_2: 156,
+           head_11_3: 156,
+           head_11_4: 156,
+           head_11_5: 156,
+           head_11_6: 156,
+           head_14_0: 141,
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L47-L48` → after: `L216-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L216-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/291.js#L216-L426) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/291.js#L47-L48)

```diff
-         RC = (lC, oC) => {
-           DC || KC.get(CC) !== bC || (KC.delete(CC), bC.unload()), XC(lC, oC)
+         back: {
+           back_11: 135
+         }
+       }
+   },
+   41542: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => vF,
+       d: () => zF,
+       f: () => KF,
+       i: () => WF
+     });
+     var HF = pF(192);
+     const oF = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
+       vF = "PetRoot";
+     let WF = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+ ... (195 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L50-L55` → after: `L428-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L428-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/291.js#L428-L648) · [Before (L50-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/291.js#L50-L55)

```diff
-       return bC.on("play", yC, hC), bC.once("end", iC, hC), bC.once("loaderror", RC), bC.once("playerror", XC, hC), {
-         pause: () => {
-           bC.pause(hC)
-         },
-         resume: () => {
-           bC.play(hC)
+         CF = (0, WF.b)(pF.choice, [tF]), FF.replaceWith(FF.cloneNode(!1))
+       } else "lite" === pF.requested ? (0, gF.setWebGpuFallbackReason)("load_failed") : "default" === pF.source && jF.webGpuDefaultOffReason ? (0, gF.setWebGpuFallbackReason)(jF.webGpuDefaultOffReason) : (0, gF.setWebGpuFallbackReason)("not_requested");
+       return (0, WF.n)({
+         ...pF,
+         choice: "webgl2",
+         fallbackReason: CF
+       }), zF.e.followGameGpu(null), {
+         lite: null
+       }
+     }
+ 
+     function hF() {
+       return Promise.all([pF.e(302), pF.e(303), pF.e(300), pF.e(310), pF.e(304), pF.e(309), pF.e(307), pF.e(299), pF.e(312), pF.e(322), pF.e(311), pF.e(305), pF.e(306), pF.e(289), pF.e(0)]).then((() => pF(54953)))
+     }
+     async function bF() {
+       return (await hF()).createSceneParticleSystem
+ ... (205 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L57-L60` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/291.js#L650-L651) · [Before (L57-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/291.js#L57-L60)

```diff
-         seek: CC => {
-           const DC = kC(),
-             lC = Math.max(CC, 0);
-           bC.seek(DC > 0 ? Math.min(lC, DC) : lC, hC)
+         bind(FF) {
+           for (let jF = 0; jF < this.skeleLen; jF++) FF.updateVector3(`skele${jF}`, qF.vq(this.skele, 3 * jF))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L62-L64` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/291.js#L653-L654) · [Before (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/291.js#L62-L64)

```diff
-         ZE: () => {
-           const CC = bC.seek(hC);
-           return "number" === typeof CC ? Math.max(0, CC) : 0
+         uniformsVersion() {
+           return this.bonesVersion
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L66-L68` → after: `L656-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L656-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/291.js#L656-L692) · [Before (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/291.js#L66-L68)

```diff
-         getDuration: kC,
-         setVolume: CC => {
-           bC.volume(CC, hC)
+         getCustomCode(FF, jF) {
+           return "vertex" !== FF ? null : {
+             CUSTOM_VERTEX_DEFINITIONS: KF(jF),
+             CUSTOM_VERTEX_UPDATE_POSITION: zF(jF, this.skeleLen),
+             CUSTOM_VERTEX_UPDATE_NORMAL: CF(jF)
+           }
+         }
+       };
+     (0, WF.o)(gF)
+   },
+   41103: (FF, jF, pF) => {
+     pF.d(jF, {
+       d: () => CF,
+       h: () => qF
+     });
+     var HF = pF(39521),
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L70-L71` → after: `L694-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L694-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/291.js#L694-L843) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/291.js#L70-L71)

```diff
-         stop: () => {
-           QC || (bC.stop(hC), rC(!1))
+         uniformsVersion: () => 0,
+         getCustomCode(FF, jF) {
+           if ("fragment" !== FF) return null;
+           const pF = (0, vF.E)(jF, `vec4 ${zF}(sampler2D s, vec2 uv, float bias)`, `fn ${zF}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
+             HF = (0, vF.E)(jF, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
+             oF = `${(0,vF.N)(jF,"vDiffuseUV")} + uvOffset`,
+             WF = (0, vF.E)(jF, `${zF}(diffuseSampler, ${oF}, ${(0,vF.Ab)(jF,tF)})`, `${zF}(diffuseSampler, diffuseSamplerSampler, ${oF}, ${(0,vF.Ab)(jF,tF)})`);
+           return {
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${pF} {\n\t\t\t\t\t${(0,vF.y)(jF,"vec4","texel",HF)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,vF … [truncated]
+             [(0, vF.z)(jF)]: `baseColor = ${WF};`
+           }
+         }
+       };
+     (0, WF.o)(qF)
+   },
+   41147: (FF, jF, pF) => {
+ ... (134 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L6)

```diff
-   42347: (CC, DC, lC) => {
-     lC.r(DC), lC.d(DC, {
-       default: () => GC
+   43657: (FF, jF, pF) => {
+     pF.d(jF, {
+       e: () => vF,
+       g: () => WF
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L8-L66` → after: `L9-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L9-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L9-L78) · [Before (L8-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L66)

```diff
-     lC(7655);
-     var oC = lC(81),
-       aC = lC(42352),
-       PC = lC(42639),
-       AC = lC(42747),
-       KC = lC(42788),
-       LC = lC(42810),
-       vC = lC(39266),
-       bC = lC(39136),
-       cC = lC(42937),
-       hC = lC(42983),
-       kC = (lC(43008), lC(1355)),
-       QC = lC(226),
-       rC = lC(1312),
-       yC = lC(22),
-       iC = lC(4038),
- ... (43 more removed lines; see GitHub link above)
+     var HF = pF(2233);
+     let oF = !1;
+ 
+     function vF() {
+       oF = !0
+     }
+ 
+     function WF() {
+       oF && (oF = !1, (0, HF.b)())
+     }
+   },
+   43496: (FF, jF, pF) => {
+     pF.d(jF, {
+       A: () => rF,
+       B: () => EF,
+       C: () => TF,
+ ... (54 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L69-L447` → after: `L81-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L81-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L81-L86) · [Before (L69-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L69-L447)

```diff
-       let {
-         heatmap: DC,
-         scale: lC,
-         fullyOpaqueFrom: dC,
-         bounds: tC,
-         fitBounds: FC,
-         schematic: JC,
-         controls: OC,
-         onStepTime: VC,
-         onShowAllTime: HC,
-         onTogglePlaying: WC,
-         getReadout: fC = null
-       } = CC;
-       const {
-         t: GC
-       } = (0, rC.E)(), {
- ... (363 more removed lines; see GitHub link above)
+       let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (FF !== OF) {
+         OF = FF;
+         for (const FF of [...XF]) FF(OF);
+         jF && eF()
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L451-L556` → after: `L90-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L90-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L90-L254) · [Before (L451-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L451-L556)

```diff
-       let {
-         heading: DC,
-         pitch: lC,
-         onViewFrom: aC,
-         onTurn: PC,
-         onFlip: AC
-       } = CC;
-       const {
-         t: KC
-       } = (0, rC.E)(), LC = (0, oC.useRef)(null), vC = CD({
-         heading: DC,
-         pitch: lC
-       }), bC = DD(DC), cC = vD(vC, bC), hC = VC + HC + 2, kC = OC.flatMap((CC => [1, -1].map((DC => {
-         const lC = KD(CC.direction, DC);
-         return {
-           ...CC,
- ... (90 more removed lines; see GitHub link above)
+       return XF.add(FF), () => {
+         XF.delete(FF)
+       }
+     }
+ 
+     function xF() {
+       (0, tF.j)(WF.u.Menu, (0, vF.o)() ? 0 : WF.u.Menu)
+     }
+ 
+     function fF() {
+       RF = !1, DF = 0, xF(), eF()
+     }
+ 
+     function aF(FF) {
+       return YF.add(FF), () => {
+         YF.delete(FF)
+ ... (149 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L562-L563` → after: `L259-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L259-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L259-L267) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L562-L563)

```diff
-         chunkGridOrigin: aC,
-         camera: PC
+         terrainOpaque: jF,
+         terrainTransparent: pF,
+         earthSky: HF,
+         skyMeshes: oF,
+         regular: vF,
+         thin: WF,
+         line: tF,
+         text: KF,
+         particles: zF
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L565-L593` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L269) · [Before (L565-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L565-L593)

```diff
-       if (null === aC) return;
-       const AC = [PC.position.x, PC.position.y, PC.position.z],
-         KC = [0, 2].map((CC => Math.floor((AC[CC] + aC[CC]) / QC.c.kc))),
-         LC = CC.chunkGridCentre;
-       if (null !== LC && LC.every(((CC, DC) => CC === KC[DC]))) return;
-       const cC = null === (DC = null === (lC = CC.chunkGrid) || void 0 === lC ? void 0 : lC.isVisible) || void 0 === DC || DC;
-       null === (oC = CC.chunkGrid) || void 0 === oC || oC.dispose();
-       const [kC, rC] = [0, 2].map(((CC, DC) => {
-         const lC = [];
-         for (let oC = KC[DC] - MC; oC <= KC[DC] + MC + 1; oC++) lC.push(oC * QC.c.kc - aC[CC]);
-         return lC
-       })), yC = -aC[1], iC = [];
-       for (const vC of rC) iC.push([new bC.tQ(kC[0], yC, vC), new bC.tQ(kC[kC.length - 1], yC, vC)]);
-       for (const vC of kC) iC.push([new bC.tQ(vC, yC, rC[0]), new bC.tQ(vC, yC, rC[rC.length - 1])]);
-       const XC = (0, hC.c)("Heatmap3DChunkGrid", {
-         lines: iC
- ... (13 more removed lines; see GitHub link above)
+       return jF + pF + HF + oF + vF + WF + tF + KF + zF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L597-L609` → after: `L324-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L324-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L324-L357) · [Before (L597-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L597-L609)

```diff
-       const {
-         camera: DC,
-         translucent: lC
-       } = CC, oC = [DC.position.x, DC.position.y, DC.position.z], aC = CC.translucentSortedFrom;
-       if (null !== aC && Math.hypot(oC[0] - aC[0], oC[1] - aC[1], oC[2] - aC[2]) < dC) return;
-       CC.translucentSortedFrom = oC;
-       const PC = new Float64Array(lC.count),
-         AC = new Uint32Array(lC.count);
-       for (let vC = 0; vC < lC.count; vC++) {
-         const CC = lC.hy[3 * vC] - oC[0],
-           DC = lC.hy[3 * vC + 1] - oC[1],
-           aC = lC.hy[3 * vC + 2] - oC[2];
-         PC[vC] = CC * CC + DC * DC + aC * aC, AC[vC] = vC
+       const jF = (0, vF.i)();
+       return null !== jF && +FF === jF.api.localId
+     }
+ 
+     function gF() {
+       CF || (CF = !0, (0, KF.m)(WF.k, (FF => {
+         var jF, pF;
+         const HF = (0, tF.f)(WF.k, FF);
+         if (!(0, tF.b)(HF)) return;
+         const oF = HF;
+         qF(oF.CF) && iF(oF.qF, {
+           icon: oF.iF,
+           level: oF.sF,
+           displayName: null !== (jF = oF.gF) && void 0 !== jF ? jF : null,
+           durationMs: null !== (pF = oF.lF) && void 0 !== pF ? pF : null
+         })
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L620-L624` → after: `L374-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L374-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L374-L417) · [Before (L620-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L620-L624)

```diff
-       const lC = (lC, oC, aC) => new bC.tQ(0 === lC ? CC[0] : DC[0], 0 === oC ? CC[1] : DC[1], 0 === aC ? CC[2] : DC[2]),
-         oC = [];
-       for (const aC of [0, 1])
-         for (const CC of [0, 1]) oC.push([lC(0, aC, CC), lC(1, aC, CC)], [lC(aC, 0, CC), lC(aC, 1, CC)], [lC(aC, CC, 0), lC(aC, CC, 1)]);
-       return oC
+       var pF;
+       return null === (pF = zF.get(FF)) || void 0 === pF ? void 0 : pF[jF]
+     }(0, WF.m)(HF.mc.NewOtherEntitySettings, (FF => {
+       FF.payloadKind === oF.oc.Msgpack && KF.some((jF => function(FF, jF) {
+         const pF = jF[0];
+         for (let HF = FF.indexOf(pF); - 1 !== HF && HF + jF.length <= FF.length; HF = FF.indexOf(pF, HF + 1)) {
+           let pF = 1;
+           for (; pF < jF.length && FF[HF + pF] === jF[pF];) pF++;
+           if (pF === jF.length) return !0
+         }
+         return !1
+       }(FF.payload, jF))) && function(FF) {
+         if (null === FF || "object" !== typeof FF || null === FF.settings || "object" !== typeof FF.settings) return;
+         const jF = String(FF.eId),
+           pF = FF.settings;
+         let HF = zF.get(jF);
+ ... (28 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L628` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L422) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L628)

```diff
-       return [Math.sin(CC.heading) * Math.cos(CC.pitch), -Math.sin(CC.pitch), Math.cos(CC.heading) * Math.cos(CC.pitch)]
+       return gF.add(FF)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L632-L652` → after: `L426-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L426-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L426-L465) · [Before (L632-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L632-L652)

```diff
-       return [Math.cos(CC), 0, -Math.sin(CC)]
-     }
- 
-     function lD(CC, DC, lC) {
-       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
-         heading: tC,
-         pitch: FC
-       };
-       const aC = [CC.max[0] - CC.min[0], CC.max[1] - CC.min[1], CC.max[2] - CC.min[2]],
-         PC = CD(oC),
-         AC = DD(oC.heading),
-         KC = vD(PC, AC),
-         LC = Math.tan(lC / 2),
-         vC = LC * DC;
-       let bC = 1;
-       for (const cC of [-aC[0] / 2, aC[0] / 2])
- ... (5 more removed lines; see GitHub link above)
+       gF.callEach(FF, "a roster listener")
+     }(0, KF.m)(WF.V, (FF => {
+       const jF = (0, tF.f)(WF.V, FF);
+       if (void 0 === jF) return;
+       const pF = jF.JF.some((FF => {
+           let {
+             RF: jF,
+             DF: pF
+           } = FF;
+           return null !== pF && zF.has(jF) && zF.getName(jF) !== pF
+         })),
+         {
+           added: HF,
+           removed: vF,
+           settingChanges: KF
+         } = zF.apply(jF),
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L654-L657` → after: `L467-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L467-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L467-L474) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L654-L657)

```diff
-       return {
-         position: AD([CC.min[0] + aC[0] / 2, CC.min[1] + aC[1] / 2, CC.min[2] + aC[2] / 2], KD(PC, -bC * JC)),
-         heading: oC.heading,
-         pitch: oC.pitch
+           of jF) CF[FF] = {
+           ...CF[FF],
+           [pF]: HF
+         };
+         lF({
+           kind: "cosmetics",
+           updates: jF
+         })
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L659` → after: `L476-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L476-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L476-L503) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L659)

```diff
-     }
+     })), (0, KF.e)((() => {
+       zF.clear(), CF = {}, oF.e.clear(), lF({
+         kind: "reset"
+       })
+     })), (0, KF.i)((() => {
+       zF.clear(), lF({
+         kind: "reset"
+       })
+     }))
+   },
+   43643: (FF, jF, pF) => {
+     pF.d(jF, {
+       c: () => mF,
+       d: () => ZF,
+       e: () => LF,
+       h: () => xF
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L661-L665` → after: `L505-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L505-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L505-L512) · [Before (L661-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L661-L665)

```diff
-     function oD(CC, DC, lC) {
-       const oC = PD(CC),
-         aC = PD(lC),
-         PC = AD(CC.position, KD(DC, -1)),
-         AC = [0, 1, 2].reduce(((CC, DC) => AD(CC, KD(aC[DC], LD(PC, oC[DC])))), [0, 0, 0]);
+     function lF(FF) {
+       let {
+         deadEId: jF,
+         killerEId: pF,
+         killerLifeformType: HF,
+         withItem: oF,
+         killstreak: vF
+       } = FF;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L667-L669` → after: `L514-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L514-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L514-L522) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L667-L669)

```diff
-         position: AD(DC, AC),
-         heading: lC.heading,
-         pitch: lC.pitch
+         killer: DF({
+           eId: pF,
+           lifeformType: HF
+         }),
+         victim: DF({
+           eId: jF
+         }),
+         withItem: oF,
+         killstreak: vF
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L674` → after: `L527-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L527-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L527-L537) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L674)

```diff
-       return KD(AD(CC.min, CC.max), .5)
+       let {
+         killer: jF,
+         victim: pF,
+         withItem: HF
+       } = FF;
+       return {
+         killer: DF(jF),
+         victim: DF(pF),
+         withItem: HF,
+         killstreak: 0
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L678-L680` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L541) · [Before (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L678-L680)

```diff
-       const DC = CD(CC),
-         lC = DD(CC.heading);
-       return [DC, lC, vD(DC, lC)]
+       YF && QF((() => "killed" === FF.kind ? lF(FF.body) : sF(FF.body)))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L684` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L547-L548) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L684)

```diff
-       return [CC[0] + DC[0], CC[1] + DC[1], CC[2] + DC[2]]
+       var pF;
+       return qF.d.has(FF) ? null === (pF = qF.d.getSettings(FF)) || void 0 === pF ? void 0 : pF[jF] : (0, CF.d)(FF, jF)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L687-L688` → after: `L551-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L551-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L551-L588) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L687-L688)

```diff
-     function KD(CC, DC) {
-       return [CC[0] * DC, CC[1] * DC, CC[2] * DC]
+     function DF(FF) {
+       var jF, pF, WF, tF, CF;
+       let {
+         eId: gF,
+         name: iF,
+         colour: lF,
+         lifeformType: sF
+       } = FF;
+       if (void 0 === gF || null === gF || "" === gF) {
+         const FF = iF || null;
+         return {
+           id: null,
+           shownName: FF,
+           lifeformType: null === FF && null !== sF && void 0 !== sF ? sF : null,
+           colour: lF || null,
+           local: !1,
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L691-L692` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L596-L597) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L691-L692)

```diff
-     function LD(CC, DC) {
-       return CC[0] * DC[0] + CC[1] * DC[1] + CC[2] * DC[2]
+     function QF(FF) {
+       null === OF ? (bF.length === hF && bF.shift(), bF.push(FF)) : OF(FF())
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L695-L696` → after: `L600-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L600-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/292.js#L600-L710) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/292.js#L695-L696)

```diff
-     function vD(CC, DC) {
-       return [CC[1] * DC[2] - CC[2] * DC[1], CC[2] * DC[0] - CC[0] * DC[2], CC[0] * DC[1] - CC[1] * DC[0]]
+     function mF() {
+       XF || (XF = !0, (0, iF.m)(WF.mc.PlayerKilled, (FF => {
+         const jF = (0, gF.i)(FF);
+         (0, gF.b)(jF) && QF((() => lF(jF)))
+       })), (0, iF.m)(WF.mc.CustomKillfeed, (FF => {
+         const jF = (0, gF.i)(FF);
+         (0, gF.b)(jF) && (0, gF.b)(jF.killer) && (0, gF.b)(jF.victim) && QF((() => sF(jF)))
+       })), (0, iF.e)((() => {
+         bF = []
+       })))
+     }
+     const IF = Object.freeze([0, 0, 0]),
+       MF = [0, 0, 0],
+       TF = [0, 0, 0],
+       LF = {
+         kill: {
+ ... (95 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (u1vbvt.471173eb → pvr3rl.a3e107be)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L4)

```diff
-   42756: (CC, DC, lC) => {
+   41695: (FF, jF, pF) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L6-L7)

```diff
-       d: () => yC,
-       g: () => RC
+       c: () => oF
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L9-L614` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L8) · [Before (L9-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L9-L614)

```diff
-     var oC = lC(42530),
-       aC = lC(42534),
-       PC = lC(42669),
-       AC = lC(39174),
-       KC = lC(39144),
-       LC = lC(42763),
-       vC = lC(40814),
-       bC = lC(39182),
-       cC = lC(42405),
-       hC = lC(40182),
-       kC = lC(39847),
-       QC = lC(42484),
-       rC = lC(42557);
-     let yC = (() => {
-       var CC;
-       let DC, lC, bC, yC, iC, XC, RC, EC, xC, nC, wC, uC, jC, SC, BC, sC, ZC, UC, TC = LC.c,
- ... (590 more removed lines; see GitHub link above)
+     const HF = 1e3;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L617-L639` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L11-L12) · [Before (L617-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L617-L639)

```diff
-       const lC = CC.type,
-         oC = yC.GetConstructorFromName(lC, CC.name, DC, CC.interaxial_distance, CC.isStereoscopicSideBySide),
-         aC = rC.e.Parse(oC, CC, DC);
-       if (void 0 !== CC.parentId && (aC._waitingParentId = CC.parentId), void 0 !== CC.parentInstanceIndex && (aC._waitingParentInstanceIndex = CC.parentInstanceIndex), aC.inputs && (aC.inputs.parse(CC), aC._setupInputs()), CC.upVector && (aC.upVector = KC.k.FromArray(CC.upVector … [truncated]
-         const DC = CC.interaxial_distance ? {
-           interaxialDistance: CC.interaxial_distance
-         } : {};
-         aC.setCameraRigMode(CC.cameraRigMode, DC)
-       }
-       if (CC.animations) {
-         for (let DC = 0; DC < CC.animations.length; DC++) {
-           const lC = CC.animations[DC],
-             oC = (0, bC.e)("BABYLON.Animation");
-           oC && aC.animations.push(oC.Parse(lC))
-         }
-         LC.c.ParseAnimationRanges(aC, CC, DC)
- ... (7 more removed lines; see GitHub link above)
+       const pF = performance.now() + FF;
+       return 0 !== jF && Math.abs(pF - jF) < HF ? jF : pF
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L642` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L15) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L642)

```diff
-   42774: (CC, DC, lC) => {
+   41691: (FF, jF, pF) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L644` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L17-L18) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L644)

```diff
-       d: () => aC
+       e: () => vF,
+       i: () => WF
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L646` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L20-L21) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L646)

```diff
-     var oC = lC(39144);
+     var HF = pF(23),
+       oF = pF(1607);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L648-L674` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L23-L24) · [Before (L648-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L648-L674)

```diff
-       constructor(CC, DC, lC) {
-         this._cameraPosition = DC, this._behavior = lC, this.activeInput = !1, this.speed = 1, this.P_ = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const CC = this._scene.eQ().getDeltaTime(),
-           DC = this._getEffectiveDeltaMs(CC);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.pCC(0), this.rotationDeltaCurrentFrame.pCC(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.ZDC(this._calculateCurrentVelocity(this._p … [truncated]
-       }
-       resetRotationVelocity() {
-         this._rotationVelocity.pCC(0), this.rotationAccumulatedPixels.pCC(0)
-       }
-       resetPanVelocity() {
-         this._panVelocity.pCC(0), this.panAccumulatedPixels.pCC(0)
-       }
- ... (11 more removed lines; see GitHub link above)
+       constructor(FF, jF) {
+         this.sliceEvent = FF, this.slices = jF, this.seq = 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L676-L679` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L26-L27) · [Before (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L676-L679)

```diff
-       getFrameIndependentInputScale(CC) {
-         const DC = 1 - CC;
-         if (DC <= 0) return 1;
-         return (1 - this.getFrameIndependentDecay(CC)) / DC
+       get(FF) {
+         return this.slices[FF]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L681-L682` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L29-L30) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L681-L682)

```diff
-       _getEffectiveDeltaMs(CC) {
-         return CC > 0 ? CC : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+       set(FF, jF) {
+         this.slices[FF] = jF, HF.l.Hq(this.sliceEvent(FF), jF, !0)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L684-L694` → after: `L32-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L32-L37) · [Before (L684-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L684-L694)

```diff
-       _calculateCurrentVelocity(CC, DC, lC) {
-         let oC = CC;
-         const aC = this._scene.eQ().getDeltaTime(),
-           PC = this._getEffectiveDeltaMs(aC);
-         if (0 === PC) return oC;
-         const AC = this.getFrameIndependentDecay(lC);
-         if (oC *= AC, 0 !== DC || this.activeInput) {
-           const CC = 1 - lC;
-           oC += DC / PC * (CC > 0 ? (1 - AC) / CC : 1)
-         } else Math.abs(oC) < 1e-6 && (oC = 0);
-         return oC
+       entry(FF) {
+         return {
+           seq: ++this.seq,
+           at: performance.now(),
+           wire: FF
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L698-L700` → after: `L45-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L45-L47) · [Before (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L698-L700)

```diff
-   42778: (CC, DC, lC) => {
-     lC.d(DC, {
-       e: () => oC
+   42117: (FF, jF, pF) => {
+     pF.r(jF), pF.d(jF, {
+       default: () => ej
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L702-L745` → after: `L49-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L49-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L49-L76) · [Before (L702-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L702-L745)

```diff
-     class oC {
-       constructor(CC, DC) {
-         this.inputMap = [], this.handlers = CC, this._createDefaultEntries = DC, this.resetInputMap()
-       }
-       resolveInteraction(CC, DC) {
-         for (const lC of this.inputMap)
-           if (lC.source === CC && this._entryMatches(lC, DC)) return lC;
-         return null
-       }
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
-       }
-       getEntry(CC, DC, lC) {
-         const oC = this.inputMap;
-         for (let aC = 0; aC < oC.length; aC++) {
-           const PC = oC[aC];
- ... (28 more removed lines; see GitHub link above)
+     var HF = pF(51);
+     const oF = "shootingLobby",
+       vF = {
+         Red: "#fc6464",
+         Blue: "#4f94f1"
+       };
+     var WF = pF(3581),
+       tF = pF(41943),
+       KF = pF(41939),
+       zF = pF(41681),
+       CF = pF(1233),
+       qF = pF.n(CF),
+       gF = pF(1550),
+       iF = pF(39019),
+       lF = pF(1314),
+       sF = pF(41686),
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L747-L757` → after: `L78-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L78-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L78-L216) · [Before (L747-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L747-L757)

```diff
-       _entryCoversAllConditionsOf(CC, DC) {
-         if (!DC) return !0;
-         const lC = CC;
-         for (const oC of Object.keys(DC)) {
-           const CC = DC[oC];
-           if (void 0 !== CC)
-             if ("modifiers" === oC) {
-               const DC = lC.modifiers ?? {};
-               for (const lC of Object.keys(CC))
-                 if (void 0 !== CC[lC] && void 0 === DC[lC]) return !1
-             } else if (void 0 === lC[oC]) return !1
+     }
+     const hF = {
+         Red: `${JF}teamRed`,
+         Blue: `${JF}teamBlue`
+       },
+       bF = {
+         diamonds: `${JF}mutation_diamonds`,
+         explosives: `${JF}mutation_explosives`,
+         gungame: `${JF}mutation_gungame`
+       };
+ 
+     function OF(FF) {
+       return Object.hasOwn(vF, FF)
+     }
+     const YF = {
+       normal: "streak",
+ ... (123 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L759` → after: `L218-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L218-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L218-L246) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L759)

```diff
-         return !0
+       })
+     }
+     var xF = pF(41695);
+ 
+     function fF(FF) {
+       return `shooting:${FF}`
+     }
+     class aF extends QF.e {
+       constructor() {
+         super(fF, {
+           hud: {
+             wire: null,
+             endsAt: 0,
+             spawnProtectionEndsAt: 0
+           },
+           lobby: {
+ ... (13 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L761-L766` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L248-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L248-L273) · [Before (L761-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L761-L766)

```diff
-       setInteractions(CC, DC, lC) {
-         let oC = 0;
-         const aC = this.inputMap;
-         for (let PC = 0; PC < aC.length; PC++) {
-           const AC = aC[PC];
-           AC.source === CC && this._entryMatches(AC, DC) && (AC.interaction = lC, oC++)
+       Qq(FF, jF) {
+         switch (FF) {
+           case "shootingHud":
+             return this.receiveHud(jF), !0;
+           case oF: {
+             const FF = jF;
+             return this.set("lobby", {
+               wire: FF,
+               startsAt: "lobby" === FF[0] ? (0, xF.c)(FF[2], this.get("lobby").startsAt) : 0
+             }), !0
+           }
+           case "shootingRoundEnd": {
+             const FF = jF;
+             return this.set("roundEnd", {
+               wire: FF,
+               lobbyAt: "roundEnd" === FF[0] ? performance.now() + FF[17] : 0
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L770-L780` → after: `L276-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L276-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L276-L284) · [Before (L770-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L770-L780)

```diff
-       _entryMatches(CC, DC) {
-         switch (CC.source) {
-           case "pointer":
-             return (void 0 === CC.button || CC.button === DC?.button) && this._matchModifiers(CC.modifiers, DC?.modifiers);
-           case "wheel":
-             return this._matchModifiers(CC.modifiers, DC?.modifiers);
-           case "touch":
-             return void 0 === CC.touchCount || CC.touchCount === DC?.touchCount;
-           case "keyboard":
-             return (void 0 === CC.key || (Array.isArray(CC.key) ? -1 !== CC.key.indexOf(DC?.key ?? -1) : CC.key === DC?.key)) && this._matchModifiers(CC.modifiers, DC?.modifiers)
-         }
+       receiveHud(FF) {
+         var jF;
+         const pF = this.get("hud"),
+           HF = (null === (jF = pF.wire) || void 0 === jF ? void 0 : jF[1]) === FF[1];
+         pF.wire && !HF && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
+           wire: FF,
+           endsAt: (0, xF.c)(FF[4], HF ? pF.endsAt : 0),
+           spawnProtectionEndsAt: 0 === FF[13] ? 0 : (0, xF.c)(FF[13], pF.spawnProtectionEndsAt)
+         })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L782-L796` → after: `L286-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L286-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L286-L295) · [Before (L782-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L782-L796)

```diff
-       _entryConditionsMatch(CC, DC) {
-         if (!DC) return !0;
-         switch (CC.source) {
-           case "pointer":
-             return (!("button" in DC) || CC.button === DC.button) && (!("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers));
-           case "wheel":
-             return !("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers);
-           case "touch":
-             return !("touchCount" in DC) || CC.touchCount === DC.touchCount;
-           case "keyboard":
-             if ("key" in DC) {
-               if (void 0 === CC.key) return void 0 === DC.key;
-               if (void 0 === DC.key || (Array.isArray(CC.key) ? -1 === CC.key.indexOf(DC.key) : CC.key !== DC.key)) return !1
-             }
-             return !("modifiers" in DC) || this._entryModifiersMatch(CC.modifiers, DC.modifiers)
+       receiveEvent(FF) {
+         switch (FF[0]) {
+           case "kill":
+             this.set("kill", this.entry(FF));
+             break;
+           case "tier":
+             this.set("tier", this.entry(FF));
+             break;
+           case "death":
+             this.set("death", this.entry(FF))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L811-L830` → after: `L299-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L299-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L299-L547) · [Before (L811-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L811-L830)

```diff
-   },
-   42752: (CC, DC, lC) => {
-     lC.d(DC, {
-       d: () => iC,
-       f: () => rC
-     });
-     var oC = lC(42530),
-       aC = lC(42534),
-       PC = lC(42756),
-       AC = lC(39144),
-       KC = lC(39147),
-       LC = lC(42772),
-       vC = lC(42763),
-       bC = lC(42774),
-       cC = lC(42778);
-     class hC extends bC.d {
- ... (4 more removed lines; see GitHub link above)
+     var VF = pF(41703),
+       EF = pF(41706),
+       dF = pF(41709);
+ 
+     function nF(FF) {
+       var jF;
+       let {
+         store: pF,
+         votes: HF,
+         variation: oF
+       } = FF;
+       const {
+         t: vF
+       } = (0, lF.C)(), WF = (0, QF.i)(pF, "lobby");
+       if ("lobby" !== WF.wire[0]) return null;
+       const tF = WF.wire;
+ ... (233 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L832-L833` → after: `L549-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L549-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L549-L606) · [Before (L832-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L832-L833)

```diff
-           rotate: (CC, DC) => {
-             this.rotationAccumulatedPixels.x += CC, this.rotationAccumulatedPixels.y += DC
+           children: [(0, mF.jsx)("span", {
+             className: "CubeWarfareYouTag",
+             children: pF("shootingOverlays:you")
+           }), (0, mF.jsxs)("div", {
+             className: "CubeWarfareSideText",
+             children: [(0, mF.jsx)("div", {
+               className: "CubeWarfareSideName",
+               children: (0, mF.jsx)("span", {
+                 className: "CubeWarfareSideLabel",
+                 children: pF("cubeWarfareHud:rank", {
+                   rank: FF.myRank
+                 })
+               })
+             }), (0, mF.jsx)("div", {
+               className: "CubeWarfareSideScore SmallTextBold",
+               children: FF.myScore
+ ... (42 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L835-L854` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L608-L609) · [Before (L835-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L835-L854)

```diff
-         }, (() => this._createDefaultInputMap()))
-       }
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
-           source: "keyboard",
-           interaction: "translate"
-         }, {
-           source: "keyboard",
-           interaction: "rotate"
-         }, {
-           source: "touch",
-           interaction: "rotate"
-         }, {
- ... (4 more removed lines; see GitHub link above)
+         })
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L856-L1064` → after: `L611-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L611-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L611-L778) · [Before (L856-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L856-L1064)

```diff
-     const kC = AC.d.Zero(),
-       QC = AC.e.Identity();
-     let rC = (() => {
-         var CC;
-         let DC, lC, vC, bC, cC = PC.d,
-           rC = [],
-           yC = [],
-           iC = [],
-           XC = [],
-           RC = [],
-           EC = [],
-           xC = [],
-           nC = [];
-         return CC = class extends cC {
-           get inertia() {
-             return this._targetInertia
- ... (193 more removed lines; see GitHub link above)
+     var NF = pF(38984);
+     const Fj = (0, HF.memo)((function(FF) {
+       let {
+         wire: jF
+       } = FF;
+       const {
+         isTouchScreen: pF
+       } = (0, AF.p)(["isTouchScreen"]);
+       return pF ? (0, mF.jsx)("div", {
+         className: "CubeWarfarePerkColumnTouch",
+         children: (0, mF.jsx)(jj, {
+           wire: jF,
+           touch: !0
+         })
+       }) : (0, mF.jsx)(NF.h, {
+         placement: "bottomLeft",
+ ... (152 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1066-L1068` → after: `L780-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L780-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L780-L794) · [Before (L1066-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1066-L1068)

```diff
-         })(), CC._RigCamTransformMatrix = new AC.d, CC._TargetTransformMatrix = new AC.d, CC._TargetFocalPoint = new AC.k, CC
-       })(),
-       yC = !1;
+         }), (0, mF.jsxs)("div", {
+           children: [(0, mF.jsx)("div", {
+             className: "CubeWarfareTierTitle",
+             children: oF("cubeWarfareHud:tierReached", {
+               tier: jF
+             })
+           }), (0, mF.jsx)("div", {
+             className: "CubeWarfareTierPerk SmallTextBold",
+             children: pF ? oF("cubeWarfareHud:perkActive", {
+               perk: pF
+             }) : oF("cubeWarfareHud:noPerk")
+           })]
+         })]
+       })
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1070-L1071` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L796-L797) · [Before (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1070-L1071)

```diff
-     function iC() {
-       yC || (yC = !0, vC.c.AddNodeConstructor("TargetCamera", ((CC, DC) => () => new rC(CC, AC.k.Zero(), DC))))
+     function Kj(FF, jF) {
+       return (0, pj.e)(FF ? FF.at + jF : 0), FF && performance.now() - FF.at < jF ? FF : null
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1073-L1079` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L799) · [Before (L1073-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1073-L1079)

```diff
-   },
-   42475: (CC, DC, lC) => {
-     lC.d(DC, {
-       c: () => PC
-     });
-     var oC = lC(42421);
-     let aC = !1;
+     var zj = pF(3549);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1082-L1095` → after: `L802-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L802-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L802-L818) · [Before (L1082-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1082-L1095)

```diff
-       aC || (aC = !0, oC.c.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, oC.c.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, oC.c.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, oC.c.prototype.getAspectRatio = function(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const lC = CC.viewport;
-         return this.getRenderWidth(DC) * lC.width / (this.getRenderHeight(DC) * lC.height)
-       }, oC.c.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, oC.c.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
+       var FF, jF;
+       const pF = null === (FF = (0, zj.h)("currencyAmounts")) || void 0 === FF || null === (jF = FF.gold) || void 0 === jF ? void 0 : jF.amount,
+         [oF, vF] = (0, HF.useState)(0),
+         WF = (0, HF.useRef)(pF);
+       return (0, HF.useEffect)((() => {
+         void 0 !== pF && void 0 !== WF.current && pF > WF.current && vF((FF => FF + 1)), WF.current = pF
+       }), [pF]), void 0 === pF ? null : (0, mF.jsx)(NF.h, {
+         placement: "statBars",
+         children: (0, mF.jsxs)("div", {
+           className: qF()("CubeWarfareWallet SmallTextBold", {
+             Bump: oF > 0
+           }),
+           children: [(0, mF.jsx)(gF.e, {
+             name: "coins",
+             className: "CubeWarfareCoin"
+           }), pF]
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1123-L1139` → after: `L822-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L822-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L822-L932) · [Before (L1123-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1123-L1139)

```diff
-     function PC() {
-       aC || (aC = !0, oC.c.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, oC.c.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, oC.c.prototype.createRenderPassId = function(CC) {
-         const DC = ++oC.c._RenderPassIdCounter;
-         return this._renderPassNames[DC] = CC ?? "NONAME", DC
-       }, oC.c.prototype.releaseRenderPassId = function(CC) {
-         this._renderPassNames[CC] = void 0;
-         for (let DC = 0; DC < this.scenes.length; ++DC) {
-           const lC = this.scenes[DC];
-           for (let DC = 0; DC < lC.meshes.length; ++DC) {
-             const oC = lC.meshes[DC];
-             if (oC._releaseRenderPassId(CC), oC.PU)
-               for (let DC = 0; DC < oC.PU.length; ++DC) {
- ... (1 more removed lines; see GitHub link above)
+     function qj(FF) {
+       let {
+         endsAt: jF
+       } = FF;
+       return 0 === jF ? null : (0, mF.jsx)(ij, {
+         endsAt: jF
+       }, jF)
+     }
+ 
+     function gj(FF) {
+       let {
+         endsAt: jF
+       } = FF;
+       return (0, pj.e)(jF), jF <= performance.now() ? null : (0, mF.jsx)("div", {
+         className: "CubeWarfareProtectionEdge"
+       })
+ ... (95 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1141-L1143` → after: `L934-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L934-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L934-L947) · [Before (L1141-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1141-L1143)

```diff
-           }
-         }
-         this._onReleaseRenderPassObservable?.notifyObservers(CC)
+             }, WF.key)]
+           }), (0, mF.jsx)("span", {
+             className: "CubeWarfareAmmoGun",
+             children: (0, mF.jsx)(SF.c, {
+               itemName: jF.name,
+               amount: 0,
+               gunTransform: "none"
+             })
+           }), tF && null === WF && (0, mF.jsx)(sj.e, {
+             noaAction: "ReloadGun",
+             className: "CubeWarfareAmmoKey",
+             padHidesKey: !0
+           })]
+         })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1160-L1167` → after: `L951-L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L951-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L951-L977) · [Before (L1160-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1160-L1167)

```diff
-     function PC() {
-       aC || (aC = !0, oC.ThinEngine.prototype.setAlphaMode = function(CC) {
-         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[lC] === CC) {
-           if (!DC) {
-             const DC = 0 === CC;
-             this.depthCullingState.depthMask !== DC && (this.depthCullingState.depthMask = DC)
+     function Jj(FF) {
+       let {
+         store: jF
+       } = FF;
+       const pF = (0, QF.i)(jF, "hud"),
+         oF = (0, QF.i)(jF, "leaderboard"),
+         vF = (0, ZF.j)();
+       ! function(FF) {
+         (0, HF.useEffect)((() => {
+           const jF = (0, eF.s)({
+               headshot: (jF, pF) => {
+                 var HF;
+                 const oF = performance.now(),
+                   vF = FF.get("killfeed").findLast((FF => {
+                     let {
+                       at: HF,
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1169-L1172` → after: `L979-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L979-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L979-L999) · [Before (L1169-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1169-L1172)

```diff
-           return
-         }
-         const oC = 0 === CC;
-         this._alphaState.setAlphaBlend(!oC, lC), this._alphaState.setAlphaMode(CC, lC), DC || (this.depthCullingState.depthMask = oC), this._alphaMode[lC] = CC
+         }), [FF])
+       }(jF);
+       const WF = pF.wire;
+       if (!WF || "match" !== WF[1] || vF) return null;
+       const tF = !WF[7];
+       return (0, mF.jsxs)("div", {
+         className: "CubeWarfareHud",
+         children: [(0, mF.jsx)(cF, {
+           wire: WF,
+           endsAt: pF.endsAt,
+           leaderboard: oF
+         }), tF && (0, mF.jsxs)(mF.Fragment, {
+           children: [(0, mF.jsx)(Fj, {
+             wire: WF
+           }), (0, mF.jsx)(Rj, {
+             store: jF,
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1175-L1283` → after: `L1002-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1002-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1002-L1128) · [Before (L1175-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1175-L1283)

```diff
-   },
-   42504: (CC, DC, lC) => {
-     var oC = lC(42360),
-       aC = lC(40814),
-       PC = lC(42366),
-       AC = lC(42513),
-       KC = lC(42466);
-     class LC extends AC.c {
-       setDepthStencilTexture(CC) {
-         let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(CC, DC), !CC) return;
-         const lC = this._engine,
-           oC = this._context,
-           aC = CC._hardwareTexture;
-         if (aC && CC._autoMSAAManagement && this._MSAAFramebuffer) {
-           const DC = lC._currentFramebuffer;
- ... (93 more removed lines; see GitHub link above)
+ 
+     function Rj(FF) {
+       let {
+         store: jF,
+         protectionEndsAt: pF
+       } = FF;
+       const {
+         isTouchScreen: HF
+       } = (0, AF.p)(["isTouchScreen"]), oF = (0, UF.j)("aimingOverlay", "none"), vF = (0, mF.jsx)(qj, {
+         endsAt: pF
+       }), WF = (0, mF.jsx)(vj, {
+         store: jF
+       }), tF = (0, mF.jsx)(oj, {
+         store: jF
+       });
+       if (!HF) return (0, mF.jsxs)(lj.c, {
+ ... (111 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1286-L1322` → after: `L1131-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1131-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1131-L1143) · [Before (L1286-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1286-L1322)

```diff
-     let vC = !1;
-     vC || (vC = !0, PC.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(CC, DC, lC) {
-       const oC = new LC(CC, DC, lC, this, this._gl);
-       return this._renderTargetWrapperCache.push(oC), oC
-     }, PC.ThinEngine.prototype.createRenderTargetTexture = function(CC, DC) {
-       const lC = this._createHardwareRenderTargetWrapper(!1, !1, CC);
-       let oC, aC, PC = !0,
-         AC = !1,
-         KC = !1,
-         LC = 1;
-       void 0 !== DC && "object" === typeof DC && (PC = DC.generateDepthBuffer ?? !0, AC = !!DC.generateStencilBuffer, KC = !!DC.noColorAttachment, oC = DC.colorAttachment, LC = DC.samples ?? 1, aC = DC.label);
-       const vC = oC || (KC ? null : this._createInternalTexture(CC, DC, !0, 5)),
-         bC = CC.width || CC,
-         cC = CC.height || CC,
-         hC = this._currentFramebuffer,
-         kC = this._gl,
- ... (21 more removed lines; see GitHub link above)
+     var mj = pF(2259);
+     const Ij = [1, 0, 2],
+       Mj = [`${JF}place1`, `${JF}place2`, `${JF}place3`],
+       Tj = [`${JF}place1Short`, `${JF}place2Short`, `${JF}place3Short`],
+       Lj = {
+         streak: `${JF}reasonTimeUp_streak`,
+         diamonds: `${JF}reasonTimeUp_diamonds`,
+         kills: `${JF}reasonTimeUp_kills`
+       },
+       xj = {
+         streak: null,
+         diamonds: `${JF}reasonTarget_diamonds`,
+         kills: `${JF}reasonTarget_kills`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L1324-L1384` → after: `L1145-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9975dc796895a80a63c62774c865f350c7a434d4...build/preprod.bloxd.io/pvr3rl.a3e107be#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L1145-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/pvr3rl.a3e107be/bundles/preprod.bloxd.io/chunks/js/293.js#L1145-L1178) · [Before (L1324-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9975dc796895a80a63c62774c865f350c7a434d4/bundles/preprod.bloxd.io/chunks/js/293.js#L1324-L1384)

```diff
-       if (this._bindTextureDirectly(vC, bC, !0), this._setupDepthStencilTexture(bC, CC, 0 !== cC.comparisonFunction && cC.bilinearFiltering, cC.comparisonFunction, cC.samples), void 0 !== cC.depthTextureFormat) {
-         if (15 !== cC.depthTextureFormat && 16 !== cC.depthTextureFormat && 17 !== cC.depthTextureFormat && 13 !== cC.depthTextureFormat && 14 !== cC.depthTextureFormat && 18 !== cC.depthTextureFormat) return aC.c.Error(`Depth texture ${cC.depthTextureFormat} format is not suppor … [truncated]
-         bC.format = cC.depthTextureFormat
-       } else bC.format = cC.generateStencil ? 13 : 16;
-       const hC = (0, KC.e)(bC.format),
-         kC = this._getWebGLTextureTypeFromDepthTextureFormat(bC.format),
-         QC = hC ? PC.DEPTH_STENCIL : PC.DEPTH_COMPONENT,
-         rC = this._getInternalFormatFromDepthTextureFormat(bC.format, !0, hC);
-       return bC.is2DArray ? PC.texImage3D(vC, 0, rC, bC.width, bC.height, AC, 0, QC, kC, null) : bC.is3D ? PC.texImage3D(vC, 0, rC, bC.width, bC.height, LC, 0, QC, kC, null) : PC.texImage2D(vC, 0, rC, bC.width, bC.height, 0, QC, kC, null), this._bindTextureDirectly(vC, null), thi … [truncated]
-     }, PC.ThinEngine.prototype.updateRenderTargetTextureSampleCount = function(CC, DC) {
-       if (this.hr < 2 || !CC) return 1;
-       if (CC.samples === DC) return DC;
-       const lC = this._gl;
-       DC = Math.min(DC, this.getCaps().maxMSAASamples), CC._depthStencilBuffer && (lC.deleteRenderbuffer(CC._depthStencilBuffer), CC._depthStencilBuffer = null), CC._MSAAFramebuffer && (lC.deleteFramebuffer(CC._MSAAFramebuffer), CC._MSAAFramebuffer = null);
-       const oC = CC.texture?._hardwareTexture;
-       if (oC?.releaseMSAARenderBuffers(), CC.texture && DC > 1 && "function" === typeof lC.renderbufferStorageMultisample) {
- ... (45 more removed lines; see GitHub link above)
+ 
+     function fj(FF) {
+       let {
+         store: jF
+       } = FF;
+       const pF = (0, QF.i)(jF, "roundEnd"),
+         HF = (0, QF.i)(jF, "hud").wire,
+         oF = (0, mj.h)("localPlayerAlive"),
+         vF = (0, iF.h)(pF.lobbyAt),
+         WF = (0, ZF.j)();
+       return "roundEnd" !== pF.wire[0] || !HF || !oF || vF <= 0 || WF ? null : (0, mF.jsx)(aj, {
+         wire: pF.wire,
+         hud: HF,
+         lobbyAt: pF.lobbyAt,
+         secondsLeft: vF
+       }, pF.lobbyAt)
+ ... (18 more added lines; see GitHub link above)
```
