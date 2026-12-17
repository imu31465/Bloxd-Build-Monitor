# Changed — Bundle Modifications Report (Part 028 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `28 / 106` (**308** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 027](part-027.md) · [Part 029 →](part-029.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 18. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L430-L431` → after: `L285-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L285-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L285-L288) · [Before (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L430-L431)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       const WO = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+       function fO(OO) {
+         return new Set(OO.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((OO => "" === OO || WO.has(OO) ? [] : /^(?:minutes?|mins?)$/.test(OO) ? ["min"] : /^(?:seconds?|secs?)$/.test(OO) ? ["sec"] : [OO.length > 3 && OO … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L433-L436` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L290-L295) · [Before (L433-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L433-L436)

```diff
-       unloadOnceIdle() {
-         (0, EI.h)(this._howl, (() => {
-           this._unloaded = !0
-         }))
+ 
+       function NO(OO, DO) {
+         let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         const TO = fO(OO),
+           SO = fO(DO);
+         return TO.size >= 2 && TO.size >= MO * SO.size && [...TO].every((OO => SO.has(OO)))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L438-L439` → after: `L297-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L297-L300) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L438-L439)

```diff
-       setGlobalVolume(II) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", II), this._howl.volume(II)
+ 
+       function lO(OO) {
+         var DO, MO;
+         return void 0 === OO ? null : null !== (DO = null === (MO = /\bapi\.(\w+)/.exec(OO)) || void 0 === MO ? void 0 : MO[1]) && void 0 !== DO ? DO : null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L441-L466` → after: `L302-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L302-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L302-L372) · [Before (L441-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L441-L466)

```diff
-       _setPannerAttr(II) {
-         let {
-           id: JI,
-           coneInnerAngle: iI = 360,
-           coneOuterAngle: pI = 360,
-           coneOuterGain: rI = 0,
-           distanceModel: mI = "inverse",
-           maxDistance: EI = 1e3,
-           panningModel: gI = "HRTF",
-           refDistance: wI = eI.h,
-           rolloffFactor: MI = 1
-         } = II;
-         const uI = this.liveHowl();
-         if (null === uI) return;
-         uI.pannerAttr({
-           coneOuterAngle: pI
- ... (10 more removed lines; see GitHub link above)
+       const dO = .7,
+         qO = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+         hO = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+       function rO(OO, DO, MO, IO, QO) {
+         var LO, zO;
+         if (null === OO || null === DO || null === QO || void 0 === QO || OO.length > TO.x) return null;
+         const EO = (null !== (LO = QO.messages) && void 0 !== LO ? LO : []).filter((OO => !OO.text.includes("\u2026"))),
+           PO = cO(QO.constants),
+           xO = [];
+         for (const TO of OO.matchAll(/\bapi\.(\w+)\s*\(/g)) {
+           const DO = TO[1],
+             MO = Object.hasOwn(HO, DO) ? HO[DO] : void 0,
+             SO = void 0 === MO ? null : kO(OO, TO.index + TO[0].length),
+             IO = null === SO || void 0 === MO ? null : aO(SO[MO], PO);
+           null !== IO && xO.push({
+ ... (55 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L468` → after: `L374-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L374-L379) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L468)

```diff
-         uI.pannerAttr(xI, JI)
+         const eO = (null !== (zO = QO.calls) && void 0 !== zO ? zO : []).filter((OO => "giveItem" === OO.name && (0, SO.j)(OO.where) === KO && void 0 !== OO.strings[0]));
+         return hO.test(null !== MO && void 0 !== MO ? MO : "") && OO.split("\n").some((OO => /\bapi\.giveItem\s*\(/.test(OO) && null !== gO(OO, DO, QO, !0))) && eO.length > 0 ? {
+           kind: "gives",
+           where: KO,
+           items: [...new Set(eO.map((OO => OO.strings[0])))]
+         } : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L470-L476` → after: `L381-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L381-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L381-L393) · [Before (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L470-L476)

```diff
-     }
-     const FI = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new LI.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, PI.p.subscribe("appManagerUpdated|soundVolume", (II => {
-           const JI = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const iI of JI) iI.setGlobalVolume(II)
-         }))
+ 
+       function cO(OO) {
+         return new Map(OO.flatMap((OO => {
+           var DO;
+           let {
+             name: MO,
+             value: TO
+           } = OO;
+           const SO = null === (DO = /^(["'`])(.*)\1$/.exec(TO)) || void 0 === DO ? void 0 : DO[2];
+           return void 0 === SO ? [] : [
+             [MO, SO]
+           ]
+         })))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L478-L483` → after: `L395-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L395-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L395-L415) · [Before (L478-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L478-L483)

```diff
-       play(II, JI) {
-         var iI;
-         let mI, EI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (iI = (0, kI.h)()) || void 0 === iI ? void 0 : iI.rG,
-           gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : eI.e,
-           wI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : eI.h,
-           uI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+     },
+     9448: (OO, DO, MO) => {
+       MO.d(DO, {
+         c: () => SO,
+         g: () => TO,
+         j: () => HO,
+         k: () => IO,
+         l: () => uO
+       });
+       const TO = /\b(?:on[A-Z]\w*|tick)\b/g,
+         SO = /tick|loop|update/i;
+ 
+       function HO(OO) {
+         return OO.split(" > ")[0].trim()
+       }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L485-L518` → after: `L417-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L417-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L417-L460) · [Before (L485-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L485-L518)

```diff
-         (0, kI.h)() ? mI = !!Array.isArray(EI) || (0, MI.c)(EI) !== (null === (PI = (0, kI.h)()) || void 0 === PI ? void 0 : PI.rG): mI = !1;
-         const DI = (0, pI.l)(II),
-           XI = this.loadSound(mI ? this.spatialSounds : this.stereoSounds, II);
-         if (!mI) {
-           const II = XI.play(uI);
-           return II.setRelativeVolume(JI), II
-         }
-         const HI = (0, kI.h)(),
-           qI = Array.isArray(EI) ? EI : HI.nC.wZ(EI),
-           hI = HI.nC.wZ(HI.rG);
-         if (!qI || xI().sqrDist(qI, hI) > gI * gI) return nI;
-         let KI;
-         if (!uI) {
-           if (!this.spatialVoices.admit({
-               group: yI.has(DI) ? null : (0, LI.l)(II),
-               loudness: (0, LI.h)(JI, xI().Ru(qI, hI), wI),
- ... (18 more removed lines; see GitHub link above)
+         const MO = OO.trim(),
+           TO = null === (DO = /^\((.*)\)$/.exec(MO)) || void 0 === DO ? void 0 : DO[1];
+         if (void 0 === TO) return MO;
+         let SO = 0;
+         for (const HO of TO)
+           if (SO += "(" === HO ? 1 : ")" === HO ? -1 : 0, SO < 0) return MO;
+         return TO.trim()
+       }
+     },
+     9437: (OO, DO, MO) => {
+       MO.d(DO, {
+         e: () => AO,
+         i: () => RO
+       });
+       var TO = MO(9408),
+         SO = MO(7812);
+ ... (28 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L520-L522` → after: `L462-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L462-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L462-L480) · [Before (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L520-L522)

```diff
-         return KI = XI.play(uI), KI.setRelativeVolume(JI), KI.setPannerAttr({
-           refDistance: wI
-         }), KI.setPosition([qI[0], qI[1] + rI.g.ue * rI.g.playerEyeToHeightRatio, qI[2]]), !uI && (0, ZI.g)() && (0, ZI.e)(DI, II, qI[0] - hI[0], qI[2] - hI[2]), KI
+         const HO = (1 === MO ? OO.slice(DO, SO) : OO.slice(SO + 1, DO + 1)).trim();
+         return "" === HO || HO.includes("\u2026") || 0 !== TO ? null : HO
+       }
+       const EO = {
+           bigger: "bigger = lasts longer",
+           smaller: "smaller = ends sooner"
+         },
+         PO = {
+           bigger: "bigger = waits longer",
+           smaller: "smaller = waits less"
+         },
+         xO = {
+           bigger: "bigger = happens more often",
+           smaller: "smaller = happens less often"
+         },
+         XO = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L524-L527` → after: `L482-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L482-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L482-L491) · [Before (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L524-L527)

```diff
-       preload(II) {
-         const JI = (0, pI.q)(II) ? [II] : (0, pI.z)(II);
-         if (0 === JI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
-         for (const iI of JI) this.loadSound(this.stereoSounds, iI)
+ 
+       function wO(OO) {
+         const DO = pO(OO);
+         return /^(?:cost|price)$/.test(DO.at(-1)) ? {
+           bigger: "bigger = costs more",
+           smaller: "smaller = costs less"
+         } : /^(?:need|needed|required)$/.test(DO[0]) || /^(?:needed|required)$/.test(DO.at(-1)) ? {
+           bigger: "bigger = players need more",
+           smaller: "smaller = players need less"
+         } : null
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L529-L542` → after: `L493-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L493-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L493-L518) · [Before (L529-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L529-L542)

```diff
-       preloadAtIdle(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qI.c;
-         const iI = II.filter((II => !this.idlePreloads.has(II)));
-         for (const rI of iI) this.idlePreloads.add(rI);
-         const pI = this.idlePreloadGeneration;
-         (0, HI.e)(iI, {
-           ...JI,
-           lJ: () => pI !== this.idlePreloadGeneration,
-           fetchFile: II => {
-             this.idlePreloads.delete(II);
-             try {
-               return this.preload(II), Promise.resolve()
-             } catch (JI) {
-               return Promise.reject(JI)
+       const CO = /^[^;{}()]*\)\s*\{?\s*(?:continue\b|return(?=[ \t]*(?:[;}\n]|$)))/;
+       const ZO = /^(?:[\w$.]*\[1\]|(?:[\w$]+\.)*y)$/,
+         KO = /^(void|height|kill|death|dead|fall|floor|min|max|limit|lava|reset|respawn)$/;
+ 
+       function UO(OO, DO, MO) {
+         let TO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+           SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+           IO = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (DO.length > QO) return null;
+         if (TO) return {
+           hint: `a bigger ${OO} makes \`${DO}\` true later, so it lasts longer`,
+           ...EO
+         };
+         const uO = `a bigger ${OO} makes \`${DO}\` true ${MO?"more":"less"} often`,
+           kO = function(OO, DO, MO, TO) {
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L545-L553` → after: `L531-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L531-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L531-L534) · [Before (L545-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L545-L553)

```diff
-         })
-       }
-       loadSound(II, JI) {
-         const iI = II[JI];
-         if (iI) return iI;
-         const rI = this.makeSound(II, JI);
-         for (const EI of null !== (mI = (0, pI.u)(JI)) && void 0 !== mI ? mI : []) {
-           var mI;
-           II[EI] || this.makeSound(II, EI)
+         } : {
+           hint: `${uO}: ${kO.bigger}${kO.example}`,
+           bigger: kO.bigger,
+           smaller: kO.smaller
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L557-L560` → after: `L537-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L537-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L537-L569) · [Before (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L557-L560)

```diff
-       makeSound(II, JI) {
-         (0, qI.f)(JI);
-         const iI = new CI(JI, DI.d.get("soundVolume"));
-         return II[JI] = iI, iI
+ 
+       function sO(OO, DO) {
+         const MO = (0, TO.g)(OO);
+         if (function(OO, DO) {
+             const MO = new RegExp(`^\\s*${(0,TO.g)(OO)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+             return [...DO.matchAll(/\bsetTimeout\s*\(/g)].some((OO => {
+               const TO = function(OO, DO) {
+                 let MO = 0,
+                   TO = null,
+                   SO = -1;
+                 for (let HO = DO; HO < OO.length; HO++) {
+                   const DO = OO[HO];
+                   if (null !== TO) "\\" === DO ? HO++ : DO === TO && (TO = null);
+                   else if ('"' === DO || "'" === DO || "`" === DO) TO = DO;
+                   else if ("([{".includes(DO)) MO++;
+                   else if (")]}".includes(DO)) {
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L562-L563` → after: `L571-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L571-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L571-L597) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L562-L563)

```diff
-       freeSoundsAfterGame() {
-         (0, hI.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+ 
+       function AO(OO, DO) {
+         var MO;
+         return null !== (MO = function(OO, DO, MO) {
+           const HO = `${(0,TO.g)(OO)}(?![\\w$])`,
+             QO = OO => (0, SO.d)(OO, new RegExp(HO), SO.l).length > 0;
+           for (const TO of (0, SO.d)(DO, new RegExp(HO, "g"), SO.l)) {
+             const HO = DO.slice(0, TO.index),
+               EO = DO.slice(TO.index + OO.length),
+               PO = (0, SO.d)(HO, IO, (0, SO.k)("<>=!"))[0];
+             if (void 0 !== PO && kO.test(EO)) {
+               const TO = PO[1],
+                 SO = zO(DO, HO.length - PO[0].length - 1, -1);
+               if (null !== SO && !QO(SO)) {
+                 const DO = TO.startsWith(">") && gO(OO) && LO.test(SO);
+                 return UO(OO, `${SO} ${TO} ${OO}`, TO.startsWith("<"), DO, SO, MO, CO.test(EO))
+ ... (11 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L565-L567` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L599-L602) · [Before (L565-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L565-L567)

```diff
-       freeSounds() {
-         for (const II of [this.stereoSounds, this.spatialSounds])
-           for (const [JI, iI] of Object.entries(II)) !XI.b.has((0, pI.l)(JI)) && iI.loaded() && (iI.unloadOnceIdle(), delete II[JI])
+ 
+       function RO(OO, DO) {
+         var MO, TO;
+         return null !== (MO = null === (TO = AO(OO, DO, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === TO ? void 0 : TO.hint) && void 0 !== MO ? MO : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L569-L691` → after: `L604-L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L604-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/167.js#L604-L1193) · [Before (L569-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/167.js#L569-L691)

```diff
-     }
-   },
-   39151: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => mI
-     });
-     var pI = iI(139);
-     const rI = JSON.parse('{"cherry_ponytail":{"frameMs":142.85714285714286,"frames":11,"glow":false,"rows":16},"infernal_attachables":{"frameMs":50,"frames":12,"glow":true,"rows":16},"infernal_wings":{"frameMs":50,"frames":12,"glow":true,"rows":16},"rin_attachables":{"frameMs":5 … [truncated]
- 
-     function mI(II) {
-       return (0, pI.b)(rI, II)
-     }
-   },
-   42591: (II, JI, iI) => {
-     function pI(II, JI) {
-       var iI, pI, rI, mI, EI, gI, wI, MI;
- ... (107 more removed lines; see GitHub link above)
+     },
+     9432: (OO, DO, MO) => {
+         MO.d(DO, {
+           A: () => PO,
+           C: () => xO,
+           D: () => BO,
+           F: () => pO,
+           c: () => EO,
+           g: () => QO,
+           j: () => cO,
+           l: () => dO,
+           p: () => kO,
+           q: () => yO,
+           r: () => YO,
+           u: () => KO,
+           v: () => bO,
+ ... (574 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/168.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/168.js#L4)

```diff
-   42740: (II, JI, iI) => {
+   9430: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/168.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/168.js#L6-L7)

```diff
-       d: () => ZI,
-       h: () => hI
+       d: () => TO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L227-L244` → after: `L9-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/168.js#L9-L47) · [Before (L227-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/168.js#L227-L244)

```diff
-         emoteWheel: mI.g,
-         quickChatWheel: hI.e,
-         actionWheel: ZI.r
-       },
-       yI = Object.keys(KI),
-       cI = "dead",
-       nI = II => (0, PI.p)().includes(II),
-       CI = [{
-         isOpen: mI.i,
-         openButton: () => (0, gI.j)("emoteWheel"),
-         aim: II => {
-           rI.p.Mx("emoteWheelPadAim", II)
-         },
-         commit: II => {
-           rI.p.Mx("requestEmoteWheelPadCommit", II)
-         },
- ... (2 more removed lines; see GitHub link above)
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L276-L933` → after: `L50-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L50-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/168.js#L50-L178) · [Before (L276-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/168.js#L276-L933)

```diff
-       NI = II => (0, gI.K)(II.openButton()),
-       AI = (II, JI) => !(0, uI.C)(II.frame.values, JI);
-     var VI = iI(12),
-       bI = iI(2228),
-       WI = iI(6703),
-       GI = iI(12247),
-       jI = iI(11750),
-       oI = iI(1928),
-       fI = iI(2350),
-       sI = iI(12199),
-       tI = iI(12378),
-       SI = iI(2679),
-       TI = iI(12305),
-       dI = iI(12296),
-       aI = iI(12255);
-     class OI {
- ... (642 more removed lines; see GitHub link above)
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+       survivalOnboarding: null,
+ ... (113 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L936` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/168.js#L181) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/168.js#L936)

```diff
-   44191: (II, JI, iI) => {
+   9426: (OO, DO, MO) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1201` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/168.js#L184) · [Before (L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/168.js#L1201)

```diff
-       f: () => wI,
+       h: () => SO,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1203-L1204` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/168.js#L186-L188) · [Before (L1203-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/168.js#L1203-L1204)

```diff
-       k: () => MI,
-       o: () => pI,
+       j: () => HO,
+       m: () => aO,
+       q: () => TO,
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L2)

```diff
- export const ids = [169];
+ export const ids = [169, 278];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L4)

```diff
-   10003: (II, JI, iI) => {
+   42084: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L6)

```diff
-       e: () => EI,
+       d: () => xO,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L9-L11` → after: `L9-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L9-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L9-L90) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L9-L11)

```diff
-     var pI = iI(114);
-     const rI = "AW-16469618203",
-       mI = !(0, pI.isMobileApp)();
+     MO(38915);
+     var TO = MO(63),
+       SO = MO(1926),
+       HO = MO(2601),
+       IO = MO(2654),
+       uO = MO(13),
+       kO = MO(4238),
+       aO = MO(42088),
+       QO = MO(42095),
+       LO = MO(38897),
+       gO = MO(38906),
+       zO = MO(38926),
+       EO = MO(38917);
+     var PO = MO(1386);
+     const xO = (0, TO.memo)((function() {
+       var OO;
+ ... (66 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L14-L15` → after: `L93-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L93-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L93-L112) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L14-L15)

```diff
-       mI && window.gtag("config", rI)
-     }
+       return HO.gameBridge.lookup("cameraZoom", null)
+     }
+     const pO = [{
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }],
+       wO = {
+         current: null
+       },
+       CO = {
+         current: null
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L17-L20` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L114-L115) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L17-L20)

```diff
-     function gI() {
-       mI && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${rI}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+     function sO(OO) {
+       KO = OO, pO[0].current || wO.current || CO.current ? jO(AO()) : ZO = OO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L33` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L119) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L33)

```diff
-       return pI
+       return UO ? 0 : KO
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L37-L40` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L123) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L37-L40)

```diff
-       if (pI === II) return !1;
-       pI = II;
-       for (const JI of rI) JI();
-       return !0
+       return ((0, aO.f)(OO) - (0, aO.f)(0)) * window.innerHeight / 100
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L44-L68` → after: `L127-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L127-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L127-L132) · [Before (L44-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L44-L68)

```diff
-       rI.push(II)
-     }
-   },
-   42205: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => gI,
-       f: () => EI,
-       h: () => wI
-     });
-     var pI = iI(42210);
-     let rI = 0;
-     const mI = new Set;
- 
-     function EI(II) {
-       rI++;
-       const JI = (0, pI.f)(),
- ... (9 more removed lines; see GitHub link above)
+       var DO;
+       if (null === (DO = CO.current) || void 0 === DO || DO.call(CO, RO(OO)), pO[0].current) {
+         const DO = `${(0,aO.f)(OO)}vh`;
+         pO[0].current.style.transform = `translateX(calc(0px - ${DO}))`, pO[1].current.style.transform = `translateX(calc(0px + ${DO}))`, pO[2].current.style.transform = `translateY(calc(0px - ${DO}))`, pO[3].current.style.transform = `translateY(calc(0px + ${DO}))`
+       }
+       wO.current && (wO.current.style.filter = `blur(${Math.round(OO/10)}px)`)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L72-L75` → after: `L136-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L136-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L136-L171) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L72-L75)

```diff
-       return new Promise((JI => {
-         let iI = !1;
-         const pI = () => {
-             iI || (iI = !0, clearTimeout(EI), mI.delete(pI), setTimeout(JI, 0))
+       let {
+         custom: DO,
+         touch: MO,
+         watched: HO
+       } = OO;
+       const IO = (0, SO.g)("aimingOverlay", "none"),
+         uO = "1.2vh",
+         kO = "0.3vh";
+       (0, TO.useEffect)((() => {
+         ZO && !UO && jO(ZO)
+       }), []);
+       const aO = (0, TO.useRef)(null !== DO),
+         QO = (0, TO.useRef)(!1);
+       return (0, TO.useLayoutEffect)((() => {
+         var OO;
+         (UO = HO, DO) ? null === (OO = CO.current) || void 0 === OO || OO.call(CO, RO(AO())): (aO.current || HO || QO.current) && jO(AO());
+ ... (20 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L77-L79` → after: `L173-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L173-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L173-L217) · [Before (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L77-L79)

```diff
-           EI = setTimeout(pI, II);
-         0 !== rI ? mI.add(pI) : pI()
-       }))
+           children: [DO && (0, PO.jsx)(gO.e, {
+             settings: DO,
+             touch: MO,
+             spreadRef: CO
+           }), !DO && (0, PO.jsxs)(PO.Fragment, {
+             children: [(0, PO.jsx)("div", {
+               className: "GunCrosshair",
+               style: {
+                 width: uO,
+                 height: kO,
+                 top: "49.85vh",
+                 left: "calc(50vw - 0.6vh)"
+               },
+               ref: pO[0]
+             }), (0, PO.jsx)("div", {
+               className: "GunCrosshair",
+ ... (29 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L82-L91` → after: `L220-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L220-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L220-L222) · [Before (L82-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L82-L91)

```diff
-   42183: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => EI,
-       g: () => mI
-     });
-     const pI = 2;
- 
-     function rI(II) {
-       var JI;
-       return !0 !== (null === II || void 0 === II ? void 0 : II.saveData) && !/2g$/.test(null !== (JI = null === II || void 0 === II ? void 0 : II.effectiveType) && void 0 !== JI ? JI : "")
+   42088: (OO, DO, MO) => {
+     function TO(OO, DO, MO, TO) {
+       return !(MO && !OO.aimable) && (!DO || OO.gun && "head" !== TO)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L94-L95` → after: `L225-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L225-L226) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L94-L95)

```diff
-     function mI() {
-       return rI(navigator.connection)
+     function SO(OO) {
+       return Math.max(.1 * OO, 1)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L98-L101` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L229-L230) · [Before (L98-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L98-L101)

```diff
-     function EI(II) {
-       return function(II, JI, iI) {
-         return void 0 !== II && rI(II) && "cellular" !== II.type && (iI || void 0 !== JI && JI > 0 && JI <= pI)
-       }(navigator.connection, navigator.hardwareConcurrency, II)
+     function HO(OO, DO) {
+       return !OO && DO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L104-L111` → after: `L238-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L238-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L238-L241) · [Before (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L104-L111)

```diff
-   42177: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       loadCharacterCustomisationUI: () => jJ,
-       loadCharacterPreview: () => oJ,
-       loadGameAheadOfCode: () => GJ,
-       matchmakeAndPlay: () => SJ,
-       matchmakeForAhead: () => mJ,
-       setUpGame: () => fJ
+   42095: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => uO,
+       f: () => IO
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L113-L156` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L243) · [Before (L113-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L113-L156)

```diff
-     var pI = iI(1604),
-       rI = iI(765),
-       mI = iI(12),
-       EI = iI(7319),
-       gI = iI(42183),
-       wI = iI(1029),
-       MI = iI(6603),
-       uI = iI(5828),
-       xI = iI(5848),
-       kI = iI(5802),
-       eI = iI(5853);
-     var PI = iI(114),
-       DI = iI(32),
-       LI = iI(5850);
-     const XI = "shaderPackListingCheckedAt",
-       HI = 36e5;
- ... (28 more removed lines; see GitHub link above)
+     let TO = null;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L158-L166` → after: `L245-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L245-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L245-L252) · [Before (L158-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L158-L166)

```diff
-         timeout: {
-           ok: "retry_ok:timeout",
-           failed: "retry_failed:timeout",
-           unreadable: "retry_skipped_flag_unreadable:timeout"
-         },
-         network: {
-           ok: "retry_ok:network",
-           failed: "retry_failed:network",
-           unreadable: "retry_skipped_flag_unreadable:network"
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       HO = {
+         crosshairAccuracy: OO => {
+           const DO = SO.crosshairAccuracy.at(-1);
+           DO ? DO.hook(OO) : TO = OO
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L168-L171` → after: `L254-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L254-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L254-L256) · [Before (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L168-L171)

```diff
-         matchmake: {
-           ok: "retry_ok:matchmake",
-           failed: "retry_failed:matchmake",
-           unreadable: "retry_skipped_flag_unreadable:matchmake"
+         turnDamageIndicators: OO => {
+           var DO;
+           null === (DO = SO.turnDamageIndicators.at(-1)) || void 0 === DO || DO.hook(OO)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L173-L176` → after: `L258-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L258-L260) · [Before (L173-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L173-L176)

```diff
-         place_gone: {
-           ok: "retry_ok:place_gone",
-           failed: "retry_failed:place_gone",
-           unreadable: "retry_skipped_flag_unreadable:place_gone"
+         turnSoundCues: OO => {
+           var DO;
+           null === (DO = SO.turnSoundCues.at(-1)) || void 0 === DO || DO.hook(OO)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L178-L179` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L262) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L178-L179)

```diff
-       },
-       lI = new Set([...oI.e, "seat_timeout"]);
+       };
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L182-L240` → after: `L265-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L265-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L265-L275) · [Before (L182-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L182-L240)

```diff
-       if (!II.isError() || JI.direct || JI.review) return null;
-       const {
-         code: iI,
-         debugResult: pI
-       } = II.asError(), {
-         lJ: mI,
-         gameRefused: EI,
-         rematch: gI,
-         gameServerUnreachable: wI,
-         joinFailure: MI,
-         error: uI
-       } = pI;
-       return !0 === mI || !0 === EI || !0 === gI ? null : iI === rI.n.REQUEST_TO_MATCHMAKING ? (0, QI.f)(uI) && !JI.updateRejoin && !0 !== pI.serverWaitEnded ? "matchmake" : null : iI !== rI.n.CONNECT_TO_GAME_SERVER || void 0 === MI ? null : "refused" === MI.at ? MI.code === aI.e … [truncated]
-     }
-     const zI = {
-       readFlag: () => (0, RI.j)(OI.c, {
- ... (43 more removed lines; see GitHub link above)
+       const MO = {
+           hook: DO
+         },
+         IO = SO[OO];
+       if (IO.push(MO), "crosshairAccuracy" === OO && null !== TO) {
+         const OO = TO;
+         TO = null, HO.crosshairAccuracy(OO)
+       }
+       return () => {
+         const OO = IO.indexOf(MO); - 1 !== OO && IO.splice(OO, 1)
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L244-L247` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L279) · [Before (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L244-L247)

```diff
-       return pI.c.errorWithCode("Left the game while it loaded", rI.n.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         lJ: !0
-       })
+       return HO
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L249-L256` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L281-L284) · [Before (L249-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L249-L256)

```diff
- 
-     function iJ(II, JI, iI, pI, rI) {
-       const mI = pJ(II);
-       !(0, qI.G)(mI) && (0, tI.h)() && WI.e.getLobbyKnownPlayers(iI, JI, mI).then((II => {
-         !0 !== (null === pI || void 0 === pI ? void 0 : pI.aborted) && (0, tI.i)(II.knownPlayers, rI)
-       })).catch((II => {
-         console.warn("Couldn't read the lobby's friends and network players", II), !0 !== (null === pI || void 0 === pI ? void 0 : pI.aborted) && (0, tI.i)([], rI)
-       }))
+   },
+   12702: (OO, DO, MO) => {
+     function TO(OO, DO) {
+       return 0 === OO.length ? 0 : OO[Math.min(OO.length - 1, Math.floor(DO * OO.length))]
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L260-L311` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L288) · [Before (L260-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L260-L311)

```diff
-       return II instanceof hI.d ? II.getLobbyName() : II
-     }
-     setTimeout((() => {
-       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
-     }), 3e3);
-     const rJ = 1e4;
- 
-     function mJ(II, JI, iI, mI) {
-       let EI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         gI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EI,
-         wI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         MI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
-       (0, FI.l)();
-       const uI = performance.now();
-       return (0, TI.f)(async function(II, JI, iI, mI) {
-         let EI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (36 more removed lines; see GitHub link above)
+       return OO.toFixed(1)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L315-L318` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L302) · [Before (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L315-L318)

```diff
-       const JI = GI.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(II);
-       return JI.isError() ? pI.c.errorWithCode(JI.asError().message, rI.n.CONNECT_TO_GAME_SERVER, {
-         severity: "medium"
-       }) : pI.c.value(JI.getValue())
+       return OO === (0, TO.f)().pW ? (0, TO.f)().wW : OO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L320-L321` → after: `L304-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L304-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L304-L350) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L320-L321)

```diff
-     window.leaveGame = () => {
-       (0, bI.l)("/")
+   },
+   38521: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       soundManager: () => jO,
+       soundVolumes: () => sO
+     });
+     var TO = MO(13260),
+       SO = MO(861),
+       HO = MO(7799),
+       IO = MO(13258),
+       uO = MO(38528),
+       kO = MO(38587),
+       aO = MO(38531),
+       QO = MO(398),
+       LO = MO.n(QO),
+       gO = MO(3320),
+ ... (31 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L323-L464` → after: `L352-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L352-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L352-L358) · [Before (L323-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L323-L464)

```diff
-     var gJ = iI(2706),
-       wJ = iI(453),
-       MJ = iI(42223),
-       uJ = iI(2424),
-       xJ = iI(2228),
-       kJ = iI(2651),
-       eJ = iI(1432);
- 
-     function PJ() {
-       return !1 !== gJ.d.get("canCustomiseChar")
-     }
-     let DJ = !1;
-     var LJ = iI(7322),
-       XJ = iI(1612),
-       HJ = iI(976),
-       qJ = iI(42225),
- ... (126 more removed lines; see GitHub link above)
+     class RO {
+       constructor(OO, DO) {
+         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new kO.f, this._volumeMultiplier.setMultiplierType("globalVolume", DO), this._howl = (0, uO.countDecodesAs)(new HO.Howl({
+           src: [...(0, TO.x)(OO).src],
+           pool: 15
+         }), "sound"), this._howl.once("loaderror", (() => {
+           this._loadFailed = !0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L466-L604` → after: `L360-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L360-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L360-L423) · [Before (L466-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L466-L604)

```diff
-       }(), kI.shaderPackPage.prefetchHint() && (0, gI.g)() && (0, MI.g)((() => {
-         (0, EI.b)() || (0, uI.b)() || (0, eI.shaderPackPresetTestUndecided)() || (0, eI.shaderPackPresetTestLeftHere)() || (0, wI.b)() || ((0, xI.b)(!0), kI.shaderPackPage.loadAhead().finally((() => {
-           (0, xI.b)(!1)
-         })))
-       }));
-     const tJ = function(II) {
-       const JI = function(II) {
-         return async function(JI, iI, mI, EI, gI, wI, MI) {
-           let {
-             retrying: uI,
-             state: xI
-           } = JI;
-           const kI = uI ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
-           let eI, PI = performance.now();
-           wI.addEventListener("abort", (() => {
-             (0, tI.e)()
- ... (123 more removed lines; see GitHub link above)
+       }
+       play() {
+         let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const DO = this._howl.play(IO.e);
+         OO && this._howl.loop(!0, DO);
+         let MO = 1;
+         (0, IO.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), DO);
+         const TO = {
+           stop: () => {
+             var OO;
+             return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(DO), TO
+           },
+           fade: (OO, MO, SO) => {
+             var HO;
+             return null === (HO = this.liveHowl()) || void 0 === HO || HO.fade(OO, MO, SO, DO), TO
+           },
+ ... (48 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L624-L633` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L426) · [Before (L624-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L624-L633)

```diff
-         return BI((II => JI({
-           retrying: II,
-           state: wI
-         }, ...iI)), {
-           direct: !(0, qI.G)(mI),
-           quickPlay: (0, qI.G)(rI),
-           updateRejoin: gI,
-           review: (0, bI.j)(),
-           matchmadeAgain: () => wI.matchmadeAgain
-         }, EI)
+         return TO
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L635-L654` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L428-L429) · [Before (L635-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L635-L654)

```diff
-     }((async function(II, JI) {
-       let {
-         place: iI,
-         userContext: mI,
-         direct: EI,
-         matchedAt: gI,
-         rematch: wI
-       } = II;
-       const MI = EI ? 1 / 0 : gI;
-       let uI;
-       try {
-         uI = await (0, ZJ.loadWasmPlay)()
-       } catch (xI) {
-         return console.error("The wasm client did not load:", xI), (0, bI.s)({
-           websocketUrl: null
-         }), pI.c.errorWithCode(String(xI), rI.n.CONNECT_TO_GAME_SERVER, {
- ... (4 more removed lines; see GitHub link above)
+       liveHowl() {
+         return this._unloaded ? null : this._howl
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L656-L685` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L431-L432) · [Before (L656-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L656-L685)

```diff
-       return uI.playWasmGame({
-         userContext: mI,
-         place: iI,
-         matchedAt: MI,
-         rematch: wI
-       }, JI)
-     }));
- 
-     function SJ() {
-       return (0, ZJ.loadWasmPlay)().catch((() => {})), tJ(...arguments)
-     }
-   },
-   9660: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => uI,
-       i: () => eI
- ... (14 more removed lines; see GitHub link above)
+       loaded() {
+         return "loaded" === this._howl.state()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L687-L717` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L434-L437) · [Before (L687-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L687-L717)

```diff
-       const JI = await II.json().catch((() => null));
-       return "object" === typeof JI && null !== JI && Number.isFinite(JI.version) ? "ours" : "other"
-     }
-     const eI = new class {
-       constructor(II) {
-         this.deps = II, this.autoRetriesLeft = 1, this.aliasFailedAt = null
-       }
-       hostFor(II) {
-         return (0, pI.u)(II) && this.holdsAlias() ? (0, pI.i)(II) : II
-       }
-       async afterJoinFailed(II, JI) {
-         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         if (!this.deps.enabled) return null;
-         const rI = new URL(II).hostname;
-         return (0, pI.q)(rI) ? await this.afterAliasJoinFailed(rI, JI, iI) : void 0 !== JI.gameServerUnreachable && this.checksJoinsTo(rI) && this.settle(await this.check(rI)) ? "reroute" : null
-       }
- ... (15 more removed lines; see GitHub link above)
+       unloadOnceIdle() {
+         (0, IO.k)(this._howl, (() => {
+           this._unloaded = !0
+         }))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L719-L720` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L439-L440) · [Before (L719-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L719-L720)

```diff
-       afterAutoRetryJoined(II) {
-         this.deps.enabled && this.deps.qx("game_server_route", "cf_retry_joined", II)
+       setGlobalVolume(OO) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L722-L726` → after: `L442-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L442-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L442-L452) · [Before (L722-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L722-L726)

```diff
-       afterAutoRetryFailed(II) {
-         if (!this.deps.enabled) return;
-         if (null === II) return void this.deps.qx("game_server_route", "cf_retry_failed:matchmake", 0);
-         const {
-           joinFailure: JI
+       _setPannerAttr(OO) {
+         let {
+           id: DO,
+           coneInnerAngle: MO = 360,
+           coneOuterAngle: TO = 360,
+           coneOuterGain: SO = 0,
+           distanceModel: HO = "inverse",
+           maxDistance: IO = 1e3,
+           panningModel: uO = "HRTF",
+           refDistance: kO = zO.h,
+           rolloffFactor: aO = 1
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L728-L743` → after: `L454-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L454-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L454-L469) · [Before (L728-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L728-L743)

```diff
-         void 0 === JI ? this.deps.qx("game_server_route", "cf_retry_failed:other", 0) : "refused" === JI.at ? this.deps.qx("game_server_route", "cf_retry_failed:refused", JI.code) : this.deps.qx("game_server_route", `cf_retry_failed:${JI.at}`, JI.code)
-       }
-       afterMatchmade(II) {
-         if (!this.deps.enabled || null === this.aliasFailedAt) return;
-         const JI = (0, pI.q)(new URL(II).hostname);
-         this.deps.qx("game_server_route", JI ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
-       }
-       async checkStalledJoin(II, JI, iI) {
-         const pI = new URL(II).hostname;
-         if (!this.deps.enabled || !this.checksJoinsTo(pI) || !await this.deps.seatLegs.whenSlow(JI)) return null;
-         const rI = this.deps.seatLegs.answered,
-           mI = await this.check(pI);
-         return iI() ? this.settle(mI) ? "blocked" : "reported" : "blocked" !== mI.outcome || JI.aborted || this.deps.seatLegs.answered !== rI ? null : (this.settle(mI), "blocked")
-       }
-       afterAliasJoinLeft(II) {
-         this.deps.enabled && this.deps.qx("game_server_route", "cf_join_left", II)
+         const QO = this.liveHowl();
+         if (null === QO) return;
+         QO.pannerAttr({
+           coneOuterAngle: TO
+         }, DO);
+         const LO = {
+           coneInnerAngle: MO,
+           coneOuterAngle: TO,
+           coneOuterGain: SO,
+           distanceModel: HO,
+           maxDistance: IO,
+           panningModel: uO,
+           refDistance: kO,
+           rolloffFactor: aO
+         };
+         QO.pannerAttr(LO, DO)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L745-L754` → after: `L471-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L471-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L471-L476) · [Before (L745-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L745-L754)

```diff
-       afterJoined(II) {
-         if (!this.deps.enabled) return;
-         this.aliasFailedAt = null;
-         const JI = new URL(II).hostname,
-           iI = (0, pI.q)(JI);
-         if (iI) this.deps.qx("game_server_route", "cf_join", 0);
-         else if (!(0, pI.u)(JI) || this.deps.random() >= .01) return;
-         const rI = iI ? (0, pI.m)(JI) : JI;
-         this.deps.delay(2e4).then((async () => {
-           await this.reportRtt(rI, "direct", "direct_failed"), await this.reportRtt((0, pI.i)(rI), "cf", "cf_failed")
+     }
+     const jO = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new xO.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, EO.k.subscribe("appManagerUpdated|soundVolume", (OO => {
+           const DO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const MO of DO) MO.setGlobalVolume(OO)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L757` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L479) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L757)

```diff
-       async afterAliasJoinFailed(II, JI, iI) {
+       play(OO, DO) {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L759-L766` → after: `L481-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L481-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L481-L523) · [Before (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L759-L766)

```diff
-         let {
-           gameServerUnreachable: rI,
-           joinFailure: mI
-         } = JI;
-         return void 0 === mI ? null : "refused" === mI.at ? (this.deps.qx("game_server_route", "cf_join_refused", mI.code), null) : (this.deps.qx("game_server_route", `cf_join_failed:${mI.at}`, mI.code), null !== iI && this.deps.qx("game_server_route", "cf_failed_since_route", iI … [truncated]
-           route: "direct",
-           until: this.deps.now() + 36e5
-         }), null))
+         let HO, IO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (MO = (0, gO.f)()) || void 0 === MO ? void 0 : MO.wW,
+           uO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zO.e,
+           kO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : zO.h,
+           QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var EO;
+         (0, gO.f)() ? HO = !!Array.isArray(IO) || (0, aO.e)(IO) !== (null === (EO = (0, gO.f)()) || void 0 === EO ? void 0 : EO.wW): HO = !1;
+         const PO = (0, TO.o)(OO),
+           XO = this.loadSound(HO ? this.spatialSounds : this.stereoSounds, OO);
+         if (!HO) {
+           const OO = XO.play(QO);
+           return OO.setRelativeVolume(DO), OO
+         }
+         const pO = (0, gO.f)(),
+           wO = Array.isArray(IO) ? IO : pO.pU.gC(IO),
+           CO = pO.pU.gC(pO.wW);
+         if (!wO || LO().sqrDist(wO, CO) > uO * uO) return AO;
+ ... (27 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L768-L769` → after: `L525-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L525-L528) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L768-L769)

```diff
-       checksJoinsTo(II) {
-         return (0, pI.u)(II) && "direct" !== this.heldRoute()
+       preload(OO) {
+         const DO = (0, TO.u)(OO) ? [OO] : (0, TO.B)(OO);
+         if (0 === DO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
+         for (const MO of DO) this.loadSound(this.stereoSounds, MO)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L771-L779` → after: `L530-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L530-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L530-L546) · [Before (L771-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L771-L779)

```diff
-       settle(II) {
-         let {
-           outcome: JI,
-           cfMs: iI
-         } = II;
-         return this.deps.qx("game_server_route", JI, iI), "blocked" === JI && (this.store({
-           route: "cloudflare",
-           until: this.deps.now() + 1728e5
-         }), !0)
+       preloadAtIdle(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wO.b;
+         const MO = OO.filter((OO => !this.idlePreloads.has(OO)));
+         for (const SO of MO) this.idlePreloads.add(SO);
+         const TO = this.idlePreloadGeneration;
+         (0, pO.e)(MO, {
+           ...DO,
+           WO: () => TO !== this.idlePreloadGeneration,
+           fetchFile: OO => {
+             this.idlePreloads.delete(OO);
+             try {
+               return this.preload(OO), Promise.resolve()
+             } catch (DO) {
+               return Promise.reject(DO)
+             }
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L781-L799` → after: `L548-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L548-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L548-L554) · [Before (L781-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L781-L799)

```diff
-       async check(II) {
-         const JI = this.probeHost((0, pI.i)(II));
-         if ("none" !== (await this.probeHost(II)).answer) return {
-           outcome: "direct_reachable",
-           cfMs: 0
-         };
-         const {
-           answer: iI,
-           ms: rI
-         } = await JI;
-         return "ours" !== iI && "ipv6Refused" !== iI ? {
-           outcome: "cf_unreachable",
-           cfMs: 0
-         } : "none" !== (await this.probeHost(II)).answer ? {
-           outcome: "direct_reachable",
-           cfMs: rI
- ... (3 more removed lines; see GitHub link above)
+       loadSound(OO, DO) {
+         const MO = OO[DO];
+         if (MO) return MO;
+         const SO = this.makeSound(OO, DO);
+         for (const IO of null !== (HO = (0, TO.v)(DO)) && void 0 !== HO ? HO : []) {
+           var HO;
+           OO[IO] || this.makeSound(OO, IO)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L802-L820` → after: `L558-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L558-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L558-L561) · [Before (L802-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L802-L820)

```diff
-       async reportRtt(II, JI, iI) {
-         const pI = "ours" === (await this.probeHost(II)).answer ? await this.probeHost(II) : null;
-         "ours" === (null === pI || void 0 === pI ? void 0 : pI.answer) ? this.deps.qx("game_server_rtt", JI, pI.ms): this.deps.qx("game_server_rtt", iI, 0)
-       }
-       probeHost(II) {
-         return this.deps.probe(`https://${II}/version`, 8e3)
-       }
-       stored() {
-         return function(II) {
-           if ("object" !== typeof II || null === II) return null;
-           const {
-             route: JI,
-             until: iI
-           } = II;
-           return "cloudflare" !== JI && "direct" !== JI || "number" !== typeof iI ? null : {
-             route: JI,
- ... (3 more removed lines; see GitHub link above)
+       makeSound(OO, DO) {
+         (0, wO.e)(DO);
+         const MO = new RO(DO, PO.e.get("soundVolume"));
+         return OO[DO] = MO, MO
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L822-L824` → after: `L563-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L563-L564) · [Before (L822-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L822-L824)

```diff
-       heldRoute() {
-         const II = this.stored();
-         return null !== II && II.until > this.deps.now() ? II.route : null
+       freeSoundsAfterGame() {
+         (0, CO.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L826-L827` → after: `L566-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L566-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L566-L568) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L826-L827)

```diff
-       store(II) {
-         this.deps.storage.setItem(xI, II)
+       freeSounds() {
+         for (const OO of [this.stereoSounds, this.spatialSounds])
+           for (const [DO, MO] of Object.entries(OO)) !XO.c.has((0, TO.o)(DO)) && MO.loaded() && (MO.unloadOnceIdle(), delete OO[DO])
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L829-L856` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L570) · [Before (L829-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L829-L856)

```diff
-     }({
-       storage: rI.g,
-       probe: async function(II, JI) {
-         const iI = performance.now(),
-           pI = await (0, EI.q)(II, {
-             cache: "no-store"
-           }, JI, (async II => {
-             const JI = Math.round(performance.now() - iI);
-             return {
-               answer: await kI(II),
-               ms: JI
-             }
-           }));
-         return null !== pI && void 0 !== pI ? pI : {
-           answer: "none",
-           ms: 0
- ... (12 more removed lines; see GitHub link above)
+     }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L858` → after: `L572-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L572-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L572-L576) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L858)

```diff
-   42197: (II, JI, iI) => {
+   42206: (OO, DO, MO) => {
+     function TO(OO, DO) {
+       var MO, TO, SO, HO, IO, uO, kO, aO;
+       return OO.name === DO.name && ((null === (MO = OO.attributes) || void 0 === MO || null === (TO = MO.customAttributes) || void 0 === TO ? void 0 : TO.stackKey) === (null === (SO = DO.attributes) || void 0 === SO || null === (HO = SO.customAttributes) || void 0 === HO ? void  … [truncated]
+     }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L860-L879` → after: `L578-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L578-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L578-L583) · [Before (L860-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L860-L879)

```diff
-       b: () => kI,
-       d: () => uI,
-       e: () => eI,
-       g: () => xI
-     });
-     var pI = iI(468),
-       rI = iI(1167),
-       mI = iI(1265),
-       EI = iI(32);
-     const gI = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       wI = "playSessionGameNameWithVariation",
-       MI = "wasMatchmakePlayer";
- ... (4 more removed lines; see GitHub link above)
+       b: () => TO
+     })
+   },
+   42369: (OO, DO, MO) => {
+     function TO(OO) {
+       return OO.includes("Leaf Bed")
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L882-L883` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L586-L587) · [Before (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L882-L883)

```diff
-     function xI() {
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).setItem(MI, !0)
+     function SO(OO) {
+       return / Bed(?: Head)?(?:\||$)/.test(OO) && !TO(OO)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L886-L888` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L590-L591) · [Before (L886-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L886-L888)

```diff
-     function kI() {
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k;
-       return (0, mI.d)(II, gI)
+     function HO(OO) {
+       return OO.includes(" Strongbed")
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L892-L911` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L595) · [Before (L892-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L892-L911)

```diff
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI.k;
-       const iI = (0, mI.d)(JI, gI),
-         uI = function(II) {
-           const JI = II.getItem(wI);
-           return "string" !== typeof JI ? null : JI
-         }(JI),
-         xI = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).getItem(MI)
-         }(JI);
-       let kI;
-       return kI = null !== iI && null !== uI && (0, mI.g)(JI, gI) && function(II, JI, iI) {
-           const rI = (0, pI.Xb)(II),
-             mI = (0, pI.Xb)(JI),
-             EI = (0, pI.Rb)(II),
-             gI = (0, pI.Rb)(JI);
-           return !(rI !== mI || !iI) || rI === mI && EI === gI
- ... (4 more removed lines; see GitHub link above)
+       return TO(OO) || SO(OO) || HO(OO)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L917-L999` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L599-L602) · [Before (L917-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L917-L999)

```diff
-       e: () => nI
-     });
-     var pI = iI(792),
-       rI = iI(139),
-       mI = iI(1058),
-       EI = iI(789),
-       gI = iI(4012),
-       wI = iI(468),
-       MI = iI(800),
-       uI = iI(2513),
-       xI = iI(1702),
-       kI = iI(7051),
-       eI = iI(114),
-       PI = iI(870),
-       DI = iI(2421),
-       LI = iI(822),
- ... (67 more removed lines; see GitHub link above)
+       d: () => TO,
+       e: () => HO,
+       i: () => SO
+     })
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1001` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L604) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L1001)

```diff
-   42225: (II, JI, iI) => {
+   42365: (OO, DO, MO) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1003` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L606) · [Before (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L1003)

```diff
-       b: () => rI
+       c: () => uO
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1005` → after: `L608-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L608-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L608-L610) · [Before (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L1005)

```diff
-     var pI = iI(1696);
+     var TO = MO(42369),
+       SO = MO(9579);
+     let HO = null;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1007-L1020` → after: `L612-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L612-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L612-L643) · [Before (L1007-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L1007-L1020)

```diff
-     function rI(II) {
-       const JI = Math.round(performance.now());
-       if ("finish" === II.step) {
-         const {
-           tookMs: iI,
-           ...rI
-         } = II;
-         (0, pI.logClientMeasurement)("wasm_load_ahead", {
-           ms: JI,
-           took: Math.round(iI)
-         }, rI)
-       } else(0, pI.logClientMeasurement)("wasm_load_ahead", {
-         ms: JI
-       }, II)
+     function IO() {
+       if (null !== HO) return HO;
+       const OO = [],
+         DO = [],
+         MO = [],
+         IO = [];
+       for (const HO of Object.keys(SO.m))(0, TO.d)(HO) ? OO.push(HO) : (0, TO.i)(HO) && DO.push(HO), (0, TO.e)(HO) && MO.push(HO), (HO.includes(" Bed Head") || HO.includes(" Strongbed Head")) && IO.push(HO);
+       return HO = {
+         leafBeds: OO,
+         woolBeds: DO,
+         strongBeds: MO,
+         beds: [...OO, ...DO, ...MO],
+         bedHeads: IO
+       }, HO
+     }
+     const uO = {
+ ... (16 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1023` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L646) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L1023)

```diff
-   9670: (II, JI, iI) => {
+   9426: (OO, DO, MO) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1029` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L654) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L1029)

```diff
-       u: () => gI
+       s: () => uO
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L1031-L1059` → after: `L656-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L656-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/169.js#L656-L677) · [Before (L1031-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/169.js#L1031-L1059)

```diff
-     const pI = "cf-";
- 
-     function rI(II) {
-       return `${pI}${II}`
-     }
- 
-     function mI(II) {
-       return II.slice(pI.length)
-     }
- 
-     function EI(II) {
-       return II.startsWith(rI("game-server-"))
-     }
- 
-     function gI(II) {
-       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(II)
- ... (13 more removed lines; see GitHub link above)
+     let TO = function(OO) {
+         return OO[OO.DEFAULT = 0] = "DEFAULT", OO[OO.BOAT = 1] = "BOAT", OO[OO.GLIDER = 2] = "GLIDER", OO[OO.BALLOON = 3] = "BALLOON", OO[OO.SLEEPING = 4] = "SLEEPING", OO[OO.RIDING_MOB = 5] = "RIDING_MOB", OO[OO.CAR = 6] = "CAR", OO[OO.HOVERCRAFT = 7] = "HOVERCRAFT", OO
+       }({}),
+       SO = function(OO) {
+         return OO[OO.WOOD = 0] = "WOOD", OO[OO.OBSIDIAN = 1] = "OBSIDIAN", OO[OO.SPEED = 2] = "SPEED", OO
+       }({}),
+       HO = function(OO) {
+         return OO[OO.WOOD = 0] = "WOOD", OO[OO.IRON = 1] = "IRON", OO[OO.GOLD = 2] = "GOLD", OO[OO.DIAMOND = 3] = "DIAMOND", OO
+       }({}),
+       IO = function(OO) {
+         return OO[OO.YELLOW = 0] = "YELLOW", OO[OO.WHITE = 1] = "WHITE", OO[OO.RED = 2] = "RED", OO[OO.PURPLE = 3] = "PURPLE", OO[OO.PINK = 4] = "PINK", OO[OO.ORANGE = 5] = "ORANGE", OO[OO.MAGENTA = 6] = "MAGENTA", OO[OO.LIME = 7] = "LIME", OO[OO.LIGHT_GRAY = 8] = "LIGHT_GRAY", O … [truncated]
+       }({}),
+       uO = function(OO) {
+         return OO[OO.ROTATION_1 = 0] = "ROTATION_1", OO[OO.ROTATION_2 = 1] = "ROTATION_2", OO[OO.ROTATION_3 = 2] = "ROTATION_3", OO[OO.ROTATION_4 = 3] = "ROTATION_4", OO
+       }({}),
+       kO = function(OO) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   9666: (II, JI, iI) => {
+   42363: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L6-L7)

```diff
-       b: () => EI,
-       f: () => rI,
+       c: () => ZO,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L10-L13` → after: `L9-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L9-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L9-L39) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L10-L13)

```diff
-     var pI = iI(1169);
-     class rI extends Error {
-       constructor(II) {
-         super("The game server didn't answer in time"), this.leg = II, this.name = "SeatRequestTimedOut"
+     var TO = MO(3944),
+       SO = MO(1926),
+       HO = MO(63),
+       IO = MO(9426),
+       uO = MO(3913),
+       kO = MO(1609),
+       aO = MO(2601),
+       QO = MO(2558),
+       LO = MO(1940),
+       gO = MO(1489),
+       zO = MO(42365),
+       EO = MO(1348),
+       PO = MO.n(EO),
+       xO = MO(1770),
+       XO = MO(1844),
+       pO = MO(1579),
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L16` → after: `L141-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L141-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L141-L173) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L16)

```diff
-     const mI = new class {
+     const KO = (0, HO.memo)((function(OO) {
+       let {
+         children: DO,
+         restedEffect: MO,
+         ha: TO,
+         setChosenRestedEffect: SO
+       } = OO;
+       return MO === TO ? (0, wO.jsx)(LO.m, {
+         onClick: OO => {
+           OO.stopPropagation()
+         },
+         children: DO
+       }) : (0, wO.jsx)(LO.i, {
+         onClick: OO => {
+           SO(MO), OO.stopPropagation()
+         },
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L18` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L175) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L18)

```diff
-         this.count = 0, this.answers = 0, this.waiting = new Set
+         this.fullTiltSinceMs = null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L20-L21` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L177-L183) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L20-L21)

```diff
-       get answered() {
-         return this.answers
+       update(OO, DO, MO) {
+         const TO = (0, QO.k)(OO, DO.lookDeadzone);
+         if (Math.hypot(TO.x, TO.y) < .9 || Math.abs(TO.x) < Math.abs(TO.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = MO);
+         const SO = (HO = DO.lookSensitivityX, Math.min(1, 100 / HO));
+         var HO;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (MO - this.fullTiltSinceMs - 250 * SO) / (200 * SO)))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L23-L24` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L185-L186) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L23-L24)

```diff
-       answer() {
-         this.answers++
+       reset() {
+         this.fullTiltSinceMs = null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L26-L28` → after: `L188-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L188-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L188-L293) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L26-L28)

```diff
-       add() {
-         this.count++;
-         for (const II of this.waiting) II()
+     }
+     const gO = (OO, DO, MO, TO, SO) => {
+         let HO = 1;
+         return "boost" === MO.lookCurve ? HO = OO.update(DO, MO, SO) : OO.reset(),
+           function(OO, DO) {
+             let {
+               yawBoost: MO = 1,
+               aiming: TO = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const SO = (0, QO.g)((0, QO.k)(OO, DO.lookDeadzone), DO.lookCurve),
+               HO = 220 * Math.PI / 180,
+               IO = TO ? DO.aimLookSensitivity / 100 : 1,
+               uO = DO.lookSensitivityX / 100 * IO,
+               kO = DO.lookSensitivityY / 100 * IO;
+             return {
+               yawRadPerSec: SO.x * HO * uO * MO * (DO.invertLookX ? -1 : 1),
+ ... (90 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L30-L31` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L295-L296) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L30-L31)

```diff
-       remove() {
-         this.count--
+       update(OO, DO) {
+         return OO ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= DO, DO - this.lostAtMs >= 250)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L33-L41` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L298-L299) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L33-L41)

```diff
-       whenSlow(II) {
-         return this.count > 0 || II.aborted ? Promise.resolve(!II.aborted) : new Promise((JI => {
-           const iI = () => {
-             this.waiting.delete(iI), JI(!II.aborted)
-           };
-           this.waiting.add(iI), II.addEventListener("abort", iI, {
-             once: !0
-           })
-         }))
+       reset() {
+         this.lostAtMs = null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L43` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L301) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L43)

```diff
-     };
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L45-L48` → after: `L303-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L303-L304) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L45-L48)

```diff
-       constructor(II) {
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new pI.c(45e3, II), this.slow = new pI.c(8e3, (() => {
-           this.countedSlow = !0, mI.add()
-         }))
+       constructor(OO, DO) {
+         this.press = OO, this.release = DO, this.downAtMs = null, this.token = null, this.latched = !1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L50-L51` → after: `L306-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L306-L308) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L50-L51)

```diff
-       restart() {
-         mI.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       update(OO, DO, MO, TO) {
+         if (OO && null === this.downAtMs) return this.downAtMs = MO, this.latched = TO, void(this.token = this.press(TO));
+         null !== this.downAtMs && (this.latched ? OO && this.end() : !DO && MO - this.downAtMs >= 40 && this.end())
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L53-L54` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L310-L311) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L53-L54)

```diff
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L56-L57` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L313-L314) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L56-L57)

```diff
-       answered() {
-         this.stop(), mI.answer()
+       unlatch() {
+         this.latched = !1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L59-L60` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L316-L317) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L59-L60)

```diff
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), mI.answer()
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L62-L63` → after: `L319-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L319-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L319-L321) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L62-L63)

```diff
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, mI.remove())
+       end() {
+         const OO = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(OO)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L67` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L915) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L67)

```diff
-   41565: (II, JI, iI) => {
+   43856: (OO, DO, MO) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L69` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L917) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L69)

```diff
-       d: () => pI,
+       e: () => IO,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L71` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L919) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L71)

```diff
-       j: () => mI
+       i: () => SO
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L73-L74` → after: `L921-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L921-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L921-L925) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L73-L74)

```diff
-     const pI = 1024,
-       rI = 1024 * pI;
+     let TO = null;
+ 
+     function SO(OO) {
+       TO = OO
+     }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L77` → after: `L928-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L928-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L928-L933) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L77)

```diff
-       return (II / rI).toFixed(1)
+       TO === OO && (TO = null)
+     }
+ 
+     function IO() {
+       var OO;
+       null === (OO = TO) || void 0 === OO || OO()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L80` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L936) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L80)

```diff
-   41842: (II, JI, iI) => {
+   43789: (OO, DO, MO) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L84-L87` → after: `L958-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L958-L962) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L84-L87)

```diff
-       i: () => gI,
-       j: () => EI,
-       k: () => MI,
-       m: () => uI
+       l: () => zO,
+       n: () => PO,
+       r: () => eO,
+       v: () => lO,
+       x: () => sO
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L89-L99` → after: `L964-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L964-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L964-L995) · [Before (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L89-L99)

```diff
-     var pI = iI(955);
-     const rI = 32 * iI(41565).f,
-       mI = 6144,
-       EI = 4608,
-       gI = 512,
-       wI = function() {
-         const II = kI(pI.g.maxChunkHorizAddDistance + 1, pI.g.maxChunkVertAddDistance + 1);
-         let JI = II;
-         for (; xI(JI) < II;) JI++;
-         return JI
-       }();
+     var TO = MO(3881);
+     const SO = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (16 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L101-L102` → after: `L997-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L997-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L997-L998) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L101-L102)

```diff
-     function MI(II) {
-       return Math.floor(rI * II / mI)
+     function HO(OO, DO) {
+       return !ArrayBuffer.isView(OO) || OO instanceof DataView ? Array.isArray(OO) ? OO.map((OO => DO(OO))) : OO : Array.from(OO, (OO => DO(OO)))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L106-L113` → after: `L1002-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1002-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L1002-L1005) · [Before (L106-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L106-L113)

```diff
-       const JI = xI(II);
-       let iI = pI.g.maxChunkHorizAddDistance,
-         rI = pI.g.maxChunkVertAddDistance;
-       if (kI(iI + 1, rI + 1) <= JI) return null;
-       for (; kI(iI + 1, rI + 1) > JI && (iI > 0 || rI > 0);) iI > rI ? iI-- : rI--;
-       return {
-         horizontal: iI,
-         vertical: rI
+       if ("string" !== typeof OO) return OO;
+       for (let DO = 0; DO < OO.length; DO++) {
+         const MO = OO.charCodeAt(DO);
+         if (MO >= 55296 && MO <= 57343) return kO.decode(uO.encode(OO))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L118` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L1018) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L118)

```diff
-       return II - Math.floor(II / 6)
+       return null === OO || "object" !== typeof OO ? OO : [IO(OO.policy), IO(OO.Ku)]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L121-L127` → after: `L1021-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1021-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L1021-L1087) · [Before (L121-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L121-L127)

```diff
-     function kI(II, JI) {
-       const iI = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && JI >= 2 && II >= 2.5,
-         pI = Math.max(II, JI);
-       let rI = 0;
-       for (let mI = -pI; mI <= pI; mI++)
-         for (let EI = -pI; EI <= pI; EI++)
-           for (let gI = -pI; gI <= pI; gI++) eI(II, JI, mI, iI && 1 === Math.abs(EI) ? 0 : EI, gI) && rI++;
+     function gO(OO) {
+       return null === OO || "object" !== typeof OO ? OO : [HO(OO.WM, aO), HO(OO.AI, aO)]
+     }
+ 
+     function zO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.xu), IO(DO.Xu)];
+       var DO
+     }
+ 
+     function EO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [DO.id, DO.accepted];
+       var DO
+     }
+ 
+     function PO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [DO.sT, IO(DO.AT), DO.RT, IO(DO.yT), DO.fT, DO.NT, DO.sQ, IO(DO.AQ), IO(DO.RQ)];
+ ... (51 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L131-L133` → after: `L1091-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1091-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L1091-L1093) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L131-L133)

```diff
-     function eI(II, JI, iI, pI, rI) {
-       const mI = iI * iI + rI * rI;
-       return II === JI ? mI + pI * pI <= II * II : II > JI ? Math.abs(pI) <= JI && mI + pI * pI <= II * II : mI <= II * II && mI + pI * pI <= JI * JI
+     function jO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.YI), IO(DO.WI)];
+       var DO
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L155` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L1097) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L155)

```diff
-       return "footprint" !== II && "gcPressure" !== II
+       return IO(OO)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L159` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L1101) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L159)

```diff
-       return kI(II) ? "wasm memory was refused" : "gcPressure" === II ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       return gO(OO)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L168-L169` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L1105) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L168-L169)

```diff
-       const JI = XI + (0, rI.k)(II) + II * HI;
-       return Math.ceil((2 * LI + JI) / mI) * mI
+       return gO(OO)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L182` → after: `L1109-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L1109-L1110) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L182)

```diff
-       return II >= rI.d ? hI : ZI
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.ha)];
+       var DO
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L186-L187` → after: `L1113-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1113-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L1113-L1117) · [Before (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L186-L187)

```diff
-     function cI(II, JI, iI) {
-       return II + JI + yI > iI
+     function WO(OO) {
+       return (QO ??= (0, TO.g)().map((OO => OO.name)), QO).map((DO => {
+         return "string" === typeof(MO = OO[DO]) ? IO(MO) : HO(MO, aO);
+         var MO
+       }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L189-L411` → after: `L1119-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1119-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L1119-L1145) · [Before (L189-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L189-L411)

```diff
-     const nI = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? II => {
-         requestIdleCallback(II)
-       } : null
-     };
-     class CI {
-       constructor(II, JI, iI) {
-         let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nI;
-         this.memory = II, this.readPeakStoredChunks = JI, this.onError = iI, this.clock = pI, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(II, JI, iI) {
-         this.shedding = {
- ... (207 more removed lines; see GitHub link above)
+ 
+     function fO(OO) {
+       return IO(OO)
+     }
+ 
+     function NO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.gQ), IO(DO.zQ)];
+       var DO
+     }
+ 
+     function lO(OO) {
+       return null === (DO = OO) || "object" !== typeof DO ? DO : [IO(DO.rI), DO.accepted, DO.cI];
+       var DO
+     }
+ 
+     function dO(OO) {
+ ... (11 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L415-L416` → after: `L1149-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1149-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/170.js#L1149-L1201) · [Before (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/170.js#L415-L416)

```diff
-       const JI = (II, JI) => `${II}/${(0,pI.j)(JI)}`;
-       return `memory ${(0,pI.j)(II.memoryBytes)} live ${(0,pI.j)(II.liveBytes)} peak ${(0,pI.j)(II.peakLiveBytes)} unused ${(0,pI.j)(II.unusedBytes)} ceiling ${(0,pI.j)(II.ceilingBytes)} MiB; grows upFront ${JI(II.grows.upFront,II.grownBytes.upFront)} ahead ${JI(II.grows.ahead,II … [truncated]
+       return OO.includes(" Strongbed")
+     }
+ 
+     function IO(OO) {
+       return TO(OO) || SO(OO) || HO(OO)
+     }
+     MO.d(DO, {
+       b: () => IO,
+       d: () => TO,
+       e: () => HO,
+       i: () => SO
+     })
+   },
+   42365: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => uO
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L104) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   43146: (II, JI, iI) => {
+   10192: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       h: () => uO
+     });
+     var TO = MO(96);
+     const SO = "AW-16469618203",
+       HO = !(0, TO.isMobileApp)();
+ 
+     function IO() {
+       HO && window.gtag("config", SO)
+     }
+ 
+     function uO() {
+       HO && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${SO}/ipUBCJKWoJUZEJvcqa09`
+ ... (85 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L106-L111) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L6)

```diff
-       getShaderKitDownloads: () => uI
+       loadCharacterCustomisationUI: () => ND,
+       loadCharacterPreview: () => lD,
+       loadGameAheadOfCode: () => fD,
+       matchmakeAndPlay: () => rD,
+       matchmakeForAhead: () => ID,
+       setUpGame: () => dD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L9` → after: `L113-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L113-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L113-L180) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L9)

```diff
-     var pI = iI(9678);
-     const rI = "low high ultra".split(" ");
+     var TO = MO(1538),
+       SO = MO(662),
+       HO = MO(13),
+       IO = MO(7233),
+       uO = MO(41787),
+       kO = MO(957),
+       aO = MO(2143),
+       QO = MO(5667),
+       LO = MO(5684),
+       gO = MO(5637),
+       zO = MO(5691),
+       EO = MO(5711);
+     var PO = MO(96),
+       xO = MO(27),
+       XO = MO(5689);
+     const pO = "shaderPackListingCheckedAt",
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L12-L13` → after: `L183-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L183-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L183-L343) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L12-L13)

```diff
-       var iI, pI;
-       const rI = null !== (iI = null === (pI = /^\/\/ ?(.*)$/m.exec(JI)) || void 0 === pI ? void 0 : pI[1]) && void 0 !== iI ? iI : "";
+       if (!OO.isError() || DO.direct || DO.review) return null;
+       const {
+         code: MO,
+         debugResult: TO
+       } = OO.asError(), {
+         WO: HO,
+         gameRefused: IO,
+         rematch: uO,
+         gameServerUnreachable: kO,
+         joinFailure: aO,
+         error: QO
+       } = TO;
+       return !0 === HO || !0 === IO || !0 === uO ? null : MO === SO.l.REQUEST_TO_MATCHMAKING ? (0, vO.f)(QO) && !DO.updateRejoin && !0 !== TO.serverWaitEnded ? "matchmake" : null : MO !== SO.l.CONNECT_TO_GAME_SERVER || void 0 === aO ? null : "refused" === aO.at ? aO.code === mO.d … [truncated]
+     }
+     const nO = {
+       readFlag: () => (0, oO.l)(FO.b, {
+ ... (145 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L15-L20` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L345-L346) · [Before (L15-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L15-L20)

```diff
-         name: II,
-         fileName: II,
-         detail: /^[^.]*\.?/.exec(rI)[0],
-         blob: () => new Blob([JI], {
-           type: "text/plain"
-         })
+         joinStarted: IO.c,
+         language: XD.d.get().getCurrentLanguageCode()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L25-L26` → after: `L363-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L363-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L363-L379) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L25-L26)

```diff
-       const JI = rI.indexOf(II.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === JI ? rI.length : JI
+       KD || (0, wD.e)({
+         step: "skip",
+         reason: OO
+       })
+     }
+ 
+     function jD() {
+       (0, IO.c)() ? RD("join_first"): (0, ZD.importClientLoad)().then((async OO => {
+         if ((0, IO.c)()) return void RD("join_first");
+         KD = !0, (0, CD.p)("prefetch");
+         const DO = OO.startLoadAheadOfJoin(UD());
+         (0, pD.d)((() => {
+           (0, IO.c)() || OO.probeWebgl2AheadOfJoin()
+         })), await DO, (0, pD.d)(AD)
+       }), (OO => {
+         console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", OO), RD("chunk_failed")
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L30` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L393-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L393-L397) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L30)

```diff
-       return II.name.localeCompare(JI.name)
+       (WD ??= (0, oO.l)(FO.v).then((OO => !0 === OO), (() => !1)), WD).then((async MO => {
+         if (!MO || !DO()) return;
+         const TO = await (0, ZD.loadWasmPlay)();
+         DO() && TO.loadGameAheadOfCode(OO, DO)
+       })).catch((() => {}))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L33-L41` → after: `L400-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L400-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L400-L421) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L33-L41)

```diff
-     function wI(II) {
-       const JI = new Map,
-         iI = [];
-       for (const [pI, EI] of II) {
-         var rI;
-         const II = pI.indexOf("/");
-         if (-1 === II) {
-           pI.endsWith(".wgsl") && iI.push(mI(pI, EI));
-           continue
+     function ND() {
+       return Promise.all([MO.e(270), MO.e(307)]).then((() => MO(55430)))
+     }
+ 
+     function lD() {
+       return MO.e(270).then((() => MO(55434)))
+     }
+     async function dD() {
+       return await async function() {
+         if ((0, xD.h)()) {
+           if ((0, uO.h)()) try {
+             await (0, xD.v)("wasm loads ahead");
+             const OO = await (0, ZD.importClientLoad)();
+             KD = !0, await Promise.race([OO.startLoadAheadOfJoin(UD()), sD()]), await (0, xD.v)("wasm previews");
+             const {
+               pagePreviews: DO
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L43-L65` → after: `L423-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L423-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L423-L542) · [Before (L43-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L43-L65)

```diff
-         const gI = pI.slice(0, II),
-           wI = null !== (rI = JI.get(gI)) && void 0 !== rI ? rI : new Map;
-         wI.set(pI.slice(II + 1), EI), JI.set(gI, wI)
-       }
-       const wI = [...JI].map((II => {
-           let [JI, iI] = II;
-           return function(II, JI) {
-             var iI;
-             const rI = JI.get("pack.json");
-             return {
-               name: rI && null !== (iI = JSON.parse(rI).name) && void 0 !== iI ? iI : II,
-               fileName: `${II}.zip`,
-               detail: [...JI.keys()].join(", "),
-               blob: () => {
-                 const iI = (0, pI.d)([...JI].map((JI => {
-                   let [iI, pI] = JI;
- ... (7 more removed lines; see GitHub link above)
+       }(), (0, ZD.loadWasmPreviews)()
+     }
+     PD || (PD = !0, document.addEventListener("keydown", (OO => {
+       ! function(OO, DO) {
+         var MO, TO, SO;
+         if (!HO.e.get("isKeydownEnabled") || OO.repeat || (0, LD.b)(OO)) return;
+         if ("Escape" !== OO.key && (0, LD.d)(OO.target)) return;
+         const IO = OO.code;
+         "Escape" === OO.key ? (0, gD.j)(OO) : null !== (MO = zD.w.OpenSettings) && void 0 !== MO && MO.includes(IO) ? (0, gD.P)(OO) : null !== (TO = zD.w.OpenCharacterCustomization) && void 0 !== TO && TO.includes(IO) ? (0, QD.e)() || (0, gD.R)(OO, aD.s.CUSTOMISATION, DO()) : nul … [truncated]
+           showDebugOverlay: !HO.e.get("showDebugOverlay")
+         })
+       }(OO, ED)
+     }))), (0, uO.h)() ? (0, CD.d)((() => {
+       (0, aO.f)(jD)
+     })) : RD("save_data");
+     const qD = HO.e.get("router");
+ ... (104 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L69-L76` → after: `L577-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L577-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L577-L633) · [Before (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L69-L76)

```diff
-           }(JI, iI)
-         })),
-         MI = II => /^preset_/.test(II.fileName),
-         uI = II => Number(/^default\.zip$/.test(II.fileName));
-       return {
-         packs: wI.filter((II => !MI(II))).sort(((II, JI) => uI(JI) - uI(II) || gI(II, JI))),
-         presets: wI.filter(MI).sort(((II, JI) => EI(II) - EI(JI) || gI(II, JI))),
-         apiFiles: iI
+           }(zO.endpoint, wO, kO);
+           let fO = null !== sO && void 0 !== sO ? sO : eO.blockedAt,
+             NO = eO.result;
+           const lO = () => null === fO ? null : performance.now() - fO,
+             JO = NO.isError() && !0 === NO.asError().debugResult.rematch,
+             mO = JO && !QO;
+           let FO = null;
+           if (!NO.isError() || pO || kO.aborted || JO || null !== eO.blockedAt || eO.failureChecked || (FO = await dO.d.afterJoinFailed(zO.endpoint, NO.asError().debugResult, lO())), NO.isError() && !pO && ("reroute" === FO || !kO.aborted && (mO || null !== eO.blockedAt))) {
+             if (JO || (fO ??= performance.now(), AO.k.kL("gameServerRouteSwitched")), kO.aborted) return DD(fO), MD();
+             console.log("Matchmaking again"), LO.matchmadeAgain = !0;
+             const OO = await XO();
+             if (OO.isError()) return OO.asError().forward();
+             if (kO.aborted) return DD(fO), MD();
+             NO = await wO(kO), FO = null, !NO.isError() || kO.aborted || JO && !UO() || (FO = await dO.d.afterJoinFailed(zO.endpoint, NO.asError().debugResult, lO()))
+           }
+           if (NO.isError() && "retry" === FO && !kO.aborted && dO.d.takeAutoRetry()) {
+ ... (41 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L78-L79` → after: `L635-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L635-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L635-L662) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L78-L79)

```diff
-     }
-     const MI = iI(43153);
+     }((async function(OO, DO) {
+       let {
+         place: MO,
+         userContext: HO,
+         direct: IO,
+         matchedAt: uO,
+         rematch: kO
+       } = OO;
+       const aO = IO ? 1 / 0 : uO;
+       let QO;
+       try {
+         QO = await (0, ZD.loadWasmPlay)()
+       } catch (LO) {
+         return console.error("The wasm client did not load:", LO), (0, WO.o)({
+           websocketUrl: null
+         }), TO.d.errorWithCode(String(LO), SO.l.CONNECT_TO_GAME_SERVER, {
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L82` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L665) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L82)

```diff
-       return wI(new Map(MI.keys().filter((II => II.startsWith("./"))).sort().map((II => [II.slice(2), MI(II)]))))
+       return (0, ZD.loadWasmPlay)().catch((() => {})), hD(...arguments)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L85` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L668) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L85)

```diff
-   9678: (II, JI, iI) => {
+   9463: (OO, DO, MO) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L89-L95` → after: `L673-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L673-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L673-L875) · [Before (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L89-L95)

```diff
-     const pI = Array.from({
-       length: 256
-     }, ((II, JI) => {
-       let iI = JI;
-       for (let pI = 0; pI < 8; pI++) iI = 1 & iI ? 3988292384 ^ iI >>> 1 : iI >>> 1;
-       return iI >>> 0
-     }));
+     var TO = MO(9481),
+       SO = MO(27),
+       HO = MO(761),
+       IO = MO(1520),
+       uO = MO(2476),
+       kO = MO(9472),
+       aO = MO(2420);
+     const QO = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       LO = "gameServerRoute";
+     async function gO(OO) {
+       if (!OO.ok) {
+         const DO = await OO.text().catch((() => ""));
+         return 403 === OO.status && DO === TO.e ? "ipv6Refused" : "other"
+       }
+       const DO = await OO.json().catch((() => null));
+       return "object" === typeof DO && null !== DO && Number.isFinite(DO.version) ? "ours" : "other"
+ ... (187 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L97-L100` → after: `L877-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L877-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L877-L888) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L97-L100)

```diff
-     function rI(II) {
-       let JI = 4294967295;
-       for (const iI of II) JI = pI[255 & (JI ^ iI)] ^ JI >>> 8;
-       return (4294967295 ^ JI) >>> 0
+     function QO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
+       (0, HO.h)(OO, uO)
+     }
+ 
+     function LO() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).setItem(aO, !0)
+     }
+ 
+     function gO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
+       return (0, HO.c)(OO, uO)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L104-L105` → after: `L892-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L892-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L892-L951) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L104-L105)

```diff
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const iI = new TextEncoder,
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IO.i;
+       const MO = (0, HO.c)(DO, uO),
+         QO = function(OO) {
+           const DO = OO.getItem(kO);
+           return "string" !== typeof DO ? null : DO
+         }(DO),
+         LO = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).getItem(aO)
+         }(DO);
+       let gO;
+       return gO = null !== MO && null !== QO && (0, HO.g)(DO, uO) && function(OO, DO, MO) {
+           const SO = (0, TO.Xb)(OO),
+             HO = (0, TO.Xb)(DO),
+             IO = (0, TO.Rb)(OO),
+             uO = (0, TO.Rb)(DO);
+           return !(SO !== HO || !MO) || SO === HO && IO === uO
+ ... (44 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L107-L108` → after: `L953-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L953-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L953-L990) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L107-L108)

```diff
-           time: (mI = JI).getHours() << 11 | mI.getMinutes() << 5 | Math.floor(mI.getSeconds() / 2),
-           date: Math.max(1980, mI.getFullYear()) - 1980 << 9 | mI.getMonth() + 1 << 5 | mI.getDate()
+           cookies: (0, PO.getAllCookiesForGameNameWithVariation)(DO),
+           isMobile: (0, zO.isMobile)(),
+           isUsingCustomGameTexturePack: null !== jO && RO(jO),
+           generalCookies: {
+             joinDiscord: !!pO.g.getItem("DiscordPressed"),
+             newGo: gO.b,
+             ...(0, CO.f)(OO.getMetricsCookies()),
+             trafficCode: AO,
+             compliance: zO.compliance
+           },
+           browserInfo: {
+             ua: window.navigator.userAgent,
+             name: (0, zO.getBrowserName)(),
+             version: (0, zO.getBrowserVersion)(),
+             platform: navigator.platform,
+             platformType: (0, zO.getPlatformType)(),
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L110-L121` → after: `L992-L997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L992-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L992-L997) · [Before (L110-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L110-L121)

```diff
-       var mI;
-       const EI = [],
-         gI = [];
-       let wI = 0;
-       for (const eI of II) {
-         const II = iI.encode(eI.name),
-           JI = iI.encode(eI.text),
-           mI = rI(JI),
-           MI = new DataView(new ArrayBuffer(30));
-         MI.setUint32(0, 67324752, !0), MI.setUint16(4, 20, !0), MI.setUint16(6, 2048, !0), MI.setUint16(8, 0, !0), MI.setUint16(10, pI.time, !0), MI.setUint16(12, pI.date, !0), MI.setUint32(14, mI, !0), MI.setUint32(18, JI.length, !0), MI.setUint32(22, JI.length, !0), MI.setUint1 … [truncated]
-         const uI = new DataView(new ArrayBuffer(46));
-         uI.setUint32(0, 33639248, !0), uI.setUint16(4, 20, !0), uI.setUint16(6, 20, !0), uI.setUint16(8, 2048, !0), uI.setUint16(10, 0, !0), uI.setUint16(12, pI.time, !0), uI.setUint16(14, pI.date, !0), uI.setUint32(16, mI, !0), uI.setUint32(20, JI.length, !0), uI.setUint32(24, J … [truncated]
+       return null !== jO && (0, kO.Pc)(jO) ? (iO.lobbyName = (0, TO.i)(jO, (0, TO.t)(DO), MO), {
+         roomName: `classic_${aO.e}`,
+         joinOptions: iO
+       }) : {
+         roomName: DO,
+         joinOptions: iO
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L132-L181` → after: `L1001-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L1001-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L1001-L1005) · [Before (L132-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L132-L181)

```diff
-   43153: (II, JI, iI) => {
-     var pI = {
-       "./bloxd-api.wgsl": 7802,
-       "./clouds/clouds.wgsl": 43156,
-       "./clouds/pack.json": 43164,
-       "./clouds/pack.wgsl": 43170,
-       "./crack/pack.json": 43179,
-       "./crack/pack.wgsl": 43181,
-       "./default/pack.json": 43189,
-       "./default/pack.wgsl": 7811,
-       "./dissolve/pack.json": 43194,
-       "./dissolve/pack.wgsl": 43200,
-       "./invert/pack.json": 43205,
-       "./invert/pack.wgsl": 43214,
-       "./preset_high/clouds.wgsl": 43221,
-       "./preset_high/common.wgsl": 43229,
- ... (34 more removed lines; see GitHub link above)
+   41826: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => SO
+     });
+     var TO = MO(1627);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L184-L185` → after: `L1008-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L1008-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L1008-L1020) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L184-L185)

```diff
-       var JI = mI(II);
-       return iI(JI)
+       const DO = Math.round(performance.now());
+       if ("finish" === OO.step) {
+         const {
+           tookMs: MO,
+           ...SO
+         } = OO;
+         (0, TO.logClientMeasurement)("wasm_load_ahead", {
+           ms: DO,
+           took: Math.round(MO)
+         }, SO)
+       } else(0, TO.logClientMeasurement)("wasm_load_ahead", {
+         ms: DO
+       }, OO)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L189-L193` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L1034) · [Before (L189-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L189-L193)

```diff
-       if (!iI.o(pI, II)) {
-         var JI = new Error("Cannot find module '" + II + "'");
-         throw JI.code = "MODULE_NOT_FOUND", JI
-       }
-       return pI[II]
+       return `${TO}${OO}`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L195-L326` → after: `L1036-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L1036-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L1036-L1048) · [Before (L195-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L195-L326)

```diff
-     rI.keys = function() {
-       return Object.keys(pI)
-     }, rI.resolve = mI, II.exports = rI, rI.id = 43153
-   },
-   43156: II => {
-     II.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   43164: II => {
-     II.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   43170: II => {
-     II.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   43179: II => {
-     II.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (116 more removed lines; see GitHub link above)
+ 
+     function HO(OO) {
+       return OO.slice(TO.length)
+     }
+ 
+     function IO(OO) {
+       return OO.startsWith(SO("game-server-"))
+     }
+ 
+     function uO(OO) {
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(OO)
+     }
+     const kO = "ipv6_unsupported"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L328-L329` → after: `L1050-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L1050-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/171.js#L1050-L1059) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/171.js#L328-L329)

```diff
-   43396: II => {
-     II.exports = "// Water ripples, reflects the sky, glints in the sun and darkens with depth.\n\n// Replace the default colour with our own depth-based colour and alpha.\nconst DEFAULT_TINT = vec3f(0.5, 0.5, 0.8);  // RGB tint of untextured water.\nconst TEXTURE_TINT = vec3f(0. … [truncated]
+   41815: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => SO
+     });
+     var TO = MO(111);
+ 
+     function SO(OO) {
+       var DO, MO;
+       return null !== (DO = null === (MO = (0, TO.k)(OO)) || void 0 === MO ? void 0 : MO.defaultListedVariation) && void 0 !== DO ? DO : OO
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L4)

```diff
-   42045: (II, JI, iI) => {
+   9472: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6-L295` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L6-L8) · [Before (L6-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L6-L295)

```diff
-       c: () => hI
-     });
-     var pI = iI(1639),
-       rI = iI(1422),
-       mI = iI(1427),
-       EI = iI.n(mI),
-       gI = iI(66),
-       wI = iI(2066),
-       MI = iI(5093),
-       uI = iI(1566),
-       xI = iI(4122),
-       kI = iI(2021),
-       eI = iI(5030),
-       PI = iI(4742),
-       DI = iI(5158),
-       LI = iI(1481),
- ... (274 more removed lines; see GitHub link above)
+       e: () => IO,
+       g: () => SO,
+       k: () => HO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L297-L701` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L10-L14) · [Before (L297-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L297-L701)

```diff
-     var pI = iI(1639),
-       rI = iI(453),
-       mI = iI(5288),
-       EI = iI(5222),
-       gI = iI(5307),
-       wI = iI(6590),
-       MI = iI(1566),
-       uI = iI(32),
-       xI = iI(2421),
-       kI = iI(1868),
-       eI = iI(2008),
-       PI = iI(1427),
-       DI = iI.n(PI),
-       LI = iI(2346),
-       XI = iI(66),
-       HI = iI(88),
- ... (389 more removed lines; see GitHub link above)
+     var TO = MO(1093);
+     class SO extends Error {
+       constructor(OO) {
+         super("The game server didn't answer in time"), this.leg = OO, this.name = "SeatRequestTimedOut"
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L703-L771` → after: `L16-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L16-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L16-L36) · [Before (L703-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L703-L771)

```diff
- 
-     function sJ(II) {
-       var JI, iI, EI, gI, uI, PI, qI, GI;
-       let {
-         gameNameWithVariation: jI,
-         knownCustomGame: oI = null
-       } = II;
-       const {
-         t: fI
-       } = (0, MI.D)();
-       (0, wJ.i)();
-       const tI = (0, wJ.m)(),
-         {
-           userContext: aI,
-           isUserContextUpdating: OI
-         } = (0, KI.b)(),
- ... (53 more removed lines; see GitHub link above)
+     const HO = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const OO of this.waiting) OO()
+       }
+       remove() {
+         this.count--
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L773-L824` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L38-L39) · [Before (L773-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L773-L824)

```diff
-         return document.addEventListener("pointerdown", II, !0), document.addEventListener("keydown", JI, !0), () => {
-           document.removeEventListener("pointerdown", II, !0), document.removeEventListener("keydown", JI, !0)
-         }
-       }), []), (0, yI.d)("Enter", (II => {
-         const JI = II.target instanceof Element ? II.target : null;
-         if (II.defaultPrevented || null !== JI && void 0 !== JI && JI.closest("input, textarea, select")) return;
-         const iI = null === JI || void 0 === JI ? void 0 : JI.closest("a, button");
-         iI && iI !== Mi.current || (II.preventDefault(), Zi())
-       })), (0, cI.b)((() => {
-         (0, AI.d)() ? (0, QI.navigateBackOr)(QI.navigateToHomePage) : (0, QI.navigateToHomePage)()
-       }));
-       const ui = lJ.length > 0 || vJ.length > 0,
-         xi = lJ[0],
-         ki = DJ.asksLeader || !RJ.useRejoinLastLobbyButton || 0 === lJ.length,
-         ei = oJ && null === RJ.ownerSocialPreviewWithoutLocation,
-         Pi = aI.getPlayerName() === (null === bJ || void 0 === bJ || null === (JI = bJ.owner) || void 0 === JI ? void 0 : JI.name),
- ... (36 more removed lines; see GitHub link above)
+           this.waiting.add(MO), OO.addEventListener("abort", MO, {
+             once: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1442-L1533` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L42) · [Before (L1442-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1442-L1533)

```diff
-       }), [eI, JI, XI, kI]);
-       (0, pI.useEffect)((() => {
-         nI()
-       }), [nI]);
-       const CI = II => {
-         yI || (cI(!0), mI.e.setGameApproval(eI, JI, II).then((() => {
-           null === xI || void 0 === xI || xI(), XI.current && nI()
-         })).catch((II => {
-           console.error("Failed to set game approval", II)
-         })).finally((() => {
-           XI.current && cI(!1)
-         })))
-       };
-       return (0, PI.jsxs)("div", {
-         className: "ApprovalInfoPopupBody",
-         children: [(0, PI.jsx)(HI.b, {
- ... (76 more removed lines; see GitHub link above)
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1535-L1594` → after: `L44-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L44-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L44-L63) · [Before (L1535-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1535-L1594)

```diff
- 
-     function EI() {
-       const {
-         t: II,
-         selectedLanguage: JI
-       } = (0, rI.D)();
-       return {
-         statusText: JI => II(mI[JI]),
-         rowText: iI => {
-           const mI = (II, iI) => (0, pI.hb)((0, rI.m)(JI.code, II), 0, iI),
-             EI = (JI, iI) => null === iI ? JI : II("studio:approvalWithMinDays", {
-               value: JI,
-               days: iI
-             });
-           switch (iI.kind) {
-             case "ownerAccountAge": {
- ... (44 more removed lines; see GitHub link above)
+     class IO {
+       constructor(OO) {
+         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new TO.c(45e3, OO), this.slow = new TO.c(8e3, (() => {
+           this.countedSlow = !0, HO.add()
+         }))
+       }
+       restart() {
+         HO.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       }
+       stop() {
+         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       }
+       answered() {
+         this.stop(), HO.answer()
+       }
+       socketOpened() {
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1602` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L67) · [Before (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1602)

```diff
-   39209: (II, JI, iI) => {
+   41160: (OO, DO, MO) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1604` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L69-L71) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1604)

```diff
-       c: () => mI
+       c: () => TO,
+       d: () => SO,
+       f: () => HO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1606-L1607` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L73-L74) · [Before (L1606-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1606-L1607)

```diff
-     var pI = iI(66),
-       rI = iI(6468);
+     const TO = 1024,
+       SO = 1024 * TO;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1609-L1618` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L76-L77) · [Before (L1609-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1609-L1618)

```diff
-     function mI() {
-       const [II, JI] = (0, pI.useState)(!1);
-       return (0, pI.useLayoutEffect)((() => {
-         let II = !0;
-         return (0, rI.i)().then((() => {
-           II && JI(!0)
-         })), () => {
-           II = !1
-         }
-       }), []), II
+     function HO(OO) {
+       return (OO / SO).toFixed(1)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1621` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L80) · [Before (L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1621)

```diff
-   38380: (II, JI, iI) => {
+   41434: (OO, DO, MO) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1624-L1628` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L84-L87) · [Before (L1624-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1624-L1628)

```diff
-       g: () => XI,
-       i: () => LI,
-       l: () => qI,
-       m: () => HI,
-       o: () => hI
+       h: () => uO,
+       k: () => IO,
+       n: () => aO,
+       q: () => QO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1630-L1730` → after: `L89-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L89-L99) · [Before (L1630-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1630-L1730)

```diff
-     var pI = iI(792),
-       rI = iI(441),
-       mI = iI(415),
-       EI = iI(38382),
-       gI = iI(468);
-     const wI = {
-       skyblock: [EI.d]
-     };
-     var MI = iI(784),
-       uI = iI(134),
-       xI = iI(5222),
-       kI = iI(32),
-       eI = iI(2421),
-       PI = iI(3153);
-     const DI = {
-       listedVariations: null,
- ... (85 more removed lines; see GitHub link above)
+     var TO = MO(861);
+     const SO = 32 * MO(41160).d,
+       HO = 6144,
+       IO = 4608,
+       uO = 512,
+       kO = function() {
+         const OO = gO(TO.g.maxChunkHorizAddDistance + 1, TO.g.maxChunkVertAddDistance + 1);
+         let DO = OO;
+         for (; LO(DO) < OO;) DO++;
+         return DO
+       }();
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1733-L1740` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L102) · [Before (L1733-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1733-L1740)

```diff
-       var JI, iI, pI;
-       return null !== (JI = null !== (iI = (0, mI.k)() ? function(II) {
-         for (const [JI, iI] of Object.entries(wI)) {
-           const pI = [JI, ...iI.map((II => (0, gI.Tb)(JI, II)))];
-           if (pI.includes(II)) return pI
-         }
-         return null
-       }(II) : null) && void 0 !== iI ? iI : null === (pI = uI.d[II]) || void 0 === pI ? void 0 : pI.listedVariations) && void 0 !== JI ? JI : null
+       return Math.floor(SO * OO / HO)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1746-L1748` → after: `L107-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L107-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L107-L114) · [Before (L1746-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1746-L1748)

```diff
-       if (!pI || 0 === pI.length || pI.includes(II)) return II;
-       const rI = kI.g.getItem((0, PI.n)(II));
-       return rI && pI.includes(rI) ? rI : null !== (JI = null === (iI = uI.d[II]) || void 0 === iI ? void 0 : iI.defaultListedVariation) && void 0 !== JI ? JI : pI[0]
+       let MO = TO.g.maxChunkHorizAddDistance,
+         SO = TO.g.maxChunkVertAddDistance;
+       if (gO(MO + 1, SO + 1) <= DO) return null;
+       for (; gO(MO + 1, SO + 1) > DO && (MO > 0 || SO > 0);) MO > SO ? MO-- : SO--;
+       return {
+         horizontal: MO,
+         vertical: SO
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1770-L1801` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L117-L118) · [Before (L1770-L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1770-L1801)

```diff
-     function LI(II, JI) {
-       const iI = !0 === JI.debugResult.gameRefused,
-         mI = iI || JI.code === pI.n.REQUEST_TO_MATCHMAKING ? (0, eI.k)(JI.message) : null;
-       if (null !== mI) return ZI(II, II((0, eI.o)(mI)), II(eI.n[mI])), !0;
-       if (iI) return async function(II) {
-         const {
-           gameNameWithVariation: JI,
-           lobbyName: iI,
-           shownLobbyName: pI
-         } = wI.gameBridge.latest("connectedGame"), rI = "classic" === JI && (0, gI.s)(iI) ? pI : await (0, MI.i)(II, JI, iI);
-         return "" !== rI ? II("general:cantJoinGame", {
-           game: rI
-         }) : II("general:cantJoinThisGame")
-       }(II).then((iI => {
-         ZI(II, iI, JI.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function LO(OO) {
+       return OO - Math.floor(OO / 6)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1805-L1826` → after: `L122-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L122-L128) · [Before (L1805-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1805-L1826)

```diff
-       !0 !== (null === JI || void 0 === JI ? void 0 : JI.takenDown) ? ZI(II, II("general:cantJoinThisGame"), rI.e.customGameTakenDown.text) : qI(II, "lock", II("studio:gameTakenDownTitle", {
-         game: JI.name
-       }), II("studio:viewInStudio"), JI.schematicId)
-     }
- 
-     function HI() {
-       return (0, mI.y)(wI.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function qI(II, JI, iI, pI, rI) {
-       !0 === await xI.NotificationProvider.showPromptPopup({
-         icon: JI,
-         title: iI,
-         confirmText: pI,
-         cancelText: II("general:cancel")
-       }).getResult() && (0, PI.navigatePreserveSearch)((0, DI.t)((0, EI.d)(rI), "manage"))
-     }
- ... (6 more removed lines; see GitHub link above)
+       const MO = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && DO >= 2 && OO >= 2.5,
+         TO = Math.max(OO, DO);
+       let SO = 0;
+       for (let HO = -TO; HO <= TO; HO++)
+         for (let IO = -TO; IO <= TO; IO++)
+           for (let uO = -TO; uO <= TO; uO++) zO(OO, DO, HO, MO && 1 === Math.abs(IO) ? 0 : IO, uO) && SO++;
+       return SO
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1829-L1836` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L131-L133) · [Before (L1829-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1829-L1836)

```diff
-     function ZI(II, JI, iI) {
-       xI.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: JI,
-         subtitle: iI,
-         confirmText: II("general:ok"),
-         cancelText: ""
-       })
+     function zO(OO, DO, MO, TO, SO) {
+       const HO = MO * MO + SO * SO;
+       return OO === DO ? HO + TO * TO <= OO * OO : OO > DO ? Math.abs(TO) <= DO && HO + TO * TO <= OO * OO : HO <= OO * OO && HO + TO * TO <= DO * DO
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1839` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L136) · [Before (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1839)

```diff
-   12627: (II, JI, iI) => {
+   41446: (OO, DO, MO) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1841-L1842` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L138) · [Before (L1841-L1842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1841-L1842)

```diff
-       b: () => mI,
-       d: () => wI,
+       c: () => RO,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1846-L1847` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L142) · [Before (L1846-L1847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1846-L1847)

```diff
-       n: () => eI,
-       o: () => kI
+       p: () => zO
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1849-L1850` → after: `L144-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L144-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L144-L152) · [Before (L1849-L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1849-L1850)

```diff
-     var pI = iI(955),
-       rI = iI(7172);
+     var TO = MO(41160),
+       SO = MO(41434);
+     const HO = 64 * TO.c,
+       IO = 40 * TO.d,
+       uO = 36 * TO.d,
+       kO = 20 * TO.d,
+       aO = 2 * TO.d,
+       QO = 5 * TO.d,
+       LO = 3 * TO.d;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1853` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L155) · [Before (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1853)

```diff
-       return EI(II) === pI.e.gameOrPluginOnPlayerAuthRejected.code
+       return "footprint" !== OO && "gcPressure" !== OO
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1857` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L159) · [Before (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1857)

```diff
-       return "object" === typeof II && null !== II ? II.code : void 0
+       return gO(OO) ? "wasm memory was refused" : "gcPressure" === OO ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1859` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L161-L165) · [Before (L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1859)

```diff
-     const gI = new Set([pI.e.failedConnectionArgs.code, pI.e.failedConnectionArgs2.code, pI.e.failedConnectionArgs4.code, pI.e.failedConnectionArgs5.code]);
+     const EO = 2 * TO.d,
+       PO = 4 * TO.d,
+       xO = 35 * TO.d + EO + PO,
+       XO = 6.5 * TO.d,
+       pO = 132.5 * TO.c;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1862-L1867` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L168-L169) · [Before (L1862-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1862-L1867)

```diff
-       return "refused" === (null === II || void 0 === II ? void 0 : II.at) && gI.has(II.code)
-     }
-     let MI = 0;
- 
-     function uI() {
-       return MI++, 1 === MI ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       const DO = XO + (0, SO.n)(OO) + OO * pO;
+       return Math.ceil((2 * xO + DO) / HO) * HO
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1871-L1872` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L182) · [Before (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1871-L1872)

```diff
-       var JI;
-       return null !== (JI = Object.keys(rI.b).find((JI => rI.b[JI] === II))) && void 0 !== JI ? JI : null
+       return OO >= SO.d ? CO : ZO
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1875-L1876` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L186-L187) · [Before (L1875-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1875-L1876)

```diff
-     function kI(II) {
-       return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     function sO(OO, DO, MO) {
+       return OO + DO + UO > MO
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L1879-L1882` → after: `L190-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L190-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/172.js#L190-L416) · [Before (L1879-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/172.js#L1879-L1882)

```diff
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? OO => {
+         requestIdleCallback(OO)
+       } : null
+     };
+     class RO {
+       constructor(OO, DO, MO) {
+         let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AO;
+         this.memory = OO, this.readPeakStoredChunks = DO, this.onError = MO, this.clock = TO, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
+           reserves: 0,
+           allocations: 0
+         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
+       }
+       setShed(OO, DO, MO) {
+         this.shedding = {
+           shed: OO,
+ ... (211 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L6) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L11)

```diff
-   38552: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => wI,
-       e: () => kI,
-       f: () => uI,
-       h: () => gI,
-       i: () => xI,
-       k: () => EI
+   42729: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       getShaderKitDownloads: () => QO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L13-L35` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L9) · [Before (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L13-L35)

```diff
-     var pI = iI(2421);
-     let rI = !1;
-     const mI = [];
- 
-     function EI(II) {
-       if (II !== rI) {
-         rI = II;
-         for (const II of mI) II()
-       }
-     }
- 
-     function gI(II) {
-       mI.push(II)
-     }
- 
-     function wI() {
- ... (7 more removed lines; see GitHub link above)
+     var TO = MO(9489);
+     const SO = "low high ultra".split(" ");
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L37-L115` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L11-L19) · [Before (L37-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L37-L115)

```diff
-     function xI(II) {
-       MI.push(II)
-     }
- 
-     function kI() {
-       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
-       return rI || (0, pI.isTextEntry)(II)
-     }
-   },
-   12309: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => EI,
-       d: () => mI
-     });
-     var pI = iI(2658);
-     const rI = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
- ... (63 more removed lines; see GitHub link above)
+     function HO(OO, DO) {
+       var MO, TO;
+       const SO = null !== (MO = null === (TO = /^\/\/ ?(.*)$/m.exec(DO)) || void 0 === TO ? void 0 : TO[1]) && void 0 !== MO ? MO : "";
+       return {
+         name: OO,
+         fileName: OO,
+         detail: /^[^.]*\.?/.exec(SO)[0],
+         blob: () => new Blob([DO], {
+           type: "text/plain"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L127` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L25-L26) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L127)

```diff
-       return II < 15 ? "<15" : II < 30 ? "15-30" : II < 50 ? "30-50" : "50+"
+       const DO = SO.indexOf(OO.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === DO ? SO.length : DO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L130-L131` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L29-L30) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L130-L131)

```diff
-     function mI(II) {
-       return Math.round(10 * II) / 10
+     function uO(OO, DO) {
+       return OO.name.localeCompare(DO.name)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L141-L149` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L34-L36) · [Before (L141-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L141-L149)

```diff
-       if ("error" === II.type) {
-         const {
-           error: JI,
-           filename: iI
-         } = II;
-         return JI instanceof Error && (iI.startsWith(window.location.origin) || iI.startsWith("wasm://"))
-       }
-       const JI = II.reason;
-       if (JI instanceof Error) {
+       const DO = new Map,
+         MO = [];
+       for (const [TO, IO] of OO) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L151-L337` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L38-L41) · [Before (L151-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L151-L337)

```diff
-         const II = `${JI.name}: ${JI.message}`;
-         return !(0, pI.j)(null !== (iI = JI.stack) && void 0 !== iI ? iI : "") && !(0, pI.h)(II) && !(0, pI.i)(II)
-       }
-       return "string" === typeof JI && !(0, pI.h)(JI)
-     }
-   },
-   42918: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => bI
-     });
-     var pI = iI(12),
-       rI = iI(2706),
-       mI = iI(42223),
-       EI = iI(19),
-       gI = iI(2228),
-       wI = iI(42927),
- ... (171 more removed lines; see GitHub link above)
+         const OO = TO.indexOf("/");
+         if (-1 === OO) {
+           TO.endsWith(".wgsl") && MO.push(HO(TO, IO));
+           continue
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L339-L356` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L43-L67) · [Before (L339-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L339-L356)

```diff
-         if (JI !== this.actionBits) {
-           this.actionBits = JI, this.lastRecordMs = Math.max(this.lastRecordMs, II);
-           for (const iI of this.actionsListeners) iI(JI, II)
-         }
-       }
-       getKeyTable() {
-         return this.keyTable ??= function(II, JI) {
-           const iI = new Uint8Array(HI.c.length),
-             pI = new Uint16Array(HI.c.length);
-           iI[0] = 1;
-           for (const rI of ZI) iI[(0, HI.d)(rI)] = 1;
-           for (const [rI, mI] of Object.entries(II)) {
-             if (JI.has(rI)) continue;
-             const II = KI[rI],
-               EI = void 0 === II ? 0 : (0, HI.h)(II);
-             for (const JI of mI) {
- ... (2 more removed lines; see GitHub link above)
+         const uO = TO.slice(0, OO),
+           kO = null !== (SO = DO.get(uO)) && void 0 !== SO ? SO : new Map;
+         kO.set(TO.slice(OO + 1), IO), DO.set(uO, kO)
+       }
+       const kO = [...DO].map((OO => {
+           let [DO, MO] = OO;
+           return function(OO, DO) {
+             var MO;
+             const SO = DO.get("pack.json");
+             return {
+               name: SO && null !== (MO = JSON.parse(SO).name) && void 0 !== MO ? MO : OO,
+               fileName: `${OO}.zip`,
+               detail: [...DO.keys()].join(", "),
+               blob: () => {
+                 const MO = (0, TO.e)([...DO].map((DO => {
+                   let [MO, TO] = DO;
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L358-L374` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L69-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L69-L76) · [Before (L358-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L358-L374)

```diff
-           }
-           return {
-             bound: iI,
-             actionBits: pI
-           }
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(II) {
-         this.typingTarget = II, this.setTyping(this.source.isTyping(II))
-       }
-       setTyping(II) {
-         II && !this.typing ? (this.typing = !0, this.releaseAll()) : !II && this.typing && this.playStateChanged(), this.typing = II
-       }
-       emit(II, JI, iI, pI, rI, mI) {
-         const EI = HI.c[II];
-         this.lastRecordMs = Math.max(this.lastRecordMs, mI);
- ... (1 more removed lines; see GitHub link above)
+           }(DO, MO)
+         })),
+         aO = OO => /^preset_/.test(OO.fileName),
+         QO = OO => Number(/^default\.zip$/.test(OO.fileName));
+       return {
+         packs: kO.filter((OO => !aO(OO))).sort(((OO, DO) => QO(DO) - QO(OO) || uO(OO, DO))),
+         presets: kO.filter(aO).sort(((OO, DO) => IO(OO) - IO(DO) || uO(OO, DO))),
+         apiFiles: MO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L377-L390` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L79) · [Before (L377-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L377-L390)

```diff
- 
-     function nI(II) {
-       var JI;
-       return null !== (JI = II.composedPath()[0]) && void 0 !== JI ? JI : II.target
-     }
- 
-     function CI(II, JI) {
-       return II.push(JI), () => {
-         const iI = II.indexOf(JI); - 1 !== iI && II.splice(iI, 1)
-       }
-     }
-     const FI = "replayInput",
-       NI = new Set([...DI.F, ...DI.j].filter((II => "replayViewerOpen" !== II && "toggleFreeCam" !== II)));
-     let AI = null;
+     const aO = MO(42738);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L393-L418` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L82) · [Before (L393-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L393-L418)

```diff
-       var II;
-       return (null !== (II = rI.d.get("customButtons")) && void 0 !== II ? II : []).filter(uI.d).map((II => II.keycode))
-     }
- 
-     function bI() {
-       return null === AI && "0" !== String(LI.g.getItem(FI)) && (AI = new cI({
-         isInPlay: () => "inGame" === pI.d.get("gameState") && !(0, gI.v)() && !(0, mI.e)() && ! function() {
-           var II, JI;
-           return !0 === (null === (II = (0, eI.e)()) || void 0 === II || null === (JI = II.client) || void 0 === JI ? void 0 : JI.isReplayMode()) || (0, PI.b)()
-         }(),
-         isTyping: MI.e,
-         getBindings: () => ({
-           ...DI.B,
-           customButtons: VI(),
-           pageKeys: (0, wI.h)()
-         }),
- ... (10 more removed lines; see GitHub link above)
+       return kO(new Map(aO.keys().filter((OO => OO.startsWith("./"))).sort().map((OO => [OO.slice(2), aO(OO)]))))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L421` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L85) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L421)

```diff
-   42316: (II, JI, iI) => {
+   9489: (OO, DO, MO) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L423-L428` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L87) · [Before (L423-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L423-L428)

```diff
-       d: () => EI,
-       g: () => DI,
-       h: () => rI,
-       k: () => gI,
-       l: () => MI,
-       n: () => kI
+       e: () => HO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L430-L450` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L89-L95) · [Before (L430-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L430-L450)

```diff
-     var pI = iI(42324);
-     const rI = "data-camera-fade",
-       mI = "data-catches-game-presses",
-       EI = "data-camera-fade-layer";
- 
-     function gI(II) {
-       return II instanceof Element && II.hasAttribute(mI)
-     }
-     let wI = null;
- 
-     function MI(II) {
-       wI = II
-     }
- 
-     function uI() {
-       const II = document.createElement("div"),
- ... (5 more removed lines; see GitHub link above)
+     const TO = Array.from({
+       length: 256
+     }, ((OO, DO) => {
+       let MO = DO;
+       for (let TO = 0; TO < 8; TO++) MO = 1 & MO ? 3988292384 ^ MO >>> 1 : MO >>> 1;
+       return MO >>> 0
+     }));
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L453-L454` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L98-L100) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L453-L454)

```diff
-       const JI = uI();
-       return JI.style[II] = "0", JI.style.height = 100 * pI.d + "%", JI.style.background = "#000000", JI.style.pointerEvents = "auto", kI(JI), JI
+       let DO = 4294967295;
+       for (const MO of OO) DO = TO[255 & (DO ^ MO)] ^ DO >>> 8;
+       return (4294967295 ^ DO) >>> 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L458-L465` → after: `L104-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L104-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L104-L129) · [Before (L458-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L458-L465)

```diff
-       II.setAttribute(mI, "");
-       const JI = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       II.addEventListener("mousedown", PI), II.addEventListener("contextmenu", eI);
-       for (const iI of JI) II.addEventListener(iI, eI);
-       return () => {
-         II.removeAttribute(mI), II.removeEventListener("mousedown", PI), II.removeEventListener("contextmenu", eI);
-         for (const iI of JI) II.removeEventListener(iI, eI)
-       }
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+       const MO = new TextEncoder,
+         TO = {
+           time: (HO = DO).getHours() << 11 | HO.getMinutes() << 5 | Math.floor(HO.getSeconds() / 2),
+           date: Math.max(1980, HO.getFullYear()) - 1980 << 9 | HO.getMonth() + 1 << 5 | HO.getDate()
+         };
+       var HO;
+       const IO = [],
+         uO = [];
+       let kO = 0;
+       for (const zO of OO) {
+         const OO = MO.encode(zO.name),
+           DO = MO.encode(zO.text),
+           HO = SO(DO),
+           aO = new DataView(new ArrayBuffer(30));
+         aO.setUint32(0, 67324752, !0), aO.setUint16(4, 20, !0), aO.setUint16(6, 2048, !0), aO.setUint16(8, 0, !0), aO.setUint16(10, TO.time, !0), aO.setUint16(12, TO.date, !0), aO.setUint32(14, HO, !0), aO.setUint32(18, DO.length, !0), aO.setUint32(22, DO.length, !0), aO.setUint1 … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L469` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L184-L185) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L469)

```diff
-       II.preventDefault(), II.stopPropagation()
+       var DO = HO(OO);
+       return MO(DO)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L473-L534` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L189-L191) · [Before (L473-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L473-L534)

```diff
-       eI(II);
-       const JI = document.activeElement;
-       JI instanceof HTMLElement && JI !== document.body && JI.blur()
-     }
-     class DI {
-       constructor(II) {
-         this.getContainer = II, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(II, JI) {
-         var iI;
-         if (!this.elements && JI <= 0) return;
-         const {
-           fade: pI
-         } = this.getElements(), rI = null !== (iI = wI) && void 0 !== iI ? iI : this.getContainer();
-         pI.parentElement !== rI && rI.appendChild(pI);
-         const mI = this.markHost(JI > 0 ? wI : null, JI >= 1);
- ... (46 more removed lines; see GitHub link above)
+       if (!MO.o(TO, OO)) {
+         var DO = new Error("Cannot find module '" + OO + "'");
+         throw DO.code = "MODULE_NOT_FOUND", DO
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L538-L544` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L199-L200) · [Before (L538-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L538-L544)

```diff
-   42324: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => pI,
-       f: () => rI
-     });
-     const pI = .12,
-       rI = 1 - 2 * pI
+   42745: OO => {
+     OO.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L546-L573` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L202-L203) · [Before (L546-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L546-L573)

```diff
-   42927: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => EI,
-       h: () => gI,
-       j: () => wI
-     });
-     const pI = new Map,
-       rI = [];
- 
-     function mI() {
-       for (const II of rI) II()
-     }
- 
-     function EI(II) {
-       var JI;
-       return pI.set(II, (null !== (JI = pI.get(II)) && void 0 !== JI ? JI : 0) + 1), mI(), () => {
- ... (12 more removed lines; see GitHub link above)
+   42750: OO => {
+     OO.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L575-L616` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L205-L206) · [Before (L575-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L575-L616)

```diff
-   42936: (II, JI, iI) => {
-     iI.d(JI, {
-       b: () => kI,
-       f: () => gI,
-       i: () => xI,
-       k: () => MI,
-       o: () => EI,
-       q: () => uI,
-       u: () => wI
-     });
-     let pI = null,
-       rI = null,
-       mI = null;
- 
-     function EI(II) {
-       pI = II
- ... (26 more removed lines; see GitHub link above)
+   42754: OO => {
+     OO.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L618-L638` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L208-L209) · [Before (L618-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L618-L638)

```diff
-   9698: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => pI,
-       d: () => mI,
-       e: () => rI,
-       i: () => EI,
-       j: () => wI,
-       n: () => gI
-     });
-     const pI = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       rI = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       mI = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       EI = 3;
- 
-     function gI(II) {
-       return void 0 === II ? -1 : rI.indexOf(II)
- ... (5 more removed lines; see GitHub link above)
+   42759: OO => {
+     OO.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L640-L669` → after: `L211-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L211-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/173.js#L211-L329) · [Before (L640-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/173.js#L640-L669)

```diff
-   9704: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => pI,
-       d: () => mI,
-       f: () => gI,
-       h: () => MI
-     });
-     const pI = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((II => `Key${II}`)), ...Array.from({
-         length: 10
-       }, ((II, JI) => `Digit${JI}`)), ...Array.from({
-         length: 12
-       }, ((II, JI) => `F${JI+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((II, JI) => `Numpad${JI}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       rI = new Map(pI.map(((II, JI) => [II, JI])));
- 
- ... (14 more removed lines; see GitHub link above)
+   42761: OO => {
+     OO.exports = "// Blocks randomly crack along edges in textures, mostly near the camera.\n\nconst MIN_DARKEN = 0.2;     // The least a block's cracks darken; 0 is none.\nconst MAX_DARKEN = 0.8;     // The most a block's cracks darken; 1 is black.\nconst MIN_THRESHOLD = 0.01; / … [truncated]
+   },
+   42765: OO => {
+     OO.exports = '{ "apiVersion": 5, "name": "Default", "author": "Bloxd" }\n'
+   },
+   42769: OO => {
+     OO.exports = '{ "apiVersion": 5, "name": "Dissolve", "author": "Bloxd" }\n'
+   },
+   42777: OO => {
+     OO.exports = "// Blocks glow, then vanish, one by one. In strict games they only glow.\n\nconst CYCLE_SECONDS = 20.0;                // Repeating cycle duration.\nconst GLOW_SECONDS = 1.5;                  // Duration of glow effect.\nconst GLOW_COLOUR = vec3f(1.0, 0.45, 0.1) … [truncated]
+   },
+   42786: OO => {
+     OO.exports = '{ "apiVersion": 5, "name": "Invert", "author": "Bloxd" }\n'
+   },
+   42790: OO => {
+ ... (103 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L4)

```diff
-   9729: (II, JI, iI) => {
+   13087: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L6-L7)

```diff
-       d: () => gI,
-       e: () => wI
+       b: () => CO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L9-L12` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L24) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L9-L12)

```diff
-     var pI = iI(5093),
-       rI = iI(4115),
-       mI = iI(5273),
-       EI = iI(1453);
+     var TO = MO(1564),
+       SO = MO(1339),
+       HO = MO(1348),
+       IO = MO.n(HO),
+       uO = MO(63),
+       kO = MO(1989),
+       aO = MO(4925),
+       QO = MO(1489),
+       LO = MO(3994),
+       gO = MO(1951),
+       zO = MO(4848),
+       EO = MO(4557),
+       PO = MO(4987),
+       xO = MO(1410),
+       XO = MO(1386);
+     const pO = 15e3,
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L16` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L29-L31) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L16)

```diff
-         item: JI
+         eventName: MO,
+         inPlace: HO = !1,
+         children: CO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L18-L38` → after: `L33-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L33-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L33-L75) · [Before (L18-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L18-L38)

```diff
-       if ("giftVoucher" === JI.kind) {
-         const II = (0, pI.e)(JI.pack);
-         return null === II ? null : (0, EI.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: II,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const iI = function(II) {
-         switch (II.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: II.multiplier
-             };
-           case "gameGold":
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: KO
+       } = (0, QO.E)(), UO = SO.e[MO], [sO, AO] = (0, uO.useState)((() => Date.now() >= UO.endsAt.getTime())), [RO, jO] = (0, uO.useState)("overall"), eO = function(OO, DO) {
+         const {
+           userContext: MO,
+           isUserContextUpdating: TO
+         } = (0, xO.d)(), SO = `${OO}:${DO}`, [HO, IO] = (0, uO.useState)({
+           requestKey: SO,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, uO.useEffect)((() => {
+           if (TO) return;
+           let HO, uO = !1;
+           const aO = async () => {
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L40-L42` → after: `L77-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L77-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L77-L241) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L40-L42)

```diff
-       }(JI);
-       return null === iI ? null : (0, EI.jsx)(mI.b, {
-         reward: iI
+       }(MO, RO), yO = function(OO) {
+         const DO = (0, uO.useRef)(null),
+           MO = (0, uO.useRef)(0),
+           TO = (0, uO.useRef)(),
+           [SO, HO] = (0, uO.useState)({});
+         return (0, uO.useEffect)((() => {
+           const SO = null === OO || void 0 === OO ? void 0 : OO.entries;
+           if (!SO) return;
+           const IO = new Map(SO.map((OO => [OO.player.name, OO.value]))),
+             uO = DO.current;
+           if (DO.current = IO, null === uO) return;
+           const kO = {};
+           for (const [OO, DO] of IO) {
+             const TO = uO.get(OO);
+             void 0 !== TO && DO > TO && (kO[OO] = {
+               amount: DO - TO,
+ ... (149 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L46-L66` → after: `L245-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L245-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L245-L290) · [Before (L46-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L46-L66)

```diff
-     function wI(II, JI) {
-       switch (II.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, rI.h)(II.pack), detail: JI("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: JI("metaInventory:xpBoostTitle", {
-               multiplier: II.multiplier
-             }), detail: JI("metaInventory:xpBoostDetail", {
-               minutes: II.minutes
-             })
-           };
-         case "gameGold":
-           return {
- ... (5 more removed lines; see GitHub link above)
+     function ZO(OO) {
+       let {
+         event: DO,
+         progress: MO
+       } = OO;
+       const {
+         t: TO
+       } = (0, QO.E)(), SO = null !== MO && DO.prizeGoals.some(((OO, DO) => MO[DO] >= OO.target));
+       let HO = 1 === DO.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return SO && (HO = "gameEvents:prizeEarned"), (0, XO.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, XO.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: TO(HO)
+         }), (0, XO.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+ ... (30 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L69` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L293) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L69)

```diff
-   9714: (II, JI, iI) => {
+   13079: (OO, DO, MO) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L73-L97` → after: `L297-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L297-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L297-L324) · [Before (L73-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L73-L97)

```diff
-     iI(9720);
-     var pI = iI(66),
-       rI = iI(2089),
-       mI = iI(805),
-       EI = iI(2679),
-       gI = iI(9727),
-       wI = iI(1566),
-       MI = iI(2253),
-       uI = iI(1908),
-       xI = iI(2021),
-       kI = iI(2083),
-       eI = iI(2008),
-       PI = iI(6638),
-       DI = iI(7113),
-       LI = iI(1481),
-       XI = iI(6729),
- ... (9 more removed lines; see GitHub link above)
+     var TO = MO(1564),
+       SO = MO(383),
+       HO = MO(5102),
+       IO = MO(5038),
+       uO = MO(5121),
+       kO = MO(6510),
+       aO = MO(1489),
+       QO = MO(27),
+       LO = MO(2341),
+       gO = MO(1812),
+       zO = MO(1940),
+       EO = MO(1348),
+       PO = MO.n(EO),
+       xO = MO(2236),
+       XO = MO(63),
+       pO = MO(80),
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L101-L102` → after: `L329-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L329-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L329-L500) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L101-L102)

```diff
-         item: JI,
-         close: iI
+         leaderboard: MO,
+         children: TO
+       } = OO;
+       const SO = null === (DO = (0, yO.n)()) || void 0 === DO ? void 0 : DO.gameSide;
+       return void 0 === SO ? (0, iO.jsx)(iO.Fragment, {
+         children: TO
+       }) : (0, iO.jsx)(SO, {
+         leaderboard: MO,
+         children: TO
+       })
+     }
+     var WO = MO(2034),
+       fO = MO(2090),
+       NO = MO(1326),
+       lO = MO(1192),
+       dO = MO(6472);
+ ... (156 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L108-L121` → after: `L504-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L504-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L504-L521) · [Before (L108-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L108-L121)

```diff
-       } = (0, LI.b)(), {
-         friends: EI
-       } = (0, qI.l)(), gI = (0, pI.useMemo)((() => (0, qI.f)(EI).slice(0, 5)), [EI]), [xI, kI] = (0, pI.useState)(""), [PI, DI] = (0, pI.useState)(null), [XI, hI] = (0, pI.useState)(null), FI = (0, pI.useRef)(null), NI = async II => {
-         const pI = II.trim();
-         if ("" === pI || null !== PI) return;
-         DI(pI), hI(null);
-         const EI = await (0, nI.e)(mI, JI.id, pI);
-         if (DI(null), "gifted" === EI) return MI.k.showMessage({
-           translationKey: "metaInventory:gifted",
-           params: {
-             name: pI
-           }
-         }), void iI();
-         hI(rI(`metaInventory:giftError_${EI}`))
+       } = (0, KO.d)(), HO = (0, zD.b)(), [IO, uO] = (0, XO.useState)(null), [kO, aO] = (0, XO.useState)(null), [QO, LO] = (0, XO.useState)(!1), gO = (0, XO.useCallback)((() => {
+         aO(null), JO.d.getFeaturedGames(TO).then((OO => {
+           HO.current && uO(OO.slots)
+         })).catch((OO => {
+           console.error("Failed to get featured games", OO), HO.current && aO("Failed to load featured games")
+         }))
+       }), [TO, HO]);
+       (0, XO.useEffect)((() => {
+         gO()
+       }), [gO]);
+       const EO = (OO, DO) => {
+         QO || (LO(!0), JO.d.setFeaturedGame(TO, OO, DO).then((() => {
+           HO.current && gO()
+         })).catch((OO => {
+           console.error("Failed to set featured game", OO), HO.current && aO("Failed to update the featured slot")
+         })).finally((() => {
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L124-L126` → after: `L524-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L524-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L524-L535) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L124-L126)

```diff
-         className: "PromptGenericPopup MetaInventoryGiftPopup",
-         children: [(0, CI.jsxs)("div", {
-           className: "MetaInventoryGiftPopupHead",
+         className: "FeaturedGamesPopupBody",
+         children: [(0, iO.jsx)(ED.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: "Featured Games"
+         }), !IO && !kO && (0, iO.jsx)("div", {
+           className: "FeaturedGamesPopupLoader",
+           children: (0, iO.jsx)(hO.c, {})
+         }), kO && (0, iO.jsx)("div", {
+           className: "FeaturedGamesPopupError",
+           children: kO
+         }), IO && (0, iO.jsxs)(iO.Fragment, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L128-L141` → after: `L537-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L537-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L537-L601) · [Before (L128-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L128-L141)

```diff
-             className: "MetaInventoryItemArt",
-             children: (0, CI.jsx)(cI.d, {
-               item: JI
-             })
-           }), (0, CI.jsxs)("div", {
-             children: [(0, CI.jsx)("div", {
-               className: "PromptGenericPopupTitle SmallTextBold",
-               children: rI("metaInventory:giftTitle", {
-                 name: (0, ZI.h)(JI.pack)
-               })
-             }), (0, CI.jsx)("div", {
-               className: "MetaInventoryItemDetail",
-               children: rI("metaInventory:giftFree")
-             })]
+             className: "FeaturedGamesPopupSlots",
+             children: IO.map((OO => {
+               const MO = OO.schematicId === DO,
+                 TO = null === OO.schematicId,
+                 {
+                   categoryGroup: HO
+                 } = SO.$[OO.slotId];
+               return (0, iO.jsxs)("div", {
+                 className: "FeaturedGamesPopupSlot",
+                 children: [(0, iO.jsx)(PD, {
+                   preview: OO.preview,
+                   isBroken: !TO
+                 }), (0, iO.jsxs)("div", {
+                   className: "FeaturedGamesPopupSlotText",
+                   children: [(0, iO.jsxs)("div", {
+                     className: "FeaturedGamesPopupSlotLabel",
+ ... (49 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L187` → after: `L606-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L606-L611) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L187)

```diff
-     var NI = iI(5220);
+     var XD = MO(7296),
+       pD = MO(6562),
+       wD = MO(7046),
+       CD = MO(2136);
+     const ZD = 8,
+       KD = 12;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L189-L196` → after: `L613-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L613-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L613-L635) · [Before (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L189-L196)

```diff
-     function AI(II, JI, iI) {
-       if (null === II.expiresAt) return JI("metaInventory:noExpiry");
-       if (II.expiresAt <= iI) return JI("metaInventory:expired");
-       const pI = (0, NI.d)(Math.ceil((II.expiresAt - iI) / 6e4));
-       return "blockPass" === II.source ? JI("metaInventory:expiresWithSeason", {
-         time: pI
-       }) : JI("metaInventory:expiresIn", {
-         time: pI
+     function UD(OO) {
+       let {
+         customLobbies: DO,
+         favouriteLobbies: MO,
+         toggleLikeLobby: TO,
+         showReport: SO
+       } = OO;
+       const [HO, IO] = (0, XO.useState)(ZD);
+       return (0, XO.useEffect)((() => {
+         if (HO >= DO.length) return;
+         let OO = !0;
+         return (0, CD.d)().then((() => {
+           OO && IO(HO + KD)
+         })), () => {
+           OO = !1
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L199-L200` → after: `L638-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L638-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L638-L658) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L199-L200)

```diff
-     var VI = iI(9736),
-       bI = iI(9743);
+     var sD = MO(7050),
+       AD = MO(7069),
+       RD = MO(7027),
+       jD = MO(2139),
+       eD = MO(7233),
+       yD = MO(3064),
+       iD = MO(2153);
+     var YD = MO(12886);
+     var WD = MO(13100);
+     const fD = (0, QD.e)() ? (0, XO.lazy)((() => Promise.all([MO.e(275), MO.e(320), MO.e(273), MO.e(324), MO.e(304)]).then((() => MO(44226))))) : null;
+ 
+     function ND() {
+       const {
+         gameNameWithVariation: OO
+       } = (0, tO.z)();
+       if ((0, XO.useEffect)(jD.t, []), OO && (0, OD.s)(OO)) return (0, iO.jsx)(lD, {
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L204-L206` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L662) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L204-L206)

```diff
-         item: JI,
-         busy: iI,
-         onAct: pI
+         urlId: DO
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L210-L229` → after: `L666-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L666-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L666-L701) · [Before (L210-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L210-L229)

```diff
-       } = (0, wI.D)(), mI = () => {
-         pI(JI)
-       };
-       switch (JI.kind) {
-         case "xpBoost":
-           return (0, CI.jsx)(eI.p, {
-             className: "MetaInventoryItemAction",
-             disabled: iI,
-             onClick: mI,
-             children: rI("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, CI.jsx)(eI.g, {
-             className: "MetaInventoryItemAction",
-             disabled: iI,
- ... (4 more removed lines; see GitHub link above)
+       } = (0, aO.E)(), {
+         userContext: TO,
+         isUserContextUpdating: SO
+       } = (0, KO.d)(), HO = (0, XO.useMemo)((() => (0, FO.f)(DO)), [DO]);
+       (0, XO.useMemo)((() => {
+         if (null === HO) return;
+         const OO = BO.userContextManager.peekCurrentUserContext();
+         (null !== OO ? JO.d.getGame(OO, HO.schematicId) : BO.userContextManager.getCurrentUserContext().then((OO => JO.d.getGame(OO, HO.schematicId)))).catch((OO => {
+           null === (0, JO.j)(OO) && console.error(`Failed to get the custom game ${HO.schematicId}`, OO), (0, FO.d)(DO)
+         }))
+       }), [HO, DO]);
+       const [IO, uO] = (0, XO.useState)(null), kO = (0, mO.e)();
+       (0, XO.useEffect)((() => {
+         if (null !== HO || SO) return;
+         let OO = !0;
+         return JO.d.getGameByUrlId(TO, DO).then((TO => {
+ ... (20 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L235-L238` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L707-L708) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L235-L238)

```diff
-         stack: JI,
-         busy: iI,
-         newIds: rI,
-         onAct: mI
+         gameNameWithVariation: NO,
+         knownCustomGame: lO = null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L242-L283` → after: `L712-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L712-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L712-L768) · [Before (L242-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L242-L283)

```diff
-       } = (0, wI.D)(), [gI, MI] = (0, pI.useState)(!1), [uI] = JI.items, xI = JI.items.some((II => rI.has(II.id))), {
-         title: kI,
-         detail: PI
-       } = (0, cI.e)(uI, EI), DI = () => {
-         MI((II => !II))
-       };
-       return (0, CI.jsxs)("div", {
-         className: "MetaInventoryItem",
-         onClick: DI,
-         children: [xI && (0, CI.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: EI("metaInventory:new")
-         }), (0, CI.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, CI.jsx)(cI.d, {
-             item: uI
- ... (26 more removed lines; see GitHub link above)
+       } = (0, aO.E)();
+       (0, kD.f)();
+       const hO = (0, kD.j)(),
+         {
+           userContext: BO,
+           isUserContextUpdating: mO
+         } = (0, KO.d)(),
+         FO = (0, RD.f)(),
+         VO = (0, oO.useNavigatePreserveSearch)(),
+         OD = (0, tO.z)(),
+         QD = (0, XO.useMemo)((() => NO ? {
+           gameNameWithVariation: NO
+         } : OD), [NO, OD]),
+         zD = (0, HD.n)(QD),
+         ED = (0, XO.useMemo)((() => {
+           const OO = (0, WD.x)(zD.gameNameWithVariation);
+ ... (41 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L286-L288` → after: `L811-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L811-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L811-L824) · [Before (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L286-L288)

```diff
-             item: uI,
-             busy: iI,
-             onAct: mI
+             className: "GameInformationButton",
+             padDefaultFocus: LM,
+             disabled: PD.requested,
+             onClick: () => {
+               wM()
+             },
+             children: (0, iO.jsxs)("div", {
+               className: "GameInformationButtonInner",
+               children: [LM && !PD.requested && (0, iO.jsxs)(iO.Fragment, {
+                 children: [(0, iO.jsx)(rO.b, {
+                   name: "play"
+                 }), " "]
+               }), (0, yD.d)(dO, PD, "homePage:quickPlay")]
+             })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L290` → after: `L826-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L826-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L826-L1309) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L290)

```diff
-         })]
+         });
+       (0, XO.useEffect)((() => {
+         if (!lD || mO) return;
+         let OO = !0;
+         const DO = (0, DD.w)(ED.gameNameWithVariation);
+         return JO.d.getGame(BO, DO).then((DO => {
+           OO && (DO.takenDown ? BD({
+             ownGame: DO
+           }) : uM(DO))
+         })).catch((DO => {
+           const MO = null !== (0, JO.j)(DO);
+           MO || console.error("Failed to get Custom Game information", DO), OO && (MO ? BD({
+             ownGame: null
+           }) : (0, oO.navigateToHomePage)())
+         })), JO.d.getFavouriteGames(BO).then((MO => {
+           OO && FD((OO => ({
+ ... (468 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L296` → after: `L1315-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1315-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1315-L1317) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L296)

```diff
-         boost: JI
+         variation: DO,
+         isSelected: MO,
+         children: SO
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L298-L306` → after: `L1319-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1319-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1319-L1346) · [Before (L298-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L298-L306)

```diff
-       const {
-         t: iI
-       } = (0, wI.D)();
-       return (0, CI.jsx)("span", {
-         className: "MetaInventorySectionNote",
-         children: iI("metaInventory:running", {
-           multiplier: JI.multiplier,
-           minutes: Math.max(1, Math.ceil(JI.endsInMs / 6e4))
-         })
+       const aO = aD.c[DO],
+         LO = (0, IO.l)(DO, (0, IO.m)(aO)),
+         gO = (0, HO.h)(LO),
+         zO = (0, uO.e)([(0, IO.i)(DO, (0, IO.d)(aO))]);
+       return (0, iO.jsxs)(TO.b, {
+         as: oO.LinkPreserveSearch,
+         level: 3,
+         surface: "raised",
+         to: (0, WO.A)(DO),
+         replace: !0,
+         className: PO()("GameInformationVariation", kO.i, {
+           SelectedGameInformationVariation: MO
+         }),
+         onClick: OO => {
+           if (!(0, VO.e)(OO)) return;
+           const MO = (0, wO.o)(DO);
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L312-L317` → after: `L1369-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1369-L1370) · [Before (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L312-L317)

```diff
-         title: JI,
-         stacks: iI,
-         busy: pI,
-         newIds: rI,
-         onAct: mI,
-         note: EI
+         info: DO,
+         className: MO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L319-L331` → after: `L1372-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1372-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1372-L1407) · [Before (L319-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L319-L331)

```diff
-       return 0 === iI.length ? null : (0, CI.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, CI.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [JI, EI]
-         }), (0, CI.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: iI.map((II => (0, CI.jsx)(jI, {
-             stack: II,
-             busy: pI,
-             newIds: rI,
-             onAct: mI
-           }, II.key)))
+       const {
+         statusText: TO,
+         rowText: SO
+       } = (0, zO.d)();
+       return (0, EO.jsxs)("div", {
+         className: gO()("GameApprovalInfoDetails", MO),
+         children: [(0, EO.jsxs)("div", {
+           className: gO()("GameApprovalInfoSummary", DO.overallPassed ? "Passed" : "Failed"),
+           children: [(0, EO.jsx)(QO.b, {
+             name: DO.overallPassed ? "circle-check" : "circle-xmark"
+           }), (0, EO.jsx)("span", {
+             children: TO(DO.status)
+           })]
+         }), DO.rows.length > 0 && (0, EO.jsx)("div", {
+           className: "GameApprovalInfoRows",
+           children: DO.rows.map((OO => {
+ ... (20 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L336` → after: `L1415-L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1415-L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1415-L1431) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L336)

```diff
-     function sI() {
+     function wO(OO) {
+       XO.NotificationProvider.showCustomPopup({
+         body: () => (0, EO.jsx)(CO, {
+           ...OO
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
+     }
+ 
+     function CO(OO) {
+       let {
+         schematicId: DO,
+         canOverride: MO,
+         onApprovalChanged: LO
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L339-L342` → after: `L1434-L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1434-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1434-L1442) · [Before (L339-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L339-L342)

```diff
-       } = (0, wI.D)(), JI = (0, kI.useNavigatePreserveSearch)(), iI = (0, rI.r)(), {
-         userContext: HI,
-         isUserContextUpdating: qI
-       } = (0, LI.b)(), ZI = (0, nI.z)(HI), KI = (0, nI.l)(), [yI, cI] = (0, pI.useState)(!1);
+       } = (0, xO.E)(), {
+         userContext: zO
+       } = (0, uO.d)(), XO = (0, IO.b)(), [wO, CO] = (0, TO.useState)(null), [ZO, KO] = (0, TO.useState)(null), [UO, sO] = (0, TO.useState)(!1), AO = (0, TO.useCallback)((() => {
+         KO(null), HO.d.getGameApprovalInfo(zO, DO).then((OO => {
+           XO.current && CO(OO)
+         })).catch((OO => {
+           console.error("Failed to get game approval info", OO), XO.current && KO(gO("studio:approvalLoadFailed"))
+         }))
+       }), [zO, DO, XO, gO]);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L344-L352` → after: `L1444-L1453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1444-L1453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1444-L1453) · [Before (L344-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L344-L352)

```diff
-         EI.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), (0, VI.d)()
-       }), [iI.key]);
-       const NI = () => {
-         const II = (0, kI.getPreviousLocation)();
-         null === II || II.startsWith("/play") ? JI((0, mI.i)({
-           name: HI.getPlayerName()
-         })) : JI(-1)
+         AO()
+       }), [AO]);
+       const RO = OO => {
+         UO || (sO(!0), HO.d.setGameApproval(zO, DO, OO).then((() => {
+           null === LO || void 0 === LO || LO(), XO.current && AO()
+         })).catch((OO => {
+           console.error("Failed to set game approval", OO)
+         })).finally((() => {
+           XO.current && sO(!1)
+         })))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L410-L466` → after: `L1456-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1456-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1456-L1512) · [Before (L410-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L410-L466)

```diff
-         className: "MetaInventoryPage",
-         children: [(0, CI.jsx)("div", {
-           className: "MetaInventoryPageBackground",
-           children: (0, CI.jsx)("div", {
-             className: "MetaInventoryPageBackgroundTexture",
-             style: {
-               backgroundImage: `url(${gI})`
-             }
-           })
-         }), (0, CI.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, CI.jsx)(PI.d, {
-             onClick: NI,
-             children: II("general:back")
-           })
-         }), (0, CI.jsxs)("div", {
- ... (41 more removed lines; see GitHub link above)
+         className: "ApprovalInfoPopupBody",
+         children: [(0, EO.jsx)(pO.b, {
+           role: "heading",
+           "aria-level": 1,
+           children: gO("studio:approvalTitle")
+         }), !wO && !ZO && (0, EO.jsx)("div", {
+           className: "ApprovalInfoPopupLoader",
+           children: (0, EO.jsx)(kO.c, {})
+         }), ZO && (0, EO.jsx)("div", {
+           className: "ApprovalInfoPopupError",
+           children: ZO
+         }), wO && (0, EO.jsxs)(EO.Fragment, {
+           children: [(0, EO.jsx)(PO, {
+             info: wO
+           }), MO && (0, EO.jsxs)("div", {
+             className: "ApprovalInfoPopupActions",
+ ... (41 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L486` → after: `L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1520) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L486)

```diff
-   9736: (II, JI, iI) => {
+   9492: (OO, DO, MO) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L488-L489` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1522-L1523) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L488-L489)

```diff
-       d: () => uI,
-       g: () => MI
+       c: () => uO,
+       d: () => IO
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L491-L496` → after: `L1525-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1525-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1525-L1534) · [Before (L491-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L491-L496)

```diff
-     var pI = iI(66),
-       rI = iI(453),
-       mI = iI(1429),
-       EI = iI(1441),
-       gI = iI(1857),
-       wI = iI(5422);
+     var TO = MO(390),
+       SO = MO(1489);
+     const HO = {
+       manuallyApproved: "studio:approvalStatusManuallyApproved",
+       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+       manuallyDenied: "studio:approvalStatusManuallyDenied",
+       autoApproved: "studio:approvalStatusAutoApproved",
+       notApproved: "studio:approvalStatusNotApproved",
+       notIndexed: "studio:approvalStatusNotIndexed"
+     };
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L499-L512` → after: `L1537-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1537-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1537-L1599) · [Before (L499-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L499-L512)

```diff
-       const II = (0, mI.f)();
-       if (function() {
-           const [II, JI] = (0, pI.useState)((() => gI.NotificationProvider.hasPopup()));
-           return (0, pI.useEffect)((() => {
-             const II = () => {
-               JI(gI.NotificationProvider.hasPopup())
-             };
-             return II(), gI.NotificationProvider.subscribePopupChanges(II)
-           }), []), II
-         }()) return "other";
-       if (0 === II.length) return null;
-       if ((0, EI.l)(II)) return "hub";
-       const JI = (0, EI.r)(II);
-       return JI === rI.r.SETTINGS ? "settings" : JI === rI.r.SEASON_PASS && (0, wI.C)() ? "blockPass" : "other"
+       const {
+         t: OO,
+         selectedLanguage: DO
+       } = (0, SO.E)();
+       return {
+         statusText: DO => OO(HO[DO]),
+         rowText: MO => {
+           const HO = (OO, MO) => (0, TO.ib)((0, SO.q)(DO.code, OO), 0, MO),
+             IO = (DO, MO) => null === MO ? DO : OO("studio:approvalWithMinDays", {
+               value: DO,
+               days: MO
+             });
+           switch (MO.kind) {
+             case "ownerAccountAge": {
+               const DO = MO.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+ ... (47 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L516-L518` → after: `L1610-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1610-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1610-L1618) · [Before (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L516-L518)

```diff
-       mI.b.close({
-         gameState: "landingPage"
-       })
+       const [OO, DO] = (0, TO.useState)(!1);
+       return (0, TO.useLayoutEffect)((() => {
+         let OO = !0;
+         return (0, SO.d)().then((() => {
+           OO && DO(!0)
+         })), () => {
+           OO = !1
+         }
+       }), []), OO
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L521-L529` → after: `L1621-L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1621-L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1621-L1680) · [Before (L521-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L521-L529)

```diff
-   9743: (II, JI, iI) => {
-     function pI(II) {
-       switch (II.kind) {
-         case "giftVoucher":
-           return `voucher:${II.pack}`;
-         case "xpBoost":
-           return `boost:${II.multiplier}:${II.minutes}`;
-         case "gameGold":
-           return `gold:${II.currency}:${II.amount}`
+   13100: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => PO,
+       h: () => XO,
+       l: () => xO,
+       p: () => wO,
+       t: () => pO,
+       x: () => CO
+     });
+     var TO = MO(685),
+       SO = MO(372),
+       HO = MO(355),
+       IO = MO(13104),
+       uO = MO(390);
+     const kO = {
+       skyblock: [IO.b]
+ ... (44 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L533-L538` → after: `L1684-L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1684-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1684-L1701) · [Before (L533-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L533-L538)

```diff
-     function rI(II) {
-       const JI = new Map;
-       for (const rI of II) {
-         var iI;
-         const II = pI(rI);
-         JI.set(II, [...null !== (iI = JI.get(II)) && void 0 !== iI ? iI : [], rI])
+     function XO(OO, DO) {
+       const MO = QO.g[OO.schematicId];
+       return {
+         listedVariations: [],
+         backgroundImage: (0, LO.f)(OO, "large"),
+         badges: [],
+         category: OO.gameCategory,
+         title: void 0 !== (null === MO || void 0 === MO ? void 0 : MO.title) ? DO(MO.title) : OO.name,
+         variationTitle: null,
+         description: void 0 !== (null === MO || void 0 === MO ? void 0 : MO.description) ? DO(MO.description) : OO.description,
+         ownerSocialPreviewWithoutLocation: "owner" in OO ? OO.owner : null,
+         ccu: OO.ccu,
+         favourites: OO.favourites,
+         isFavourite: null,
+         useRejoinLastLobbyButton: "persistWorld" in OO ? OO.persistWorld : null,
+         showWorldsInsteadOfCustomLobbies: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L540-L547` → after: `L1703-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1703-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1703-L1737) · [Before (L540-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L540-L547)

```diff
-       return [...JI.entries()].map((II => {
-         let [JI, iI] = II;
-         return {
-           key: JI,
-           items: [...iI].sort(((II, JI) => {
-             var iI, pI;
-             return (null !== (iI = II.expiresAt) && void 0 !== iI ? iI : 1 / 0) - (null !== (pI = JI.expiresAt) && void 0 !== pI ? pI : 1 / 0) || II.createdAt - JI.createdAt
-           }))
+     }
+ 
+     function pO(OO, DO, MO, HO) {
+       var IO;
+       const uO = OO => {
+           const MO = (0, TO.w)(OO),
+             SO = DO.find((DO => "custom" === DO.type ? DO.schematicId === MO : DO.gameNameWithVariation === OO));
+           return SO ? [...SO.recentLobbies] : []
+         },
+         kO = (0, zO.getRecentGameNameWithVariationLobbiesKey)(OO),
+         aO = null !== (IO = gO.g.getItem(kO)) && void 0 !== IO ? IO : [],
+         QO = [...uO(OO), ...aO],
+         LO = [];
+       for (const TO of QO)(0, SO.H)(TO) && !LO.includes(TO) && LO.push(TO);
+       let EO = QO;
+       if (MO) {
+ ... (19 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L549` → after: `L1739-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1739-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1739-L1740) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L549)

```diff
-       }))
+         return null
+       }(OO) : null) && void 0 !== MO ? MO : null === (TO = QO.c[OO]) || void 0 === TO ? void 0 : TO.listedVariations) && void 0 !== DO ? DO : null
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L552-L553` → after: `L1753-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1753-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1753-L1837) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L552-L553)

```diff
-       b: () => rI
-     })
+       d: () => xO,
+       g: () => XO
+     });
+     var TO = MO(662),
+       SO = MO(861),
+       HO = MO(685),
+       IO = MO(1309),
+       uO = MO(372),
+       kO = MO(2601),
+       aO = MO(3073),
+       QO = MO(1989),
+       LO = MO(1804),
+       gO = MO(1415),
+       zO = MO(12880),
+       EO = MO(2005),
+       PO = MO(2028);
+ ... (69 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L555-L557` → after: `L1839-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L1839-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/174.js#L1839-L1891) · [Before (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/174.js#L555-L557)

```diff
-   9720: () => {},
-   9727: II => {
-     II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
+   12880: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => HO,
+       f: () => kO,
+       g: () => IO,
+       j: () => QO,
+       l: () => LO,
+       p: () => zO,
+       r: () => gO
+     });
+     var TO = MO(861),
+       SO = MO(7078);
+ 
+     function HO(OO) {
+       return IO(OO) === TO.d.gameOrPluginOnPlayerAuthRejected.code
+     }
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L4)

```diff
-   9729: (II, JI, iI) => {
+   38667: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L7` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L8-L11) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L7)

```diff
-       e: () => wI
+       e: () => QO,
+       h: () => uO,
+       i: () => LO,
+       j: () => IO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L9-L12` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L13-L15) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L9-L12)

```diff
-     var pI = iI(5093),
-       rI = iI(4115),
-       mI = iI(5273),
-       EI = iI(1453);
+     var TO = MO(2341);
+     let SO = !1;
+     const HO = [];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L15-L25` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L18-L20) · [Before (L15-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L15-L25)

```diff
-       let {
-         item: JI
-       } = II;
-       if ("giftVoucher" === JI.kind) {
-         const II = (0, pI.e)(JI.pack);
-         return null === II ? null : (0, EI.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: II,
-           alt: "",
-           draggable: !1
-         })
+       if (OO !== SO) {
+         SO = OO;
+         for (const OO of HO) OO()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L71-L78` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L25) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L71-L78)

```diff
-       switch (II.kind) {
-         case "giftVoucher":
-           return `voucher:${II.pack}`;
-         case "xpBoost":
-           return `boost:${II.multiplier}:${II.minutes}`;
-         case "gameGold":
-           return `gold:${II.currency}:${II.amount}`
-       }
+       HO.push(OO)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L81-L97` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L28-L29) · [Before (L81-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L81-L97)

```diff
-     function rI(II) {
-       const JI = new Map;
-       for (const rI of II) {
-         var iI;
-         const II = pI(rI);
-         JI.set(II, [...null !== (iI = JI.get(II)) && void 0 !== iI ? iI : [], rI])
-       }
-       return [...JI.entries()].map((II => {
-         let [JI, iI] = II;
-         return {
-           key: JI,
-           items: [...iI].sort(((II, JI) => {
-             var iI, pI;
-             return (null !== (iI = II.expiresAt) && void 0 !== iI ? iI : 1 / 0) - (null !== (pI = JI.expiresAt) && void 0 !== pI ? pI : 1 / 0) || II.createdAt - JI.createdAt
-           }))
-         }
- ... (1 more removed lines; see GitHub link above)
+     function kO() {
+       return SO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L99-L116` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L31) · [Before (L99-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L99-L116)

```diff
-     iI.d(JI, {
-       b: () => rI
-     })
-   },
-   38690: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => eI
-     });
-     var pI = iI(66),
-       rI = iI(1630),
-       mI = iI(1566),
-       EI = iI(114),
-       gI = iI(38698),
-       wI = iI(1481),
-       MI = iI(2008),
-       uI = iI(2346),
- ... (2 more removed lines; see GitHub link above)
+     const aO = [];
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L118-L195` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L33-L34) · [Before (L118-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L118-L195)

```diff
-     function eI(II) {
-       var JI;
-       let {
-         onRenamed: iI,
-         passEscape: eI = !1,
-         autoFocus: PI = !1
-       } = II;
-       const {
-         t: DI
-       } = (0, mI.D)(), {
-         userContext: LI
-       } = (0, wI.b)(), [XI, HI] = (0, pI.useState)(null !== (JI = LI.getPlayerName()) && void 0 !== JI ? JI : ""), [qI, hI] = (0, pI.useState)(null), [ZI, KI] = (0, pI.useState)(!1), yI = (0, pI.useRef)(null), cI = (0, pI.useRef)(iI);
-       cI.current = iI;
-       const nI = (0, pI.useRef)(!0);
- 
-       function CI(II) {
- ... (62 more removed lines; see GitHub link above)
+     function QO() {
+       for (const OO of aO) OO()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L212` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L38) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L212)

```diff
-       return rI.featureFlags.useLogin && (null !== II.loggedInInfo || II.isLoggedIn())
+       aO.push(OO)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L215-L236` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L41-L43) · [Before (L215-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L215-L236)

```diff
-     function xI(II) {
-       let {
-         className: JI
-       } = II;
-       const {
-         t: iI
-       } = (0, pI.D)(), {
-         userContext: rI
-       } = (0, EI.b)();
-       return uI(rI) ? (0, MI.jsxs)(gI.Q, {
-         onClick: () => {
-           (0, mI.g)(rI.whamm)
-         },
-         analyticsClick: {
-           id: "auth.sign_out",
-           value: rI.type
- ... (6 more removed lines; see GitHub link above)
+     function gO() {
+       let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return SO || (0, TO.isTextEntry)(OO)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L239-L241` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L46-L49) · [Before (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L239-L241)

```diff
-   42092: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       default: () => ri
+   12580: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO,
+       i: () => HO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L243-L274` → after: `L51-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L51-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L51-L63) · [Before (L243-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L243-L274)

```diff
-     var pI = iI(66),
-       rI = iI(2089),
-       mI = iI(805),
-       EI = iI(468),
-       gI = iI(2207),
-       wI = iI(1630),
-       MI = iI(2114),
-       uI = iI(2066),
-       xI = iI(5596);
-     const kI = {
-       retries: 2,
-       minTimeout: 2e3
-     };
-     var eI = iI(1477),
-       PI = iI(2200),
-       DI = iI(1481),
- ... (16 more removed lines; see GitHub link above)
+     var TO = MO(2576);
+     const SO = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       HO = OO => "string" === typeof OO.icon && "" !== OO.icon && "string" === typeof OO.keycode && SO.test(OO.keycode),
+       IO = OO => "Space" === OO ? "_" : TO.d[OO]
+   },
+   41819: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => HO,
+       h: () => IO,
+       i: () => uO
+     });
+     let TO = !1;
+     const SO = [];
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L276-L298` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L65-L66) · [Before (L276-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L276-L298)

```diff
-     function WI(II) {
-       let {
-         status: JI,
-         shownName: iI,
-         onRetry: pI
-       } = II;
-       const {
-         t: rI
-       } = (0, XI.D)();
-       return (0, bI.jsxs)("div", {
-         className: "PlayerProfileCentredMessage PlayerProfileError",
-         children: [(0, bI.jsx)(AI.d, {
-           name: "face-dizzy"
-         }), (0, bI.jsx)("div", {
-           className: "PlayerProfileErrorText",
-           children: "notFound" === JI ? rI("socialBar:playerNotFound", {
- ... (7 more removed lines; see GitHub link above)
+     function HO() {
+       return TO
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L303-L325` → after: `L70-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L70-L73) · [Before (L303-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L303-L325)

```diff
-       let {
-         icon: JI,
-         label: iI,
-         value: pI,
-         tone: rI
-       } = II;
-       return (0, bI.jsxs)(GI.d, {
-         level: 3,
-         className: `PlayerProfileStat PlayerProfileStat--${rI}`,
-         children: [(0, bI.jsx)(AI.d, {
-           name: JI,
-           className: "PlayerProfileStatIcon"
-         }), (0, bI.jsxs)("div", {
-           className: "PlayerProfileStatText",
-           children: [(0, bI.jsx)("div", {
-             className: "PlayerProfileStatLabel SmallTextLight",
- ... (7 more removed lines; see GitHub link above)
+       if (TO === OO) return !1;
+       TO = OO;
+       for (const DO of SO) DO();
+       return !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L330-L342` → after: `L77-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L77-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L77-L115) · [Before (L330-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L330-L342)

```diff
-       var JI;
-       let {
-         profile: iI
-       } = II;
-       const {
-         t: pI,
-         selectedLanguage: rI
-       } = (0, XI.D)();
-       let mI = pI("homePage:profileUnknown");
-       if (iI.lastOnline) {
-         const II = (0, XI.m)(rI.code, "homePage:profileTimeAgo");
-         mI = pI("homePage:profileTimeAgo", {
-           time: (0, EI.hb)(II, iI.lastOnline, Date.now())
+       SO.push(OO)
+     }
+   },
+   42568: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO
+     });
+     class TO {
+       constructor(OO) {
+         this.events = OO, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(OO, DO) {
+         if (null === OO) return this.recent.length = 0, void this.endEpisode(DO);
+         if (this.sampleSum += OO, this.sampleCount++, this.recent.push(OO), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, OO), this.episode.sum += OO, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const MO = function(OO) {
+           let DO = 0;
+ ... (23 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L345-L375` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L118-L123) · [Before (L345-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L345-L375)

```diff
-       let gI = pI("homePage:profileUnknown");
-       iI.accountCreatedAt && (gI = new Date(iI.accountCreatedAt).toLocaleDateString(void 0, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       }));
-       const wI = null !== (JI = iI.matchesPlayed) && void 0 !== JI ? JI : 0;
-       return (0, bI.jsxs)("div", {
-         className: "PlayerProfileStats",
-         children: [!0 !== iI.timePlayedHidden && (0, bI.jsx)(jI, {
-           tone: "indigo",
-           icon: "hourglass",
-           label: pI("homePage:profileTimePlayed"),
-           value: (0, oI.d)(iI.totalPlayMinutes)
-         }), (0, bI.jsx)(jI, {
-           tone: "teal",
- ... (15 more removed lines; see GitHub link above)
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: SO(this.minWindowAvg),
+           fps_avg_bucket: SO(this.sampleSum / this.sampleCount)
+         }
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L380-L407` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L127) · [Before (L380-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L380-L407)

```diff
-       let {
-         releasedGames: JI
-       } = II;
-       const {
-         t: iI
-       } = (0, XI.D)();
-       return (0, bI.jsxs)("div", {
-         className: "PlayerProfileGames",
-         children: [(0, bI.jsx)("div", {
-           className: "PlayerProfileSectionTitle SmallTextBold",
-           children: iI("homePage:profileReleasedGames")
-         }), 0 === JI.length && (0, bI.jsx)("div", {
-           className: "PlayerProfileNoGames",
-           children: iI("homePage:profileNoReleasedGames")
-         }), JI.length > 0 && (0, bI.jsx)("div", {
-           className: "PlayerProfileGamesGrid",
- ... (12 more removed lines; see GitHub link above)
+       return OO < 15 ? "<15" : OO < 30 ? "15-30" : OO < 50 ? "30-50" : "50+"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L417-L430` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L130-L131) · [Before (L417-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L417-L430)

```diff
-     function QI(II, JI, iI) {
-       const pI = [];
-       for (let rI = iI - (0, TI.r)(iI); rI + TI.c > JI; rI -= TI.c) {
-         const mI = [];
-         for (let pI = rI; pI < rI + TI.c; pI++) mI.push(pI < JI || pI > iI ? null : {
-           day: pI,
-           played: II.has(pI)
-         });
-         pI.push({
-           start: rI,
-           days: mI
-         })
-       }
-       return pI
+     function HO(OO) {
+       return Math.round(10 * OO) / 10
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L432-L436` → after: `L133-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L133-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L133-L138) · [Before (L432-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L432-L436)

```diff
-     const UI = {
-       anyone: "homePage:profileVisibilityAnyone",
-       friends: "homePage:profileVisibilityFriends",
-       self: "homePage:profileVisibilitySelf"
-     };
+   },
+   42541: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => SO
+     });
+     var TO = MO(1665);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L439-L457` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L141) · [Before (L439-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L439-L457)

```diff
-       return II instanceof HTMLElement && void 0 !== II.dataset.day ? {
-         element: II,
-         day: Number(II.dataset.day)
-       } : null
-     }
-     const vI = (0, pI.memo)((function(II) {
-         var JI, iI, rI, mI;
-         let {
-           playDays: gI,
-           hidden: wI,
-           extraPlayedDay: MI,
-           visibility: uI,
-           onVisibilityChange: xI,
-           userContext: kI,
-           ownStreak: eI,
-           streakSaveWaitMs: PI,
- ... (3 more removed lines; see GitHub link above)
+       if ("error" === OO.type) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L459-L468` → after: `L143-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L143-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L143-L250) · [Before (L459-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L459-L468)

```diff
-           t: HI,
-           selectedLanguage: qI
-         } = (0, XI.D)(), [hI, ZI] = (0, pI.useState)("last12Months"), [KI, yI] = (0, pI.useState)(null), [cI, nI] = (0, pI.useState)(null), {
-           played: CI,
-           lastDay: FI
-         } = (0, pI.useMemo)((() => {
-           const II = new Set((0, TI.o)(gI));
-           return null !== MI && II.add(MI), {
-             played: II,
-             lastDay: Math.max((0, TI.n)(), ...II)
+           error: DO,
+           filename: MO
+         } = OO;
+         return DO instanceof Error && (MO.startsWith(window.location.origin) || MO.startsWith("wasm://"))
+       }
+       const DO = OO.reason;
+       if (DO instanceof Error) {
+         var MO;
+         const OO = `${DO.name}: ${DO.message}`;
+         return !(0, TO.n)(null !== (MO = DO.stack) && void 0 !== MO ? MO : "") && !(0, TO.j)(OO) && !(0, TO.m)(OO)
+       }
+       return "string" === typeof DO && !(0, TO.j)(DO)
+     }
+   },
+   42545: (OO, DO, MO) => {
+     MO.d(DO, {
+ ... (92 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L470-L493` → after: `L252-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L252-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L252-L268) · [Before (L470-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L470-L493)

```diff
-         }), [gI, MI]), AI = (0, pI.useMemo)((() => new Set(null === eI || void 0 === eI ? void 0 : eI.savedPlayDays)), [null === eI || void 0 === eI ? void 0 : eI.savedPlayDays]), VI = (0, pI.useMemo)((() => new Set(null === eI || void 0 === eI ? void 0 : eI.frozenPlayDays)), [nu … [truncated]
-           if (!oI) return null;
-           const II = function(II, JI) {
-             let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-             for (let pI = JI - 1; pI >= JI - iI; pI--)
-               if (!II.has(pI)) return II.has(pI - 1) ? pI : null;
-             return null
-           }(new Set((0, TI.o)(gI)), FI);
-           return null !== II && null !== DI && II >= DI.first && II <= DI.last ? null : II
-         }), [oI, gI, FI, DI]), sI = null !== fI || null !== jI, [tI, SI] = (0, pI.useState)(0), vI = (0, pI.useMemo)((() => {
-           var II;
-           const JI = null === DI ? null : null !== (II = DI.endedAt) && void 0 !== II ? II : Date.now(),
-             iI = Math.max(Date.now() + PI, null === JI ? 0 : JI + 3e5);
-           return iI > Date.now() ? iI : null
-         }), [PI, DI, gI, tI]);
-         (0, pI.useEffect)((() => {
- ... (8 more removed lines; see GitHub link above)
+         };
+         OO.addEventListener("pointerdown", TO, MO), OO.addEventListener("pointermove", TO, MO), OO.addEventListener("pointerup", TO, MO), OO.addEventListener("pointercancel", (OO => {
+           this.pointersDown.delete(OO.pointerId)
+         }), MO), OO.addEventListener("focusin", (OO => {
+           this.updateTyping(AO(OO))
+         }), MO), OO.addEventListener("focusout", (OO => {
+           this.updateTyping(OO.relatedTarget)
+         }), MO), OO.addEventListener("blur", (DO => {
+           DO.target === OO && this.releaseAll()
+         }), MO), DO.addEventListener("visibilitychange", (() => {
+           DO.hidden && this.releaseAll()
+         })), DO.addEventListener("pointerlockchange", (() => {
+           const OO = null !== DO.pointerLockElement;
+           if (OO !== this.pointerLocked) {
+             this.pointerLocked = OO;
+             const DO = this.source.now();
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L495-L703` → after: `L270-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L270-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L270-L276) · [Before (L495-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L495-L703)

```diff
-         }), [vI, sI, LI]);
-         const zI = (0, pI.useCallback)(((II, JI) => {
-             nI(null === II ? null : {
-               refusal: II,
-               day: JI
-             })
-           }), []),
-           [BI, IJ] = (0, pI.useState)(null),
-           JJ = null === cI || null === fI || cI.day !== fI && "dayChanged" !== cI.refusal || "inGame" === cI.refusal && null === vI ? null : cI.refusal,
-           iJ = (0, TI.s)(FI),
-           {
-             weeks: pJ,
-             daysPlayed: rJ,
-             streak: mJ
-           } = (0, pI.useMemo)((() => {
-             const {
- ... (193 more removed lines; see GitHub link above)
+         }))
+       }
+       keyDown(OO, DO) {
+         const MO = (0, pO.f)(OO);
+         if (0 === this.held[MO]) {
+           const OO = this.source.now();
+           this.press(MO, DO, OO) && this.updateActionBits(OO)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L705-L719` → after: `L278-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L278-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L278-L374) · [Before (L705-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L705-L719)

```diff
-       },
-       BI = (Object.keys(zI), /^(20[2-9]\d)-(0[1-9]|1[0-2])$/);
- 
-     function IJ(II) {
-       if ("string" !== typeof II) return null;
-       const JI = II.indexOf(":"),
-         iI = II.slice(0, JI),
-         pI = II.slice(JI + 1);
-       return JI <= 0 || ! function(II) {
-         return "string" === typeof II && Object.prototype.hasOwnProperty.call(zI, II)
-       }(iI) || ! function(II) {
-         return "string" === typeof II && BI.test(II)
-       }(pI) ? null : {
-         family: iI,
-         month: pI
+       }
+       keyUp(OO) {
+         const DO = this.source.now();
+         this.release(OO, DO) && this.updateActionBits(DO)
+       }
+       setMouseButtons(OO, DO, MO) {
+         const TO = OO ^ this.mouseButtons;
+         if (0 === TO) return;
+         const SO = TO & OO;
+         this.gameButtons = this.gameButtons & ~SO & OO | (MO ? SO : 0), this.mouseButtons = OO, this.mouseShortcut = DO;
+         for (const [HO, IO] of UO) 0 !== (TO & HO) && (0 === (OO & HO) ? this.keyUp((0, pO.f)(IO)) : !this.typing && this.source.isInPlay() && this.keyDown(IO, DO))
+       }
+       reconcile() {
+         const OO = this.playStateChangedAtMs,
+           DO = this.typingTarget;
+         if (this.updateTyping(function(OO) {
+ ... (81 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L724` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L379-L380) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L724)

```diff
-       return null !== IJ(II)
+       var DO;
+       return null !== (DO = OO.composedPath()[0]) && void 0 !== DO ? DO : OO.target
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L727-L728` → after: `L383-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L383-L386) · [Before (L727-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L727-L728)

```diff
-     function iJ(II) {
-       return zI[IJ(II).family]
+     function RO(OO, DO) {
+       return OO.push(DO), () => {
+         const MO = OO.indexOf(DO); - 1 !== MO && OO.splice(MO, 1)
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L731-L733` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L392-L394) · [Before (L731-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L731-L733)

```diff
-     function pJ(II) {
-       const [JI, iI] = II.split("-").map(Number);
-       return Date.UTC(JI, iI - 1, 1)
+     function iO() {
+       var OO;
+       return (null !== (OO = SO.c.get("customButtons")) && void 0 !== OO ? OO : []).filter(QO.i).map((OO => OO.keycode))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L744-L759` → after: `L398-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L398-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L398-L418) · [Before (L744-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L744-L759)

```diff
-       const {
-         t: II,
-         selectedLanguage: JI
-       } = (0, XI.D)(), iI = (0, pI.useMemo)((() => new Intl.DateTimeFormat(JI.code, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })), [JI.code]);
-       return JI => {
-         const {
-           month: pI
-         } = IJ(JI);
-         return II(iJ(JI).nameKey, {
-           month: iI.format(pJ(pI))
-         })
-       }
+       return null === yO && "0" !== String(xO.g.getItem(jO)) && (yO = new sO({
+         isInPlay: () => "inGame" === TO.e.get("gameState") && !(0, uO.v)() && !(0, HO.e)() && ! function() {
+           var OO, DO;
+           return !0 === (null === (OO = (0, zO.e)()) || void 0 === OO || null === (DO = OO.client) || void 0 === DO ? void 0 : DO.isReplayMode()) || (0, EO.b)()
+         }(),
+         isTyping: aO.d,
+         getBindings: () => ({
+           ...PO.w,
+           customButtons: iO(),
+           pageKeys: (0, kO.h)()
+         }),
+         ignoredActions: eO,
+         onBindingsChanged: OO => {
+           IO.k.subscribe("customBindingsChanged", OO), SO.c.subscribe("customButtons", OO), SO.c.subscribeReset(OO), (0, kO.i)(OO)
+         },
+         onPlayStateChanged: OO => {
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L763-L797` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L436) · [Before (L763-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L763-L797)

```diff
-       var JI;
-       let {
-         profileTags: iI
-       } = II;
-       const {
-         t: pI
-       } = (0, XI.D)(), rI = gJ(), mI = null !== (JI = null === iI || void 0 === iI ? void 0 : iI.tags.filter(JJ)) && void 0 !== JI ? JI : [];
-       return iI && 0 !== mI.length ? (0, bI.jsxs)("div", {
-         className: "PlayerProfileTags",
-         children: [(0, bI.jsx)("div", {
-           className: "PlayerProfileTagsTitle SmallTextBold",
-           children: pI("homePage:profileTagsTitle")
-         }), (0, bI.jsx)("div", {
-           className: "PlayerProfileTagsList",
-           children: mI.map((II => {
-             const JI = rI(II);
- ... (19 more removed lines; see GitHub link above)
+       return OO instanceof Element && OO.hasAttribute(HO)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L799-L810` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L438) · [Before (L799-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L799-L810)

```diff
-     const MJ = {
-       sun: {
-         team: "homePage:profileTagDetailTeamSun",
-         won: "homePage:profileTagDetailTeamSunWon",
-         lost: "homePage:profileTagDetailTeamSunLost"
-       },
-       moon: {
-         team: "homePage:profileTagDetailTeamMoon",
-         won: "homePage:profileTagDetailTeamMoonWon",
-         lost: "homePage:profileTagDetailTeamMoonLost"
-       }
-     };
+     let kO = null;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L813-L856` → after: `L441-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L441-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L441-L449) · [Before (L813-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L813-L856)

```diff
-       let {
-         tag: JI,
-         holders: iI,
-         detail: pI
-       } = II;
-       const {
-         t: rI
-       } = (0, XI.D)(), mI = gJ(), {
-         rarity: EI,
-         descriptionKey: gI
-       } = iJ(JI), wI = function(II) {
-         const {
-           t: JI
-         } = (0, XI.D)();
-         if (!II) return null;
-         const iI = [];
- ... (28 more removed lines; see GitHub link above)
+       kO = OO
+     }
+ 
+     function QO() {
+       const OO = document.createElement("div"),
+         {
+           style: DO
+         } = OO;
+       return DO.position = "absolute", DO.left = "0", DO.right = "0", DO.pointerEvents = "none", OO
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L880-L905` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L453-L454) · [Before (L880-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L880-L905)

```diff
-       let {
-         labelKey: JI,
-         values: iI,
-         valueLabelKeys: pI,
-         value: rI,
-         onChange: mI,
-         className: EI
-       } = II;
-       const {
-         t: gI
-       } = (0, XI.D)();
-       return (0, bI.jsxs)("div", {
-         className: void 0 === EI ? "PlayerProfilePrivacySection" : `PlayerProfilePrivacySection ${EI}`,
-         children: [(0, bI.jsx)("div", {
-           className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-           children: gI(JI)
- ... (10 more removed lines; see GitHub link above)
+       const DO = QO();
+       return DO.style[OO] = "0", DO.style.height = 100 * TO.c + "%", DO.style.background = "#000000", DO.style.pointerEvents = "auto", gO(DO), DO
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L909-L944` → after: `L458-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L458-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L458-L465) · [Before (L909-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L909-L944)

```diff
-       let {
-         privacy: JI,
-         setPrivacy: iI
-       } = II;
-       const {
-         t: pI
-       } = (0, XI.D)();
-       return (0, bI.jsxs)(bI.Fragment, {
-         children: [(0, bI.jsxs)("div", {
-           className: "PlayerProfilePrivacyHeading",
-           children: [(0, bI.jsx)("div", {
-             className: "PlayerProfilePrivacySectionLabel SmallTextBold",
-             children: pI("friendsFeed:privacyTitle")
-           }), (0, bI.jsx)("div", {
-             className: "PlayerProfilePrivacyHeadingSubtitle SmallTextLight",
-             children: pI("friendsFeed:privacySubtitle")
- ... (20 more removed lines; see GitHub link above)
+       OO.setAttribute(HO, "");
+       const DO = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       OO.addEventListener("mousedown", EO), OO.addEventListener("contextmenu", zO);
+       for (const MO of DO) OO.addEventListener(MO, zO);
+       return () => {
+         OO.removeAttribute(HO), OO.removeEventListener("mousedown", EO), OO.removeEventListener("contextmenu", zO);
+         for (const MO of DO) OO.removeEventListener(MO, zO)
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L948-L979` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L469) · [Before (L948-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L948-L979)

```diff
-       var JI;
-       let {
-         privacy: iI,
-         setVisibility: pI,
-         setFeedPrivacy: rI
-       } = II;
-       const {
-         t: mI
-       } = (0, XI.D)(), EI = (0, PJ.g)(iI), gI = null === EI || void 0 === EI ? void 0 : EI.profile, wI = null !== (JI = null === EI || void 0 === EI ? void 0 : EI.feed) && void 0 !== JI ? JI : null;
-       return (0, bI.jsxs)("div", {
-         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
-         children: [(0, bI.jsx)(LJ.b, {
-           children: mI("homePage:profilePrivacy")
-         }), (0, bI.jsxs)("div", {
-           className: "PlayerProfilePrivacySections",
-           children: [kJ.map((II => {
- ... (16 more removed lines; see GitHub link above)
+       OO.preventDefault(), OO.stopPropagation()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L983-L1003` → after: `L473-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L473-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L473-L481) · [Before (L983-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L983-L1003)

```diff
-       let {
-         privacy: JI,
-         setVisibility: iI,
-         feedPrivacy: rI,
-         setFeedPrivacy: mI
-       } = II;
-       const {
-         t: EI
-       } = (0, XI.D)(), gI = (0, pI.useMemo)((() => new PJ.d), []);
-       (0, pI.useEffect)((() => {
-         gI.set({
-           profile: JI,
-           feed: rI
-         })
-       }), [gI, JI, rI]);
-       const wI = (0, pI.useRef)(iI);
- ... (5 more removed lines; see GitHub link above)
+       zO(OO);
+       const DO = document.activeElement;
+       DO instanceof HTMLElement && DO !== document.body && DO.blur()
+     }
+     class PO {
+       constructor(OO) {
+         this.getContainer = OO, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
+       }
+       setFade(OO, DO) {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1005-L1044` → after: `L483-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L483-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L483-L535) · [Before (L1005-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1005-L1044)

```diff
-         null === (II = uI.current) || void 0 === II || II.tearDownNotification()
-       }), []), (0, bI.jsxs)(GI.d, {
-         as: "button",
-         level: 3,
-         surface: "control",
-         type: "button",
-         className: "PlayerProfilePrivacyRow",
-         onClick: () => {
-           var II;
-           null === (II = uI.current) || void 0 === II || II.tearDownNotification(), uI.current = rJ.NotificationProvider.showCustomPopup({
-             body: (0, bI.jsx)(KJ, {
-               privacy: gI,
-               setVisibility: (II, JI) => {
-                 wI.current(II, JI)
-               },
-               setFeedPrivacy: (II, JI) => {
- ... (24 more removed lines; see GitHub link above)
+         if (!this.elements && DO <= 0) return;
+         const {
+           fade: TO
+         } = this.getElements(), SO = null !== (MO = kO) && void 0 !== MO ? MO : this.getContainer();
+         TO.parentElement !== SO && SO.appendChild(TO);
+         const HO = this.markHost(DO > 0 ? kO : null, DO >= 1);
+         (OO !== this.colour || DO !== this.alpha || HO) && (OO !== this.colour && (TO.style.background = OO), TO.style.opacity = String(DO), TO.style.display = DO > 0 ? "" : "none", this.fadeKeeperHosts(DO), this.colour = OO, this.alpha = DO)
+       }
+       fadeKeeperHosts(OO) {
+         var DO;
+         const MO = null === (DO = this.markedHost) || void 0 === DO ? void 0 : DO.parentElement;
+         if (MO)
+           for (const TO of MO.querySelectorAll("[data-camera-keeper-host]")) TO.style.setProperty("--camera-fade-alpha", String(OO))
+       }
+       setLetterbox(OO, DO) {
+         if (OO === this.letterbox) return;
+ ... (37 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1046-L1052` → after: `L537-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L537-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L537-L553) · [Before (L1046-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1046-L1052)

```diff
-     iI(9720);
-     var cJ = iI(6729),
-       nJ = iI(9729),
-       CJ = iI(9743),
-       FJ = iI(7639),
-       NJ = iI(5422);
-     const AJ = 6;
+   },
+   41927: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => TO,
+       d: () => SO
+     });
+     const TO = .12,
+       SO = 1 - 2 * TO
+   },
+   42550: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO,
+       h: () => uO,
+       i: () => kO
+     });
+     const TO = new Map,
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1055-L1101` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L556) · [Before (L1055-L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1055-L1101)

```diff
-       const {
-         t: II
-       } = (0, XI.D)(), {
-         userContext: JI
-       } = (0, DI.b)(), iI = (0, NJ.z)(JI);
-       if (null === iI || 0 === iI.items.length) return null;
-       const pI = (0, CJ.b)(iI.items),
-         rI = function(II) {
-           return II.items.filter((II => II.isNew)).length
-         }(iI) > 0;
-       return (0, bI.jsxs)("section", {
-         className: "MetaInventoryProfileRow",
-         children: [(0, bI.jsxs)("h2", {
-           className: "MetaInventoryProfileRowTitle SmallTextBold",
-           children: [(0, bI.jsx)(cJ.c, {}), II("metaInventory:title")]
-         }), (0, bI.jsxs)(KI.LinkPreserveSearch, {
- ... (31 more removed lines; see GitHub link above)
+       for (const OO of SO) OO()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1115-L1147` → after: `L560-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L560-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L560-L564) · [Before (L1115-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1115-L1147)

```diff
-       let {
-         profile: JI,
-         isEditing: iI,
-         onEdit: pI,
-         onClose: rI,
-         onRenamed: mI
-       } = II;
-       const {
-         t: EI
-       } = (0, XI.D)();
-       return iI ? (0, bI.jsxs)("div", {
-         className: "PlayerProfileNameEditor",
-         children: [(0, bI.jsx)(aJ.d, {
-           onRenamed: mI,
-           passEscape: !0,
-           autoFocus: !0
- ... (17 more removed lines; see GitHub link above)
+       var DO;
+       return TO.set(OO, (null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : 0) + 1), HO(), () => {
+         const DO = TO.get(OO) - 1;
+         0 === DO ? TO.delete(OO) : TO.set(OO, DO), HO()
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1152-L1175` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L567-L568) · [Before (L1152-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1152-L1175)

```diff
-     function QJ(II) {
-       let {
-         previewRef: JI,
-         onClosed: iI
-       } = II;
-       const {
-         t: rI
-       } = (0, XI.D)(), {
-         userContext: mI
-       } = (0, DI.b)(), EI = (0, oJ.e)(), gI = (0, pI.useRef)(!1);
-       return (0, pI.useEffect)((() => {
-         var II;
-         !EI && gI.current && (gI.current = !1, null !== (II = JI.current) && void 0 !== II && II.isReady() && JI.current.setAllCosmetics(mI.getPlayerCosmetics()), (0, RJ.h)().then((II => {
-           II && iI()
-         })))
-       }), [EI]), (0, bI.jsxs)(VI.g, {
- ... (8 more removed lines; see GitHub link above)
+     function uO() {
+       return [...TO.keys()]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1182-L1608` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L572) · [Before (L1182-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1182-L1608)

```diff
-       let {
-         mode: JI
-       } = II;
-       const {
-         t: iI
-       } = (0, XI.D)(), [rI, mI] = (0, pI.useState)(!1);
-       return "prominent" === JI ? (0, bI.jsxs)(GI.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, bI.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
-           children: [(0, bI.jsx)(AI.d, {
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
- ... (411 more removed lines; see GitHub link above)
+       SO.push(OO)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1611` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L575) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1611)

```diff
-   38743: (II, JI, iI) => {
+   42557: (OO, DO, MO) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1613` → after: `L577-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L577-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L577-L585) · [Before (L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1613)

```diff
-       c: () => XI
+       b: () => PO,
+       c: () => xO,
+       f: () => XO,
+       j: () => QO,
+       l: () => EO,
+       p: () => gO,
+       s: () => aO,
+       u: () => zO,
+       x: () => LO
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1615-L1625` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L587) · [Before (L1615-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1615-L1625)

```diff
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(7177),
-       EI = iI(1566),
-       gI = iI(1908),
-       wI = iI(2008),
-       MI = iI(2066),
-       uI = iI(1857),
-       xI = iI(4541),
-       kI = iI(1639),
-       eI = iI(1453);
+     var TO = MO(41160);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1627-L1651` → after: `L589-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L589-L590) · [Before (L1627-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1627-L1651)

```diff
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
-       tiktok: {
-         icon: "tiktok",
-         color: "#0F0F0F",
-         name: "TikTok"
-       },
-       instagram: {
-         icon: "instagram",
-         color: "#E1306C",
-         name: "Instagram"
-       },
-       twitter: {
- ... (9 more removed lines; see GitHub link above)
+       memoryBytes: () => 0,
+       busy: () => !1
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1655-L1669` → after: `L598-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L598-L602) · [Before (L1655-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1655-L1669)

```diff
-       let {
-         platform: JI
-       } = II;
-       const iI = "youtube" === JI;
-       return (0, eI.jsxs)("span", {
-         className: rI()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: iI
-         }),
-         children: [iI && (0, eI.jsx)(xI.d, {
-           variant: "white"
-         }), !iI && (0, eI.jsx)(gI.d, {
-           name: PI[JI].icon,
-           kit: "brands"
-         })]
-       })
+       HO = OO
+     }
+ 
+     function QO() {
+       return HO
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1673-L1683` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L606-L607) · [Before (L1673-L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1673-L1683)

```diff
-       let {
-         platform: JI,
-         link: iI,
-         editable: pI,
-         userContext: rI,
-         onLinksUpdated: xI
-       } = II;
-       const {
-         t: LI
-       } = (0, EI.D)(), XI = PI[JI];
-       if (!iI && !pI) return null;
+       IO = OO, kO = null === OO ? SO : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO
+     }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1685-L1790` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L609-L610) · [Before (L1685-L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1685-L1790)

```diff
-       function HI() {
-         var II;
-         if (!rI || !xI) return;
-         uI.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: XI.name
-             }
-           },
-           prefixText: mI.v[JI],
-           placeholderText: "playBloxd",
-           initialValue: null !== (II = null === iI || void 0 === iI ? void 0 : iI.handle) && void 0 !== II ? II : "",
-           maxLength: 30,
-           submitText: "general:save",
-           secondaryButtonText: iI ? "general:remove" : void 0
- ... (90 more removed lines; see GitHub link above)
+     function gO() {
+       return IO
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1794-L1815` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L614) · [Before (L1794-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1794-L1815)

```diff
-       let {
-         socialLinks: JI,
-         editable: iI = !1,
-         userContext: pI,
-         onLinksUpdated: rI
-       } = II;
-       if (!iI && 0 === JI.length) return null;
-       const EI = new Map(JI.map((II => [II.platform, II]))),
-         gI = iI ? mI.u : JI.map((II => II.platform));
-       return (0, eI.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, eI.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: gI.map((II => (0, eI.jsx)(LI, {
-             platform: II,
-             link: EI.get(II),
- ... (6 more removed lines; see GitHub link above)
+       uO = OO
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1829` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L618) · [Before (L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1829)

```diff
-       return iI.e(178).then((() => iI(44112)))
+       return uO
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1833-L1834` → after: `L621-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L621-L623) · [Before (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1833-L1834)

```diff
-     function wI(II, JI, iI) {
-       return rI.e.setFriendsFeedPrivacy(II, JI, iI)
+     function PO() {
+       var OO, DO;
+       return !0 === (null === (OO = IO) || void 0 === OO || null === (DO = OO.currentViewer) || void 0 === DO ? void 0 : DO.inPlayback)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1837-L1894` → after: `L626-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L626-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L626-L630) · [Before (L1837-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1837-L1894)

```diff
-     function MI(II, JI) {
-       var iI;
-       const [MI, uI] = (0, pI.useState)(null), [xI, kI] = (0, pI.useState)(null), eI = (0, pI.useRef)({
-         userContext: II,
-         target: JI
-       });
-       eI.current = {
-         userContext: II,
-         target: JI
-       };
-       const PI = (0, pI.useRef)(0),
-         DI = (0, pI.useCallback)(((II, JI) => {
-           const iI = () => eI.current.userContext === II && eI.current.target === JI;
-           if (!iI()) return Promise.resolve(!1);
-           const pI = ++PI.current;
-           return kI(null), rI.e.getFriendsFeed(II, JI === gI ? null : JI).then((rI => {
- ... (42 more removed lines; see GitHub link above)
+     function xO(OO, DO, MO) {
+       let SO = "off";
+       return !0 === (null === OO || void 0 === OO ? void 0 : OO.recording) ? SO = "rec" : DO ? SO = "busy" : !0 === (null === OO || void 0 === OO ? void 0 : OO.clipping) && (SO = "clip"), "off" === SO && 0 === MO ? null : {
+         recState: SO,
+         recorderMiB: Math.round(MO / TO.d)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1898` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L639) · [Before (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1898)

```diff
-   9769: (II, JI, iI) => {
+   41160: (OO, DO, MO) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1900` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L641-L643) · [Before (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1900)

```diff
-       b: () => EI
+       c: () => TO,
+       d: () => SO,
+       f: () => HO
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1902-L1910` → after: `L645-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L645-L646) · [Before (L1902-L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1902-L1910)

```diff
-     var pI = iI(66),
-       rI = iI(1857);
- 
-     function mI(II, JI, iI) {
-       const pI = {
-         ...II
-       };
-       return pI[JI] = iI, pI
-     }
+     const TO = 1024,
+       SO = 1024 * TO;
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1912-L1974` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L648-L649) · [Before (L1912-L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1912-L1974)

```diff
-     function EI(II, JI, iI, EI, gI) {
-       const [wI, MI] = (0, pI.useState)(null), [uI, xI] = (0, pI.useState)(JI);
-       uI !== JI && (xI(JI), MI(null));
-       const kI = (0, pI.useRef)({}),
-         eI = (0, pI.useRef)(0),
-         PI = (0, pI.useRef)(null),
-         DI = (0, pI.useRef)({}),
-         LI = (0, pI.useRef)(!0);
-       (0, pI.useEffect)((() => (LI.current = !0, () => {
-         LI.current = !1
-       })), []);
-       const XI = (0, pI.useCallback)(((II, JI, iI) => {
-           MI((pI => {
-             const rI = (null === pI || void 0 === pI ? void 0 : pI.userContext) === II ? pI.bySection : {};
-             return {
-               userContext: II,
- ... (47 more removed lines; see GitHub link above)
+     function HO(OO) {
+       return (OO / SO).toFixed(1)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1977` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L652) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1977)

```diff
-   39341: (II, JI, iI) => {
+   9499: (OO, DO, MO) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1979-L1980` → after: `L654-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L654-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L654-L659) · [Before (L1979-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1979-L1980)

```diff
-       d: () => gI,
-       h: () => EI
+       e: () => TO,
+       g: () => HO,
+       h: () => SO,
+       k: () => IO,
+       o: () => kO,
+       r: () => uO
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L1982-L2027` → after: `L661-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L661-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L661-L664) · [Before (L1982-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L1982-L2027)

```diff
-     var pI = iI(2679),
-       rI = iI(2066);
-     const mI = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = []
-       }
-       save(II, JI) {
-         II !== this.userContext && this.sendHeld(), this.userContext = II;
-         for (const [pI, rI] of JI) this.pending.set(pI, rI);
-         if (null !== this.timer) return;
-         const iI = this.lastSentAt + 1100 - Date.now();
-         iI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), iI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (30 more removed lines; see GitHub link above)
+     const TO = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+       SO = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+       HO = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+       IO = 3;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L2029-L2030` → after: `L666-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L666-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L666-L667) · [Before (L2029-L2030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L2029-L2030)

```diff
-     function EI() {
-       return mI.whenSaved()
+     function uO(OO) {
+       return void 0 === OO ? -1 : SO.indexOf(OO)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L2034-L2040` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L671) · [Before (L2034-L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L2034-L2040)

```diff
-       for (const [iI, pI] of JI) II.setPlayerCosmetics(iI, pI);
-       if (null === pI.gameBridge.latest("connectedGame").websocketUrl) mI.save(II, JI);
-       else
-         for (const [iI, rI] of JI) pI.gameBridge.send("updateMyCosmetic", {
-           EI: iI,
-           gI: rI
-         })
+       return uO(DO) > uO(OO) ? DO : OO
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L2043` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L674) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L2043)

```diff
-   38698: (II, JI, iI) => {
+   9505: (OO, DO, MO) => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L2047-L2048` → after: `L678-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L678-L679) · [Before (L2047-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L2047-L2048)

```diff
-       j: () => DI,
-       m: () => PI
+       i: () => uO,
+       j: () => aO
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L2050-L2064` → after: `L681-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L681-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L681-L688) · [Before (L2050-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L2050-L2064)

```diff
-     var pI = iI(765),
-       rI = iI(1630),
-       mI = iI(1574),
-       EI = iI(1488),
-       gI = iI(2412);
-     const wI = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
- 
-     function MI(II) {
-       return wI[II]
-     }
+     const TO = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((OO => `Key${OO}`)), ...Array.from({
+         length: 10
+       }, ((OO, DO) => `Digit${DO}`)), ...Array.from({
+         length: 12
+       }, ((OO, DO) => `F${DO+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((OO, DO) => `Numpad${DO}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       SO = new Map(TO.map(((OO, DO) => [OO, DO])));
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L2067-L2076` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L691-L692) · [Before (L2067-L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L2067-L2076)

```diff
-       return (0, gI.c)(II) ? "outdated" : II instanceof pI.b ? 429 === II.httpCode ? "busy" : "server" : "offline"
-     }
- 
-     function xI(II, JI, iI) {
-       return (0, EI.postJsonWithMetricsCookiesAndJsonResponse)(`${mI.clientSideServerUrls.indexUrl}${JI}`, iI, {
-         retries: 3
-       }, II.getMetricsCookies()).catch((II => (console.error("Bad response from the server when trying to change name:", JI, II), {
-         outcome: "failed",
-         failure: uI(II)
-       })))
+       var DO;
+       return null !== (DO = SO.get(OO)) && void 0 !== DO ? DO : 0
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L2080` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L697) · [Before (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L2080)

```diff
-       return "outcome" in II && "failed" === II.outcome
+       return /^Key[A-Z]$/.test(OO) ? "letter" : /^(Digit|Numpad)\d$/.test(OO) ? "digit" : IO.has(OO) ? "symbol" : null
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L2084-L2112` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/175.js#L702) · [Before (L2084-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/175.js#L2084-L2112)

```diff
-       return console.error("Error when trying to get with new name from DB", II), {
-         outcome: "refused",
-         message: II
-       }
-     }
-     async function PI(II) {
-       const JI = await xI(II, "/index/name/random", {});
-       return kI(JI) ? JI : "err" in JI ? eI(JI.err) : (II.setPlayerName(JI.name), {
-         outcome: "changed",
-         name: JI.name
-       })
-     }
-     async function DI(II, JI) {
-       const iI = await xI(II, "/index/name/update", {
-         name: JI
-       });
- ... (13 more removed lines; see GitHub link above)
+       return 1 << kO.indexOf(OO)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/176.js#L4)

```diff
-   38565: (II, JI, iI) => {
+   55871: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/176.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/176.js#L6)

```diff
-       MetaInventoryTutorial: () => AI
+       onCreatorPurchaseGameMessage: () => WD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L48` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L37) · [Before (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L48)

```diff
-     iI(9720);
-     var pI = iI(66),
-       rI = iI(88),
-       mI = iI(2089),
-       EI = iI(12),
-       gI = iI(12277),
-       wI = iI(1566),
-       MI = iI(2008),
-       uI = iI(1868),
-       xI = iI(38574),
-       kI = iI(1481),
-       eI = iI(6729),
-       PI = iI(9736),
-       DI = iI(7639),
-       LI = iI(5422),
-       XI = iI(1432),
- ... (25 more removed lines; see GitHub link above)
+     var TO = MO(2601),
+       SO = MO(3372),
+       HO = MO(1804),
+       IO = MO(1960),
+       uO = MO(4792),
+       kO = MO(3204),
+       aO = MO(5517),
+       QO = (MO(4616), MO(1489)),
+       LO = MO(4571),
+       gO = MO(4203),
+       zO = MO(63),
+       EO = MO(1348),
+       PO = MO.n(EO),
+       xO = MO(1940);
+     class XO {
+       constructor(OO, DO) {
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L53-L110` → after: `L41-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L41-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/176.js#L41-L47) · [Before (L53-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/176.js#L53-L110)

```diff
-     function AI() {
-       var II;
-       const {
-         t: JI
-       } = (0, wI.D)(), {
-         userContext: iI
-       } = (0, kI.b)(), AI = (0, LI.z)(iI), {
-         pathname: VI
-       } = (0, mI.r)(), {
-         gameState: bI
-       } = (0, EI.o)(["gameState"]), WI = (0, PI.g)(), [GI, jI] = (0, pI.useState)(null), [oI, fI] = (0, pI.useState)(!1), sI = (0, pI.useRef)(null), [tI, SI] = (0, pI.useState)(FI), TI = null !== (II = null === AI || void 0 === AI ? void 0 : AI.items[AI.items.length - 1]) && void … [truncated]
-       (0, pI.useEffect)((() => {
-         if (jI(null), fI(!1), !dI) return;
-         let II = 0;
-         const JI = () => {
-           const JI = function(II) {
- ... (42 more removed lines; see GitHub link above)
+     function pO(OO) {
+       const [DO, MO] = (0, zO.useState)(!1);
+       return (0, zO.useEffect)((() => {
+         OO.open();
+         const DO = setTimeout((() => {
+           MO(!0)
+         }), OO.delayMs);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L112` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/176.js#L49) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/176.js#L112)

```diff
-           clearInterval(iI)
+           clearTimeout(DO)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L114-L138` → after: `L51-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L51-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/176.js#L51-L91) · [Before (L114-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/176.js#L114-L138)

```diff
-       }), [dI, WI, VI]);
-       const aI = dI && null !== TI && (null !== GI || null === GI && oI && null === WI),
-         OI = null === GI || "row" === GI.step,
-         YI = OI ? () => {
-           (0, LI.h)(iI, !0)
-         } : () => {
-           FI = !0, SI(!0)
-         },
-         RI = null !== GI && "blockPassExit" === GI.step;
-       (0, gI.n)("popup", sI, YI, aI && !RI);
-       const QI = !XI.b && RI ? GI.element : null;
-       if ((0, pI.useEffect)((() => {
-           null === QI || void 0 === QI || QI.scrollIntoView({
-             block: "nearest",
-             inline: "nearest"
-           })
- ... (9 more removed lines; see GitHub link above)
+       }), [OO]), {
+         ready: DO,
+         wrapperProps: {
+           "data-pad-arming": DO ? void 0 : "",
+           onPointerDownCapture: () => {
+             OO.pressStarted()
+           },
+           onKeyDownCapture: DO => {
+             if ("Enter" === DO.key || " " === DO.key) return DO.repeat || !OO.isReady() ? (DO.preventDefault(), void DO.stopPropagation()) : void OO.pressStarted()
+           }
+         }
+       }
+     }
+     var wO = MO(1386);
+     const CO = 3e3;
+ 
+ ... (25 more added lines; see GitHub link above)
```
