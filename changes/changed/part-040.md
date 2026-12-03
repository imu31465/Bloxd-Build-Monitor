# Changed — Bundle Modifications Report (Part 040 / 090)

- **Updated at**: `2026-12-04T01:06 JST`
- **Part**: `40 / 90` (**343** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 039](part-039.md) · [Part 041 →](part-041.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/98.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/98.js` (511 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec)

#### 297. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11413-L11527` → after: `L38161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38161) · [Before (L11413-L11527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11413-L11527)

```diff
-       var oU, yU;
-       let {
-         view: RU,
-         claimingKeys: DU,
-         hyperWaitingCount: kU,
-         onClaim: ZU
-       } = UU;
-       const {
-         t: nU
-       } = (0, MU.J)(), TU = (0, qU.useRef)(null), PU = (0, qU.useRef)(null);
-       (0, Zn.b)(PU);
-       const {
-         config: pU,
-         tier: mU,
-         xpIntoTier: CU,
-         xpForNextTier: wU,
- ... (99 more removed lines; see GitHub link above)
+       return !AU(UU, (UU => UU.readsClock))
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11598` → after: `L38165-L38168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38165-L38168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38165-L38168) · [Before (L11598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11598)

```diff
-       return UU ? null : "claimed" === oU ? "bolt" : "padlock"
+       if (UU.loop === tU.k.Loop || null !== UU.animTimeUpdate) return 1 / 0;
+       if (UU.loop === tU.k.Hold && UU.lengthSeconds > 0) return UU.startDelaySeconds + UU.lengthSeconds;
+       const FU = AU(UU, (UU => UU.readsAnimTime));
+       return FU ? 1 / 0 : UU.startDelaySeconds + uU + 2 * tU.l
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11601-L11645` → after: `L38171-L38173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38171-L38173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38171-L38173) · [Before (L11601-L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11601-L11645)

```diff
-     function Fh(UU) {
-       let {
-         tier: oU,
-         track: yU,
-         reward: qU,
-         tileState: RU,
-         claiming: DU,
-         ownedSuperGems: VU,
-         hyperMark: kU,
-         final: ZU,
-         onClaim: nU
-       } = UU;
-       const {
-         t: TU
-       } = (0, MU.J)();
-       return qU ? (0, hU.jsx)("div", {
- ... (29 more removed lines; see GitHub link above)
+     function AU(UU, uU) {
+       const FU = UU => "number" !== typeof UU && uU(UU);
+       return FU(UU.blendWeight) || UU.bones.some((UU => [UU.rotation, UU.position, UU.scale].some((UU => null !== UU && UU.keyframes.some((UU => [0, 1, 2].some((uU => FU(UU.pre[uU]) || FU(UU.post[uU])))))))))
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11649-L11652` → after: `L38177-L38186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38177-L38186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38177-L38186) · [Before (L11649-L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11649-L11652)

```diff
-       let {
-         show: oU
-       } = UU;
-       return oU ? (0, hU.jsx)(lh, {}) : null
+       var uU;
+       if (null === UU) return !0;
+       const FU = null === (uU = UU.keyframes[0]) || void 0 === uU ? void 0 : uU.pre;
+       return UU.keyframes.every((UU => {
+         for (let uU = 0; uU < 3; uU++) {
+           const tU = WU(FU[uU]);
+           if (null === tU || WU(UU.pre[uU]) !== tU || WU(UU.post[uU]) !== tU) return !1
+         }
+         return !0
+       }))
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11655-L11688` → after: `L38189-L38190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38189-L38190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38189-L38190) · [Before (L11655-L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11655-L11688)

```diff
-     function lh() {
-       const {
-         t: UU
-       } = (0, MU.J)(), oU = (0, gT.g)();
-       return (0, qU.useEffect)((() => Mh), []), (0, tT.f)((UU => {
-         (0, Io.reportAnalyticsClick)({
-           id: "season_pass.open",
-           value: UU
-         })
-       })), (0, hU.jsxs)("div", {
-         className: "SeasonPassScreen",
-         children: ["loading" === oU.status && (0, hU.jsx)(JU.b, {}), "error" === oU.status && (0, hU.jsxs)("div", {
-           className: "SeasonPassScreenNotice",
-           children: [(0, hU.jsx)("p", {
-             className: "SeasonPassScreenMessage",
-             children: UU("seasonPass:errorLoad")
- ... (18 more removed lines; see GitHub link above)
+     function WU(UU) {
+       return "number" === typeof UU ? UU : UU.constant
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11691-L11720` → after: `L38207-L38219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38207-L38219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38207-L38219) · [Before (L11691-L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11691-L11720)

```diff
-     function sh(UU) {
-       let {
-         view: oU,
-         claimingKeys: yU
-       } = UU;
-       const qU = oU.config.tiers.filter((UU => "needsHyper" === oU.tileState({
-           tier: UU.tier,
-           track: "hyper"
-         }))).length,
-         RU = yU.size > 0;
-       return (0, hU.jsxs)("div", {
-         className: "SeasonPassScreenLoaded",
-         children: [(0, hU.jsx)(dT, {
-           view: oU,
-           claiming: RU
-         }), (0, hU.jsx)(Ch, {
- ... (14 more removed lines; see GitHub link above)
+     function GU(UU, uU, FU) {
+       if (UU.length > bU) return PU(uU, `file is ${UU.length} characters, over the 524288 limit`);
+       let tU;
+       try {
+         tU = JSON.parse(UU)
+       } catch (aU) {
+         return PU(uU, `invalid JSON: ${aU.message}`)
+       }
+       try {
+         return new hU(uU, FU).compile(tU)
+       } catch (aU) {
+         return PU(uU, `could not be loaded: ${aU.message}`)
+       }
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11723-L11726` → after: `L38222-L38230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38222-L38230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38222-L38230) · [Before (L11723-L11726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11723-L11726)

```diff
-     function rh(UU) {
-       gT.d.claim(UU).catch((UU => {
-         console.error("Failed to claim season pass reward", UU)
-       }))
+     function PU(UU, uU) {
+       return {
+         clips: [],
+         diagnostics: [{
+           severity: tU.e.Error,
+           source: UU,
+           message: uU
+         }]
+       }
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11728-L11779` → after: `L38232-L38293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38232-L38293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38232-L38293) · [Before (L11728-L11779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11728-L11779)

```diff
-     var ah = yU(3603),
-       Oh = yU(6185);
-     var Jh = yU(4644),
-       Gh = yU(36557);
-     const Yh = (0, yU(3924).b)() ? {
-         Label: (0, qU.lazy)((() => Promise.all([yU.e(276), yU.e(334), yU.e(275), yU.e(278), yU.e(335), yU.e(333)]).then((() => yU(44266))).then((UU => ({
-           default: UU.AchievementsTabLabel
-         }))))),
-         Shown: (0, qU.lazy)((() => Promise.all([yU.e(276), yU.e(334), yU.e(275), yU.e(278), yU.e(335), yU.e(333)]).then((() => yU(44266))).then((UU => ({
-           default: UU.AchievementsTabShown
-         }))))),
-         Body: (0, qU.lazy)((() => Promise.all([yU.e(276), yU.e(334), yU.e(275), yU.e(278), yU.e(335), yU.e(333)]).then((() => yU(44266)))))
-       } : null,
-       Qh = UU => {
-         let {
-           action: oU,
- ... (36 more removed lines; see GitHub link above)
+     class hU {
+       constructor(UU, uU) {
+         this.source = UU, this.variables = uU, this.diagnostics = [], this.suppressedDiagnostics = 0, this.keyframeCount = 0, this.molangChars = 0
+       }
+       compile(UU) {
+         if (!(0, xU.k)(UU)) return PU(this.source, "the file is not a JSON object");
+         const uU = UU.format_version;
+         if ("string" !== typeof uU || !eU.includes(uU)) return PU(this.source, `unsupported format_version ${JSON.stringify(uU)}; expected one of ${eU.join(", ")}`);
+         const FU = UU.animations;
+         if (!(0, xU.k)(FU)) return PU(this.source, 'missing "animations" object');
+         const aU = Object.keys(FU);
+         if (aU.length > 128) return PU(this.source, `${aU.length} animations, over the 128 limit`);
+         const gU = [];
+         for (const nU of aU) try {
+           gU.push(this.variables.compileClip((() => this.compileClip(nU, FU[nU]))))
+         } catch (pU) {
+ ... (46 more added lines; see GitHub link above)
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11781-L11784` → after: `L38295-L38303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38295-L38303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38295-L38303) · [Before (L11781-L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11781-L11784)

```diff
-             ..."inGame" === oU ? {} : (0, nU._)({
-               focusOnClick: !1
-             }),
-             ...KV.g
+             id: UU,
+             lengthSeconds: bU,
+             loop: yU(uU.loop),
+             bones: oU,
+             blendWeight: void 0 === uU.blend_weight ? 1 : this.compileAxis(uU.blend_weight, "blend_weight"),
+             animTimeUpdate: void 0 === uU.anim_time_update ? null : this.compileExpression(uU.anim_time_update, "anim_time_update"),
+             startDelaySeconds: this.compileConstantSeconds(uU.start_delay, "start_delay"),
+             loopDelaySeconds: this.compileConstantSeconds(uU.loop_delay, "loop_delay"),
+             overridePrevious: qU
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11786-L11801` → after: `L38305-L38307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38305-L38307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38305-L38307) · [Before (L11786-L11801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11786-L11801)

```diff
-           GU = UU => {
-             const oU = (0, FV.e)((oU => {
-               (0, nU.Z)(oU.currentTarget), YU.e.set({
-                 openEverythingMenuName: UU
-               })
-             }), "pointerup");
-             return {
-               ...JU,
-               onPointerDown: UU => {
-                 JU.onPointerDown(UU), oU.onPointerDown(UU)
-               },
-               onPointerUp: UU => {
-                 JU.onPointerUp(UU), oU.onPointerUp(UU)
-               },
-               onClick: oU.onClick
-             }
+           GU = {
+             ...vU,
+             ...pU(vU, LU)
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11803-L11832` → after: `L38309-L38323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38309-L38323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38309-L38323) · [Before (L11803-L11832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11803-L11832)

```diff
-           QU = Yh && (0, hU.jsx)("div", {
-             ...GU(co.B),
-             "data-pad-tab": !0,
-             "data-pad-selected": yU === co.B ? "true" : void 0,
-             className: VU()("EverythingMenuTab EverythingMenuTabAchievements", {
-               EverythingMenuTabActive: yU === co.B
-             }),
-             children: (0, hU.jsx)(qU.Suspense, {
-               fallback: null,
-               children: (0, hU.jsx)(Yh.Label, {})
-             })
-           }),
-           AU = null !== yU;
-         (0, qU.useEffect)((() => {
-           yU === co.p.CUSTOMISATION ? (0, Io.reportAnalyticsClick)({
-             id: "customise.open",
- ... (14 more removed lines; see GitHub link above)
+           PU = (0, KU.j)(GU);
+         if (PU > KU.d) throw new xU.d(`costs ${PU} to play each frame, over the ${KU.d} limit: animate fewer bones or simplify its Molang`);
+         return GU
+       }
+       compileBone(UU, uU) {
+         if (!(0, xU.k)(uU)) throw new xU.d(`bone "${UU}" is not an object`);
+         const FU = {
+           [tU.h.Rotation]: null,
+           [tU.h.Position]: null,
+           [tU.h.Scale]: null
+         };
+         for (const tU of Object.keys(uU)) {
+           const aU = vU.get(tU);
+           if (void 0 === aU) throw new xU.d(`bone "${UU}": "${tU}" is not supported (only rotation, position and scale)`);
+           FU[aU] = this.compileChannel(uU[tU], aU, `${UU}.${tU}`)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11834-L11850` → after: `L38325-L38359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38325-L38359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38325-L38359) · [Before (L11834-L11850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11834-L11850)

```diff
-         const zU = (0, qU.useRef)(null),
-           vU = (0, qU.useCallback)((() => null !== zU.current && (0, CT.e)(zU.current)), []);
- 
-         function tU() {
-           vU() || NU()
-         }(0, qU.useEffect)((() => (0, kZ.B)(vU)), [vU]);
-         const gU = (0, qU.useMemo)((() => "inGame" === oU ? {
-             text: UU("settingsMenu:exitGame"),
-             onClick: () => {
-               (0, mT.e)()
-             }
-           } : (0, bU.isDiscordClient)() ? {
-             text: UU("settingsMenu:exitGame"),
-             onClick: () => {
-               Wo.l.discordActivity().then((UU => {
-                 UU.exit("User exited the game")
- ... (1 more removed lines; see GitHub link above)
+         return {
+           name: UU,
+           rotation: FU[tU.h.Rotation],
+           position: FU[tU.h.Position],
+           scale: FU[tU.h.Scale]
+         }
+       }
+       compileChannel(UU, uU, FU) {
+         const aU = [];
+         if ("number" === typeof UU || "string" === typeof UU || Array.isArray(UU)) aU.push({
+           time: 0,
+           dataPoints: (0, xU.n)(UU, uU, FU),
+           catmullRom: !1,
+           step: !1
+         });
+         else if ((0, xU.k)(UU) && UU.post) aU.push({
+ ... (19 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11865-L11887` → after: `L38362-L38402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38362-L38402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38362-L38402) · [Before (L11865-L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11865-L11887)

```diff
-         }), [BU]);
-         const SU = (0, qU.useRef)(null);
-         ! function(UU, oU) {
-           (0, qU.useEffect)((() => {
-             var yU;
-             const qU = (0, Oh.f)();
-             if (!oU || null === qU || !(0, Oh.b)({
-                 site: bU.siteUsed,
-                 isMobileApp: (0, lU.isMobileApp)(),
-                 isTouchScreen: YU.e.get("isTouchScreen")
-               })) return;
-             const RU = null === (yU = UU.current) || void 0 === yU ? void 0 : yU.querySelector(".EverythingMenuBackButton");
-             return RU ? qU(RU) : void 0
-           }), [UU, oU])
-         }(SU, LU && !(0, kZ.h)(yU) && "inGame" === oU);
-         const dU = (0, hU.jsx)("div", {
- ... (7 more removed lines; see GitHub link above)
+         }
+         if (0 === aU.length) throw new xU.d(`${FU} has no keyframes`);
+         if (this.keyframeCount += aU.length, this.keyframeCount > 2e4) throw new xU.d("the file has over 20000 keyframes");
+         aU.sort(((UU, uU) => UU.time - uU.time));
+         for (let gU = 1; gU < aU.length; gU++)
+           if (aU[gU].time - aU[gU - 1].time < tU.l) throw new xU.d(`${FU} has two keyframes at ${aU[gU].time}s`);
+         return (0, xU.i)(aU), {
+           keyframes: aU.map((UU => this.compileKeyframe(UU, FU)))
+         }
+       }
+       compileKeyframe(UU, uU) {
+         const FU = this.compileTriple(UU.dataPoints[0], uU),
+           tU = UU.dataPoints.length > 1 ? this.compileTriple(UU.dataPoints[UU.dataPoints.length - 1], uU) : FU;
+         return {
+           time: UU.time,
+           pre: FU,
+ ... (25 more added lines; see GitHub link above)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L11889-L12098` → after: `L38404-L38419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38404-L38419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38404-L38419) · [Before (L11889-L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L11889-L12098)

```diff
-         return (0, hU.jsx)(eV.b, {
-           showing: AU,
-           globallyUniqueKey: "EverythingMenu",
-           alwaysMountChildren: !0,
-           keepsMovement: xU,
-           doGameplayStartStopOnShow: "inGame" === oU,
-           children: (0, hU.jsx)(sV.c, {
-             className: VU()("EverythingMenuContainer", {
-               EverythingMenuOverLoadingScreen: kU
-             }),
-             show: LU,
-             children: (0, hU.jsx)(lV.e, {
-               close: tU,
-               togglePointerLock: !1,
-               children: (0, hU.jsxs)("div", {
-                 className: "EverythingMenu",
- ... (194 more removed lines; see GitHub link above)
+         if (!FU.ok) throw new xU.d(`${uU}: ${FU.error}`);
+         return null === FU.value.constant ? FU.value : (0, LU.k)(EU(FU.value.constant, uU))
+       }
+       compileConstantSeconds(UU, uU) {
+         if (void 0 === UU) return 0;
+         const FU = this.compileExpression(UU, uU).constant;
+         if (null === FU || FU < 0 || FU > xU.e) throw new xU.d(`${uU} must be a constant number of seconds from 0 to ${xU.e}`);
+         return FU
+       }
+       bo(UU, uU) {
+         this.diagnostics.length < 50 ? this.diagnostics.push({
+           severity: UU,
+           source: this.source,
+           message: uU
+         }) : this.suppressedDiagnostics++
+       }
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12101-L12152` → after: `L38422-L38424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38422-L38424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38422-L38424) · [Before (L12101-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12101-L12152)

```diff
-     function mU(UU) {
-       let {
-         offered: oU,
-         needsLogin: yU,
-         busy: qU,
-         highlight: RU,
-         onBuy: MU
-       } = UU;
-       const {
-         t: ZU
-       } = (0, VU.J)(), {
-         pack: pU
-       } = oU, mU = (0, TU.d)(oU.package);
-       return (0, PU.jsxs)("div", {
-         className: DU()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: RU
- ... (36 more removed lines; see GitHub link above)
+     function EU(UU, uU) {
+       if (!Number.isFinite(UU) || Math.abs(UU) > qU) throw new xU.d(`${uU}: ${UU} is not a finite number within \xb11000000`);
+       return UU
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12156-L12179` → after: `L38428-L38449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38428-L38449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38428-L38449) · [Before (L12156-L12179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12156-L12179)

```diff
-       let {
-         view: oU,
-         needsLogin: yU,
-         busy: RU,
-         highlight: kU,
-         onBuy: MU
-       } = UU;
-       const {
-         t: ZU
-       } = (0, VU.J)();
-       return (0, PU.jsxs)("div", {
-         className: DU()("NewPlayerDealPacks", oU.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [oU.packs.map(((UU, oU) => (0, PU.jsxs)(qU.Fragment, {
-           children: [oU > 0 && (0, PU.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
- ... (8 more removed lines; see GitHub link above)
+       if (void 0 === UU || !1 === UU) return tU.k.Once;
+       if (!0 === UU) return tU.k.Loop;
+       if ("hold_on_last_frame" === UU) return tU.k.Hold;
+       throw new xU.d(`loop ${JSON.stringify(UU)} is not supported (true, false or "hold_on_last_frame")`)
+     }
+     class cU {
+       constructor(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !1;
+         this.byId = new Map, this.fileById = new Map, this.byShortName = new Map, this.variables = new gU, this.diagnostics = [];
+         for (const FU of UU) {
+           const UU = GU(FU.text, FU.name, this.variables);
+           this.diagnostics.push(...UU.diagnostics);
+           for (const aU of UU.clips) {
+             const UU = this.fileById.get(aU.id);
+             if (void 0 !== UU && uU(FU.name) && uU(UU)) continue;
+             if (void 0 !== UU) {
+ ... (6 more added lines; see GitHub link above)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12181-L12189` → after: `L38451-L38479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38451-L38479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38451-L38479) · [Before (L12181-L12189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12181-L12189)

```diff
-           })]
-         }, UU.pack.packageId))), (0, PU.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, PU.jsx)("span", {
-             className: "NewPlayerDealLimit",
-             children: ZU("newPlayerDeal:limit")
-           })
-         })]
-       })
+             this.byId.set(aU.id, aU), this.fileById.set(aU.id, FU.name);
+             const gU = JU(aU.id);
+             this.byShortName.set(gU, this.byShortName.has(gU) ? null : aU)
+           }
+         }
+       }
+       find(UU) {
+         var uU, FU;
+         return null !== (uU = null !== (FU = this.byId.get(UU)) && void 0 !== FU ? FU : this.byShortName.get(UU)) && void 0 !== uU ? uU : null
+       }
+       isAmbiguousShortName(UU) {
+         return null === this.byShortName.get(UU)
+       }
+     }
+ 
+     function zU(UU, uU) {
+ ... (13 more added lines; see GitHub link above)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12192` → after: `L38482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38482) · [Before (L12192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12192)

```diff
-   36523: (UU, oU, yU) => {
+   40916: (UU, uU, FU) => {
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12194-L12195` → after: `L38484-L38486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38484-L38486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38484-L38486) · [Before (L12194-L12195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12194-L12195)

```diff
-       b: () => sU,
-       c: () => aU
+       e: () => AU,
+       f: () => gU,
+       h: () => pU
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12197-L12215` → after: `L38488-L38489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38488-L38489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38488-L38489) · [Before (L12197-L12215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12197-L12215)

```diff
-     yU(36518);
-     var qU = yU(4769),
-       RU = yU(1833),
-       DU = yU(4754),
-       VU = yU(4738),
-       kU = yU(4260),
-       MU = yU(4275),
-       ZU = yU(1440),
-       nU = yU(1687),
-       TU = yU(1369),
-       hU = yU(1799),
-       PU = yU(1721),
-       pU = yU(3711),
-       mU = yU(4044),
-       CU = yU(4003),
-       wU = yU(4008),
- ... (3 more removed lines; see GitHub link above)
+     var tU = FU(40886);
+     const aU = .001;
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12218-L12221` → after: `L38492-L38505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38492-L38505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38492-L38505) · [Before (L12218-L12221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12218-L12221)

```diff
-       null !== UU && (0, CU.p)(UU) || ((0, RU.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${oU.pack.packageId}`
-       }), null !== UU && (0, CU.t)(UU), sU(oU.pack.gems))
+       const FU = uU - UU.startDelaySeconds;
+       if (FU < 0) return NaN;
+       const gU = UU.lengthSeconds;
+       if (gU <= 0) return FU;
+       switch (UU.loop) {
+         case tU.k.Once:
+           return FU;
+         case tU.k.Hold:
+           return Math.min(FU, gU);
+         case tU.k.Loop: {
+           const uU = gU + UU.loopDelaySeconds;
+           return Math.min((FU - aU) % uU + aU, gU)
+         }
+       }
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12224-L12232` → after: `L38508-L38556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38508-L38556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38508-L38556) · [Before (L12224-L12232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12224-L12232)

```diff
-     function sU(UU) {
-       nU.NotificationProvider.showCustomPopup({
-         body: oU => (0, FU.jsx)(rU, {
-           gems: UU,
-           close: oU
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+     function pU(UU, uU, FU, aU, gU) {
+       const pU = UU.keyframes;
+       if (1 === pU.length) return void dU(pU[0], uU, aU, gU);
+       const nU = function(UU, uU) {
+           let FU = 0,
+             tU = UU.length;
+           for (; FU < tU;) {
+             const aU = FU + tU >>> 1;
+             UU[aU].time < uU ? FU = aU + 1 : tU = aU
+           }
+           return FU - 1
+         }(pU, uU),
+         oU = nU + 1 < pU.length ? nU + 1 : -1,
+         WU = nU >= 0 ? pU[nU] : null,
+         KU = oU >= 0 ? pU[oU] : null;
+       let xU = null;
+ ... (33 more added lines; see GitHub link above)
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12235-L12259` → after: `L38559-L38562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38559-L38562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38559-L38562) · [Before (L12235-L12259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12235-L12259)

```diff
-     function rU(UU) {
-       let {
-         gems: oU,
-         close: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, ZU.J)();
-       return (0, FU.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, FU.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, FU.jsx)(PU.c, {
-             name: "circle-check"
-           }), (0, FU.jsx)(pU.c, {
-             amount: oU
- ... (9 more removed lines; see GitHub link above)
+     function dU(UU, uU, FU, aU) {
+       ! function(UU, uU, FU) {
+         FU[0] = AU(UU[0], uU), FU[1] = AU(UU[1], uU), FU[2] = AU(UU[2], uU)
+       }(UU.time > uU || Math.abs(UU.time - uU) < tU.l ? UU.pre : UU.post, FU, aU)
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12262-L12315` → after: `L38565-L38569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38565-L38569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38565-L38569) · [Before (L12262-L12315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12262-L12315)

```diff
-     function aU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: yU
-       } = (0, TU.c)(), RU = (UU, yU) => {
-         oU(), (0, DU.d)(UU, yU, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: kU,
-         notice: ZU,
-         buy: nU
-       } = (0, VU.e)(RU), hU = (0, MU.usePageBillingEligible)(yU), PU = (0, wU.o)(), pU = null === PU ? !hU : PU.guest && !yU.isLoggedIn();
-       return {
-         purchaseUnderWay: kU,
-         notice: ZU,
- ... (38 more removed lines; see GitHub link above)
+     function AU(UU, uU) {
+       return "number" === typeof UU ? UU : UU.evaluate(uU)
+     }
+   },
+   40886: (UU, uU, FU) => {
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12317` → after: `L38571-L38574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38571-L38574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38571-L38574) · [Before (L12317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12317)

```diff
-       c: () => CU
+       e: () => pU,
+       h: () => aU,
+       k: () => gU,
+       l: () => tU
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12319-L12353` → after: `L38576-L38610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38576-L38610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38576-L38610) · [Before (L12319-L12353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12319-L12353)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(6013),
-       VU = yU(1440),
-       kU = yU(1721),
-       MU = yU(1799),
-       ZU = yU(1860),
-       nU = yU(1687),
-       TU = yU(3909),
-       hU = yU(1548);
-     const PU = {
-       youtube: {
-         icon: "youtube",
-         color: "#FF0033",
-         name: "YouTube"
-       },
- ... (19 more removed lines; see GitHub link above)
+     const tU = 1 / 1200;
+     let aU = function(UU) {
+         return UU[UU.Rotation = 0] = "Rotation", UU[UU.Position = 1] = "Position", UU[UU.Scale = 2] = "Scale", UU
+       }({}),
+       gU = function(UU) {
+         return UU[UU.Once = 0] = "Once", UU[UU.Loop = 1] = "Loop", UU[UU.Hold = 2] = "Hold", UU
+       }({}),
+       pU = function(UU) {
+         return UU[UU.Warning = 0] = "Warning", UU[UU.Error = 1] = "Error", UU
+       }({})
+   },
+   40904: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => aU,
+       d: () => tU,
+       g: () => LU,
+ ... (19 more added lines; see GitHub link above)
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12355` → after: `L38612-L38613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38612-L38613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38612-L38613) · [Before (L12355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12355)

```diff
-     };
+       return uU
+     }
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12358-L12372` → after: `L38616-L38621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38616-L38621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38616-L38621) · [Before (L12358-L12372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12358-L12372)

```diff
-       let {
-         platform: oU
-       } = UU;
-       const yU = "youtube" === oU;
-       return (0, hU.jsxs)("span", {
-         className: RU()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: yU
-         }),
-         children: [yU && (0, hU.jsx)(TU.d, {
-           variant: "white"
-         }), !yU && (0, hU.jsx)(kU.c, {
-           name: PU[oU].icon,
-           kit: "brands"
-         })]
-       })
+       let uU = 0,
+         FU = !1;
+       for (const gU of UU.keyframes) uU = Math.max(uU, KU(gU.pre) + (gU.hasPrePost ? KU(gU.post) : 0)), FU ||= gU.catmullRom;
+       const tU = UU.keyframes.length,
+         aU = Math.ceil(Math.log2(tU));
+       return FU && tU > 1 ? pU + aU + (tU >= 3 ? NU : tU) * uU : gU + aU + Math.min(nU, tU) * uU
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12376-L12386` → after: `L38625-L38626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38625-L38626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38625-L38626) · [Before (L12376-L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12376-L12386)

```diff
-       let {
-         platform: oU,
-         link: yU,
-         editable: qU,
-         userContext: RU,
-         onLinksUpdated: TU
-       } = UU;
-       const {
-         t: mU
-       } = (0, VU.J)(), CU = PU[oU];
-       if (!yU && !qU) return null;
+       return xU(UU[0]) + xU(UU[1]) + xU(UU[2])
+     }
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12388-L12454` → after: `L38628-L38637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38628-L38637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38628-L38637) · [Before (L12388-L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12388-L12454)

```diff
-       function wU() {
-         var UU;
-         if (!RU || !TU) return;
-         nU.NotificationProvider.showInputPopup({
-           title: "homePage:profileSocialLinkEditTitle",
-           textOpts: {
-             title: {
-               platform: CU.name
-             }
-           },
-           prefixText: DU.n[oU],
-           placeholderText: "playBloxd",
-           initialValue: null !== (UU = null === yU || void 0 === yU ? void 0 : yU.handle) && void 0 !== UU ? UU : "",
-           maxLength: 30,
-           submitText: "general:save",
-           secondaryButtonText: yU ? "general:remove" : void 0
- ... (51 more removed lines; see GitHub link above)
+     function xU(UU) {
+       return "number" === typeof UU ? 0 : UU.cost
+     }
+ 
+     function LU(UU) {
+       let uU = 0;
+       for (const FU of UU.layers) {
+         let UU = null === FU.fallback ? 0 : eU(FU.fallback);
+         for (const uU of FU.states.values()) UU = Math.max(UU, eU(uU));
+         uU += UU
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12456-L12483` → after: `L38639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38639) · [Before (L12456-L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12456-L12483)

```diff
-       return (0, hU.jsxs)("button", {
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           background: CU.color
-         },
-         ...(0, MU._)(),
-         onClick: () => {
-           wU()
-         },
-         children: [(0, hU.jsx)(pU, {
-           platform: oU
-         }), (0, hU.jsxs)("span", {
-           className: "PlayerProfileSocialLinkText",
-           children: [(0, hU.jsx)("span", {
-             className: "PlayerProfileSocialLinkName SmallTextBold",
- ... (12 more removed lines; see GitHub link above)
+       return uU
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12487-L12508` → after: `L38643-L38649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38643-L38649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38643-L38649) · [Before (L12487-L12508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12487-L12508)

```diff
-       let {
-         socialLinks: oU,
-         editable: yU = !1,
-         userContext: qU,
-         onLinksUpdated: RU
-       } = UU;
-       if (!yU && 0 === oU.length) return null;
-       const VU = new Map(oU.map((UU => [UU.platform, UU]))),
-         kU = yU ? DU.j : oU.map((UU => UU.platform));
-       return (0, hU.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, hU.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: kU.map((UU => (0, hU.jsx)(mU, {
-             platform: UU,
-             link: VU.get(UU),
- ... (6 more removed lines; see GitHub link above)
+       let uU = 0,
+         FU = 0;
+       for (const tU of UU.children) {
+         const UU = oU(tU.clip.clip);
+         UU > uU ? (FU = uU, uU = UU) : UU > FU && (FU = UU)
+       }
+       return uU + FU + dU * UU.children.length
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12511` → after: `L38652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38652) · [Before (L12511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12511)

```diff
-   36475: (UU, oU, yU) => {
+   40911: (UU, uU, FU) => {
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12513` → after: `L38654-L38658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38654-L38658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38654-L38658) · [Before (L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12513)

```diff
-       d: () => VU
+       b: () => pU,
+       f: () => gU,
+       i: () => aU,
+       l: () => dU,
+       o: () => NU
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12515-L12517` → after: `L38660-L38678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38660-L38678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38660-L38678) · [Before (L12515-L12517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12515-L12517)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1548);
+     var tU = FU(40894);
+     let aU = function(UU) {
+       return UU[UU.GroundSpeed = 0] = "GroundSpeed", UU[UU.ForwardSpeed = 1] = "ForwardSpeed", UU[UU.IntentSpeed = 2] = "IntentSpeed", UU[UU.VerticalSpeed = 3] = "VerticalSpeed", UU[UU.TurnRate = 4] = "TurnRate", UU[UU.Occupied = 5] = "Occupied", UU[UU.OnGround = 6] = "OnGround", … [truncated]
+     }({});
+     const gU = new Map([
+         ["groundSpeed", aU.GroundSpeed],
+         ["forwardSpeed", aU.ForwardSpeed],
+         ["intentSpeed", aU.IntentSpeed],
+         ["verticalSpeed", aU.VerticalSpeed],
+         ["turnRate", aU.TurnRate],
+         ["occupied", aU.Occupied],
+         ["onGround", aU.OnGround],
+         ["inFluid", aU.InFluid],
+         ["crouching", aU.Crouching],
+         ["aiming", aU.Aiming],
+         ["hitAngle", aU.HitAngle]
+ ... (3 more added lines; see GitHub link above)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12519-L12533` → after: `L38680-L38688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38680-L38688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38680-L38688) · [Before (L12519-L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12519-L12533)

```diff
-     function VU(UU) {
-       let {
-         owned: oU,
-         total: yU
-       } = UU;
-       return yU <= 1 ? null : (0, DU.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
-           length: yU
-         }, ((UU, yU) => (0, DU.jsx)("span", {
-           className: RU()("TierPip", {
-             Filled: yU < oU
-           })
-         }, yU)))
-       })
+     function NU(UU, uU, FU, gU, pU) {
+       const NU = UU.queries;
+       NU[tU.f.LifeTime] = FU, NU[tU.f.DeltaTime] = gU, NU[tU.f.GroundSpeed] = uU[aU.GroundSpeed], NU[tU.f.ModifiedMoveSpeed] = uU[aU.GroundSpeed], NU[tU.f.ModifiedDistanceMoved] = pU, NU[tU.f.VerticalSpeed] = uU[aU.VerticalSpeed], NU[tU.f.IsOnGround] = uU[aU.OnGround], NU[tU.f.Is … [truncated]
+     }
+ 
+     function dU(UU, uU) {
+       const FU = UU.gate < 0 ? 1 : uU[UU.gate],
+         tU = (uU[UU.from] * UU.scale + UU.offset) * FU;
+       return Math.min(UU.max, Math.max(UU.min, tU))
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12536` → after: `L38691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38691) · [Before (L12536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12536)

```diff
-   36514: (UU, oU, yU) => {
+   40445: (UU, uU, FU) => {
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12538` → after: `L38693-L38698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38693-L38698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38693-L38698) · [Before (L12538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12538)

```diff
-       e: () => DU
+       e: () => tU,
+       h: () => dU,
+       j: () => AU,
+       n: () => pU,
+       r: () => gU,
+       v: () => oU
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12540-L12541` → after: `L38700-L38701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38700-L38701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38700-L38701) · [Before (L12540-L12541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12540-L12541)

```diff
-     var qU = yU(68),
-       RU = yU(5298);
+     const tU = Math.PI / 180,
+       aU = 180 / Math.PI;
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12543-L12552` → after: `L38703-L38749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38703-L38749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38703-L38749) · [Before (L12543-L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12543-L12552)

```diff
-     function DU() {
-       const [UU, oU] = (0, qU.useState)(!1);
-       return (0, qU.useLayoutEffect)((() => {
-         let UU = !0;
-         return (0, RU.g)().then((() => {
-           UU && oU(!0)
-         })), () => {
-           UU = !1
-         }
-       }), []), UU
+     function gU(UU, uU, FU, aU) {
+       const gU = UU * tU * .5,
+         pU = uU * tU * .5,
+         NU = FU * tU * .5;
+       nU(Math.cos(gU), Math.sin(gU), Math.cos(pU), Math.sin(pU), Math.cos(NU), Math.sin(NU), aU)
+     }
+ 
+     function pU(UU, uU, FU, tU, aU) {
+       NU(tU, 0, UU), NU(tU, 3, uU), NU(tU, 6, FU), nU(tU[1], tU[2], tU[4], tU[5], tU[7], tU[8], aU)
+     }
+ 
+     function nU(UU, uU, FU, tU, aU, gU, pU) {
+       pU[0] = uU * FU * aU - UU * tU * gU, pU[1] = UU * tU * aU + uU * FU * gU, pU[2] = UU * FU * gU - uU * tU * aU, pU[3] = UU * FU * aU + uU * tU * gU
+     }
+ 
+     function NU(UU, uU, FU) {
+ ... (31 more added lines; see GitHub link above)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12555` → after: `L38752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38752) · [Before (L12555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12555)

```diff
-   36534: (UU, oU, yU) => {
+   40860: (UU, uU, FU) => {
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12557` → after: `L38754-L38761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38754-L38761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38754-L38761) · [Before (L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12557)

```diff
-       e: () => VU
+       c: () => QU,
+       e: () => jU,
+       i: () => kU,
+       j: () => IU,
+       k: () => HU,
+       o: () => wU,
+       q: () => fU,
+       r: () => TU
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12559-L12581` → after: `L38763-L39014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR38763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L38763-L39014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L38763-L39014) · [Before (L12559-L12581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12559-L12581)

```diff
-     var qU = yU(2335),
-       RU = yU(1860);
-     const DU = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(UU, oU) {
-         UU !== this.userContext && this.sendHeld(), this.userContext = UU;
-         for (const [qU, RU] of oU) this.pending.set(qU, RU);
-         if (null !== this.timer) return;
-         const yU = this.lastSentAt + 1100 - Date.now();
-         yU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), yU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
- ... (7 more removed lines; see GitHub link above)
+     var tU = FU(717),
+       aU = FU(708),
+       gU = FU(40347),
+       pU = FU(40868),
+       nU = FU(40877);
+     class NU extends Error {}
+ 
+     function dU(UU) {
+       return {
+         constant: UU,
+         input: -1
+       }
+     }
+ 
+     function AU(UU, uU) {
+       return void 0 === UU ? 0 : KU(UU, 0, .001, 1e3, uU)
+ ... (236 more added lines; see GitHub link above)
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12583-L12584` → after: `L39016-L39024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39016-L39024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39016-L39024) · [Before (L12583-L12584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12583-L12584)

```diff
-             hR: oU,
-             PR: yU
+             name: uU,
+             children: pU([{
+               clip: this.clip(tU.clip, `${FU}.clip`),
+               at: 0,
+               strideBlocks: AU(tU.stride, `${FU}.stride`)
+             }]),
+             blendInput: -1,
+             rate: aU,
+             restCycle: gU
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12586-L12589` → after: `L39026-L39102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39026-L39102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39026-L39102) · [Before (L12586-L12589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12586-L12589)

```diff
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), RU.b.updateCosmetics(UU, oU).catch((UU => {
-           console.error("Failed to update cosmetics", UU)
-         }))
+         }
+         if (void 0 !== tU.stride) throw new NU(`${FU}: give each blend clip its own stride`);
+         if (void 0 === tU.blend) throw new NU(`${FU}: needs a "clip" or a "blend"`);
+         const nU = xU(tU.blend, `${FU}.blend`);
+         LU(nU, ["input", "clips"], `${FU}.blend`);
+         const oU = nU.clips;
+         if (!Array.isArray(oU) || 0 === oU.length || oU.length > 16) throw new NU(`${FU}.blend.clips must list 1-16 clips`);
+         const WU = oU.map(((UU, uU) => this.compileBlendChild(UU, `${FU}.blend.clips[${uU}]`)));
+         for (let dU = 1; dU < WU.length; dU++)
+           if (WU[dU].at <= WU[dU - 1].at) throw new NU(`${FU}.blend.clips must be in increasing "at" order`);
+         return {
+           name: uU,
+           children: pU(WU),
+           blendInput: this.input(nU.input, `${FU}.blend.input`),
+           rate: aU,
+           restCycle: gU
+ ... (61 more added lines; see GitHub link above)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12633-L12634` → after: `L39107-L39122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39107-L39122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39107-L39122) · [Before (L12633-L12634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12633-L12634)

```diff
-       return !(0, qU.B)(UU, oU)
-     }
+       return void 0 === UU[uU] ? {} : UU[uU]
+     }
+     var cU = FU(40913);
+     const zU = 64,
+       JU = 2097152,
+       SU = /^[A-Za-z0-9][A-Za-z0-9 _.-]{0,95}\.(animation|binding)\.json$/,
+       ZU = ".animation.json",
+       jU = new Set(["Player", "NPC", "Person"]),
+       QU = "crouching",
+       rU = new Set([...tU.n, ...aU.t, QU]),
+       IU = "parked",
+       kU = "occupied",
+       BU = new Set([IU, kU]),
+       MU = new Set(gU.d),
+       XU = new Set([...tU.q.filter((UU => !jU.has(UU))), ...MU]),
+       RU = new Set([...XU, ...jU]);
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12637-L12647` → after: `L39125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39125) · [Before (L12637-L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12637-L12647)

```diff
-       return Object.entries(UU).filter((UU => {
-         let [oU, yU] = UU;
-         return !(0, qU.s)(oU, yU)
-       }))
-     }
- 
-     function PU(UU, oU) {
-       return TU(UU, oU) && hU(UU).some((UU => {
-         let [yU, RU] = UU;
-         return (0, qU.E)(yU, RU, oU)
-       }))
+       return MU.has(UU)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12651` → after: `L39129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39129) · [Before (L12651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12651)

```diff
-       return RU.j.find((oU => (0, RU.e)(oU) === UU))
+       return fU(UU) ? BU : rU
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12655` → after: `L39134-L39197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39134-L39197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39134-L39197) · [Before (L12655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12655)

```diff
-       return RU.p.includes(UU) && null === (0, qU.k)(UU, oU)
+       const FU = "builtIn" === uU,
+         tU = FU ? RU : XU,
+         aU = [],
+         gU = (UU, uU) => {
+           aU.push({
+             severity: qU.e.Error,
+             source: UU,
+             message: uU
+           })
+         },
+         pU = Object.keys(UU);
+       let nU = 0;
+       for (const LU of pU) nU += LU.length + ("string" === typeof UU[LU] ? UU[LU].length : 0);
+       if (!FU && (pU.length > zU || nU > JU)) return gU("animations", `${pU.length} files and ${nU} characters, over the ${zU} file or ${JU} character limit`), {
+         pool: new eU.b([]),
+         bindings: new Map,
+ ... (48 more added lines; see GitHub link above)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12659-L12662` → after: `L39201-L39208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39201-L39208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39201-L39208) · [Before (L12659-L12662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12659-L12662)

```diff
-       var RU;
-       if (!ZU(UU, oU, yU)) return null;
-       const VU = (0, DU.o)(UU, oU).cosmeticPack;
-       return mU(VU, yU) ? VU : null !== (RU = (0, qU.d)(UU, oU).find((UU => mU(UU, yU)))) && void 0 !== RU ? RU : null
+       const tU = UU.bindings.get(uU);
+       return void 0 === tU ? {
+         binding: null,
+         diagnostics: []
+       } : PU(tU.text, tU.name, {
+         stateNames: lU(uU),
+         pools: [UU.pool, ...FU]
+       })
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12666-L12693` → after: `L39213-L39252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39213-L39252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39213-L39252) · [Before (L12666-L12693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12666-L12693)

```diff
-       const DU = function(UU, oU) {
-           for (const [RU, DU] of Object.entries(VU.c)) {
-             var yU;
-             if (!(0, kU.e)(DU.cosmetics, UU) || !TU(DU.cosmetics, oU)) continue;
-             const VU = null !== (yU = pU(RU)) && void 0 !== yU ? yU : DU.cosmeticPack;
-             if (Object.entries(DU.cosmetics).every((UU => {
-                 let [yU, RU] = UU;
-                 return !ZU(yU, RU, oU) || (0, qU.b)(VU, yU, RU)
-               })) && mU(VU, oU)) return VU
-           }
-           return null
-         }(oU, yU),
-         nU = null === DU ? [] : [{
-           kind: "characters",
-           pack: DU
-         }],
- ... (12 more removed lines; see GitHub link above)
+       const tU = lU(FU),
+         aU = UU.targetClips.get(FU),
+         gU = UU.bindings.get(FU);
+       if (void 0 !== gU) {
+         const FU = void 0 === aU ? [UU.pool, uU.pool] : [aU.pool, UU.pool, uU.pool];
+         return PU(gU.text, gU.name, {
+           stateNames: tU,
+           pools: FU
+         })
+       }
+       if (void 0 === aU) return {
+         binding: null,
+         diagnostics: []
+       };
+       const pU = uU.bindings.get(FU);
+       if (void 0 === pU) return {
+ ... (24 more added lines; see GitHub link above)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12711` → after: `L39259-L39263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39259-L39263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39259-L39263) · [Before (L12711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12711)

```diff
-       return Math.max(1, Math.round(UU * oU))
+       return {
+         severity: qU.e.Warning,
+         source: UU,
+         message: uU
+       }
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12713-L12764` → after: `L39265-L39281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39265-L39281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39265-L39281) · [Before (L12713-L12764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12713-L12764)

```diff
- 
-     function MU(UU, oU) {
-       const yU = oU * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
-         qU = function(UU, oU) {
-           if (UU.lines) return kU(UU.lineThickness, oU) % 2;
-           if (UU.dot) return kU(UU.dotSize, oU) % 2;
-           return ZU(UU, oU) % 2
-         }(UU, oU),
-         RU = nU(UU.lineThickness * yU, qU),
-         DU = kU(UU.lineLength, yU),
-         VU = Math.round(UU.gap * yU),
-         MU = UU.outline > 0 ? kU(UU.outline, yU) : 0,
-         hU = [];
-       if (UU.lines && (hU.push({
-           x: RU + VU,
-           y: 0,
- ... (36 more removed lines; see GitHub link above)
+   },
+   40913: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => aU,
+       f: () => pU,
+       j: () => gU
+     });
+     var tU = FU(40886);
+     class aU {
+       constructor(UU, uU) {
+         this.binding = UU, this.rig = uU, this.boneIndicesByClip = new Map, this.layerMasks = void 0, this.actionMasks = void 0, this.diagnostics = [], this.missing = new Set, this.animatesRig = !1, this.layerMasks = UU.layers.map((UU => {
+           for (const uU of nU(UU)) this.boneIndices(uU);
+           return this.mask(UU.bones, `layer "${UU.name}"`)
+         }));
+         const FU = new Map;
+         for (const tU of UU.actions.values()) this.boneIndices(tU.clip.clip), FU.set(tU.name, this.mask(tU.bones, `action "${tU.name}"`));
+ ... (1 more added lines; see GitHub link above)
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12766-L12781` → after: `L39283-L39284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39283-L39284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39283-L39284) · [Before (L12766-L12781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12766-L12781)

```diff
-       const PU = hU.map((UU => ({
-         ...UU,
-         x: UU.x - MU,
-         y: UU.y - MU,
-         w: UU.w + 2 * MU,
-         h: UU.h + 2 * MU
-       })));
-       let pU = null,
-         mU = null;
-       if (UU.circle) {
-         const oU = kU(UU.circleThickness, yU),
-           DU = function(UU, oU) {
-             return UU + (UU % 2 === oU ? 0 : 1)
-           }(ZU(UU, yU), qU),
-           VU = (RU - DU) / 2;
-         pU = TU(VU, DU, oU), MU > 0 && (mU = TU(VU - MU, DU + 2 * MU, oU + 2 * MU))
+       get missingBones() {
+         return this.missing
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12783-L12788` → after: `L39286-L39313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39286-L39313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39286-L39313) · [Before (L12783-L12788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12783-L12788)

```diff
-       return {
-         cell: RU,
-         fills: hU,
-         outlines: MU > 0 ? PU : [],
-         ring: pU,
-         ringOutline: mU
+       get animatesAnyBone() {
+         return this.animatesRig
+       }
+       boneIndices(UU) {
+         let uU = this.boneIndicesByClip.get(UU);
+         if (void 0 === uU) {
+           uU = Int32Array.from(UU.bones, (UU => this.rig.indexOf(UU.name)));
+           const FU = UU.bones.filter(((UU, FU) => uU[FU] < 0));
+           for (const UU of FU) this.missing.add(UU.name);
+           this.animatesRig ||= UU.bones.some((UU => this.rig.namesBone(UU.name))), FU.length > 0 && this.warn(`${UU.id} animates bones ${this.rig.id} does not have: ${FU.map((UU=>UU.name)).join(", ")}`), this.boneIndicesByClip.set(UU, uU)
+         }
+         return uU
+       }
+       mask(UU, uU) {
+         if (null === UU) return null;
+         const FU = new Uint8Array(this.rig.boneCount);
+ ... (12 more added lines; see GitHub link above)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12792-L12793` → after: `L39317-L39329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39317-L39329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39317-L39329) · [Before (L12792-L12793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12792-L12793)

```diff
-     function ZU(UU, oU) {
-       return Math.round(UU.circleRadius * oU * 2 + kU(UU.circleThickness, oU))
+     function gU(UU) {
+       const uU = new Set,
+         FU = (UU, FU) => {
+           const tU = null === FU ? null : new Set(FU.map((UU => UU.toLowerCase())));
+           for (const aU of UU.bones) {
+             const UU = aU.name.toLowerCase();
+             (null === tU || tU.has(UU)) && uU.add(UU)
+           }
+         };
+       for (const tU of UU.layers)
+         for (const UU of nU(tU)) FU(UU, tU.bones);
+       for (const tU of UU.actions.values()) FU(tU.clip.clip, tU.bones);
+       return uU
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12796-L12797` → after: `L39332-L39334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39332-L39334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39332-L39334) · [Before (L12796-L12797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12796-L12797)

```diff
-     function nU(UU, oU) {
-       return Math.max(2 - oU, 2 * Math.round((UU - oU) / 2) + oU)
+     function* pU(UU) {
+       for (const uU of UU.layers) yield* NU(uU);
+       for (const uU of UU.actions.values()) yield uU.clip
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12800-L12808` → after: `L39337-L39338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39337-L39338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39337-L39338) · [Before (L12800-L12808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12800-L12808)

```diff
-     function TU(UU, oU, yU) {
-       const qU = 2 * yU >= oU - 1;
-       return {
-         x: UU,
-         y: UU,
-         size: oU,
-         border: Math.min(yU, Math.floor(oU / 2)),
-         filled: qU
-       }
+     function* nU(UU) {
+       for (const uU of NU(UU)) yield uU.clip
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12813-L12814` → after: `L39341-L39391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39341-L39391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39341-L39391) · [Before (L12813-L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12813-L12814)

```diff
-     function pU(UU, oU) {
-       return UU && oU ? `scale(${PU})` : "scale(1)"
+     function* NU(UU) {
+       for (const FU of [...UU.states.values(), UU.fallback])
+         for (const UU of null !== (uU = null === FU || void 0 === FU ? void 0 : FU.children) && void 0 !== uU ? uU : []) {
+           var uU;
+           yield UU.clip
+         }
+     }
+   },
+   40877: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => KU,
+       e: () => xU,
+       i: () => iU,
+       k: () => GU,
+       n: () => qU,
+       o: () => eU,
+ ... (35 more added lines; see GitHub link above)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12818-L12822` → after: `L39395-L39426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39395-L39426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39395-L39426) · [Before (L12818-L12822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12818-L12822)

```diff
-       return "classic" === UU.settings.style ? (0, hU.jsx)(KU, {
-         ...UU
-       }) : (0, hU.jsx)(OU, {
-         ...UU
-       })
+       let uU, FU = !0,
+         tU = 0,
+         aU = "";
+       for (const gU of UU) {
+         if (0 === tU) {
+           let UU, tU = !0;
+           if ("-" === gU && "*" !== uU && "/" !== uU) {
+             FU || uU || (aU += "+"), FU = !1;
+             continue
+           }
+           if (" " === gU || "\n" === gU) tU = !1;
+           else {
+             if ("+" === gU && "*" !== uU && "/" !== uU) {
+               aU += "-", FU = !1;
+               continue
+             }
+ ... (16 more added lines; see GitHub link above)
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12827-L12837` → after: `L39430-L39432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39430-L39432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39430-L39432) · [Before (L12827-L12837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12827-L12837)

```diff
-       const yU = {};
-       if (UU.color !== VU.f.color && (yU.color = (0, VU.l)(UU.color)), UU.opacity !== VU.f.opacity && (yU.opacity = UU.opacity / 100), UU.outline !== VU.f.outline || UU.outlineColor !== VU.f.outlineColor) {
-         const oU = UU.outline,
-           qU = (0, VU.l)(UU.outlineColor);
-         yU.textShadow = oU > 0 ? `-${oU}px 0 ${qU}, 0 ${oU}px ${qU}, ${oU}px 0 ${qU}, 0 -${oU}px ${qU}` : "none"
-       }
-       if (UU.size !== VU.f.size) {
-         const qU = UU.size / 100;
-         yU.fontSize = oU ? `calc(max(1.3rem, 18px) * ${qU})` : `calc(1.3rem * ${qU})`, yU.marginTop = `-${CU}em`, yU.transformOrigin = `50% calc(50% + ${CU}em)`
-       }
-       return yU
+       for (let FU = uU; FU < UU.length; FU++)
+         if (WU(UU[FU])) return FU;
+       return UU.length
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12841-L12861` → after: `L39436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39436) · [Before (L12841-L12861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12841-L12861)

```diff
-       let {
-         settings: oU,
-         touch: yU,
-         inPreview: qU,
-         inEditor: DU,
-         pressed: VU = !1,
-         pressRef: kU
-       } = UU;
-       return (0, hU.jsx)("div", {
-         className: RU()("Crosshair", {
-           Touch: yU,
-           CrosshairInPreview: qU,
-           CrosshairInEditor: DU || qU
-         }),
-         ref: kU,
-         style: {
- ... (5 more removed lines; see GitHub link above)
+       return "\n" === UU || "\r" === UU || "\u2028" === UU || "\u2029" === UU
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12865` → after: `L39443-L39445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39443-L39445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39443-L39445) · [Before (L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12865)

```diff
-       return UU / oU + "px"
+       const FU = LU.test(UU) ? Number(UU) : NaN;
+       if (!(FU >= 0 && FU <= xU)) throw new KU(`${uU}: keyframe time "${UU}" must be a number of seconds from 0 to ${xU}`);
+       return FU
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12868-L12874` → after: `L39448-L39452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39448-L39452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39448-L39452) · [Before (L12868-L12874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12868-L12874)

```diff
-     function eU(UU, oU, yU, qU) {
-       return {
-         ...rU(UU, oU, yU),
-         width: FU(UU.w, yU),
-         height: FU(UU.h, yU),
-         background: qU
-       }
+     function bU(UU, uU) {
+       const FU = UU.lerp_mode;
+       if (void 0 === FU || "linear" === FU) return !1;
+       if ("catmullrom" === FU) return !0;
+       throw new KU(`${uU}: lerp_mode ${JSON.stringify(FU)} is not supported (linear or catmullrom)`)
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12878-L12885` → after: `L39456-L39463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39456-L39463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39456-L39463) · [Before (L12878-L12885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12878-L12885)

```diff
-       return {
-         left: FU(UU.x, oU),
-         top: FU(UU.y, oU),
-         width: FU(UU.size, oU),
-         height: FU(UU.size, oU),
-         borderWidth: FU(UU.border, oU),
-         borderColor: yU,
-         background: UU.filled ? yU : void 0
+       if (GU(UU)) {
+         const tU = UU.pre,
+           aU = UU.post,
+           gU = [];
+         tU && gU.push(CU(tU, uU, FU));
+         const pU = Array.isArray(tU) && Array.isArray(aU) && tU.length === aU.length && tU.every(((UU, uU) => UU === aU[uU]));
+         if (aU && !pU && gU.push(CU(aU, uU, FU)), 0 === gU.length) throw new KU(`${FU}: a keyframe needs "post" and optionally "pre"`);
+         return gU
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12896-L12899` → after: `L39469-L39501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39469-L39501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39469-L39501) · [Before (L12896-L12899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12896-L12899)

```diff
-       const [qU, RU] = UU.arm ? sU[UU.arm] : [0, 0], DU = Math.round(oU * yU);
-       return {
-         left: FU(UU.x + qU * DU, yU),
-         top: FU(UU.y + RU * DU, yU)
+       if ("number" === typeof UU || "string" === typeof UU) return [UU, UU, UU];
+       if (Array.isArray(UU)) return function(UU, uU) {
+         switch (uU) {
+           case tU.h.Position:
+             return [vU(UU[0]), UU[1], UU[2]];
+           case tU.h.Rotation:
+             return [vU(UU[0]), vU(UU[1]), UU[2]];
+           case tU.h.Scale:
+             return UU
+         }
+       }(function(UU, uU) {
+         for (const FU of UU)
+           if ("number" !== typeof FU && "string" !== typeof FU) throw new KU(`${uU}: vector elements must be numbers or Molang strings`);
+         if (1 === UU.length) {
+           const uU = UU[0];
+           return [uU, uU, uU]
+ ... (17 more added lines; see GitHub link above)
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12904-L12908` → after: `L39507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39507) · [Before (L12904-L12908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12904-L12908)

```diff
-       return UU.arm ? {
-         "data-arm": UU.arm,
-         "data-x": UU.x,
-         "data-y": UU.y
-       } : {}
+       UU.step = !0, UU.catmullRom = !1
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12912-L12965` → after: `L39511-L39749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39511-L39749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39511-L39749) · [Before (L12912-L12965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12912-L12965)

```diff
-       let {
-         settings: oU,
-         inPreview: yU,
-         inEditor: qU,
-         pressed: kU = !1,
-         spread: ZU,
-         spreadRef: nU
-       } = UU;
-       const TU = (0, DU.useRef)(null),
-         {
-           box: pU,
-           dpr: mU
-         } = function(UU) {
-           const [oU, yU] = (0, DU.useState)({
-             box: {
-               left: 0,
- ... (38 more removed lines; see GitHub link above)
+       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
+     }
+   },
+   40851: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => pF
+     });
+     const tU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"67","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"aiming","sca … [truncated]
+       aU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Amphibious Buggy","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-4.5,"max":4.5,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpe … [truncated]
+       gU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armored Car","inputs":{"turn":{"from":"turnRate","scale":1.688,"min":-3.4,"max":3.4,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"fwd_lag":{"from":"forwardSpee … [truncated]
+       pU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armour Collector","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.794,"offset":12.665,"min":43.86,"max":68.17,"rise":12,"fall":12},"armsFree":{"from … [truncated]
+       nU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bear","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","fac … [truncated]
+       NU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Black Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+       dU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Blue Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fwd … [truncated]
+       AU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bobino Musculino","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"ai … [truncated]
+       oU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Brown Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+ ... (223 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12967-L12972` → after: `L39751-L40130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR39751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L39751-L40130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L39751-L40130) · [Before (L12967-L12972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12967-L12972)

```diff
-         }(pU, wU.cell, mU),
-         FU = (0, VU.l)(oU.color),
-         sU = (0, VU.l)(oU.outlineColor),
-         OU = (0, DU.useRef)(0);
-       (0, DU.useLayoutEffect)((() => {
-         if (nU) return nU.current = UU => {
+           return UU => UU.queries[FU] * gU
+         }
+         if (void 0 !== uU.variable) {
+           const FU = uU.variable;
+           switch (UU) {
+             case "+":
+               return UU => UU.variables[FU] + gU;
+             case "-":
+               return UU => UU.variables[FU] - gU
+           }
+           return UU => UU.variables[FU] * gU
+         }
+         switch (UU) {
+           case "+":
+             return UU => tU(UU) + gU;
+           case "-":
+ ... (364 more added lines; see GitHub link above)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12974-L12984` → after: `L40132-L40279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40132-L40279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40132-L40279) · [Before (L12974-L12984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12974-L12984)

```diff
-           OU.current = UU, null === (oU = TU.current) || void 0 === oU || oU.querySelectorAll("[data-arm]").forEach((oU => {
-             Object.assign(oU.style, rU(function(UU) {
-               return {
-                 x: Number(UU.dataset.x),
-                 y: Number(UU.dataset.y),
-                 arm: UU.dataset.arm
-               }
-             }(oU), UU, CU.current))
-           }))
-         }, () => {
-           nU.current = null
+           const aU = this.peek(),
+             gU = aU.kind === JU.Operator ? vU.get(aU.text) : void 0;
+           if (void 0 === gU || gU.precedence < UU) return uU;
+           this.index++;
+           const pU = this.parseBinary(gU.rightAssociative ? gU.precedence : gU.precedence + 1),
+             nU = null !== (FU = tU(aU.text, uU, pU)) && void 0 !== FU ? FU : iU(aU.text, uU.evaluate, pU.evaluate);
+           uU = this.compositeNode([uU, pU], nU)
+         }
+       }
+       parseUnary() {
+         const UU = this.peek();
+         if (UU.kind !== JU.Operator || "-" !== UU.text && "+" !== UU.text && "!" !== UU.text) return this.parsePrimary();
+         this.index++, this.enterNesting();
+         const uU = this.parseUnary();
+         this.depth--;
+         const FU = uU.evaluate;
+ ... (132 more added lines; see GitHub link above)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L12986-L13021` → after: `L40281-L40287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40281-L40287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40281-L40287) · [Before (L12986-L13021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L12986-L13021)

```diff
-       }), [nU]);
-       const JU = null !== ZU && void 0 !== ZU ? ZU : OU.current;
-       return (0, hU.jsx)("div", {
-         ref: TU,
-         className: RU()("CrosshairShapes", {
-           CrosshairInPreview: yU,
-           CrosshairInEditor: qU || yU,
-           CrosshairSpreads: void 0 !== nU
-         }),
-         children: (0, hU.jsx)("div", {
-           className: "CrosshairShapesOrigin",
-           style: {
-             left: KU.x,
-             top: KU.y,
-             opacity: oU.opacity / 100
-           },
- ... (20 more removed lines; see GitHub link above)
+       } catch (FU) {
+         if (FU instanceof SU) return {
+           ok: !1,
+           error: `${FU.message} at offset ${FU.offset}`
+         };
+         throw FU
+       }
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13024` → after: `L40290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40290) · [Before (L13024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13024)

```diff
-   36392: (UU, oU, yU) => {
+   41730: (UU, uU, FU) => {
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13026-L13028` → after: `L40292-L40293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40292-L40293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40292-L40293) · [Before (L13026-L13028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13026-L13028)

```diff
-       c: () => nU,
-       f: () => CU,
-       g: () => mU
+       b: () => jU,
+       d: () => QU
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13030-L13037` → after: `L40295-L40313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40295-L40313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40295-L40313) · [Before (L13030-L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13030-L13037)

```diff
-     var qU = yU(36377);
-     const RU = "XH1-",
-       DU = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
-       VU = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
-       kU = ["color", "outlineColor"],
-       MU = 1 + 3 * kU.length + VU.length + 1,
-       ZU = Math.ceil(8 * MU / Math.log2(62)),
-       nU = RU.length + ZU;
+     var tU = FU(11314),
+       aU = FU(11343);
+     const gU = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1],
+       [0, 1, 0],
+       [0, -1, 0]
+     ];
+     var pU = FU(11367),
+       nU = FU(41559),
+       NU = FU(11361);
+     const dU = {
+       1: [0, -1],
+       2: [-1, 0],
+ ... (3 more added lines; see GitHub link above)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13040-L13042` → after: `L40316-L40317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40316-L40317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40316-L40317) · [Before (L13040-L13042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13040-L13042)

```diff
-       let oU = 90;
-       for (const yU of UU) oU = 31 * oU + yU & 255;
-       return oU
+       let [uU, FU] = UU;
+       return [-FU, uU]
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13048-L13057` → after: `L40321-L40325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40321-L40325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40321-L40325) · [Before (L13048-L13057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13048-L13057)

```diff
-       let yU = 0n;
-       for (const RU of UU) {
-         const UU = hU.indexOf(RU);
-         if (UU < 0) return null;
-         yU = yU * PU + BigInt(UU)
-       }
-       if (yU >> BigInt(8 * oU) !== 0n) return null;
-       const qU = [];
-       for (let RU = 0; RU < oU; RU++) qU.unshift(Number(0xffn & yU)), yU >>= 8n;
-       return qU
+       return UU[0] === uU[0] && UU[1] === uU[1]
+     }
+ 
+     function WU(UU, uU) {
+       return UU[0] * uU[0] + UU[1] * uU[1] === 0
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13061-L13083` → after: `L40353-L40354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40353-L40354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40353-L40354) · [Before (L13061-L13083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13061-L13083)

```diff
-       let oU = "shapes" === UU.style ? 1 : 0;
-       DU.forEach(((yU, qU) => {
-         UU[yU] && (oU |= 1 << qU + 1)
-       }));
-       const yU = [oU];
-       for (const RU of kU) {
-         const oU = (0, qU.j)(RU, UU[RU]);
-         yU.push(oU >> 16 & 255, oU >> 8 & 255, 255 & oU)
-       }
-       for (const RU of VU) {
-         const {
-           min: oU,
-           step: DU
-         } = qU.c[RU];
-         yU.push(Math.round(((0, qU.j)(RU, UU[RU]) - oU) / DU))
-       }
- ... (7 more removed lines; see GitHub link above)
+       var uU, FU;
+       return null !== (uU = null === (FU = tU.j[UU]) || void 0 === FU ? void 0 : FU.meta.rootName) && void 0 !== uU ? uU : ""
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13087-L13091` → after: `L40358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40358) · [Before (L13087-L13091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13087-L13091)

```diff
-       for (const oU of UU.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${ZU}})`, "gi"))) {
-         const UU = wU(pU(oU[1], MU));
-         if (UU) return UU
-       }
-       return null
+       return sU(UU) === xU.j && (0, xU.Q)(tU.j[UU].name)
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13095-L13111` → after: `L40370-L40374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40370-L40374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40370-L40374) · [Before (L13095-L13111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13095-L13111)

```diff
-       if (!UU || UU.length !== MU || TU(UU.slice(0, -1)) !== UU[UU.length - 1]) return null;
-       const oU = UU[0],
-         yU = {
-           ...qU.f,
-           style: 1 & oU ? "shapes" : "classic"
-         };
-       DU.forEach(((UU, qU) => {
-         yU[UU] = 0 !== (oU & 1 << qU + 1)
-       }));
-       let RU = 1;
-       for (const qU of kU) yU[qU] = UU[RU] << 16 | UU[RU + 1] << 8 | UU[RU + 2], RU += 3;
-       for (const DU of VU) {
-         const {
-           min: oU,
-           step: VU
-         } = qU.c[DU];
- ... (1 more removed lines; see GitHub link above)
+       var uU, FU;
+       const aU = null === (uU = tU.j[UU]) || void 0 === uU ? void 0 : uU.meta;
+       return (null === aU || void 0 === aU ? void 0 : aU.rootName) !== hU.n ? null : {
+         rot: null !== (FU = aU.rot) && void 0 !== FU ? FU : 1,
+         half: (0, hU.e)(aU.rootName, aU.metaStr)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13115-L13181` → after: `L40377-L40419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40377-L40419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40377-L40419) · [Before (L13115-L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13115-L13181)

```diff
-   },
-   36377: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => qU,
-       f: () => RU,
-       j: () => DU,
-       l: () => ZU,
-       n: () => MU,
-       r: () => nU,
-       s: () => kU,
-       u: () => VU
-     });
-     const qU = {
-         opacity: {
-           min: 5,
-           max: 100,
- ... (51 more removed lines; see GitHub link above)
+ 
+     function cU(UU, uU, FU, tU) {
+       return yU(UU(uU, FU, tU))
+     }
+ 
+     function zU(UU, uU) {
+       return null !== uU ? (0, hU.c)(hU.n, UU, uU) : 1 === UU ? hU.n : `${hU.n}|meta|rot${UU}`
+     }
+ 
+     function JU(UU, uU, FU, tU, aU) {
+       let {
+         rot: gU,
+         half: pU
+       } = aU;
+       const [nU, NU] = (0, hU.j)(gU, pU), dU = cU(UU, uU + nU, FU, tU + NU);
+       return null !== dU && dU.rot === gU && dU.half === hU.o[pU]
+ ... (27 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13183-L13203` → after: `L40421-L40562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40421-L40562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40421-L40562) · [Before (L13183-L13203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13183-L13203)

```diff
-       },
-       RU = Object.freeze({
-         style: "classic",
-         color: 16777215,
-         opacity: 100,
-         outline: 1.2,
-         outlineColor: 0,
-         growOnClick: !0,
-         size: 100,
-         lines: !0,
-         lineLength: 6,
-         lineThickness: 2,
-         gap: 3,
-         tStyle: !1,
-         dot: !1,
-         dotSize: 2,
- ... (5 more removed lines; see GitHub link above)
+       }
+       stairsAt(UU, uU, FU, tU) {
+         const aU = UU(uU, FU, tU);
+         return this.handles(aU) ? this.stairsOf(aU) : null
+       }
+       cornerAt(UU, uU, FU, tU, aU) {
+         let {
+           rot: gU,
+           half: pU
+         } = aU;
+         const nU = dU[gU],
+           NU = aU => {
+             let [nU, NU] = aU;
+             const dU = this.stairsAt(UU, uU + nU, FU, tU + NU);
+             return null !== dU && dU.rot === gU && dU.half === pU
+           },
+ ... (126 more added lines; see GitHub link above)
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13205-L13215` → after: `L40564-L40569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40564-L40569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40564-L40569) · [Before (L13205-L13215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13205-L13215)

```diff
-     function DU(UU, oU) {
-       var yU;
-       const {
-         min: DU,
-         max: VU,
-         step: kU
-       } = qU[UU];
-       if (!Number.isFinite(oU)) return RU[UU];
-       const MU = (null !== (yU = String(kU).split(".")[1]) && void 0 !== yU ? yU : "").length,
-         ZU = Number((Math.round(oU / kU) * kU).toFixed(MU));
-       return Math.min(VU, Math.max(DU, ZU))
+     function jU(UU, uU, FU, tU, aU) {
+       let gU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         pU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       for (const nU of ZU)
+         if (nU.handles(aU)) return nU.shape(UU, uU, FU, tU, aU, gU, pU);
+       return aU
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13219` → after: `L40597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40597) · [Before (L13219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13219)

```diff
-       const qU = "number" === typeof yU ? DU(oU, yU) : yU;
+       const tU = new Set([gU.f, gU.c, oU, ...uU, ...FU, ...UU ? [pU.j] : []]);
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13221-L13222` → after: `L40599-L40600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40599-L40600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40599-L40600) · [Before (L13221-L13222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13221-L13222)

```diff
-         ...UU,
-         [oU]: qU
+         makers: new Set(uU),
+         roots: tU
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13226-L13228` → after: `L40625-L40635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40625-L40635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40625-L40635) · [Before (L13226-L13228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13226-L13228)

```diff
-     function kU(UU, oU) {
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       return Object.keys(RU).every((qU => yU.includes(qU) || UU[qU] === oU[qU]))
+     function qU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
+       const FU = tU.j[UU],
+         aU = null === FU || void 0 === FU ? void 0 : FU.meta.rootName,
+         WU = KU[uU];
+       if (!aU || !WU.roots.has(aU)) return null;
+       if ((0, gU.j)(aU)) return (0, pU.I)(FU.name) === uU ? NU : null;
+       if (aU === pU.j) return dU;
+       if (aU === oU) return FU.name.endsWith("|Water") ? AU : null;
+       const [xU, LU] = nU.g[(FU.meta.rot || 1) - 1];
+       return (0, pU.L)(WU.makers.has(aU) ? "maker" : "user", [-xU, 0, -LU])
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13231-L13232` → after: `L40638-L40649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40638-L40649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40638-L40649) · [Before (L13231-L13232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13231-L13232)

```diff
-     function MU(UU) {
-       return kU(UU, RU)
+     function CU(UU, uU, FU, aU) {
+       let gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+       const {
+         makers: nU
+       } = KU[gU];
+       return eU.some(((dU, AU) => {
+         var oU, WU;
+         let [KU, xU, LU] = dU;
+         const eU = UU(uU + KU, FU + xU, aU + LU),
+           CU = qU(eU, gU);
+         return null !== CU && nU.has(null !== (oU = null === (WU = tU.j[eU]) || void 0 === WU ? void 0 : WU.meta.rootName) && void 0 !== oU ? oU : "") && !(0, pU.M)(NU, CU, bU[AU])
+       }))
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13236` → after: `L40653-L40654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40653-L40654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40653-L40654) · [Before (L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13236)

```diff
-       return `#${UU.toString(16).padStart(6,"0")}`
+       const uU = tU.j[UU];
+       return uU ? (0, pU.I)(uU.name) : null
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13240-L13241` → after: `L40659-L40727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40659-L40727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40659-L40727) · [Before (L13240-L13241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13240-L13241)

```diff
-       const oU = /^#?([0-9a-f]{6})$/i.exec(UU.trim());
-       return oU ? parseInt(oU[1], 16) : null
+       if (!iU) {
+         iU = new Map;
+         for (const UU of ["water", "cryo"])
+           for (let uU = 0; uU < 64; uU++)
+             for (const FU of [!1, !0]) iU.set((0, gU.l)(UU, uU, FU), {
+               ZK: UU,
+               mask: uU,
+               full: FU
+             })
+       }
+       return iU.get(UU)
+     }
+     const GU = new Map(Array.from({
+       length: gU.g + 1
+     }, ((UU, uU) => [(0, gU.m)(uU), uU])));
+ 
+ ... (53 more added lines; see GitHub link above)
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13244` → after: `L40730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40730) · [Before (L13244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13244)

```diff
-   36394: (UU, oU, yU) => {
+   41759: (UU, uU, FU) => {
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13246` → after: `L40732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40732) · [Before (L13246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13246)

```diff
-       c: () => TU,
+       b: () => nU,
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13249-L13255` → after: `L40735-L40738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40735-L40738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40735-L40738) · [Before (L13249-L13255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13249-L13255)

```diff
-     var qU = yU(68),
-       RU = yU(38),
-       DU = yU(36392),
-       VU = yU(36377);
-     const kU = "crosshairCode";
-     let MU = null;
-     const ZU = new Set;
+     var tU = FU(402),
+       aU = FU.n(tU),
+       gU = FU(41763),
+       pU = FU.n(gU);
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13257-L13261` → after: `L40740-L40757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40740-L40757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40740-L40757) · [Before (L13257-L13261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13257-L13261)

```diff
-     function nU() {
-       if (null === MU) {
-         var UU;
-         const oU = RU.k.getItem(kU);
-         MU = null !== (UU = "string" === typeof oU ? (0, DU.f)(oU) : null) && void 0 !== UU ? UU : VU.f
+     function nU(UU) {
+       return {
+         name: "collideEntitiesProjectile",
+         order: 70,
+         state: {
+           callback: null,
+           _lastPos: null
+         },
+         vy: function(UU, uU) {},
+         qT: null,
+         system: function(uU, FU) {
+           ! function(UU) {
+             const uU = UU.Gy.oV("collideEntitiesProjectile");
+             if (0 === uU.length) return;
+             const FU = WU(UU);
+             for (const tU of uU) tU && oU(UU, tU, FU)
+ ... (2 more added lines; see GitHub link above)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13266-L13268` → after: `L40761-L40767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40761-L40767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40761-L40767) · [Before (L13266-L13268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13266-L13268)

```diff
-     function TU(UU) {
-       MU = UU, (0, VU.n)(UU) ? RU.k.removeItem(kU) : RU.k.setItem(kU, (0, DU.g)(UU));
-       for (const oU of ZU) oU()
+     function NU(UU, uU) {
+       var FU;
+       const tU = WU(UU),
+         gU = UU.Gy.I6(uU),
+         pU = UU.Gy.sUU(uU),
+         nU = [gU.ZW.base[0] + pU.width / 2, gU.ZW.base[1] + pU.height / 2, gU.ZW.base[2] + pU.width / 2];
+       aU().add(nU, nU, null !== (FU = pU.aK) && void 0 !== FU ? FU : UU.aK), oU(UU, UU.Gy.getState(uU, "collideEntitiesProjectile"), tU, nU)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13271-L13281` → after: `L40772-L40801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40772-L40801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40772-L40801) · [Before (L13271-L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13271-L13281)

```diff
-     function hU() {
-       const [UU, oU] = (0, qU.useState)(nU);
-       return (0, qU.useEffect)((() => {
-         const UU = () => {
-           oU(nU())
-         };
-         return UU(), yU = UU, ZU.add(yU), () => {
-           ZU.delete(yU)
-         };
-         var yU
-       }), []), UU
+     function oU(UU, uU, FU) {
+       let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.Gy.mC(uU.GV);
+       if (null === uU._lastPos) return void(uU._lastPos = aU().clone(tU));
+       aU().sub(dU, tU, uU._lastPos);
+       const gU = aU().length(dU);
+       0 === gU && (dU[0] = 1e-4);
+       for (let aU = 0; aU < AU.length; aU++) {
+         const tU = FU[aU];
+         if (!UU.Gy.ZtU(tU.GV, "collideEntities")) continue;
+         if (!tU.BgU) continue;
+         const oU = pU().distance(uU._lastPos, dU, AU[aU]);
+         if (nU = uU._lastPos, NU = AU[aU], (nU[0] >= NU[0][0] && nU[0] <= NU[1][0] && nU[1] >= NU[0][1] && nU[1] <= NU[1][1] && nU[2] >= NU[0][2] && nU[2] <= NU[1][2] || Math.abs(oU) <= gU) && (uU.callback(tU.GV), !UU.Gy.ZtU(uU.GV, "collideEntitiesProjectile"))) break
+       }
+       var nU, NU;
+       aU().copy(uU._lastPos, tU)
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13284` → after: `L40804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40804) · [Before (L13284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13284)

```diff
-   36478: (UU, oU, yU) => {
+   40999: (UU, uU, FU) => {
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13286-L13288` → after: `L40806-L40807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40806-L40807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40806-L40807) · [Before (L13286-L13288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13286-L13288)

```diff
-       e: () => RU,
-       h: () => VU,
-       i: () => DU
+       d: () => dU,
+       g: () => AU
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13290-L13291` → after: `L40809-L40812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40809-L40812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40809-L40812) · [Before (L13290-L13291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13290-L13291)

```diff
-     var qU = yU(68);
-     const RU = new class {
+     var tU = FU(40984),
+       aU = FU(8141),
+       gU = FU(8139);
+     class pU {
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13293` → after: `L40814-L40821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40814-L40821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40814-L40821) · [Before (L13293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13293)

```diff
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+         this.GV = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
+           type: aU.o.DEFAULT,
+           tier: null
+         }, this.rl = {
+           dir: 0,
+           pressTime: 0,
+           releaseTime: 0
+         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = aU.l.NORMAL, this.movementTypeLastTick = aU.l.NORMAL, this. … [truncated]
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13295-L13297` → after: `L40823-L40824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40823-L40824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40823-L40824) · [Before (L13295-L13297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13295-L13297)

```diff
-       getInFlight(UU) {
-         var oU;
-         return null !== (oU = this.inFlight.get(UU)) && void 0 !== oU ? oU : 0
+       shouldIgnoreCrouchingSpeedReduction() {
+         return this._flying || this.isInFluid() && !this.isOnGround()
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13299-L13300` → after: `L40826-L40827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40826-L40827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40826-L40827) · [Before (L13299-L13300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13299-L13300)

```diff
-       setInFlight(UU, oU) {
-         this.getInFlight(UU) !== oU && (this.inFlight.set(UU, oU), this.notify())
+       isInFluid() {
+         return this._cachedInFluid
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13302-L13305` → after: `L40829-L40830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40829-L40830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40829-L40830) · [Before (L13302-L13305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13302-L13305)

```diff
-       subscribe(UU) {
-         return this.listeners.add(UU), () => {
-           this.listeners.delete(UU)
-         }
+       isOnGround() {
+         return this.XW.Gy.I6(this.GV).atRestY() < 0
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13307-L13309` → after: `L40832-L40833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40832-L40833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40832-L40833) · [Before (L13307-L13309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13307-L13309)

```diff
-       getLanding(UU) {
-         var oU, yU;
-         return null !== (oU = null === (yU = this.landings.get(UU)) || void 0 === yU ? void 0 : yU.at(-1)) && void 0 !== oU ? oU : null
+       isInCobweb() {
+         return this._cachedInCobweb
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13311-L13313` → after: `L40835-L40836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40835-L40836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40835-L40836) · [Before (L13311-L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13311-L13313)

```diff
-       hasLanding(UU, oU) {
-         var yU, qU;
-         return null !== (yU = null === (qU = this.landings.get(UU)) || void 0 === qU ? void 0 : qU.includes(oU)) && void 0 !== yU && yU
+       getBlockIdsStandingOn() {
+         return (0, tU.h)(this.XW, this.GV, !1)
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13315-L13320` → after: `L40838-L40839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40838-L40839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40838-L40839) · [Before (L13315-L13320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13315-L13320)

```diff
-       addLanding(UU, oU) {
-         var yU;
-         const qU = null !== (yU = this.landings.get(UU)) && void 0 !== yU ? yU : [];
-         return this.landings.set(UU, [...qU, oU]), this.notify(), () => {
-           this.landings.set(UU, this.landings.get(UU).filter((UU => UU !== oU))), this.notify()
-         }
+       hitWhilstAirborne(UU) {
+         return UU === aU.l.GLIDING ? this.hitWhilstGliding : this.hitWhilstFloating
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13322-L13323` → after: `L40841-L40842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40841-L40842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40841-L40842) · [Before (L13322-L13323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13322-L13323)

```diff
-       notify() {
-         for (const UU of this.listeners) UU()
+       setHitWhilstAirborne(UU, uU) {
+         UU === aU.l.GLIDING ? this.hitWhilstGliding = uU : this.hitWhilstFloating = uU
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13325` → after: `L40844-L40845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40844-L40845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40844-L40845) · [Before (L13325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13325)

```diff
-     };
+     }
+     let nU, NU;
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13327-L13334` → after: `L40847-L40849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40847-L40849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40847-L40849) · [Before (L13327-L13334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13327-L13334)

```diff
-     function DU(UU, oU) {
-       const [yU, DU] = (0, qU.useState)((() => RU.getInFlight(UU)));
-       return (0, qU.useLayoutEffect)((() => {
-         const oU = () => {
-           DU(RU.getInFlight(UU))
-         };
-         return oU(), RU.subscribe(oU)
-       }), [UU]), Math.max(0, oU - yU)
+     function dU(UU) {
+       const uU = UU.Gy.mtU(UU.pY);
+       return nU && NU && (uU.isInCobweb !== nU || uU.isInFluid !== NU)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13337-L13341` → after: `L40852-L40898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40852-L40898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40852-L40898) · [Before (L13337-L13341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13337-L13341)

```diff
-     function VU(UU, oU) {
-       let yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       (0, qU.useLayoutEffect)((() => {
-         if (yU) return RU.addLanding(UU, oU.current)
-       }), [UU, oU, yU])
+     function AU(UU) {
+       return {
+         name: "movement",
+         order: 30,
+         stateConstructor: pU,
+         vy: (uU, FU) => {
+           FU.XW = UU, nU = FU.isInCobweb, NU = FU.isInFluid
+         },
+         qT: null,
+         system: function(UU, uU) {}
+       }
+     }
+   },
+   40499: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => tU
+ ... (31 more added lines; see GitHub link above)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13344` → after: `L40901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40901) · [Before (L13344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13344)

```diff
-   36401: (UU, oU, yU) => {
+   41130: (UU, uU, FU) => {
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13349-L13350` → after: `L40905-L40911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40905-L40911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40905-L40911) · [Before (L13349-L13350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13349-L13350)

```diff
-       j: () => ZU,
-       k: () => kU
+       i: () => KU,
+       k: () => oU,
+       l: () => AU,
+       n: () => NU,
+       q: () => WU,
+       s: () => LU,
+       t: () => xU
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13352-L13355` → after: `L40913-L40915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40913-L40915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40913-L40915) · [Before (L13352-L13355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13352-L13355)

```diff
-     var qU = yU(99),
-       RU = yU(2111);
-     const DU = ".bloxdreplay",
-       VU = "application/octet-stream";
+     var tU = FU(221),
+       aU = FU(11314),
+       gU = FU(41137);
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13357-L13358` → after: `L40917-L40918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40917-L40918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40917-L40918) · [Before (L13357-L13358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13357-L13358)

```diff
-     function kU() {
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${DU}`
+     function pU(UU, uU) {
+       return null !== uU && void 0 !== uU ? uU : UU ? 0 : tU.e.ezBridgeGrowMs
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13361-L13362` → after: `L40927-L40936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40927-L40936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40927-L40936) · [Before (L13361-L13362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13361-L13362)

```diff
-     function MU() {
-       return !(0, qU.isMobileApp)()
+     function NU(UU, uU, FU, tU, aU) {
+       for (const [gU, pU, NU] of nU) {
+         if (aU) {
+           const UU = uU + .5 + .5 * gU,
+             FU = tU + .5 + .5 * NU;
+           if (gU * (aU[0] - UU) + NU * (aU[2] - FU) <= 0) continue
+         }
+         if (UU(uU + gU, FU + pU, tU + NU)) return !0
+       }
+       return !1
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13366-L13369` → after: `L40943-L40944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40943-L40944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40943-L40944) · [Before (L13366-L13369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13366-L13369)

```diff
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kU();
-       return (0, RU.d)(new Blob([UU], {
-         type: VU
-       }), oU), oU
+       const uU = aU.j[UU];
+       return !!uU && (!(UU in gU.f) && (uU.model ? "Slab" === uU.model : !uU.twoDBlockItem))
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13388-L13389` → after: `L40947-L40951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40947-L40951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40947-L40951) · [Before (L13388-L13389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13388-L13389)

```diff
-     function DU(UU) {
-       RU = UU
+     function KU(UU, uU, FU) {
+       const tU = uU - UU;
+       if (tU <= 0) return AU;
+       const aU = Math.min(1, Math.max(0, (FU - UU) / tU));
+       return dU + (AU - dU) * aU
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13392` → after: `L40954-L40965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40954-L40965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40954-L40965) · [Before (L13392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13392)

```diff
-     function VU() {
+     function xU(UU, uU, FU) {
+       const tU = KU(UU.startedAtMs, UU.endsAtMs, FU);
+       return KU(uU.startedAtMs, uU.endsAtMs, FU) >= tU ? uU : UU
+     }
+ 
+     function LU(UU, uU, FU) {
+       let tU = 1 / 0;
+       for (let aU = 0; aU < 3; aU++) {
+         if (0 === uU[aU]) continue;
+         const gU = uU[aU] > 0 ? FU[aU] + 1 : FU[aU];
+         tU = Math.min(tU, (gU - UU[aU]) / uU[aU])
+       }
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13396` → after: `L40970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40970) · [Before (L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13396)

```diff
-   10724: (UU, oU, yU) => {
+   41100: (UU, uU, FU) => {
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13399-L13401` → after: `L40973-L40980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40973-L40980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40973-L40980) · [Before (L13399-L13401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13399-L13401)

```diff
-       f: () => ZU,
-       j: () => nU,
-       l: () => MU
+       e: () => LU,
+       g: () => CU,
+       i: () => KU,
+       k: () => oU,
+       l: () => nU,
+       o: () => bU,
+       p: () => NU,
+       r: () => WU
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13403-L13523` → after: `L40982-L41015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR40982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L40982-L41015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L40982-L41015) · [Before (L13403-L13523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13403-L13523)

```diff
-     var qU = yU(28);
-     const RU = 1500,
-       DU = 1e3,
-       VU = {
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
- ... (105 more removed lines; see GitHub link above)
+     var tU = FU(11412),
+       aU = FU(11314);
+     const gU = tU.k.map((UU => {
+         const uU = (0, tU.j)(UU.source, UU.reach).map((UU => aU.j[UU].id)),
+           FU = "water" === UU.family;
+         return Object.freeze({
+           name: UU.kind,
+           family: UU.family,
+           reach: UU.reach,
+           stepTicks: FU ? 5 : 10,
+           slopeDistance: FU ? 4 : 2,
+           sourceId: aU.j[UU.source].id,
+           fallingId: aU.j[(0, tU.f)(UU.source)].id,
+           flowingIds: Object.freeze(uU),
+           makesSources: FU,
+           stillId: aU.j[UU.still].id
+ ... (18 more added lines; see GitHub link above)
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13526-L13532` → after: `L41018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41018) · [Before (L13526-L13532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13526-L13532)

```diff
-       var oU;
-       const yU = null !== (oU = UU.timeoutMs) && void 0 !== oU ? oU : "Error" === UU.type ? RU : DU;
-       qU.m.MT("showBottomMessage", {
-         message: UU.text,
-         timeoutLength: yU,
-         type: UU.type
-       })
+       return gU.find((uU => uU.name === UU))
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13542-L13543` → after: `L41021-L41022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41021-L41022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41021-L41022) · [Before (L13542-L13543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13542-L13543)

```diff
-     function RU(UU, oU) {
-       return UU && !oU
+     function NU(UU) {
+       return null === UU ? void 0 : pU.get(UU)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13546-L13547` → after: `L41029-L41031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41029-L41031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41029-L41031) · [Before (L13546-L13547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13546-L13547)

```diff
-     function DU() {
-       return RU(qU.e.get("isTouchScreen"), qU.e.get("clientEscMenuOptions").touchActionButtons)
+     function oU(UU) {
+       var uU, FU;
+       return null !== (uU = null === (FU = NU(UU)) || void 0 === FU ? void 0 : FU.kind.family) && void 0 !== uU ? uU : WU(UU)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13559` → after: `L41035-L41041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41035-L41041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41035-L41041) · [Before (L13559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13559)

```diff
-       qU = UU
+       var uU;
+       return null === UU ? null : null !== (uU = AU.get(UU)) && void 0 !== uU ? uU : null
+     }
+     aU.j.Obsidian.id, aU.j["Messy Stone"].id;
+ 
+     function KU(UU) {
+       return gU.filter((uU => uU.family === UU)).flatMap((UU => [UU.stillId, UU.sourceId, UU.fallingId, ...UU.flowingIds]))
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13566-L13567` → after: `L41064-L41065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41064-L41065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41064-L41065) · [Before (L13566-L13567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13566-L13567)

```diff
-     function VU(UU) {
-       return "bloxd" === UU.site && !UU.isMobileApp && !UU.isTouchScreen
+     function CU() {
+       return qU ??= bU(), qU
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13570` → after: `L41068-L41071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41068-L41071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41068-L41071) · [Before (L13570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13570)

```diff
-   36487: (UU, oU, yU) => {
+   41048: (UU, uU, FU) => {
+     function tU(UU) {
+       return "string" !== typeof UU || 2 !== UU.length && ":" !== UU[2] ? null : UU[0] + UU[1]
+     }
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13573-L13576` → after: `L41074-L41078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41074-L41078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41074-L41078) · [Before (L13573-L13576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13573-L13576)

```diff
-       E: () => MU,
-       G: () => nU,
-       K: () => wU,
-       e: () => DU,
+       B: () => CU,
+       C: () => bU,
+       c: () => qU,
+       g: () => yU,
+       h: () => hU,
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13579-L13581` → after: `L41081-L41082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41081-L41082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41081-L41082) · [Before (L13579-L13581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13579-L13581)

```diff
-       p: () => TU,
-       s: () => ZU,
-       t: () => VU,
+       m: () => pU,
+       q: () => gU,
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13583-L13584` → after: `L41084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41084) · [Before (L13583-L13584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13583-L13584)

```diff
-       v: () => mU,
-       z: () => KU
+       y: () => EU
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13586-L13588` → after: `L41086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41086) · [Before (L13586-L13588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13586-L13588)

```diff
-     var qU = yU(411);
-     const RU = "bedwarsHud:",
-       DU = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+     const aU = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13591-L13594` → after: `L41089-L41095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41089-L41095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41089-L41095) · [Before (L13591-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13591-L13594)

```diff
-       if ("" !== UU) return {
-         "--team": (0, qU.lb)(UU),
-         "--teamText": (0, qU.pb)(UU)
-       }
+       if (function(UU) {
+           for (let uU = 0; uU < aU.length; uU++)
+             if (UU === aU[uU]) return !0;
+           return !1
+         }(UU)) return !1;
+       const uU = tU(UU);
+       return "op" === uU || "ep" === uU || "wi" === uU || "pp" === uU || "fp:call" === UU || "fp:t" === UU
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13598` → after: `L41099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41099) · [Before (L13598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13598)

```diff
-       return `${(0,qU.kb)(UU)} Bed`
+       return "fp" === tU(UU) && !gU(UU)
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13602-L13603` → after: `L41103-L41104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41103-L41104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41103-L41104) · [Before (L13602-L13603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13602-L13603)

```diff
-       const oU = /^_?(\w+) Bed$/.exec(UU);
-       return oU ? (0, qU.Z)(oU[1]) : null
+       if ("string" !== typeof UU) return !1;
+       return "o" === UU[0] && "p" === UU[1] && (2 === UU.length || ":" === UU[2]) || "fp:call" === UU || "2" === UU || "t" === UU || "a" === UU
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13607` → after: `L41108-L41124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41108-L41124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41108-L41124) · [Before (L13607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13607)

```diff
-       return UU(`${RU}team_${oU}`)
+       return `~${function(UU){return UU.length<2?UU:":"===UU[1]?UU[0]:UU[0]+UU[1]}(uU)}~${UU}`
+     }
+     const dU = 200;
+ 
+     function AU(UU) {
+       let uU = UU.length - 1;
+       for (let FU = 0; FU < 2; FU++) {
+         const FU = uU;
+         for (; uU >= 0 && UU[uU] >= "0" && UU[uU] <= "9";) uU--;
+         if (uU < 0 || uU === FU || ":" !== UU[uU]) return -1;
+         uU--
+       }
+       return uU + 1
+     }
+ 
+     function oU(UU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13611-L13617` → after: `L41128-L41143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41128-L41143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41128-L41143) · [Before (L13611-L13617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13611-L13617)

```diff
-       return [...UU.filter((UU => {
-         let [yU] = UU;
-         return yU === oU
-       })), ...UU.filter((UU => {
-         let [yU] = UU;
-         return yU !== oU
-       }))]
+       return UU[uU] >= "\ud800" && UU[uU] <= "\udbff" && uU + 1 < UU.length && UU[uU + 1] >= "\udc00" && UU[uU + 1] <= "\udfff" ? 2 : 1
+     }
+ 
+     function KU(UU, uU, FU) {
+       return 2 === FU ? 4 : UU[uU] <= "\x7f" ? 1 : UU[uU] <= "\u07ff" ? 2 : 3
+     }
+ 
+     function xU(UU, uU, FU) {
+       let tU = 0;
+       for (; tU < uU;) {
+         const uU = WU(UU, tU),
+           aU = KU(UU, tU, uU);
+         if (aU > FU) break;
+         FU -= aU, tU += uU
+       }
+       return tU
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13621` → after: `L41147-L41152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41147-L41152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41147-L41152) · [Before (L13621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13621)

```diff
-       return UU(`${RU}phase_${oU}`)
+       let FU = uU + 8;
+       if (uU < UU.length && "-" === UU[uU]) FU = uU + 1;
+       else
+         for (let tU = uU; tU < FU; tU++)
+           if (tU >= UU.length || !(UU[tU] >= "0" && UU[tU] <= "9" || UU[tU] >= "a" && UU[tU] <= "f")) return -1;
+       return FU < UU.length && " " === UU[FU] ? FU + 1 : -1
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13624-L13635` → after: `L41155-L41160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41155-L41160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41155-L41160) · [Before (L13624-L13635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13624-L13635)

```diff
-     function hU(UU) {
-       switch (UU) {
-         case "moonstone2":
-         case "moonstone3":
-           return "Moonstone";
-         case "diamond2":
-         case "diamond3":
-           return "Diamond";
-         case "bedsGone":
-           return "Red Bed";
-         case "unfortifyBeds":
-           return null
+     function eU(UU, uU) {
+       const FU = LU(UU, uU),
+         tU = FU < 0 ? -1 : LU(UU, FU);
+       return tU < 0 ? null : {
+         script: FU,
+         where: tU
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13640-L13643` → after: `L41164-L41185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41164-L41185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41164-L41185) · [Before (L13640-L13643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13640-L13643)

```diff
-     function pU(UU, oU, yU) {
-       return PU.has(oU) ? UU(`${RU}upgrade_${oU}`, {
-         level: (0, qU.ab)(yU)
-       }) : UU("alarm" === oU && yU >= 2 ? `${RU}upgrade_recallAlarm` : `${RU}upgrade_${oU}`)
+     function bU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
+       if ("string" !== typeof UU) return "t";
+       const FU = eU(UU, 0);
+       if (null === FU || UU.length - FU.where > dU) return "t";
+       let tU = "";
+       for (let dU = FU.where; dU < UU.length; dU++) tU += UU[dU];
+       if (!oU(tU)) return "t";
+       let aU = 2;
+       for (let dU = 0; dU < UU.length;) {
+         const uU = WU(UU, dU);
+         aU += KU(UU, dU, uU), dU += uU
+       }
+       if (aU <= uU) return `t ${UU}`;
+       const gU = AU(UU),
+         pU = uU - 2 - (UU.length - gU);
+ ... (6 more added lines; see GitHub link above)
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13647-L13654` → after: `L41190-L41193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41190-L41193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41190-L41193) · [Before (L13647-L13654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13647-L13654)

```diff
-       return UU.chest ? null : DU.map((oU => {
-         let yU = 0;
-         for (const RU of UU.player) {
-           var qU;
-           if ((null === RU || void 0 === RU ? void 0 : RU.name) === oU) yU += null !== (qU = RU.amount) && void 0 !== qU ? qU : 1
-         }
-         return yU
-       })).join(",")
+       let uU = "so:";
+       const FU = xU(UU, UU.length, qU - uU.length);
+       for (let tU = 0; tU < FU; tU++) uU += UU[tU];
+       return uU
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13658` → after: `L41202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41202) · [Before (L13658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13658)

```diff
-       return UU.split(",").map(Number)
+       return CU(vU + UU)
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13661-L13669` → after: `L41205-L41206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41205-L41206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41205-L41206) · [Before (L13661-L13669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13661-L13669)

```diff
-     function wU(UU, oU) {
-       const yU = null === oU ? void 0 : CU(oU);
-       return Object.fromEntries(DU.map(((oU, qU) => {
-         var RU;
-         const DU = UU[oU],
-           VU = null !== (RU = null === DU || void 0 === DU ? void 0 : DU.amount) && void 0 !== RU ? RU : 0,
-           kU = null === DU || void 0 === DU ? void 0 : DU.inventoryAmount;
-         return [oU, yU && void 0 !== kU ? Math.max(0, VU + yU[qU] - kU) : VU]
-       })))
+     function EU(UU) {
+       return CU(GU + UU)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13673-L13677` → after: `L41210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41210) · [Before (L13673-L13677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13673-L13677)

```diff
-       const yU = CU(oU);
-       return DU.every(((oU, qU) => {
-         var RU;
-         return (null === (RU = UU[oU]) || void 0 === RU ? void 0 : RU.inventoryAmount) === yU[qU]
-       }))
+       return CU(sU + UU + " " + uU)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13679-L13680` → after: `L41212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41212) · [Before (L13679-L13680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13679-L13680)

```diff
-   },
-   36350: (UU, oU, yU) => {
+ 
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13682` → after: `L41214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41214) · [Before (L13682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13682)

```diff
-       return UU && !oU
+       return CU(PU + UU + " " + uU)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13694-L13733` → after: `L41217-L41218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41217-L41218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41217-L41218) · [Before (L13694-L13733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13694-L13733)

```diff
-     function RU() {
-       var UU, oU;
-       return null !== (UU = null === (oU = screen.orientation) || void 0 === oU ? void 0 : oU.type) && void 0 !== UU ? UU : innerWidth > innerHeight ? "landscape" : "portrait"
-     }
-     const DU = new class {
-       constructor() {
-         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
-           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
-         }
-       }
-       isHeld() {
-         return this.holding && RU() !== this.heldOrientation && (this.holding = !1), this.holding
-       }
-       hold() {
-         this.heldOrientation = RU(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, qU.jm)(new Error("Game view size held for 60 s"))
- ... (24 more removed lines; see GitHub link above)
+     function zU(UU) {
+       return CU(iU + UU)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13736` → after: `L41221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41221) · [Before (L13736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13736)

```diff
-   36316: (UU, oU, yU) => {
+   41523: (UU, uU, FU) => {
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13739-L13741` → after: `L41224-L41225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41224-L41225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41224-L41225) · [Before (L13739-L13741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13739-L13741)

```diff
-       e: () => ZU,
-       g: () => mU,
-       k: () => pU
+       c: () => nU,
+       e: () => dU
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13743-L13753` → after: `L41227-L41229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41227-L41229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41227-L41229) · [Before (L13743-L13753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13743-L13753)

```diff
-     var qU = yU(183),
-       RU = yU(1521),
-       DU = yU(1449),
-       VU = yU(1377),
-       kU = yU(2098);
-     const MU = {
-       offline: "homePage:onboardingNameNoAccount",
-       outdated: "general:updatedReloading",
-       busy: "homePage:changeNameTooFast",
-       server: "homePage:changeNameFailed"
-     };
+     var tU = FU(8141),
+       aU = FU(384),
+       gU = FU(721);
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13756` → after: `L41232-L41233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41232-L41233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41232-L41233) · [Before (L13756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13756)

```diff
-       return MU[UU]
+       var uU;
+       return !0 === (null === UU || void 0 === UU || null === (uU = UU.name) || void 0 === uU ? void 0 : uU.includes("Firecracker"))
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13760-L13769` → after: `L41237-L41239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41237-L41239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41237-L41239) · [Before (L13760-L13769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13760-L13769)

```diff
-       return (0, kU.e)(UU) ? "outdated" : UU instanceof qU.b ? 429 === UU.httpCode ? "busy" : "server" : "offline"
-     }
- 
-     function TU(UU, oU, yU) {
-       return (0, VU.postJsonWithMetricsCookiesAndJsonResponse)(`${DU.clientSideServerUrls.indexUrl}${oU}`, yU, {
-         retries: 3
-       }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", oU, UU), {
-         outcome: "failed",
-         failure: nU(UU)
-       })))
+       for (let uU = 0; uU < gU.p; uU++)
+         if (pU(UU.getItemAtIdx(uU))) return uU;
+       return null
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13773` → after: `L41243-L41249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41243-L41249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41243-L41249) · [Before (L13773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13773)

```diff
-       return "outcome" in UU && "failed" === UU.outcome
+       let uU = 0;
+       for (let tU = 0; tU < gU.p; tU++) {
+         const aU = UU.getItemAtIdx(tU);
+         var FU;
+         if (pU(aU)) uU += null !== (FU = aU.amount) && void 0 !== FU ? FU : 1
+       }
+       return uU
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13776-L13779` → after: `L41252-L41258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41252-L41258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41252-L41258) · [Before (L13776-L13779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13776-L13779)

```diff
-     function PU(UU) {
-       return console.error("Error when trying to get with new name from DB", UU), {
-         outcome: "refused",
-         message: UU
+     function dU(UU, uU, FU, gU) {
+       if (FU !== tU.l.GLIDING && gU !== tU.l.GLIDING) return;
+       const pU = UU.Gy.mtU(uU);
+       if (pU.gliderFuelCooldownEnd = 0, FU === tU.l.GLIDING) {
+         var NU;
+         const FU = null === (NU = UU.Gy.eaU(uU)) || void 0 === NU ? void 0 : NU.inventory;
+         FU && null !== nU(FU) && UU.bloxd.startGliderFuelCooldown(uU, pU, aU.f.getFirecrackerCooldownMultiplier(FU.getItemAtSelectedSlot()))
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13782-L13800` → after: `L41261-L41262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41261-L41262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41261-L41262) · [Before (L13782-L13800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13782-L13800)

```diff
-     async function pU(UU) {
-       const oU = await TU(UU, "/index/name/random", {});
-       return hU(oU) ? oU : "err" in oU ? PU(oU.err) : (UU.setPlayerName(oU.name), {
-         outcome: "changed",
-         name: oU.name
-       })
-     }
-     async function mU(UU, oU) {
-       const yU = await TU(UU, "/index/name/update", {
-         name: oU
-       });
-       return hU(yU) ? yU : "err" in yU ? PU(yU.err) : yU.nameExists ? {
-         outcome: "taken"
-       } : (UU.setPlayerName(oU), {
-         outcome: "changed",
-         name: oU
- ... (3 more removed lines; see GitHub link above)
+   },
+   40125: (UU, uU, FU) => {
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13802-L13818` → after: `L41264-L41265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41264-L41265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41264-L41265) · [Before (L13802-L13818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13802-L13818)

```diff
-       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const qU = 1 === oU ? 1 : 10 ** (oU - 1),
-         DU = String(qU + Math.floor(yU() * (10 ** oU - qU)));
-       return `${UU.slice(0,RU.k-oU)}${DU}`
-     }
-     const wU = [1, 2, 3, 4];
-     async function KU(UU, oU) {
-       const yU = await mU(UU, oU);
-       if ("taken" !== yU.outcome) return yU;
-       for (const qU of wU) {
-         const yU = CU(oU, qU),
-           RU = await mU(UU, yU);
-         if ("taken" !== RU.outcome) return RU
-       }
-       return {
-         outcome: "taken"
- ... (1 more removed lines; see GitHub link above)
+       var FU, tU, aU, gU, pU, nU, NU, dU;
+       return UU.name === uU.name && ((null === (FU = UU.attributes) || void 0 === FU || null === (tU = FU.customAttributes) || void 0 === tU ? void 0 : tU.stackKey) === (null === (aU = uU.attributes) || void 0 === aU || null === (gU = aU.customAttributes) || void 0 === gU ? void  … [truncated]
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13821` → after: `L41271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41271) · [Before (L13821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13821)

```diff
-   36365: (UU, oU, yU) => {
+   41351: (UU, uU, FU) => {
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13824` → after: `L41275-L41279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41275-L41279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41275-L41279) · [Before (L13824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13824)

```diff
-       g: () => MU
+       e: () => pU,
+       h: () => dU,
+       j: () => oU,
+       k: () => AU,
+       l: () => aU
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13826-L13829` → after: `L41281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41281) · [Before (L13826-L13829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13826-L13829)

```diff
-     var qU = yU(21);
-     const RU = 24,
-       DU = "farNametags",
-       VU = 1e5;
+     var tU = FU(3443);
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13831-L13833` → after: `L41283-L41285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41283-L41285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41283-L41285) · [Before (L13831-L13833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13831-L13833)

```diff
-     function kU() {
-       var UU;
-       return null === (UU = qU.e.get("showDistantNametags")) || void 0 === UU || UU
+     function aU(UU) {
+       const uU = new tU.l(`blockBreakDrop|${UU}`);
+       return () => uU.next()
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13836-L13842` → after: `L41288-L41289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41288-L41289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41288-L41289) · [Before (L13836-L13842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13836-L13842)

```diff
-     function MU() {
-       var UU;
-       return null !== (UU = function() {
-         const UU = new URLSearchParams(window.location.search).get(DU),
-           oU = null === UU || "" === UU ? NaN : Number(UU);
-         return Number.isFinite(oU) && oU >= 0 ? Math.min(oU, VU) : null
-       }()) && void 0 !== UU ? UU : kU() ? 0 : RU
+     function gU(UU) {
+       UU.gravityMultiplier = 2, UU.friction = 4, UU.YA = .02, UU.uK = 0, UU.fluidDrag = .2
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13858-L13865` → after: `L41292-L41303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41292-L41303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41292-L41303) · [Before (L13858-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13858-L13865)

```diff
-     function ZU() {
-       if (kU.g) return;
-       const UU = (0, RU.pageOperatingSystem)();
-       if ("android" !== UU && "windows" !== UU || (0, kU.d)("webgl_default")) return;
-       if ("windows" === UU) return UU => "qualcomm" === (0, RU.normaliseGpuVendor)((0, VU.c)(UU).vendor);
-       const oU = (0, DU.k)(),
-         yU = null === oU ? (0, qU.t)() : (0, qU.i)(oU.vendor, oU.renderer);
-       return null !== yU && MU.has(yU) ? UU => (0, qU.p)((0, VU.c)(UU).vendor, yU) : void 0
+     function pU(UU, uU) {
+       return [UU[0] + .2 * uU() + .4, UU[1] + .5, UU[2] + .2 * uU() + .4]
+     }
+     const nU = .01;
+ 
+     function NU(UU) {
+       return [nU - UU() * nU * 2, .05, nU - UU() * nU * 2]
+     }
+ 
+     function dU(UU) {
+       const uU = Math.hypot(UU[0], UU[1], UU[2]);
+       return uU > 0 && Number.isFinite(uU) ? [UU[0] / uU, UU[1] / uU, UU[2] / uU] : null
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13869` → after: `L41307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41307) · [Before (L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13869)

```diff
-       return UU ? () => !0 : oU()
+       return [UU[0] + .5 * uU[0], UU[1] + .5 * uU[1], UU[2] + .5 * uU[2]]
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13871-L13883` → after: `L41309-L41311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41309-L41311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41309-L41311) · [Before (L13871-L13883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13871-L13883)

```diff
-     async function TU(UU) {
-       try {
-         const oU = nU(UU, ZU),
-           yU = navigator.gpu;
-         if (void 0 === oU || void 0 === yU) return !1;
-         const qU = await (0, VU.k)(yU, {
-           seed: !1,
-           compatibility: oU
-         });
-         return "string" !== typeof qU && qU.compatibility && !(0, VU.g)(qU.adapter)
-       } catch (oU) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", oU), !1
-       }
+ 
+     function oU(UU) {
+       return [3.5 / 30 * UU[0], 7 / 30 * UU[1], 3.5 / 30 * UU[2]]
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13886` → after: `L41314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41314) · [Before (L13886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13886)

```diff
-   36495: (UU, oU, yU) => {
+   41515: (UU, uU, FU) => {
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L13888-L14071` → after: `L41316-L41338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41316-L41338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41316-L41338) · [Before (L13888-L14071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L13888-L14071)

```diff
-       c: () => RU,
-       g: () => VU
-     });
-     const qU = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
-       suffix: "SQig"
-     }, {
- ... (168 more removed lines; see GitHub link above)
+       d: () => tU,
+       g: () => gU
+     });
+     const tU = ["Chest", "Loot Chest", "Moonstone Chest"],
+       aU = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+         name: "Furnace",
+         exactMatch: !0
+       }, {
+         name: "Artisan Bench",
+         exactMatch: !0
+       }, {
+         name: "Potion Table",
+         exactMatch: !0
+ ... (7 more added lines; see GitHub link above)
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14074-L14100` → after: `L41341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41341) · [Before (L14074-L14100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14074-L14100)

```diff
-       let oU, yU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
-       if ("number" === typeof UU) {
-         if (!Number.isFinite(UU)) return "0";
-         if (Math.abs(UU) < 100) {
-           const oU = UU < 0 ? "-" : "",
-             yU = Math.abs(UU);
-           return yU >= 10 ? `${oU}${yU.toFixed(1).replace(/\.0$/,"")}` : `${oU}${yU.toFixed(2).replace(/\.?0+$/,"")}`
-         }
-         oU = BigInt(Math.floor(UU))
-       } else oU = UU;
-       const RU = oU < 0n ? -oU : oU,
-         DU = oU < 0n ? "-" : "",
-         VU = RU.toString();
-       if (VU.length <= yU) return `${DU}${VU}`;
-       const kU = 3 * Math.floor((VU.length - 1) / 3);
-       if (kU < 3) return `${DU}${VU}`;
- ... (11 more removed lines; see GitHub link above)
+       return aU.find((uU => uU.exactMatch ? UU === uU.name : UU.includes(uU.name)))
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14102-L14106` → after: `L41343-L41410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41343-L41410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41343-L41410) · [Before (L14102-L14106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14102-L14106)

```diff
-     const DU = qU.map((UU => {
-       let {
-         threshold: oU,
-         suffix: yU
-       } = UU;
+   },
+   40242: (UU, uU, FU) => {
+     function tU(UU) {
+       return UU.includes("Leaf Bed")
+     }
+ 
+     function aU(UU) {
+       return / Bed(?: Head)?(?:\||$)/.test(UU) && !tU(UU)
+     }
+ 
+     function gU(UU) {
+       return UU.includes(" Strongbed")
+     }
+ 
+     function pU(UU) {
+       return tU(UU) || aU(UU) || gU(UU)
+ ... (52 more added lines; see GitHub link above)
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14108-L14109` → after: `L41412-L41416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41412-L41416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41412-L41416) · [Before (L14108-L14109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14108-L14109)

```diff
-         threshold: Number(oU),
-         suffix: yU
+         physicsBodyWidth: LU,
+         physicsBodyHeight: eU,
+         collideEntitiesWidthExpand: Math.max(0, bU - LU),
+         collideEntitiesHeightExpand: Math.max(0, qU - eU),
+         shadowSize: gU * UU * (null !== (FU = AU.modelScale) && void 0 !== FU ? FU : 1)
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14111-L14116` → after: `L41418-L41432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41418-L41432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41418-L41432) · [Before (L14111-L14116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14111-L14116)

```diff
-     })).filter((UU => {
-       let {
-         threshold: oU
-       } = UU;
-       return Number.isFinite(oU)
-     }));
+     }
+   },
+   41039: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => pU,
+       h: () => dU,
+       l: () => nU
+     });
+     var tU = FU(41041),
+       aU = FU(4686),
+       gU = FU.n(aU);
+ 
+     function pU(UU, uU, FU) {
+       return `${UU}|${uU}|${FU}`
+     }
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14119-L14131` → after: `L41435-L41441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41435-L41441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41435-L41441) · [Before (L14119-L14131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14119-L14131)

```diff
-       const oU = Math.abs(UU),
-         yU = UU < 0 ? "-" : "";
-       for (const {
-           threshold: qU,
-           suffix: RU
-         }
-         of DU)
-         if (oU >= qU) {
-           const UU = oU / qU;
-           if (UU >= 1e3) return `${yU}${oU.toExponential(2).replace("e+","e")}`;
-           let DU;
-           return DU = UU >= 100 ? Math.floor(UU).toString() : UU >= 10 ? UU.toFixed(1).replace(/\.0$/, "") : UU.toFixed(2).replace(/\.?0+$/, ""), `${yU}${DU}${RU}`
-         } return `${yU}${oU}`
+       const [uU, FU, tU] = UU.split("|");
+       return [Number(uU), Number(FU), Number(tU)]
+     }
+     const NU = FU(221).e.Eo;
+ 
+     function dU(UU) {
+       return gU()(UU, [NU, NU, NU])
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14134` → after: `L41446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41446) · [Before (L14134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14134)

```diff
-   36434: (UU, oU, yU) => {
+   40995: (UU, uU, FU) => {
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14136-L14141` → after: `L41448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41448) · [Before (L14136-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14136-L14141)

```diff
-       e: () => nU,
-       i: () => hU,
-       l: () => TU,
-       m: () => VU,
-       q: () => ZU,
-       s: () => MU
+       c: () => pU
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14143-L14147` → after: `L41450-L41454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41450-L41454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41450-L41454) · [Before (L14143-L14147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14143-L14147)

```diff
-     var qU = yU(411);
-     const RU = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       DU = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
+     var tU = FU(11314),
+       aU = FU(384);
+     const gU = {
+         Vines: {
+           upForceScalar: 1.05
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14149-L14150` → after: `L41456-L41457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41456-L41457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41456-L41457) · [Before (L14149-L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14149-L14150)

```diff
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
+         "Maple Ladder": {
+           upForceScalar: 1.05
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14152-L14153` → after: `L41459-L41460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41459-L41460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41459-L41460) · [Before (L14152-L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14152-L14153)

```diff
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
+         "Pine Ladder": {
+           upForceScalar: 1.05
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14155-L14156` → after: `L41462-L41463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41462-L41463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41462-L41463) · [Before (L14155-L14156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14155-L14156)

```diff
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
+         "Plum Ladder": {
+           upForceScalar: 1.05
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14158-L14159` → after: `L41465-L41466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41465-L41466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41465-L41466) · [Before (L14158-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14158-L14159)

```diff
-         Health: {
-           translationKey: "enchantments:healthDescription"
+         "Cedar Ladder": {
+           upForceScalar: 1.25
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14161-L14162` → after: `L41468-L41469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41468-L41469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41468-L41469) · [Before (L14161-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14161-L14162)

```diff
-         "Health Regen": {
-           translationKey: "enchantments:healthRegenDescription"
+         "Aspen Ladder": {
+           upForceScalar: 1.05
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14164-L14165` → after: `L41471-L41472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41471-L41472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41471-L41472) · [Before (L14164-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14164-L14165)

```diff
-         "Stomp Damage": {
-           translationKey: "enchantments:stompDamageDescription"
+         "Jungle Ladder": {
+           upForceScalar: 1.25
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14167-L14168` → after: `L41474-L41475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41474-L41475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41474-L41475) · [Before (L14167-L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14167-L14168)

```diff
-         "Knockback Resist": {
-           translationKey: "enchantments:knockbackResistDescription"
+         "Palm Ladder": {
+           upForceScalar: 1.25
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14170-L14171` → after: `L41477-L41478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41477-L41478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41477-L41478) · [Before (L14170-L14171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14170-L14171)

```diff
-         "Arrow Speed": {
-           translationKey: "enchantments:arrowSpeedDescription"
+         "Pear Ladder": {
+           upForceScalar: 1.05
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14173-L14174` → after: `L41480-L41481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41480-L41481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41480-L41481) · [Before (L14173-L14174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14173-L14174)

```diff
-         "Arrow Damage": {
-           translationKey: "enchantments:arrowDamageDescription"
+         "Cherry Ladder": {
+           upForceScalar: 1.05
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14176-L14177` → after: `L41483-L41484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41483-L41484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41483-L41484) · [Before (L14176-L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14176-L14177)

```diff
-         "Quick Charge": {
-           translationKey: "enchantments:quickChargeDescription"
+         "Spectral Ladder": {
+           upForceScalar: 1.05
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14179-L14180` → after: `L41486-L41487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41486-L41487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41486-L41487) · [Before (L14179-L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14179-L14180)

```diff
-         "Break Speed": {
-           translationKey: "enchantments:breakSpeedDescription"
+         "Mango Ladder": {
+           upForceScalar: 1.05
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14182-L14183` → after: `L41489-L41490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41489-L41490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41489-L41490) · [Before (L14182-L14183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14182-L14183)

```diff
-         Momentum: {
-           translationKey: "enchantments:momentumDescription"
+         "Iron Ladder": {
+           upForceScalar: 1.4
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14185-L14186` → after: `L41492-L41493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41492-L41493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41492-L41493) · [Before (L14185-L14186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14185-L14186)

```diff
-         "Mining Yield": {
-           translationKey: "enchantments:miningYieldDescription"
+         "Maple Trapdoor": {
+           upForceScalar: .95
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14188-L14189` → after: `L41495-L41496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41495-L41496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41495-L41496) · [Before (L14188-L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14188-L14189)

```diff
-         "Farming Yield": {
-           translationKey: "enchantments:farmingYieldDescription"
+         "Pine Trapdoor": {
+           upForceScalar: .95
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14191-L14192` → after: `L41498-L41499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41498-L41499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41498-L41499) · [Before (L14191-L14192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14191-L14192)

```diff
-         "Mining Aura": {
-           translationKey: "enchantments:miningAuraDescription"
+         "Plum Trapdoor": {
+           upForceScalar: .95
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14194-L14195` → after: `L41501-L41502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41501-L41502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41501-L41502) · [Before (L14194-L14195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14194-L14195)

```diff
-         "Digging Aura": {
-           translationKey: "enchantments:diggingAuraDescription"
+         "Cedar Trapdoor": {
+           upForceScalar: .95
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14197-L14198` → after: `L41504-L41505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41504-L41505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41504-L41505) · [Before (L14197-L14198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14197-L14198)

```diff
-         "Lumber Aura": {
-           translationKey: "enchantments:lumberAuraDescription"
+         "Aspen Trapdoor": {
+           upForceScalar: .95
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14200-L14201` → after: `L41507-L41508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41507-L41508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41507-L41508) · [Before (L14200-L14201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14200-L14201)

```diff
-         "Farming Aura": {
-           translationKey: "enchantments:farmingAuraDescription"
+         "Jungle Trapdoor": {
+           upForceScalar: .95
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14203-L14204` → after: `L41510-L41511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41510-L41511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41510-L41511) · [Before (L14203-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14203-L14204)

```diff
-         "Horizontal Knockback": {
-           translationKey: "enchantments:horizontalKnockbackDescription"
+         "Palm Trapdoor": {
+           upForceScalar: .95
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14206-L14207` → after: `L41513-L41514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41513-L41514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41513-L41514) · [Before (L14206-L14207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14206-L14207)

```diff
-         "Vertical Knockback": {
-           translationKey: "enchantments:verticalKnockbackDescription"
+         "Pear Trapdoor": {
+           upForceScalar: .95
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14209-L14210` → after: `L41516-L41517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41516-L41517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41516-L41517) · [Before (L14209-L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14209-L14210)

```diff
-         "Firecracker Cooldown": {
-           translationKey: "enchantments:firecrackerCooldownDescription"
+         "Cherry Trapdoor": {
+           upForceScalar: .95
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14212-L14213` → after: `L41519-L41520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41519-L41520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41519-L41520) · [Before (L14212-L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14212-L14213)

```diff
-         "Firecracker Boost": {
-           translationKey: "enchantments:firecrackerBoostDescription"
+         "Spectral Trapdoor": {
+           upForceScalar: .95
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14215-L14216` → after: `L41522-L41523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41522-L41523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41522-L41523) · [Before (L14215-L14216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14215-L14216)

```diff
-         "Gliding Speed": {
-           translationKey: "enchantments:glidingSpeedDescription"
+         "Mango Trapdoor": {
+           upForceScalar: .95
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14218-L14224` → after: `L41525-L41534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41525-L41534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41525-L41534) · [Before (L14218-L14224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14218-L14224)

```diff
-       };
- 
-     function VU(UU) {
-       var oU;
-       return null !== (oU = DU[UU]) && void 0 !== oU ? oU : {
-         translationKey: ""
-       }
+       },
+       pU = (0, aU.$)(tU.o, (UU => {
+         var uU, FU, aU, pU, nU;
+         const NU = (0, tU.h)(UU);
+         return null !== (uU = null !== (FU = null === (aU = gU[NU]) || void 0 === aU ? void 0 : aU.upForceScalar) && void 0 !== FU ? FU : null === (pU = tU.o[UU]) || void 0 === pU || null === (nU = pU.climbableInside) || void 0 === nU ? void 0 : nU.upForceScalar) && void 0 !== uU … [truncated]
+       }), Float64Array)
+   },
+   41105: (UU, uU, FU) => {
+     function tU(UU, uU, FU, tU) {
+       return UU || uU && (FU > 0 || tU)
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14227-L14276` → after: `L41544-L41545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41544-L41545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41544-L41545) · [Before (L14227-L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14227-L14276)

```diff
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
-         min: 5,
-         max: 6
-       }],
-       "Stone Enchanting Table": [{
-         min: 2,
-         max: 4
-       }, {
-         min: 5,
-         max: 10
- ... (34 more removed lines; see GitHub link above)
+       ZH: 0,
+       released: !1
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14279-L14280` → after: `L41548-L41555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41548-L41555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41548-L41555) · [Before (L14279-L14280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14279-L14280)

```diff
-     function MU(UU) {
-       return RU.includes(UU)
+     function gU(UU, uU, FU, tU, gU, pU, nU) {
+       if (!uU || !FU || !tU) return aU;
+       if (UU.released) return UU;
+       const NU = gU ? UU.ZH + pU : 0;
+       return {
+         ZH: NU,
+         released: NU >= nU
+       }
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14283-L14285` → after: `L41558-L41559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41558-L41559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41558-L41559) · [Before (L14283-L14285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14283-L14285)

```diff
-     function ZU(UU) {
-       var oU;
-       return !0 === (null === UU || void 0 === UU || null === (oU = UU.customAttributes) || void 0 === oU ? void 0 : oU.cannotEnchant)
+     function pU(UU, uU, FU) {
+       return !UU.released && (FU || !uU)
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14288-L14292` → after: `L41562-L41563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41562-L41563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41562-L41563) · [Before (L14288-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14288-L14292)

```diff
-     function nU(UU, oU) {
-       const {
-         max: yU
-       } = kU[UU].at(-1);
-       return oU <= yU
+     function nU(UU, uU, FU, tU, aU) {
+       return UU && uU && (0 !== FU[0] && !tU || 0 !== FU[2] && !aU)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14295-L14321` → after: `L41574-L41588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41574-L41588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41574-L41588) · [Before (L14295-L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14295-L14321)

```diff
-     function TU(UU) {
-       const oU = Math.sin(UU / 80),
-         yU = UU => {
-           if (UU <= 0) return 0;
-           if (UU > 1) return 1;
-           let oU = 0;
-           const yU = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let qU = 0; qU < yU.length; qU++) {
-             oU += (qU % 2 === 0 ? 1 : -1) * yU[qU] * Math.pow(UU, 2 + qU) / (2 + qU)
-           }
-           return 72 * oU
-         },
-         qU = .3 - .78 * oU,
-         RU = .5 - .78 * oU,
-         DU = .6 - .7 * oU,
-         VU = .8 - .6 * oU;
- ... (11 more removed lines; see GitHub link above)
+     function aU(UU, uU) {
+       return UU && uU === tU.o.DEFAULT
+     }
+     const gU = 150,
+       pU = 1.6,
+       nU = 65,
+       NU = 500,
+       dU = .6,
+       AU = .5;
+     class oU {
+       constructor() {
+         this.ft = 0, this.lt = 0, this.yVelocity = 0
+       }
+       reset() {
+         this.ft = 0, this.lt = 0, this.yVelocity = 0
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14325-L14333` → after: `L41592-L41597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41592-L41597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41592-L41597) · [Before (L14325-L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14325-L14333)

```diff
-     function hU(UU, oU) {
-       const {
-         min: yU,
-         max: RU
-       } = kU[UU][oU], DU = qU.d.sampleUniformIntDistribution(yU, RU, "includeMax");
-       return {
-         ...TU(DU),
-         level: DU
-       }
+     function WU(UU, uU, FU, tU) {
+       let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+       UU.ft = uU ? Math.min(UU.ft + pU / gU * aU, pU) : 0, 0 === FU ? UU.lt = 0 : tU ? UU.lt = aU : UU.lt += aU;
+       const oU = Math.min(UU.lt, gU) / gU,
+         WU = (nU + oU * NU) * FU;
+       return UU.yVelocity *= Math.pow(dU, aU), Math.abs(UU.yVelocity) < AU && (UU.yVelocity = 0), WU
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14336` → after: `L41600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41600) · [Before (L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14336)

```diff
-   36526: (UU, oU, yU) => {
+   41795: (UU, uU, FU) => {
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14338` → after: `L41602-L41603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41602-L41603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41602-L41603) · [Before (L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14338)

```diff
-       d: () => qU
+       c: () => aU,
+       e: () => tU
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14340` → after: `L41605-L41607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41605-L41607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41605-L41607) · [Before (L14340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14340)

```diff
-     const qU = 10
+     const tU = 25,
+       aU = 90;
+     Math.min(tU, aU)
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14342` → after: `L41609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41609) · [Before (L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14342)

```diff
-   36410: (UU, oU, yU) => {
+   40955: (UU, uU, FU) => {
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14345-L14348` → after: `L41612-L41613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41612-L41613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41612-L41613) · [Before (L14345-L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14345-L14348)

```diff
-       f: () => RU,
-       g: () => kU,
-       k: () => DU,
-       n: () => VU
+       e: () => pU,
+       g: () => nU
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14350-L14354` → after: `L41615-L41850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41615-L41850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41615-L41850) · [Before (L14350-L14354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14350-L14354)

```diff
-     const qU = 4194304,
-       RU = 16777216,
-       DU = 25,
-       VU = 4096,
-       kU = 8192
+     var tU = FU(402),
+       aU = FU.n(tU),
+       gU = FU(384);
+     let pU, nU, NU;
+     var dU, AU, oU, WU, KU, xU, LU, eU, bU;
+     const qU = [140, 0, 1, 33, 117, "a", "i", "g", 5, "f", "d", 8, 255, "length", 2, 146, 40, "undefined", void 0, "c", 4, 203, 229, 63, 6, "fromCodePoint", 7, 12, "push", 71, "b", 3, !0, 256, 65537, 100, 30, 119, 84, 9, 246, 91, 8191, 88, 13, 14, 96, "h", 249, 241, 188, 45, 62,  … [truncated]
+ 
+     function CU(...UU) {
+       return UU[qU[13]] = qU[2], typeof dU[UU[qU[1]]] === qU[17] ? dU[UU[qU[1]]] = function(...UU) {
+         for (EU(UU[qU[13]] = qU[2], UU[qU[5]] = '6tDLHnflOJXCjWKSoNmMQ,@z(xk{!)5.U[3iAY*P`EI71<eG0r~h%;Vu|w#ds4a/v2B^&}]yFc?8pb+T9"Rq=_$:Zg>', UU[-qU[0]] = "" + (UU[qU[1]] || ""), UU[-qU[4]] = UU[-qU[0]].length, UU[qU[10]] = [], UU[qU[8]] = qU[1], UU[qU[9]] = qU[1], UU[qU[7]] = - … [truncated]
+           if (UU[qU[6]] = UU[qU[5]].indexOf(UU[-qU[0]][UU[-qU[3]]]), UU[qU[6]] !== -qU[2])
+             if (UU[qU[7]] < qU[1]) UU[qU[7]] = UU[qU[6]];
+             else {
+               EU(UU[qU[7]] += UU[qU[6]] * qU[41], UU[qU[8]] |= UU[qU[7]] << UU[qU[9]], UU[qU[9]] += (UU[qU[7]] & qU[42]) > qU[43] ? qU[44] : qU[45]);
+               do {
+                 EU(UU[qU[10]].push(UU[qU[8]] & qU[12]), UU[qU[8]] >>= qU[11], UU[qU[9]] -= qU[11])
+ ... (220 more added lines; see GitHub link above)
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14356` → after: `L41852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41852) · [Before (L14356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14356)

```diff
-   36405: (UU, oU, yU) => {
+   41715: (UU, uU, FU) => {
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14359-L14365` → after: `L41855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41855) · [Before (L14359-L14365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14359-L14365)

```diff
-       e: () => MU,
-       i: () => RU,
-       m: () => kU,
-       q: () => VU,
-       t: () => nU,
-       v: () => ZU,
-       x: () => TU
+       f: () => AU
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14367-L14374` → after: `L41857-L41886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41857-L41886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41857-L41886) · [Before (L14367-L14374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14367-L14374)

```diff
-     var qU = yU(36410);
-     const RU = "/v1/part",
-       DU = "/v1/finish",
-       VU = "/v1/release",
-       kU = "/v1/relay",
-       MU = qU.d,
-       ZU = 6e4,
-       nU = 15e3;
+     const tU = .001,
+       aU = .001,
+       gU = [0, 0, 0, 1, 1, 1];
+ 
+     function pU(UU, uU, FU) {
+       const tU = Math.floor(uU.base[0] + aU),
+         pU = Math.floor(uU.max[0] - aU),
+         nU = Math.floor(uU.base[2] + aU),
+         NU = Math.floor(uU.max[2] - aU);
+       let dU = -1 / 0;
+       for (let AU = tU; AU <= pU; AU++)
+         for (let tU = nU; tU <= NU; tU++) {
+           const pU = UU(AU, FU, tU);
+           if (!pU) continue;
+           const nU = Array.isArray(pU) ? pU : gU;
+           for (let UU = 0; UU < nU.length; UU += 6) uU.base[0] < AU + nU[UU + 3] - aU && uU.max[0] > AU + nU[UU] + aU && uU.base[1] < FU + nU[UU + 4] - aU && uU.max[1] > FU + nU[UU + 1] + aU && uU.base[2] < tU + nU[UU + 5] - aU && uU.max[2] > tU + nU[UU + 2] + aU && FU + nU[UU +  … [truncated]
+ ... (14 more added lines; see GitHub link above)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14377` → after: `L41889-L41957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR41889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L41889-L41957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L41889-L41957) · [Before (L14377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14377)

```diff
-       return Math.ceil(UU / 16384 * 1e3)
+       return UU.B_ && UU.YA > 0 && UU.depenetrate && null === UU.M_
+     }
+     const dU = {
+       base: [0, 0, 0],
+       max: [0, 0, 0]
+     };
+ 
+     function AU(UU, uU, FU) {
+       const gU = FU.base[1],
+         NU = Math.floor(gU),
+         AU = pU(UU, FU, NU),
+         oU = AU - gU;
+       if (!(oU >= tU)) return 0;
+       if (nU(uU, FU, NU)) return 0;
+       const WU = dU;
+       for (let tU = 0; tU < 3; tU++) WU.base[tU] = FU.base[tU], WU.max[tU] = FU.max[tU];
+ ... (53 more added lines; see GitHub link above)
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14380-L14383` → after: `L42003-L42004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42003-L42004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L42003-L42004) · [Before (L14380-L14383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14380-L14383)

```diff
-   36387: () => {},
-   36518: () => {},
-   14764: UU => {
-     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAaUlEQVR4AWyOQQ6AIAwECwGNr/HkYzz4Hy9+WEkq01BDDCRDy3ZbGo9rU2c/V+1Bj9JOeW7RokaTBO0zpDxJXmYJKXjdohlwOqbWi4YaJFIgcYEIaGAT+JvHCDNQ8El9ziQz/BdzE00vAAAA//+cTXaSAAAABklEQVQDAHI9N5g1NM74AAAAAElFTkSuQmCC … [truncated]
+   41319: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14385-L14386` → after: `L42006-L42007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42006-L42007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L42006-L42007) · [Before (L14385-L14386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14385-L14386)

```diff
-   15926: UU => {
-     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAGBJREFUGJVNjjEOxEAIA+dW22Rpk2+nSndPZFtMewU6FBdIjJHx536+ABARUl7XCbjvyV9mJqX7BtY6RkS0t9bRc0op5ZuaGTAqtPZCpfG+AqSs8FFlulh7s6j7rh9d9wclFjd0V4Z2HAAAAABJRU5ErkJggg=="
+   41291: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14388-L14389` → after: `L42009-L42010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42009-L42010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L42009-L42010) · [Before (L14388-L14389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14388-L14389)

```diff
-   17426: UU => {
-     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAbUlEQVR4nESOSwqAMAxEow0pive/gIcTBBdSsZh+NG20DlnkM8MLhnXuzHSnAwBaI8LIV2RXOiIkaGfMKfXGyByZparbyQZpGNUV/KaHGrWowZKVgSx8Qr8vzdXgAkYFCIn9mZP7E8pQ1Q9fzAMAAP//PTNTFgAAAAZJREFUAwAk1D9dXrbJngAAAABJRU5E … [truncated]
+   41306: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/98.js` (Changed code · before: `L14391-L14392` → after: `L42012-L42066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aecR42012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-289ab94e430cb02680a5758fbfe480d1a5ea8edbaf66538de7c6b914fddc0aec) · [After (L42012-L42066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/98.js#L42012-L42066) · [Before (L14391-L14392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/98.js#L14391-L14392)

```diff
-   17948: UU => {
-     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAAXNSR0IArs4c6QAAAE1JREFUGJVNjsEOwDAIQp/GZv3/j+xx5zVbsh0wZFxEImCsc88RRwHsB5OaI8SA636hjwosNXSUWuRTphxp5iahHX+pozQs+Yt0rU1SPg0CIfgDMgomAAAAAElFTkSuQmCC"
+   41289: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => tU,
+       h: () => gU,
+       l: () => aU,
+       o: () => nU,
+       p: () => pU
+     });
+     const tU = {
+         opaque: 1,
+         emissive: 2,
+         vegetation: 4,
+         dirt: 8,
+         sand: 16,
+         rock: 32,
+         slab: 64,
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/99.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/99.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52)

#### 1. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/99.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/99.js#L4)

```diff
-   6202: (UU, oU, yU) => {
+   6279: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L8-L9` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/99.js#L7-L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/99.js#L8-L9)

```diff
-       g: () => hU,
-       h: () => VU,
+       f: () => oF,
+       j: () => Yu,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L11` → after: `L10-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/99.js#L10-L18) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/99.js#L11)

```diff
-       n: () => pU
+       n: () => Hu,
+       p: () => Vu,
+       q: () => Iu,
+       r: () => lu,
+       v: () => cu,
+       x: () => AF,
+       A: () => dF,
+       E: () => Ou,
+       F: () => ru
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L13-L31` → after: `L20-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L20-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/99.js#L20-L402) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/99.js#L13-L31)

```diff
-     var qU = yU(1667),
-       RU = yU(6205);
-     const DU = "skyblock_hub";
- 
-     function VU() {
-       var UU;
-       const oU = (0, qU.d)();
-       return oU.gameNameWithVariation !== DU || null === oU.websocketUrl ? null : `${oU.websocketUrl} ${null!==(UU=oU.lobbyName)&&void 0!==UU?UU:""}`
-     }
-     const kU = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
- ... (3 more removed lines; see GitHub link above)
+     var tU = FU(2863);
+     const aU = Function.prototype.toString,
+       gU = RegExp.prototype.exec,
+       pU = Reflect.apply,
+       nU = Function.prototype.call,
+       NU = Function.prototype.apply,
+       dU = Function.prototype.bind,
+       AU = Object.defineProperty,
+       oU = Uint8Array;
+     let WU, KU;
+     try {
+       WU = globalThis.crypto, KU = void 0 === WU || null === WU ? void 0 : WU.getRandomValues
+     } catch {}
+     const xU = "bloxdBindApply";
+     let LU;
+     try {
+ ... (367 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L33-L122` → after: `L404-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L404-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/99.js#L404-L430) · [Before (L33-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/99.js#L33-L122)

```diff
-       TU = new Map;
- 
-     function hU() {
-       ZU.clear(), nU = null
-     }
- 
-     function PU(UU, oU, yU, qU) {
-       var DU, hU;
-       const PU = VU();
-       if (null === PU) return;
-       PU !== nU && (ZU.clear(), nU = PU);
-       const pU = (0, RU.n)(UU, {}),
-         mU = "string" === typeof pU.opts ? pU.opts : null,
-         CU = "string" === typeof pU.top ? pU.top : null,
-         wU = JSON.stringify(null !== (DU = pU.around) && void 0 !== DU ? DU : null),
-         KU = function(UU) {
- ... (74 more removed lines; see GitHub link above)
+       tF = !1;
+ 
+     function aF() {
+       try {
+         return globalThis.WebAssembly === ou
+       } catch {
+         return !1
+       }
+     }
+ 
+     function gF(UU) {
+       try {
+         return function(UU) {
+           const {
+             holder: uU,
+             key: FU,
+ ... (11 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L145-L186` → after: `L433-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L433-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/99.js#L433-L488) · [Before (L145-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/99.js#L145-L186)

```diff
-           let RU = MU.d.VERTICAL_PADDING / 2;
-           for (const DU of qU) {
-             if (0 === DU.items.length) continue;
-             const {
-               width: UU,
-               height: qU,
-               sizes: VU
-             } = (0, MU.g)(DU.items.map((UU => UU.content)), oU, yU);
-             DU.items.forEach(((UU, oU) => {
-               UU.size = VU[oU]
-             })), DU.width = UU, DU.height = qU, DU.y = RU, RU += qU + MU.d.LINE_SPACING
-           }
-           return qU
-         }(qU.content, oU, yU);
-       let DU = 0,
-         VU = MU.d.VERTICAL_PADDING,
- ... (26 more removed lines; see GitHub link above)
+           return !0
+         }(UU)
+       } catch {
+         return !1
+       }
+     }
+ 
+     function pF(UU) {
+       const uU = `wh:${UU.code}`;
+       if ("punished" === UU.tier) return uU;
+       try {
+         return `${uU}${DU(nF(UU))}`
+       } catch {
+         return `${uU}${DU(void 0)}`
+       }
+     }
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/99.js` (Changed code · before: `L188-L415` → after: `L490-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-9e1131243afa52d7a42acebca1f1f4208cacf91ad35ced4f486f3fca86ff3d52) · [After (L490-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/99.js#L490-L504) · [Before (L188-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/99.js#L188-L415)

```diff
-       }
-     }
-     var nU = yU(38696),
-       TU = yU(38752);
-     const hU = 256,
-       PU = 1024,
-       pU = {
-         width: 1,
-         height: 7 / 8
-       };
-     var mU = yU(6205);
-     const CU = {
-       leaderboard: ""
-     };
-     var wU = yU(38765),
-       KU = yU(38666);
- ... (212 more removed lines; see GitHub link above)
+       } finally {
+         rU(UU)
+       }
+     }
+ 
+     function AF() {
+       tF = !0
+     }
+ 
+     function oF() {
+       if (tF) return "wb";
+       if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && dF(), null !== FF) return FF;
+       if (void 0 === ou) return "wn:unsupported";
+       const UU = (0, tU.q)();
+       return null === UU ? null : `wn:${UU}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (230 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L4)

```diff
-   44484: (UU, oU, yU) => {
+   44887: (UU, uU, FU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L11-L21` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L11-L21) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L11-L21)

```diff
-     var qU = yU(44490),
-       RU = yU(40955);
-     class DU extends((0, qU.i)(RU.e)) {}(0, qU.k)(RU.e, DU);
-     var VU = yU(40214);
-     class kU extends((0, qU.i)(VU.h)) {}(0, qU.k)(VU.h, kU);
-     var MU = yU(40764);
-     class ZU extends((0, qU.i)(MU.e)) {}(0, qU.k)(MU.e, ZU);
-     var nU = yU(40229),
-       TU = yU(43636),
-       hU = yU(40227);
-     class PU extends((0, qU.i)(hU.i)) {
+     var tU = FU(44891),
+       aU = FU(41355);
+     class gU extends((0, tU.e)(aU.e)) {}(0, tU.g)(aU.e, gU);
+     var pU = FU(40637);
+     class nU extends((0, tU.e)(pU.g)) {}(0, tU.g)(pU.g, nU);
+     var NU = FU(41168);
+     class dU extends((0, tU.e)(NU.d)) {}(0, tU.g)(NU.d, dU);
+     var AU = FU(40655),
+       oU = FU(44034),
+       WU = FU(40652);
+     class KU extends((0, tU.e)(WU.g)) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L23)

```diff
-         super(UU, oU, yU), (0, nU.i)(UU)
+         super(UU, uU, FU), (0, AU.f)(UU)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L26)

```diff
-         (0, nU.k)(this._material), super.dispose(UU)
+         (0, AU.i)(this._material), super.dispose(UU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L28-L29)

```diff
-     }(0, qU.k)(hU.i, PU), (0, hU.l)({
-       disableUnusedSpecularTerm: qU.e,
+     }(0, tU.g)(WU.g, KU), (0, WU.k)({
+       disableUnusedSpecularTerm: tU.d,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L32-L41` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L32-L41) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L32-L41)

```diff
-     var pU = yU(41689);
-     class mU extends((0, qU.i)(pU.h)) {}(0, qU.k)(pU.h, mU);
-     var CU = yU(41806),
-       wU = yU(40093),
-       KU = yU(41080),
-       FU = yU(40225);
-     class eU extends((0, qU.i)(CU.c)) {}(0, qU.k)(CU.c, eU);
-     class lU extends((0, qU.i)(wU.d)) {}(0, qU.k)(wU.d, lU);
-     class sU extends((0, qU.i)(KU.l)) {}(0, qU.k)(KU.l, sU);
-     class rU extends((0, qU.i)(FU.c)) {}(0, qU.k)(FU.c, rU)
+     var xU = FU(42059);
+     class LU extends((0, tU.e)(xU.i)) {}(0, tU.g)(xU.i, LU);
+     var eU = FU(42171),
+       bU = FU(40520),
+       qU = FU(41471),
+       CU = FU(40646);
+     class vU extends((0, tU.e)(eU.e)) {}(0, tU.g)(eU.e, vU);
+     class iU extends((0, tU.e)(bU.c)) {}(0, tU.g)(bU.c, iU);
+     class sU extends((0, tU.e)(qU.i)) {}(0, tU.g)(qU.i, sU);
+     class GU extends((0, tU.e)(CU.b)) {}(0, tU.g)(CU.b, GU)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L43)

```diff
-   55991: (UU, oU, yU) => {
+   56642: (UU, uU, FU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L49-L61` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L49-L61) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L49-L61)

```diff
-     var qU = yU(55996),
-       RU = (yU(43362), yU(44479), yU(43862), yU(56005)),
-       DU = yU(40080),
-       VU = yU(39972),
-       kU = yU(56015),
-       MU = yU(56024),
-       ZU = yU(40151),
-       nU = (yU(44490), yU(56038)),
-       TU = yU(56029),
-       hU = yU(41719),
-       PU = yU(56046),
-       pU = yU(43243),
-       mU = yU(41707);
+     var tU = FU(56645),
+       aU = (FU(43746), FU(44883), FU(44266), FU(56659)),
+       gU = FU(40512),
+       pU = FU(40392),
+       nU = FU(56664),
+       NU = FU(56673),
+       dU = FU(40577),
+       AU = (FU(44891), FU(56683)),
+       oU = FU(56678),
+       WU = FU(42094),
+       KU = FU(56686),
+       xU = FU(43635),
+       LU = FU(42078);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L64)

```diff
-       KU = mU.t,
+       qU = LU.w,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L68-L71` → after: `L68-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L68-L71) · [Before (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L68-L71)

```diff
-       }, ((RU, DU) => `(${((UU,oU,yU)=>0===oU?`${UU} < 1`:oU===yU-1?`${UU} >= ${oU}`:`${UU} == ${oU}`)(UU,DU,oU)} ? ${yU(DU)} : ${qU})`)).join("\n\t\t+ "),
-       lU = (UU, oU, yU) => `vec4 ${UU}(int i) {\n\treturn ${eU("i",yU,(UU=>`gpuParticleSystem[${oU+UU}]`),"vec4(0.0)")};\n}\n`,
-       sU = `\n${lU("colorPositionsAt",FU(KU.colorPositions),mU.c/4)}\n${lU("color1At",FU(KU.color1),mU.c)}\n${lU("color2At",FU(KU.color2),mU.c)}\n${lU("velocityAt",FU(KU.HC),mU.c)}\n${lU("remapStopAt",FU(KU.remap),mU.c)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${eU("j",4,(U … [truncated]
-       rU = (UU, oU, yU, qU) => UU ? `${yU}(${qU})` : `gpuParticleSystem[${oU} + ${qU}]`,
+       }, ((aU, gU) => `(${((UU,uU,FU)=>0===uU?`${UU} < 1`:uU===FU-1?`${UU} >= ${uU}`:`${UU} == ${uU}`)(UU,gU,uU)} ? ${FU(gU)} : ${tU})`)).join("\n\t\t+ "),
+       iU = (UU, uU, FU) => `vec4 ${UU}(int i) {\n\treturn ${vU("i",FU,(UU=>`gpuParticleSystem[${uU+UU}]`),"vec4(0.0)")};\n}\n`,
+       sU = `\n${iU("colorPositionsAt",CU(qU.colorPositions),LU.e/4)}\n${iU("color1At",CU(qU.color1),LU.e)}\n${iU("color2At",CU(qU.color2),LU.e)}\n${iU("velocityAt",CU(qU.Re),LU.e)}\n${iU("remapStopAt",CU(qU.remap),LU.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${vU("j",4,(U … [truncated]
+       GU = (UU, uU, FU, tU) => UU ? `${FU}(${tU})` : `gpuParticleSystem[${uU} + ${tU}]`,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L73)

```diff
-       OU = UU => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${mU.c}\n#define COLOR_POSITIONS ${FU(KU.colorPositions)}\n#define COLOR1 ${FU(KU.color1)}\n#define COLOR2 ${FU(KU.color2)}\n#define VELOCITY ${FU(KU.HC)}\n#define R … [truncated]
+       hU = UU => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${LU.e}\n#define COLOR_POSITIONS ${CU(qU.colorPositions)}\n#define COLOR1 ${CU(qU.color1)}\n#define COLOR2 ${CU(qU.color2)}\n#define VELOCITY ${CU(qU.Re)}\n#define R … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L75)

```diff
-     pU.c.ShadersStore[`${CU}VertexShader`] = OU(!1), pU.c.ShadersStore[`${CU}PixelShader`] = JU, pU.c.ShadersStore[`${wU}VertexShader`] = OU(!0), pU.c.ShadersStore[`${wU}PixelShader`] = JU;
+     xU.b.ShadersStore[`${eU}VertexShader`] = hU(!1), xU.b.ShadersStore[`${eU}PixelShader`] = EU, xU.b.ShadersStore[`${bU}VertexShader`] = hU(!0), xU.b.ShadersStore[`${bU}PixelShader`] = EU;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L78-L79` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L78-L79) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L78-L79)

```diff
-     var QU = yU(41701),
-       AU = yU(56051);
+     var zU = FU(42070),
+       JU = FU(56688);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L82)

```diff
-         super(UU, oU, yU), this.renderer = yU, this.kC = qU, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(mU.r), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
+         super(UU, uU, FU), this.renderer = FU, this.de = tU, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(LU.o), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L89-L91` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L89-L91) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L89-L91)

```diff
-             const UU = Math.floor(DU / mU.o),
-               yU = Math.min(oU, (UU + 1) * mU.o);
-             qU.texSubImage2D(qU.TEXTURE_2D, 0, DU % mU.o * 4, UU, 4 * (yU - DU), 1, qU.RGBA_INTEGER, qU.UNSIGNED_INT, RU, DU * mU.g), DU = yU
+             const UU = Math.floor(gU / LU.l),
+               FU = Math.min(uU, (UU + 1) * LU.l);
+             tU.texSubImage2D(tU.TEXTURE_2D, 0, gU % LU.l * 4, UU, 4 * (FU - gU), 1, tU.RGBA_INTEGER, tU.UNSIGNED_INT, aU, gU * LU.i), gU = FU
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L95)

```diff
-         const RU = qU.Ep();
+         const aU = tU.uL();
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L98-L99` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L98-L99) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L98-L99)

```diff
-           VU = Math.min(DU, mU.o);
-         this.records = RU.createRawTexture(null, 4 * VU, Math.ceil(DU / VU), nU.d.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, nU.d.TEXTURE_NEAREST_SAMPLINGMODE, null, nU.d.TEXTURETYPE_UNSIGNED_INTEGER)
+           pU = Math.min(gU, LU.l);
+         this.records = aU.createRawTexture(null, 4 * pU, Math.ceil(gU / pU), AU.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, AU.e.TEXTURE_NEAREST_SAMPLINGMODE, null, AU.e.TEXTURETYPE_UNSIGNED_INTEGER)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L102-L103)

```diff
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.kC.getAnimationRatio() || 1;
-         const oU = this.kC.getFrameId();
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.de.getAnimationRatio() || 1;
+         const uU = this.de.getFrameId();
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L116)

```diff
-         (0, AU.g)(this, this.uniforms, this.uniformBits, UU);
+         (0, JU.j)(this, this.uniforms, this.uniformBits, UU);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L119)

```diff
-         (0, AU.i)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (oU = this.ramp) || void 0 === oU || oU.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = TU.b.CreateRGBATexture(this.rampTexels.texels, mU.l, … [truncated]
+         (0, JU.k)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (uU = this.ramp) || void 0 === uU || uU.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = oU.e.CreateRGBATexture(this.rampTexels.texels, LU.k, … [truncated]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L129)

```diff
-         this.kC = UU, this.reportFailure = oU, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = CU, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
+         this.de = UU, this.reportFailure = uU, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = eU, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L132)

```diff
-         null === qU && null !== yU ? (console.warn(`GPU particles link their fallback here: ${yU}`), this.reportFailure(yU, !0)) : null !== qU && this.fail(qU === bU ? bU : null !== yU && void 0 !== yU ? yU : qU)
+         null === tU && null !== FU ? (console.warn(`GPU particles link their fallback here: ${FU}`), this.reportFailure(FU, !0)) : null !== tU && this.fail(tU === ZU ? ZU : null !== FU && void 0 !== FU ? FU : tU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L135-L138` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L135-L138) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L135-L138)

```diff
-         const yU = mU.o * this.engine.getCaps().maxTextureSize;
-         oU > yU && this.warnOnce(`capacity:${UU}`, `particle system ${UU} holds ${yU} particles, not ${oU}: its records texture's limit`);
-         const qU = new HU(UU, Math.min(oU, yU), this, this.kC);
-         return this.kC.addParticleSystem(qU), qU
+         const FU = LU.l * this.engine.getCaps().maxTextureSize;
+         uU > FU && this.warnOnce(`capacity:${UU}`, `particle system ${UU} holds ${FU} particles, not ${uU}: its records texture's limit`);
+         const tU = new SU(UU, Math.min(uU, FU), this, this.de);
+         return this.de.addParticleSystem(tU), tU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L143)

```diff
-         for (const qU of (0, hU.j)(UU.blendMode))
+         for (const tU of (0, WU.h)(UU.blendMode))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L148)

```diff
-         this.kC._toBeDisposed.push(UU)
+         this.de._toBeDisposed.push(UU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L151)

```diff
-         this.kC.removeParticleSystem(UU), UU.releaseGl()
+         this.de.removeParticleSystem(UU), UU.releaseGl()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L158)

```diff
-           kC: qU,
+           de: tU,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L164)

```diff
-           kU = null !== (oU = UU.ramp) && void 0 !== oU ? oU : this.whiteRamp;
+           nU = null !== (uU = UU.ramp) && void 0 !== uU ? uU : this.whiteRamp;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L166)

```diff
-         for (const MU of (0, hU.j)(UU.blendMode)) {
+         for (const NU of (0, WU.h)(UU.blendMode)) {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L168)

```diff
-           yU.enableEffect(oU), oU.setTexture("gpuParticleTexture", UU.texture.mirror), oU.setTexture("gpuParticleRampTexture", kU), oU._bindTexture("gpuParticleRecords", UU.records), oU.setMatrix("gpuParticleView", qU.getViewMatrix()), oU.setMatrix("gpuParticleProjection", qU.get … [truncated]
+           FU.enableEffect(uU), uU.setTexture("gpuParticleTexture", UU.texture.mirror), uU.setTexture("gpuParticleRampTexture", nU), uU._bindTexture("gpuParticleRecords", UU.records), uU.setMatrix("gpuParticleView", tU.getViewMatrix()), uU.setMatrix("gpuParticleProjection", tU.get … [truncated]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L170)

```diff
-         return yU.setAlphaMode(nU.d.ALPHA_DISABLE), VU
+         return FU.setAlphaMode(AU.e.ALPHA_DISABLE), pU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L190)

```diff
-             if (oU) return `${qU} ${oU}`
+             if (uU) return `${tU} ${uU}`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L199)

```diff
-         return UU === hU.d ? this.multiplyEffect : this.effect
+         return UU === WU.c ? this.multiplyEffect : this.effect
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L204)

```diff
-           UU === this.shader && this.programFailed(null !== (qU = this.gl()) && void 0 !== qU && qU.isContextLost() ? bU : function(UU) {
+           UU === this.shader && this.programFailed(null !== (tU = this.gl()) && void 0 !== tU && tU.isContextLost() ? ZU : function(UU) {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L216)

```diff
-           for (const UU of this.kC.TY.slice()) UU instanceof HU && UU.disposeOnStop && UU.dispose()
+           for (const UU of this.de.bJ.slice()) UU instanceof SU && UU.disposeOnStop && UU.dispose()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L220-L221)

```diff
-     var NU = yU(43215);
-     class zU extends NU.b {
+     var QU = FU(43605);
+     class rU extends QU.d {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L234-L250` → after: `L234-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L234-L250) · [Before (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L234-L250)

```diff
-     var gU = yU(43575),
-       LU = yU(44469),
-       IU = yU(43340),
-       BU = yU(43550),
-       jU = yU(43543),
-       SU = yU(43468),
-       dU = yU(44538),
-       uU = yU(40410),
-       XU = yU(56053),
-       EU = yU(56061),
-       WU = yU(56066),
-       cU = yU(43497),
-       iU = yU(4555),
-       fU = yU(40281),
-       Uo = yU(43682),
-       oo = yU(40367),
- ... (1 more removed lines; see GitHub link above)
+     var BU = FU(43964),
+       MU = FU(44877),
+       XU = FU(43721),
+       RU = FU(43922),
+       fU = FU(43918),
+       lU = FU(43845),
+       OU = FU(44923),
+       TU = FU(40837),
+       HU = FU(56697),
+       mU = FU(56706),
+       wU = FU(56708),
+       YU = FU(43867),
+       VU = FU(4703),
+       DU = FU(40713),
+       Uu = FU(44081),
+       uu = FU(40795),
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L253-L254)

```diff
-       if (UU.visibility < 1 || !UU.isVisible || !UU.isEnabled() || UU.metadata[yo.e] || !UU.isReady()) return !0;
-       const oU = UU.ZY;
+       if (UU.visibility < 1 || !UU.isVisible || !UU.isEnabled() || UU.metadata[Fu.f] || !UU.isReady()) return !0;
+       const uU = UU.LJ;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L258)

```diff
-           RU = qU.om();
+           aU = tU.pL();
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L265)

```diff
-         this.Lh = UU, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, oU.onBeforeActiveMeshesEvaluationObservable.add((() => {
+         this.XW = UU, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, uU.onBeforeActiveMeshesEvaluationObservable.add((() => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L275-L278` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L275-L278) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L275-L278)

```diff
-           Lh: qU
-         } = this, RU = null === (oU = qU.iG) || void 0 === oU ? void 0 : oU.visibility;
-         if (!RU || !UU || qU.bT.wm) return !1;
-         if (!(qU.gT.aZU[0] >= oo.e)) return !1;
+           XW: tU
+         } = this, aU = null === (uU = tU.dJ) || void 0 === uU ? void 0 : uU.visibility;
+         if (!aU || !UU || tU.Io.iL) return !1;
+         if (!(tU.fo.VNU[0] >= uu.f)) return !1;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L281)

```diff
-         const VU = qU.RP,
+         const pU = tU.aK,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L284)

```diff
-         return MU[0] = kU.x + VU[0], MU[1] = kU.y + VU[1], MU[2] = kU.z + VU[2], !!RU.eyeClear(MU[0], MU[1], MU[2], UU.minZ, DU, qU.gT) && (this.vis = RU, this.passable.clear(), this.count = 0, !0)
+         return NU[0] = nU.x + pU[0], NU[1] = nU.y + pU[1], NU[2] = nU.z + pU[2], !!aU.eyeClear(NU[0], NU[1], NU[2], UU.minZ, gU, tU.fo) && (this.vis = aU, this.passable.clear(), this.count = 0, !0)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L305-L306` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L305-L306) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L305-L306)

```diff
-           gT: kU
-         } = this.Lh, [MU, ZU] = kU.aZU, nU = null !== yU && yU.update(qU[0], qU[1], qU[2], kU.aT, MU, ZU, this.passable);
+           fo: nU
+         } = this.XW, [NU, dU] = nU.VNU, AU = null !== FU && FU.update(tU[0], tU[1], tU[2], nU.yo, NU, dU, this.passable);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L317)

```diff
-           cU.f.prototype.push.call(UU, qU)
+           YU.g.prototype.push.call(UU, tU)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L322-L327` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L322-L327) · [Before (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L322-L327)

```diff
-     var Do = yU(40350),
-       Vo = yU(40301),
-       ko = yU(43664),
-       Mo = yU(56068),
-       Zo = yU(43668),
-       no = yU(43595);
+     var gu = FU(40775),
+       pu = FU(40729),
+       nu = FU(44063),
+       Nu = FU(56714),
+       du = FU(44068),
+       Au = FU(43979);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L341-L342) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L341-L342)

```diff
-       if (!oU || !0 !== oU[fU.q]) return;
-       const yU = oU[fU.t],
+       if (!uU || !0 !== uU[DU.p]) return;
+       const FU = uU[DU.w],
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L350)

```diff
-       const oU = UU.ZY;
+       const uU = UU.LJ;
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L352)

```diff
-         const UU = oU[yU].om();
+         const UU = uU[FU].pL();
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L356)

```diff
-         const UU = oU[yU].om();
+         const UU = uU[FU].pL();
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L366)

```diff
-       if ("function" !== typeof yU) throw new Error(`terrainDrawState: Babylon has no ${oU} to hook`);
+       if ("function" !== typeof FU) throw new Error(`terrainDrawState: Babylon has no ${uU} to hook`);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L371)

```diff
-       const DU = yU.gT.aT,
+       const gU = FU.fo.yo,
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L375)

```diff
-         ZU = new Do.e(DU, UU.Ep());
+         dU = new gu.e(gU, UU.uL());
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L377)

```diff
-         if (Ko.has(UU) || (Ko.add(UU), UU.onContextLostObservable.add(po), UU.Xp.add(po)), wo) return;
+         if (qu.has(UU) || (qu.add(UU), UU.onContextLostObservable.add(xu), UU.UL.add(xu)), bu) return;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L392-L393` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L392-L393) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L392-L393)

```diff
-         const RU = Fo(Zo.d.prototype, "resetDrawCache");
-         Zo.d.prototype.resetDrawCache = function(UU, oU) {
+         const aU = Cu(du.e.prototype, "resetDrawCache");
+         du.e.prototype.resetDrawCache = function(UU, uU) {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L396)

```diff
-         const DU = ko.d.prototype,
+         const gU = nu.c.prototype,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L407)

```diff
-       }(UU.Ep());
+       }(UU.uL());
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L422-L423` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L422-L423) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L422-L423)

```diff
-             yU = UU.HZU[0],
-             qU = UU.HZU[1];
+             FU = UU.gdU[0],
+             tU = UU.gdU[1];
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L439)

```diff
-             DU = MU.OT(UU.activeCamera),
+             gU = NU.co(UU.activeCamera),
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L442)

```diff
-             const oU = UU.Ep().currentRenderPassId;
+             const uU = UU.uL().currentRenderPassId;
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L459) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L459)

```diff
-             if (!Uo.e.IsInFrustum(oU.HZU, qU)) continue;
+             if (!Uu.b.IsInFrustum(uU.gdU, tU)) continue;
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L469)

```diff
-                 if (VU && qU[oU] === ZU) PU && 1 === RU[oU] && qo(hU) && 0, MU.see(hU, 1 === RU[oU] ? TU : -1);
+                 if (pU && tU[uU] === dU) KU && 1 === aU[uU] && tu(WU) && 0, NU.see(WU, 1 === aU[uU] ? oU : -1);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L472)

```diff
-                   const UU = !0 === hU.metadata[Vo.l];
+                   const UU = !0 === WU.metadata[pu.f];
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L476)

```diff
-                 } else DU ? eU(hU, TU, !0 === hU.metadata[Vo.l]) : cU.f.prototype.push.call(yU, hU)
+                 } else gU ? vU(WU, oU, !0 === WU.metadata[pu.f]) : YU.g.prototype.push.call(FU, WU)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L483)

```diff
-         const DU = oU.AZU;
+         const gU = uU.adU;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L486)

```diff
-           oU.isEnabled() && cU.f.prototype.push.call(qU, oU)
+           uU.isEnabled() && YU.g.prototype.push.call(tU, uU)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L490-L491` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L490-L491) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L490-L491)

```diff
-         bZU: () => MU.culled,
-         vVU: (UU, oU) => {
+         pdU: () => NU.culled,
+         npU: (UU, uU) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L495)

```diff
-             ZU = `${RU}|${kU}|${MU}`;
+             dU = `${aU}|${nU}|${NU}`;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L499-L501` → after: `L499-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L499-L501) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L499-L501)

```diff
-             yU.xRU([RU * DU - 1, kU * DU - 1, MU * DU - 1], null, UU), nU = Object.assign(qU(UU, DU + 2), {
-               xZU: ZU,
-               NZU: 0,
+             FU.naU([aU * gU - 1, nU * gU - 1, NU * gU - 1], null, UU), AU = Object.assign(tU(UU, gU + 2), {
+               ndU: dU,
+               NdU: 0,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L505)

```diff
-             }), FU(nU), PU[nU._noaSlot] = (0, iU.g)(RU, kU, MU), pU[3 * nU._noaSlot] = RU, pU[3 * nU._noaSlot + 1] = kU, pU[3 * nU._noaSlot + 2] = MU, VU.set(ZU, nU)
+             }), CU(AU), KU[AU._noaSlot] = (0, VU.k)(aU, nU, NU), xU[3 * AU._noaSlot] = aU, xU[3 * AU._noaSlot + 1] = nU, xU[3 * AU._noaSlot + 2] = NU, pU.set(dU, AU)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L507)

```diff
-           nU.NZU++, UU.metadata[fU.x] = nU
+           AU.NdU++, UU.metadata[DU.x] = AU
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L509)

```diff
-         B3: UU => {
+         VY: UU => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L511) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L511)

```diff
-           oU && (oU.NZU--, oU.NZU <= 0 && (VU.delete(oU.xZU), CU.push(oU._noaSlot)), UU.metadata[fU.x] = null)
+           uU && (uU.NdU--, uU.NdU <= 0 && (pU.delete(uU.ndU), eU.push(uU._noaSlot)), UU.metadata[DU.x] = null)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L513) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L513)

```diff
-         QZU: (UU, oU) => {
+         tdU: (UU, uU) => {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L529)

```diff
-         wqU: UU => {
+         fFU: UU => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L531-L532` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L531-L532) · [Before (L531-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L531-L532)

```diff
-             oU.rZU.zZU(UU), oU.sZU.zZU(UU);
-             for (const yU of oU.HZU) yU.zZU(UU);
+             uU.YNU.ddU(UU), uU.wNU.ddU(UU);
+             for (const FU of uU.gdU) FU.ddU(UU);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L554)

```diff
-         if (!(UU * (UU >= 0 ? VU : qU) + oU * (oU >= 0 ? kU : RU) + nU * (nU >= 0 ? MU : DU) + yU[ZU + 3] >= 0)) return !1
+         if (!(UU * (UU >= 0 ? pU : tU) + uU * (uU >= 0 ? nU : aU) + AU * (AU >= 0 ? NU : gU) + FU[dU + 3] >= 0)) return !1
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L558)

```diff
-     var ao = yU(40667);
+     var Gu = FU(41092);
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L561-L564` → after: `L561-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L561-L564) · [Before (L561-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L561-L564)

```diff
-         var yU = UU.kC;
-         yU.KVU(new WU.b(yU));
-         var qU = new XU.d(MU);
-         yU.tZU = qU, qU.blocks = [];
+         var FU = UU.de;
+         FU.XgU(new wU.c(FU));
+         var tU = new HU.b(NU);
+         FU.odU = tU, tU.blocks = [];
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L567-L569` → after: `L567-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L567-L569) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L567-L569)

```diff
-         this.textPlanes = kU, this.bZU = () => RU.bZU(), this.wqU = UU => {
-           nU(qU, UU), RU.wqU(UU)
-         }, this.vVU = (oU, yU, VU) => {
+         this.textPlanes = nU, this.pdU = () => aU.pdU(), this.fFU = UU => {
+           AU(tU, UU), aU.fFU(UU)
+         }, this.npU = (uU, FU, pU) => {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L571)

```diff
-           if (!oU.metadata[fU.t] && !oU.metadata[fU.n]) {
+           if (!uU.metadata[DU.w] && !uU.metadata[DU.m]) {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L573-L574` → after: `L573-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L573-L574) · [Before (L573-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L573-L574)

```diff
-               var MU = qU.AZU;
-               if (oU.metadata[fU.B] && !oU.parent) {
+               var NU = tU.adU;
+               if (uU.metadata[DU.C] && !uU.parent) {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L576-L577` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L576-L577) · [Before (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L576-L577)

```diff
-                 var nU = oU.n_().LZU;
-                 oU.metadata[fU.E] = nU.center.length() + nU.radius, oU.Wp = !0
+                 var AU = uU.nD().KdU;
+                 uU.metadata[DU.G] = AU.center.length() + AU.radius, uU.FL = !0
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L579)

```diff
-               return MU.push(oU), oU.metadata[fU.i] = MU, void(oU.metadata[fU.n] = !0)
+               return NU.push(uU), uU.metadata[DU.j] = NU, void(uU.metadata[DU.m] = !0)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L589) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L589)

```diff
-               UU.Lh.xRU(wU, null, KU), CU = TU(KU, ZU), qU.blocks.push(CU), DU[mU] = CU, CU.xZU = mU
+               UU.XW.naU(bU, null, qU), eU = oU(qU, dU), tU.blocks.push(eU), gU[LU] = eU, eU.ndU = LU
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L591)

```diff
-             RU.vVU(oU, VU), RU.QZU(CU, oU), CU.NZU = (CU.NZU || 0) + 1, oU.metadata[fU.t] = CU, oU.metadata[fU.q] = !0, oU.Wp = !0
+             aU.npU(uU, pU), aU.tdU(eU, uU), eU.NdU = (eU.NdU || 0) + 1, uU.metadata[DU.w] = eU, uU.metadata[DU.p] = !0, uU.FL = !0
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L593)

```diff
-         }, this.B3 = UU => {
+         }, this.VY = UU => {
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L595-L597` → after: `L595-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L595-L597) · [Before (L595-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L595-L597)

```diff
-             UU.metadata[fU.n] && ((0, iU.n)(UU.metadata[fU.i], UU), UU.metadata[fU.n] = !1), UU.metadata[fU.i] === kU && (UU.Wp = !1), UU.metadata[fU.i] = void 0, UU.metadata[fU.E] = void 0;
-             var oU = UU.metadata[fU.t];
-             oU && oU.entries && (UU.metadata[fU.q] && RU.removeEntry(oU, UU), oU.NZU--, oU.NZU <= 0 && (delete DU[oU.xZU], (0, iU.n)(qU.blocks, oU))), RU.B3(UU), UU.metadata[fU.t] = null, UU.metadata[fU.q] = !1
+             UU.metadata[DU.m] && ((0, VU.q)(UU.metadata[DU.j], UU), UU.metadata[DU.m] = !1), UU.metadata[DU.j] === nU && (UU.FL = !1), UU.metadata[DU.j] = void 0, UU.metadata[DU.G] = void 0;
+             var uU = UU.metadata[DU.w];
+             uU && uU.entries && (UU.metadata[DU.p] && aU.removeEntry(uU, UU), uU.NdU--, uU.NdU <= 0 && (delete gU[uU.ndU], (0, VU.q)(tU.blocks, uU))), aU.VY(UU), UU.metadata[DU.w] = null, UU.metadata[DU.p] = !1
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L599)

```diff
-         }, this.fyU = function(UU) {
+         }, this.GFU = function(UU) {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L601-L604` → after: `L601-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L601-L604) · [Before (L601-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L601-L604)

```diff
-           if (UU.metadata[fU.t]) {
-             if (UU.metadata[fU.q] === oU) return;
-             var yU = UU.metadata[fU.t];
-             yU && yU.entries && (oU ? RU.QZU(yU, UU) : RU.removeEntry(yU, UU)), UU.metadata[fU.q] = oU
+           if (UU.metadata[DU.w]) {
+             if (UU.metadata[DU.p] === uU) return;
+             var FU = UU.metadata[DU.w];
+             FU && FU.entries && (uU ? aU.tdU(FU, UU) : aU.removeEntry(FU, UU)), UU.metadata[DU.p] = uU
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L606-L608` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L606-L608) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L606-L608)

```diff
-             if (UU.metadata[fU.n] === oU) return;
-             var DU = UU.metadata[fU.i] || qU.AZU;
-             oU ? DU.push(UU) : (0, iU.n)(DU, UU), UU.metadata[fU.n] = oU
+             if (UU.metadata[DU.m] === uU) return;
+             var gU = UU.metadata[DU.j] || tU.adU;
+             uU ? gU.push(UU) : (0, VU.q)(gU, UU), UU.metadata[DU.m] = uU
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L612)

```diff
-           ZU = oU * UU.Lh.gT.aT,
+           dU = uU * UU.XW.fo.yo,
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L615)

```diff
-               UU.rZU.zZU(oU), UU.sZU.zZU(oU), UU.HZU.forEach((UU => UU.zZU(oU))), UU.blocks && nU(UU, oU)
+               UU.YNU.ddU(uU), UU.wNU.ddU(uU), UU.gdU.forEach((UU => UU.ddU(uU))), UU.blocks && AU(UU, uU)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L619-L620` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L619-L620) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L619-L620)

```diff
-             var yU = new VU.cp(UU[0], UU[1], UU[2]),
-               qU = new VU.cp(UU[0] + oU, UU[1] + oU, UU[2] + oU);
+             var FU = new pU.tL(UU[0], UU[1], UU[2]),
+               tU = new pU.tL(UU[0] + uU, UU[1] + uU, UU[2] + uU);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L623)

```diff
-         RU = eo(yU, qU, UU.Lh, TU, ((UU, oU) => {
+         aU = vu(FU, tU, UU.XW, oU, ((UU, uU) => {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L626` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L626) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L626)

```diff
-             qU.isEnabled(!1) && ((0, ao.d)(qU, oU) && cU.f.prototype.push.call(UU, qU))
+             tU.isEnabled(!1) && ((0, Gu.b)(tU, uU) && YU.g.prototype.push.call(UU, tU))
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L636)

```diff
-         NoU: qU,
+         nuU: tU,
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L640-L641)

```diff
-       } = UU.model.xoU, kU = UU.XZU;
-       kU.position.KqU(oU[0], oU[1], oU[2]), kU.rotation.KqU(yU[0], yU[1], yU[2]);
+       } = UU.model.puU, nU = UU.idU;
+       nU.position.lFU(uU[0], uU[1], uU[2]), nU.rotation.lFU(FU[0], FU[1], FU[2]);
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L643)

```diff
-       MU.position.KqU(qU[0], qU[1], qU[2]), MU.fov = RU, MU.minZ = DU, MU.maxZ = VU
+       NU.position.lFU(tU[0], tU[1], tU[2]), NU.fov = aU, NU.minZ = gU, NU.maxZ = pU
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L647)

```diff
-       const oU = UU.Ep(),
+       const uU = UU.uL(),
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L650)

```diff
-       if (!qU || yU.Om < 2 || oU.tVU || qU.getParameter(qU.DEPTH_BITS) < 24) return !1;
+       if (!tU || FU.zL < 2 || uU.NpU || tU.getParameter(tU.DEPTH_BITS) < 24) return !1;
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L654)

```diff
-         kU = BU.b.prototype.render;
+         nU = RU.e.prototype.render;
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L663)

```diff
-         UU ? kU.call(this, UU, yU, RU, VU, MU, ZU, TU, hU, PU) : (oU.setAlphaMode(nU.d.ALPHA_DISABLE), kU.call(this, null, !1, !1, VU, MU, ZU, TU, !1), DU._empty || (qU.depthRange(1, 1), kU.call(DU, null, yU, RU, VU, MU, ZU, TU, hU, PU), qU.depthRange(0, 1)), kU.call(this, null,  … [truncated]
+         UU ? nU.call(this, UU, FU, aU, pU, NU, dU, oU, WU, KU) : (uU.setAlphaMode(AU.e.ALPHA_DISABLE), nU.call(this, null, !1, !1, pU, NU, dU, oU, !1), gU._empty || (tU.depthRange(1, 1), nU.call(gU, null, FU, aU, pU, NU, dU, oU, WU, KU), tU.depthRange(0, 1)), nU.call(this, null,  … [truncated]
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L668-L669` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L668-L669) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L668-L669)

```diff
-       return [oU, uU.f].map(((oU, yU) => {
-         const qU = new RU.d("light", VU.cp.FromArray(oU), UU);
+       return [uU, TU.h].map(((uU, FU) => {
+         const tU = new aU.c("light", pU.tL.FromArray(uU), UU);
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L682)

```diff
-         this.heldTexture = UU, this.particleTexture = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.mirror) && void 0 !== oU ? oU : null
+         this.heldTexture = UU, this.particleTexture = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.mirror) && void 0 !== uU ? uU : null
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L691)

```diff
-         UU && (this.particleTexture = null, (0, ZU.y)(this.heldTexture), this.heldTexture = null), super.dispose(UU, oU, yU)
+         UU && (this.particleTexture = null, (0, dU.G)(this.heldTexture), this.heldTexture = null), super.dispose(UU, uU, FU)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L696)

```diff
-       return oU && !oU.failed ? oU.q_(yU, qU) : new Qo(yU, qU, UU)
+       return uU && !uU.failed ? uU.lV(FU, tU) : new cu(FU, tU, UU)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L702-L704` → after: `L702-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L702-L704) · [Before (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L702-L704)

```diff
-       let RU = null !== (qU = Ho.get(UU)) && void 0 !== qU ? qU : null;
-       return !RU && UU.Ep().Om >= 2 && (RU = new xU(UU, (oU => {
-         console.error(`Particle programs failed in scene ${UU.uid}: ${oU}`)
+       let aU = null !== (tU = Ju.get(UU)) && void 0 !== tU ? tU : null;
+       return !aU && UU.uL().zL >= 2 && (aU = new jU(UU, (uU => {
+         console.error(`Particle programs failed in scene ${UU.uid}: ${uU}`)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L707)

```diff
-     const xo = qU.c.Zero();
+     const Zu = tU.d.Zero();
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L709-L710` → after: `L709-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L709-L710) · [Before (L709-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L709-L710)

```diff
-       dDU: function(UU, oU) {
-         return new zU(UU, oU.OE, {
+       egU: function(UU, uU) {
+         return new rU(UU, uU.Qm, {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L717` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L717) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L717)

```diff
-       cZU: function(UU, oU) {
+       PdU: function(UU, uU) {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L720-L723` → after: `L720-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L720-L723) · [Before (L720-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L720-L723)

```diff
-           UU.kC = qU, qU.detachControl(), qU.autoClear = !1, jU.c.MIN_RENDERINGGROUPS = -1;
-           for (let DU = jU.c.MIN_RENDERINGGROUPS; DU <= 1; DU++) qU.setRenderingOrder(DU, BU.b.PainterSortCompare, BU.b.PainterSortCompare, BU.b.PainterSortCompare);
-           qU.setRenderingAutoClearDepthStencil(0, !1), IU.c.Enabled = !1, UU.SZU = new Oo(UU, Math.round(oU.dZU)), UU.XZU = new LU.d("camHolder", qU), UU.camera = new gU.c("camera", new VU.cp(0, 0, 0), qU), UU.camera.parent = UU.XZU, Jo(UU), (0, uU.i)(UU, ((UU, oU, yU) => (0, dU. … [truncated]
-           const RU = yU(qU, oU.WZU);
+           UU.de = tU, tU.detachControl(), tU.autoClear = !1, fU.c.MIN_RENDERINGGROUPS = -1;
+           for (let gU = fU.c.MIN_RENDERINGGROUPS; gU <= 1; gU++) tU.setRenderingOrder(gU, RU.e.PainterSortCompare, RU.e.PainterSortCompare, RU.e.PainterSortCompare);
+           tU.setRenderingAutoClearDepthStencil(0, !1), XU.d.Enabled = !1, UU.qdU = new Pu(UU, Math.round(uU.CdU)), UU.idU = new MU.c("camHolder", tU), UU.camera = new BU.b("camera", new pU.tL(0, 0, 0), tU), UU.camera.parent = UU.idU, hu(UU), (0, TU.j)(UU, ((UU, uU, FU) => (0, OU. … [truncated]
+           const aU = FU(tU, uU.GdU);
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L727) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L727)

```diff
-         }(UU, oU, Yo), Go(UU.kC)
+         }(UU, uU, yu), Eu(UU.de)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L729) · [Before (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L729)

```diff
-       uZU: Jo,
+       vdU: hu,
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L731)

```diff
-         const RU = UU.kC;
+         const aU = UU.de;
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L734-L735` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L734-L735) · [Before (L734-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L734-L735)

```diff
-       fZU: function(UU, oU, yU) {
-         return UU.engine.Om >= 2 && !UU.UnU && (UU.UnU = new xU(UU.kC, UU.onU)), Ao(UU.kC, UU.UnU, oU, yU)
+       EdU: function(UU, uU, FU) {
+         return UU.engine.zL >= 2 && !UU.ydU && (UU.ydU = new jU(UU.de, UU.cdU)), zu(UU.de, UU.ydU, uU, FU)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L737-L739` → after: `L737-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L737-L739) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L737-L739)

```diff
-       qnU: function(UU, oU) {
-         UU.kC.TY.forEach((yU => {
-           if (yU instanceof HU) return void yU.wqU(oU, UU.Lh.RP);
+       SdU: function(UU, uU) {
+         UU.de.bJ.forEach((FU => {
+           if (FU instanceof SU) return void FU.fFU(uU, UU.XW.aK);
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L745` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L745) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L745)

```diff
-             qU.worldOffset.x = -UU.Lh.RP[0], qU.worldOffset.y = -UU.Lh.RP[1], qU.worldOffset.z = -UU.Lh.RP[2]
+             tU.worldOffset.x = -UU.XW.aK[0], tU.worldOffset.y = -UU.XW.aK[1], tU.worldOffset.z = -UU.XW.aK[2]
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L750-L751)

```diff
-         const qU = new kU.b(oU, UU.kC, null, void 0, void 0, !1);
-         return (0, dU.e)(oU, yU, UU.kC, qU), qU
+         const tU = new nU.b(uU, UU.de, null, void 0, void 0, !1);
+         return (0, OU.f)(uU, FU, UU.de, tU), tU
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L753-L755` → after: `L753-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L753-L755) · [Before (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L753-L755)

```diff
-       MC: mo,
-       ynU: function(UU, oU) {
-         return xo.origin.Av(oU.origin), xo.direction.Av(oU.direction), xo.length = oU.length, xo.epsilon = oU.epsilon, xo.ynU(UU, !1, void 0, !1, void 0, !0).pickedPoint
+       Ae: Lu,
+       JdU: function(UU, uU) {
+         return Zu.origin.XM(uU.origin), Zu.direction.XM(uU.direction), Zu.length = uU.length, Zu.epsilon = uU.epsilon, Zu.JdU(UU, !1, void 0, !1, void 0, !0).pickedPoint
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6...build/preprod.bloxd.io/gn1nl.b9ab5dee#diff-a2ab3ef386767c12560bac6e92dd1ca588a3d239a08fef5cbfdf0d6adc598eb3) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gn1nl.b9ab5dee/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/543b4c2a20df5b4cd2b9116184c2d2ef036d58e6/bundles/preprod.bloxd.io/chunks/js/babylon-backend.js#L759)

```diff
-   44490: (UU, oU, yU) => {
+   44891: (UU, uU, FU) => {
```
