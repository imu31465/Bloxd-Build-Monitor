# Changed — Bundle Modifications Report (Part 017 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `17 / 87` (**317** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 20. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L114-L117` → after: `L1024-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1024-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1024-L1031) · [Before (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L114-L117)

```diff
-       return {
-         ...kU.store,
-         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
-       }
+       let {
+         sounds: FU
+       } = UU;
+       const tU = null === (uU = (0, uu.i)("currencyAmounts")) || void 0 === uU ? void 0 : uU[tu];
+       return !tU || tU.hidden ? null : (0, iU.jsx)(Au, {
+         gold: tU.amount,
+         sounds: FU
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L119-L135` → after: `L1033-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1033-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1033-L1070) · [Before (L119-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L119-L135)

```diff
-     const DU = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       VU = {
-         ...DU,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       kU = {
-         player: DU,
-         store: VU,
-         showcase: {
-           ...VU,
- ... (1 more removed lines; see GitHub link above)
+ 
+     function Au(UU) {
+       let {
+         gold: uU,
+         sounds: FU
+       } = UU;
+       const tU = (0, bU.b)(),
+         [gU, pU] = (0, aU.useState)([]),
+         nU = (0, aU.useRef)(null),
+         NU = (0, aU.useRef)(null),
+         dU = (0, aU.useRef)(null),
+         oU = (0, aU.useRef)(null),
+         WU = (0, aU.useRef)(uU);
+       (0, aU.useLayoutEffect)((() => {
+         const UU = uU - WU.current;
+         if (WU.current = uU, !(UU <= 0) && (FU.onGain(), !tU && !(0, AU.e)())) {
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L137` → after: `L1072-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1072-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1072-L1123) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L137)

```diff
-       };
+       }), [uU]), (0, aU.useEffect)((() => () => {
+         var UU;
+         null === (UU = dU.current) || void 0 === UU || UU.cancel()
+       }), []), (0, aU.useLayoutEffect)((() => () => {
+         Fu.e.setInFlight(tu, 0)
+       }), []);
+       const KU = (0, aU.useCallback)(((UU, uU) => {
+           oU.current = uU, FU.onCoinLanded(UU.step, UU.steps), pU((uU => uU.filter((uU => {
+             let {
+               id: FU
+             } = uU;
+             return FU !== UU.id
+           }))))
+         }), [FU]),
+         xU = gU.length,
+         LU = (0, aU.useRef)(xU);
+ ... (36 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L139-L142` → after: `L1125-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1125-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1125-L1199) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L139-L142)

```diff
-     function MU(UU, oU) {
-       UU instanceof Promise ? UU.then(oU).catch((UU => {
-         console.error("Couldn't open the preview", UU)
-       })) : oU(UU)
+     function ou(UU) {
+       let {
+         coin: uU,
+         target: FU,
+         onLanded: tU
+       } = UU;
+       const gU = (0, aU.useRef)(null),
+         [pU] = (0, aU.useState)((() => Fu.e.getLanding(tu))),
+         [nU, NU] = (0, aU.useState)(null !== pU);
+       return (0, aU.useEffect)((() => {
+         const UU = (null !== pU && void 0 !== pU ? pU : FU.current).getBoundingClientRect(),
+           {
+             burst: aU
+           } = uU,
+           nU = window.innerWidth / 2,
+           dU = window.innerHeight / 2,
+ ... (59 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L146-L148` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1204-L1206) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L146-L148)

```diff
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
-           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
-         }))
+         this.onTimedOut = UU, this.timer = null, this.onTimeout = () => {
+           this.timer = null, this.onTimedOut()
+         }
```

#### 25. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L150-L152` → after: `L1208-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1208-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1208-L1210) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L150-L152)

```diff
-       show(UU) {
-         var oU;
-         this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
+       start() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wu.d;
+         this.timer ??= setTimeout(this.onTimeout, UU)
```

#### 26. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L154-L159` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1212-L1213) · [Before (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L154-L159)

```diff
-       resize(UU, oU) {
-         var yU;
-         this.size = {
-           width: UU,
-           height: oU
-         }, null === (yU = this.opened) || void 0 === yU || yU.resize(UU, oU)
+       restart() {
+         this.stop(), this.start()
```

#### 27. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L161-L163` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1215-L1216) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L161-L163)

```diff
-       close() {
-         var UU;
-         this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
+       stop() {
+         null !== this.timer && (clearTimeout(this.timer), this.timer = null)
```

#### 28. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L167-L170` → after: `L1220-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1220-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1220-L1225) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L167-L170)

```diff
-       constructor(UU) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), MU(UU, (UU => {
-           this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
-         }))
+       constructor(UU, uU) {
+         this.send = UU, this.onAnswersTimedOut = uU, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           const UU = performance.now();
+           for (; this.unanswered.length > 0 && UU - this.unanswered[0].sentAtMs >= Wu.d;) this.unanswered.shift();
+           this.waitForOldest(), this.onAnswersTimedOut()
+         }, this.answerTimer = new Ku(this.onAnswerTimeout)
```

#### 29. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L172-L173` → after: `L1227-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1227-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1227-L1233) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L172-L173)

```diff
-       get dev() {
-         return this.opened.dev
+       getPending() {
+         return this.unanswered.map((UU => {
+           let {
+             request: uU
+           } = UU;
+           return uU
+         }))
```

#### 30. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L175-L177` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1235-L1236) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L175-L177)

```diff
-       isReady() {
-         var UU, oU;
-         return null !== (UU = null === (oU = this.opened) || void 0 === oU ? void 0 : oU.isReady()) && void 0 !== UU && UU
+       zo() {
+         return 0 === this.unanswered.length
```

#### 31. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L179-L181` → after: `L1238-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1238-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1238-L1244) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L179-L181)

```diff
-       setCosmetic(UU, oU) {
-         var yU;
-         null === (yU = this.opened) || void 0 === yU || yU.setCosmetic(UU, oU)
+       push(UU) {
+         const uU = this.nextId++;
+         this.unanswered.push({
+           request: UU,
+           id: uU,
+           sentAtMs: performance.now()
+         }), this.answerTimer.start(), this.send(UU, uU)
```

#### 32. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L183-L185` → after: `L1246-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1246-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1246-L1252) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L183-L185)

```diff
-       setNametag(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.setNametag(UU)
+       takeAnswer(UU) {
+         const uU = this.unanswered.findIndex((uU => uU.id === UU));
+         if (-1 === uU) return null;
+         const {
+           request: FU
+         } = this.unanswered[uU];
+         return this.unanswered.splice(0, uU + 1), this.waitForOldest(), FU
```

#### 33. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L187-L189` → after: `L1254-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1254-L1255) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L187-L189)

```diff
-       playEmote(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.playEmote(UU)
+       clear() {
+         this.unanswered = [], this.answerTimer.stop()
```

#### 34. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L191-L193` → after: `L1257-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1257-L1258) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L191-L193)

```diff
-       setOrbit(UU) {
-         var oU;
-         null === (oU = this.opened) || void 0 === oU || oU.setOrbit(UU)
+       waitForOldest() {
+         this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Wu.d - performance.now()))
```

#### 35. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L195-L197` → after: `L1260-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1260-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1260-L1265) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L195-L197)

```diff
-       resetCamera() {
-         var UU;
-         null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
+     }
+     class Lu {
+       constructor(UU, uU, FU) {
+         this.confirmed = UU, this.send = uU, this.onAnswersTimedOut = FU, this.sent = void 0, this.ld = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           this.sendHeld() || this.onAnswersTimedOut()
+         }, this.answerTimer = new Ku(this.onAnswerTimeout)
```

#### 36. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L199-L201` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1267-L1268) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L199-L201)

```diff
-       async untilDrawn(UU) {
-         var oU;
-         await this.ready, await (null === (oU = this.opened) || void 0 === oU ? void 0 : oU.untilDrawn(UU))
+       confirm(UU) {
+         this.confirmed = UU
```

#### 37. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L203-L205` → after: `L1270-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1270-L1272) · [Before (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L203-L205)

```diff
-       resize() {
-         for (var UU, oU = arguments.length, yU = new Array(oU), qU = 0; qU < oU; qU++) yU[qU] = arguments[qU];
-         this.size = yU, null === (UU = this.opened) || void 0 === UU || UU.resize(...yU)
+       getLastPending() {
+         var UU, uU;
+         return null !== (UU = this.ld) && void 0 !== UU ? UU : null === (uU = this.sent) || void 0 === uU ? void 0 : uU.hK
```

#### 38. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L207` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1274) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L207)

```diff
-       close() {
+       getLatest() {
```

#### 39. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L209-L214` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1276) · [Before (L209-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L209-L214)

```diff
-         this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
-       }
-     }
-     const TU = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
+         return null !== (UU = this.getLastPending()) && void 0 !== UU ? UU : this.confirmed
```

#### 40. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L216-L217` → after: `L1278-L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1278-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1278-L1279) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L216-L217)

```diff
-       setHost(UU) {
-         this.host = UU
+       zo() {
+         return void 0 === this.sent
```

#### 41. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L219-L220` → after: `L1281-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1281-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1281-L1282) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L219-L220)

```diff
-       setDefaultHost(UU) {
-         this.makeDefault = UU
+       push(UU) {
+         void 0 === this.sent ? this.sendPick(UU) : this.ld = UU
```

#### 42. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L222-L233` → after: `L1284-L1286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1284-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1284-L1286) · [Before (L222-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L222-L233)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
-       }
-       openMob(UU) {
-         return new ZU(this.current().openMob(UU))
-       }
-       openPet(UU) {
-         return new ZU(this.current().openPet(UU))
+       takeAnswer(UU, uU) {
+         var FU;
+         this.confirmed = uU, UU === (null === (FU = this.sent) || void 0 === FU ? void 0 : FU.id) && (this.answerTimer.stop(), this.sendHeld())
```

#### 43. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L235-L236` → after: `L1288-L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1288-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1288-L1289) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L235-L236)

```diff
-       openMobLineup(UU) {
-         return new ZU(this.current().openMobLineup(UU))
+       clear() {
+         this.sent = void 0, this.ld = void 0, this.answerTimer.stop()
```

#### 44. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L238-L239` → after: `L1291-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1291-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1291-L1295) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L238-L239)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       sendPick(UU) {
+         this.sent = {
+           hK: UU,
+           id: this.nextId++
+         }, this.answerTimer.restart(), this.send(UU, this.sent.id)
```

#### 45. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L241-L242` → after: `L1297-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1297-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1297-L1299) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L241-L242)

```diff
-       openCharacter(UU, oU) {
-         return new nU(this.current().openCharacter(UU, oU))
+       sendHeld() {
+         const UU = this.ld;
+         return this.sent = void 0, this.ld = void 0, void 0 !== UU && UU !== this.confirmed && (this.sendPick(UU), !0)
```

#### 46. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L254-L255` → after: `L1303-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1303-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1303-L1308) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L254-L255)

```diff
-       constructor(UU) {
-         this.load = UU, this.loaded = null, this.loading = null
+       constructor(UU, uU, FU) {
+         this.closed = UU, this.ao = uU, this.menu = FU, this.view = void 0, this.dismiss = () => {
+           this.closePanel() && this.menu.dismiss()
+         }, this.onMenuClosed = () => {
+           this.closePanel()
+         }, this.view = UU
```

#### 47. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L257-L260` → after: `L1310-L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1310-L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1310-L1311) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L257-L260)

```diff
-       run(UU) {
-         return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
-           throw this.loading = null, UU
-         })), this.loading.then(UU))
+       getView() {
+         return this.view
```

#### 48. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L262-L265` → after: `L1313-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1313-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1313-L1314) · [Before (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L262-L265)

```diff
-     }
-     class DU {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), … [truncated]
+       show(UU) {
+         this.set(UU), this.menu.open(this)
```

#### 49. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L267-L268` → after: `L1316-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1316-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1316-L1320) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L267-L268)

```diff
-       openMob(UU) {
-         return this.mobScene.run((oU => oU.openMobPreview(UU)))
+       close() {
+         this.closePanel() && this.menu.close()
+       }
+       set(UU) {
+         this.view = UU, this.ao(UU)
```

#### 50. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L270-L271` → after: `L1322-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1322-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1322-L1355) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L270-L271)

```diff
-       openPet(UU) {
-         return this.mobScene.run((oU => oU.openPetPreview(UU)))
+       closePanel() {
+         return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
+       }
+     }
+     const bu = "greenvilleDepotView",
+       qu = {
+         open: !1,
+         explosives: [],
+         picked: 0,
+         selected: 0,
+         level: 1,
+         line: "demolitionDepotIntro"
+       };
+     class Cu extends eu {
+       constructor(UU, uU, FU) {
+         super(qu, UU, uU), this.picks = void 0, this.select = UU => {
+ ... (18 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L273-L274` → after: `L1357-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1357-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1357-L1374) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L273-L274)

```diff
-       openMobLineup(UU) {
-         return this.mobScene.run((oU => oU.openMobLineupPreview(UU)))
+       ro(UU) {
+         if ("openDepot" === UU[0]) {
+           const uU = UU[4];
+           null !== uU && this.picks.takeAnswer(uU, UU[2]);
+           const FU = this.getView();
+           if (null !== uU && !FU.open) return;
+           this.picks.confirm(UU[2]);
+           const tU = this.picks.getLatest(),
+             aU = !FU.open;
+           this.show({
+             open: !0,
+             explosives: UU[1],
+             picked: tU,
+             selected: aU ? tU : FU.selected,
+             level: UU[3],
+             line: aU ? "demolitionDepotIntro" : FU.line
+ ... (2 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L276-L277` → after: `L1376-L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1376-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1376-L1377) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L276-L277)

```diff
-       openCharacter(UU, oU) {
-         return this.characterScene.run((yU => yU.openCharacterPreview(UU, oU)))
+       dropPresses() {
+         this.picks.clear()
```

#### 53. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L280-L292` → after: `L1380-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1380-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1380-L1385) · [Before (L280-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L280-L292)

```diff
-     qU.e.setDefaultHost((() => new DU))
-   },
-   56206: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       FrontlineMvpLineup: () => TU
-     });
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(36501),
-       kU = yU(55768),
-       MU = yU(55772),
-       ZU = yU(1548);
+     var vu = FU(1712),
+       iu = FU(1796),
+       su = FU(36762),
+       Gu = FU(5294),
+       Pu = FU(2363),
+       hu = FU(6043);
```

#### 54. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L295-L297` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1388) · [Before (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L295-L297)

```diff
-       return VU.f.openMobLineup(UU)
-     }
-     const TU = (0, qU.memo)((function(UU) {
+       var uU;
```

#### 55. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L299` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1390) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L299)

```diff
-         players: oU,
+         item: FU,
```

#### 56. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L302-L326` → after: `L1393-L1911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1393-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1393-L1911) · [Before (L302-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L302-L326)

```diff
-       const RU = (0, qU.useRef)(null),
-         VU = (0, qU.useMemo)((() => oU.map((UU => {
-           let {
-             cosmetics: oU,
-             size: yU,
-             heldGun: qU
-           } = UU;
-           return {
-             cosmetics: oU,
-             size: yU,
-             sG: qU.name,
-             animation: qU.aimed ? kU.c : kU.f
-           }
-         }))), [oU]),
-         TU = function(UU) {
-           const [oU, yU] = (0, qU.useState)([]);
- ... (9 more removed lines; see GitHub link above)
+       return (0, iU.jsx)(Pu.c, {
+         className: tU,
+         text: null !== (uU = (0, su.displayNameOf)((0, Gu.c)(FU))) && void 0 !== uU ? uU : FU
+       })
+     }
+ 
+     function yu(UU) {
+       let {
+         item: uU
+       } = UU;
+       return (0, iU.jsx)(eU.e, {
+         itemName: uU,
+         amount: 0
+       })
+     }
+ 
+ ... (503 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L328-L329` → after: `L1913-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1913-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1913-L1978) · [Before (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L328-L329)

```diff
-             return () => {
-               for (const UU of oU) window.clearTimeout(UU)
+             return void 0 === gU ? UU : [uU, Math.max(0, FU - gU[1]), aU]
+           }))
+         }
+       }(UU, uU.slot) : "track" === uU.action ? {
+         ...UU,
+         tracked: uU.slot
+       } : {
+         ...UU,
+         delivering: [...UU.delivering, uU.slot]
+       }
+     }
+     const wu = "greenvilleLumberMillView",
+       Yu = "greenvilleLumberTrackerView";
+     class Vu extends eu {
+       constructor(UU, uU, FU, tU) {
+         super(Tu, UU, FU), this.publishTracker = uU, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Ou, this.selectTab = UU => {
+ ... (50 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L331-L341` → after: `L1980-L7374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L1980-L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/244.js#L1980-L7374) · [Before (L331-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/244.js#L331-L341)

```diff
-           }), [UU]), oU
-         }(oU),
-         hU = (0, qU.useMemo)((() => ({
-           figures: VU,
-           shown: TU
-         })), [VU, TU]);
-       return (0, MU.c)(RU, nU, hU), (0, ZU.jsx)("div", {
-         className: DU()("MobPreview", yU),
-         ref: RU
-       })
-     }))
+           }(UU, uU))
+         }), this.onAnswersTimedOut)
+       }
+       getTracker() {
+         return this.tracker
+       }
+       ro(UU) {
+         if ("open" === UU[0]) {
+           const FU = UU[5],
+             tU = null === FU ? null : this.commands.takeAnswer(FU),
+             aU = !this.getView().open;
+           if (null !== FU && aU) return;
+           if (aU) this.onReopened(UU);
+           else if (null !== tU) {
+             var uU;
+             this.line = null !== (uU = function(UU, uU, FU) {
+ ... (5379 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/245.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/245.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc)

#### 1. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L2)

```diff
- export const ids = [245];
+ export const ids = [245, 271];
```

#### 2. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L4)

```diff
-   55979: (UU, oU, yU) => {
+   39089: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L6)

```diff
-       MobPreview: () => TU
+       capturePreviewPicture: () => lU,
+       holdPreviewsLow: () => pU.g,
+       openLiveFigure: () => fU,
+       pageRenderBackend: () => rU.z,
+       rasterNametag: () => mU
```

#### 4. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L8-L19` → after: `L12-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L12-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L12-L199) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L8-L19)

```diff
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(55772),
-       kU = yU(36501),
-       MU = yU(55768),
-       ZU = yU(1548);
- 
-     function nU(UU) {
-       return kU.f.openMob(UU)
-     }
-     const TU = (0, qU.memo)((function(UU) {
+     var tU = FU(1487),
+       aU = FU(4089),
+       gU = FU(36805),
+       pU = FU(39097),
+       nU = FU(39100),
+       NU = FU(4445),
+       dU = FU(39105),
+       AU = FU(39114),
+       oU = FU(39200),
+       WU = FU(5475);
+     var KU = FU(5501);
+     var xU = FU(5492);
+     const LU = new(FU(39243).d)(new URL(FU.p + FU.u(43), FU.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L21-L24` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L201-L202) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L21-L24)

```diff
-         mobType: oU,
-         variation: yU = null,
-         animation: RU = MU.g,
-         className: kU
+         canvas: uU,
+         width: FU
```

#### 6. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L26-L36` → after: `L204-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L204-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L204-L454) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L26-L36)

```diff
-       const TU = (0, qU.useRef)(null),
-         hU = (0, qU.useMemo)((() => ({
-           mobType: oU,
-           variation: yU,
-           animation: RU
-         })), [oU, yU, RU]);
-       return (0, VU.c)(TU, nU, hU), (0, ZU.jsx)("div", {
-         className: DU()("MobPreview", kU),
-         ref: TU
-       })
-     }))
+       if (0 === FU || 0 === uU.height) return null;
+       const tU = Math.min(1, cU / uU.height);
+       return {
+         width: Math.max(1, Math.round(FU * tU)),
+         height: Math.max(1, Math.round(uU.height * tU))
+       }
+     }
+ 
+     function QU(UU) {
+       const uU = jU(UU);
+       if (null === uU) return null;
+       const {
+         canvas: FU,
+         x: tU,
+         width: aU
+       } = UU, gU = document.createElement("canvas");
+ ... (235 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L38` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L456) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L38)

```diff
-   55772: (UU, oU, yU) => {
+   36814: (UU, uU, FU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L40` → after: `L458-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L458-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L458-L460) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L40)

```diff
-       c: () => DU
+       e: () => nU,
+       h: () => aU,
+       i: () => oU
```

#### 9. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L42-L128` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L462) · [Before (L42-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L42-L128)

```diff
-     var qU = yU(68),
-       RU = yU(4404);
- 
-     function DU(UU, oU, yU) {
-       const DU = (0, qU.useRef)(null),
-         {
-           width: VU,
-           height: kU
-         } = (0, RU.e)(UU);
-       (0, qU.useEffect)((() => {
-         const yU = oU(UU.current);
-         return DU.current = yU, () => {
-           yU.close(), DU.current = null
-         }
-       }), [UU, oU]), (0, qU.useEffect)((() => {
-         VU <= 0 || kU <= 0 || DU.current.resize(VU, kU)
- ... (71 more removed lines; see GitHub link above)
+     var tU = FU(1906);
```

#### 10. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L134` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L468) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L134)

```diff
-         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
+         yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L264` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L598) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L264)

```diff
-   36501: (UU, oU, yU) => {
+   36805: (UU, uU, FU) => {
```

#### 12. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L266-L268` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L600-L602) · [Before (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L266-L268)

```diff
-       b: () => qU.c,
-       d: () => qU.d,
-       f: () => qU.e
+       c: () => tU.e,
+       g: () => tU.h,
+       i: () => tU.i
```

#### 13. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L270` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L604) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L270)

```diff
-     var qU = yU(36505);
+     var tU = FU(36814);
```

#### 14. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L283` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L617) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L283)

```diff
-         this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), … [truncated]
+         this.sharesCharacter = !0, this.mobScene = new aU((() => Promise.all([FU.e(92), FU.e(292), FU.e(291), FU.e(316), FU.e(123), FU.e(317), FU.e(96), FU.e(93), FU.e(97), FU.e(314), FU.e(94), FU.e(95), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(341), FU.e(288), … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L298` → after: `L632-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L632-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/245.js#L632-L895) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/245.js#L298)

```diff
-     qU.e.setDefaultHost((() => new DU))
+     tU.i.setDefaultHost((() => new gU))
+   },
+   39100: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => tU,
+       f: () => gU
+     });
+     const tU = 4e5,
+       aU = 2;
+ 
+     function gU(UU, uU, FU) {
+       let [gU, pU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, uU], nU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tU, NU = Math.min(Number.isFinite(FU) && FU > 0 ? FU : 1, aU);
+       const dU = Math.max(0, gU, UU) * Math.max(0, pU, uU) * NU * NU;
+       return dU > nU && (NU *= Math.sqrt(nU / dU)), [Math.max(1, Math.floor(Math.max(0, UU) * NU)), Math.max(1, Math.floor(Math.max(0, uU) * NU))]
+     }
+   },
+ ... (248 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 1. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L4)

```diff
-   39223: (UU, oU, yU) => {
+   39642: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L6)

```diff
-       default: () => yo
+       GiftOpening: () => pu
```

#### 3. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L8-L12` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L8-L27) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L8-L12)

```diff
-     var qU = yU(68);
-     const RU = "newPlayerDeal",
-       DU = 36e5,
-       VU = [4, 12, 20, 20, 30];
-     const kU = 12 * DU;
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(1424),
+       nU = FU(22),
+       NU = FU(1833),
+       dU = FU(36805),
+       AU = FU(6043),
+       oU = FU(1796),
+       WU = FU(1712),
+       KU = FU(3826),
+       xU = FU(4220),
+       LU = FU(3763),
+       eU = FU(1342),
+       bU = FU(5121),
+       qU = FU(1548);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L15` → after: `L30-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L30-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L30-L93) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L15)

```diff
-       return UU - kU
+       let {
+         wrap: uU,
+         className: FU,
+         rootRef: tU,
+         bodyRef: aU,
+         lidRef: pU,
+         seamRef: nU
+       } = UU;
+       const NU = CU[uU];
+       return (0, qU.jsxs)("div", {
+         className: gU()("GiftBox", `GiftBoxWrap_${uU}`, FU),
+         ref: tU,
+         children: [(0, qU.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, qU.jsxs)("div", {
+           className: "GiftBoxBody",
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L18-L20` → after: `L99-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L99-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L99-L107) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L18-L20)

```diff
-     function ZU(UU, oU, yU) {
-       const qU = MU(yU);
-       return oU >= qU && oU < yU && (null === UU.lastShownAt || UU.lastShownAt < qU)
+     function PU(UU, uU) {
+       const [FU] = uU.cosmeticPacks;
+       return void 0 !== FU ? (0, GU.k)(FU) : uU.superDays > 0 ? UU("paymentHistory:superRankDays", {
+         count: uU.superDays
+       }) : uU.hyperDays > 0 ? UU("paymentHistory:hyperRankDays", {
+         count: uU.hyperDays
+       }) : UU("paymentHistory:premiumCurrency", {
+         count: uU.premiumCurrency
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L23` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L110-L111) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L23)

```diff
-     function nU(UU, oU) {
+     function hU(UU) {
+       var uU, FU;
```

#### 7. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L25-L31` → after: `L113-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L113-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L113-L124) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L25-L31)

```diff
-         arrival: yU,
-         now: qU,
-         endsAt: RU,
-         playedOnDevice: kU
-       } = oU;
-       return !(qU >= RU || !kU) && (!(!ZU(UU, qU, RU) && 0 !== UU.shownCount && null !== UU.lastShownAt) || "open" === yU && qU - UU.lastShownAt >= (MU = UU.shownCount, VU[Math.min(Math.max(MU, 1), VU.length) - 1] * DU));
-       var MU
+         t: tU
+       } = (0, pU.C)(), aU = sU.p.find((uU => uU.id === UU.message));
+       return {
+         message: void 0 === aU ? null : tU(aU.key, {
+           name: UU.recipientName,
+           level: null !== (uU = UU.senderLevel) && void 0 !== uU ? uU : 1,
+           tier: null !== (FU = UU.tierLabel) && void 0 !== FU ? FU : ""
+         }),
+         level: null === UU.senderLevel || "levelFlex" === (null === aU || void 0 === aU ? void 0 : aU.kind) ? null : tU("giftOpening:gifterLevel", {
+           level: UU.senderLevel
+         })
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L63-L65` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L129-L130) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L63-L65)

```diff
-         shownView: oU,
-         close: yU,
-         shownAt: RU
+         gift: uU,
+         shown: FU
```

#### 9. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L69-L86` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L134-L137) · [Before (L69-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L69-L86)

```diff
-       } = (0, HU.J)(), VU = (0, QU.O)(), {
-         purchaseUnderWay: kU,
-         notice: MU,
-         needsLogin: ZU,
-         buyPack: nU
-       } = (0, vU.c)("popup", (() => {
-         yU(!1)
-       })), TU = null === VU;
-       (0, qU.useEffect)((() => {
-         TU && yU(!1)
-       }), [TU, yU]);
-       const hU = null !== VU && void 0 !== VU ? VU : oU;
-       (0, qU.useLayoutEffect)((() => {
-         RU.current = performance.now()
-       }), [RU]);
-       const PU = UU => {
- ... (2 more removed lines; see GitHub link above)
+       } = (0, pU.C)(), {
+         message: aU,
+         level: nU
+       } = hU(uU);
```

#### 10. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L88` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L139-L141) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L88)

```diff
-         className: "NewPlayerDealPopup",
+         className: gU()("GiftOpeningCard", {
+           GiftOpeningCardShown: FU
+         }),
```

#### 11. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L90-L118` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L143-L150) · [Before (L90-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L90-L118)

```diff
-           className: "NewPlayerDealPopupTitle",
-           children: DU("newPlayerDeal:title")
-         }), (0, tU.jsx)("div", {
-           className: "NewPlayerDealPopupSub",
-           children: DU("newPlayerDeal:samePrice")
-         }), (0, tU.jsx)(NU.e, {
-           className: "NewPlayerDealClockBig",
-           endsAt: hU.endsAt
-         }), (0, tU.jsx)(NU.g, {
-           view: hU,
-           needsLogin: ZU,
-           busy: kU,
-           highlight: null,
-           onBuy: UU => {
-             PU((() => {
-               nU(hU, UU)
- ... (13 more removed lines; see GitHub link above)
+           className: "GiftOpeningItem SmallTextBold",
+           children: PU(tU, uU.items)
+         }), null !== aU && (0, qU.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: aU
+         }), (0, qU.jsxs)("div", {
+           className: "GiftOpeningFrom SmallTextLight",
+           children: [uU.senderName, null !== nU && ` \xb7 ${nU}`]
```

#### 12. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L125-L126` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L157) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L125-L126)

```diff
-         arm: oU,
-         children: yU
+         gift: uU
```

#### 13. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L128-L130` → after: `L159-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L159-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L159-L171) · [Before (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L128-L130)

```diff
-       return (0, qU.useEffect)((() => {
-         (0, QU.H)(!0)
-       }), []), (0, QU.S)(oU, "popup"), yU
+       const {
+         message: FU,
+         level: tU
+       } = hU(uU);
+       return (0, qU.jsxs)(qU.Fragment, {
+         children: [null !== FU && (0, qU.jsx)("div", {
+           className: "GiftOpeningIntroMessage SmallTextLight",
+           children: `"${FU}"`
+         }), null !== tU && (0, qU.jsx)("div", {
+           className: "GiftOpeningIntroLevel SmallTextBold",
+           children: tU
+         })]
+       })
```

#### 14. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L134-L136` → after: `L175-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L175-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L175-L231) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L134-L136)

```diff
-       let oU = null;
-       const yU = {
-         current: 1 / 0
+       let {
+         gift: uU,
+         preview: FU,
+         analyticsValue: tU,
+         onReplay: aU,
+         onClose: gU
+       } = UU;
+       const {
+         t: dU
+       } = (0, pU.C)(), {
+         gameState: AU
+       } = (0, nU.m)(["gameState"]), KU = !FU && uU.items.cosmeticPacks.length > 0 && !(0, nU.e)(AU);
+       return (0, qU.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [FU && (0, qU.jsxs)(oU.f, {
+           className: "GiftOpeningButton",
+ ... (41 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L138-L147` → after: `L233-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L233-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L233-L374) · [Before (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L138-L147)

```diff
-       let qU = () => {};
-       eU.NotificationProvider.showCustomPopup({
-         body: RU => (qU = RU, (0, tU.jsx)(LU, {
-           arm: UU.arm,
-           children: (0, tU.jsx)(gU, {
-             shownView: UU,
-             close: UU => {
-               oU ??= UU, RU()
-             },
-             shownAt: yU
+ 
+     function jU(UU, uU) {
+       return "sting" === UU ? JU[uU] : SU[UU]
+     }
+ 
+     function QU(UU, uU) {
+       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         zU.d.play(jU(UU, uU), ZU[UU]).rate(Math.pow(2, 2 * FU / 12))
+       } catch (tU) {
+         console.warn("[gift-opening] a sound failed to play", tU)
+       }
+     }
+     const rU = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class IU {
+       constructor(UU, uU) {
+ ... (126 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L149-L158` → after: `L376-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L376-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L376-L566) · [Before (L149-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L149-L158)

```diff
-         })),
-         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
-         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
-         dismiss: () => {
-           (0, zU.f)(yU.current, performance.now()) || qU()
-         },
-         unlockPointerKey: "NewPlayerDealPopup"
-       }).getResult().then((yU => {
-         (0, QU.H)(!1), !1 !== oU && "notificationTornDown" !== yU && (0, QU.B)("new_player_deal.close", (0, zU.c)(UU.arm, "popup"))
-       }))
+         })), nU.push({
+           opacity: 1,
+           transform: "translate(-50%, -50%) scale(1.3)"
+         }), this.animate(this.parts.seam, nU, {
+           duration: aU,
+           easing: "linear"
+         });
+         const NU = this.parts.box.querySelector(".GiftBoxCracks");
+         NU && this.animate(NU, [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }], {
+           duration: aU,
+           easing: "steps(3, end)"
+         });
+ ... (175 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L160-L163` → after: `L568-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L568-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L568-L612) · [Before (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L160-L163)

```diff
-     const BU = 2500,
-       jU = 6e4;
-     const SU = 500,
-       dU = 6e4;
+     const kU = {
+       2: 500,
+       3: 1200
+     };
+     const BU = {
+       1: {
+         arriveMs: 450,
+         wobbles: [5, 9],
+         chargeMs: 500,
+         hitStopMs: 80,
+         revealAt: 700,
+         cardAt: 1050,
+         buttonsAt: 2400,
+         burstParticles: 50,
+         flashAlpha: .25,
+         kickPx: 0,
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L166-L172` → after: `L615-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L615-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L615-L634) · [Before (L166-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L166-L172)

```diff
-       const oU = Date.now() + dU;
-       return new Promise((yU => {
-         const qU = () => {
-           UU() ? (0, OU.d)() || eU.NotificationProvider.hasPopup() || (0, aU.k)() || (0, QU.q)() || null !== PU.e.get("openEverythingMenuName") ? Date.now() > oU ? yU(!1) : setTimeout(qU, SU) : yU(!0) : yU(!1)
-         };
-         qU()
-       }))
+       const uU = BU[UU];
+       return {
+         ...uU,
+         burstAt: uU.chargeMs + uU.hitStopMs
+       }
+     }
+     const XU = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function RU(UU, uU, FU) {
+       const tU = document.createElement("canvas"),
+         aU = Math.ceil(UU * uU);
+       tU.width = aU, tU.height = aU;
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L179-L180` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L638-L640) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L179-L180)

```diff
-       var yU;
-       return (null === (yU = WU) || void 0 === yU ? void 0 : yU.accountId) === oU && WU.shownCount === UU.shownCount
+       return RU(16, uU, ((uU, FU) => {
+         uU.fillStyle = UU, uU.fillRect(.3 * FU, 0, .4 * FU, FU)
+       }))
```

#### 20. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L184` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L644-L646) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L184)

```diff
-       return !!cU(oU, yU) && (WU = null, (0, QU.w)(yU), IU(UU), !0)
+       return RU(14, FU, ((FU, tU) => {
+         FU.fillStyle = uU, FU.fillRect(0, 0, tU, tU), FU.fillStyle = UU, FU.fillRect(0, 0, tU, .35 * tU)
+       }))
```

#### 21. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L186-L213` → after: `L648-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L648-L652) · [Before (L186-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L186-L213)

```diff
-     async function fU(UU, oU, yU, qU) {
-       if (EU) return !1;
-       let RU;
-       EU = !0;
-       try {
-         RU = await async function(UU) {
-           const {
-             newPlayerDeal: oU,
-             counted: yU
-           } = await (0, FU.postJsonWithMetricsCookiesAndJsonResponse)(`${KU.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: UU
-           }, {
-             retries: 1
-           });
-           return {
-             newPlayerDeal: oU,
- ... (12 more removed lines; see GitHub link above)
+ 
+     function OU(UU, uU) {
+       return RU(18, uU, ((uU, FU) => {
+         uU.fillStyle = UU, uU.beginPath(), uU.moveTo(FU / 2, 0), uU.lineTo(.85 * FU, .55 * FU), uU.lineTo(FU / 2, FU), uU.lineTo(.2 * FU, .45 * FU), uU.closePath(), uU.fill(), uU.fillStyle = "rgba(255,255,255,0.55)", uU.beginPath(), uU.moveTo(FU / 2, 0), uU.lineTo(.6 * FU, .5 * F … [truncated]
+       }))
```

#### 22. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L217-L291` → after: `L655-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L655-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L655-L662) · [Before (L217-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L217-L291)

```diff
-     function oo(UU, oU, yU, RU, DU) {
-       var VU;
-       const {
-         gameState: kU
-       } = (0, PU.q)(["gameState"]), hU = "landingPage" === kU, {
-         pointing: pU
-       } = (0, rU.l)(), mU = (0, qU.useRef)(pU);
-       mU.current = pU;
-       const CU = (0, qU.useRef)(UU);
-       CU.current = UU;
-       const KU = (0, qU.useRef)(oU);
-       KU.current = oU;
-       const FU = (0, qU.useRef)(yU);
-       FU.current = yU;
-       const [eU, aU] = (0, qU.useState)(null), OU = (0, qU.useRef)(0), JU = (0, qU.useRef)(0), GU = (0, qU.useRef)(!1), YU = (0, qU.useCallback)((UU => {
-         "open" === function(UU) {
- ... (59 more removed lines; see GitHub link above)
+     function TU(UU, uU) {
+       return RU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, uU, ((uU, FU) => {
+         const tU = FU / 2;
+         uU.fillStyle = UU, uU.beginPath();
+         for (let UU = 0; UU < 10; UU++) {
+           const FU = UU % 2 === 0 ? tU : .45 * tU,
+             aU = -Math.PI / 2 + UU * Math.PI / 5;
+           uU.lineTo(tU + Math.cos(aU) * FU, tU + Math.sin(aU) * FU)
```

#### 23. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L293` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L664-L665) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L293)

```diff
-       }), [eU, AU, RU])
+         uU.closePath(), uU.fill()
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L296-L385` → after: `L668-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L668-L672) · [Before (L296-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L296-L385)

```diff
-     function yo() {
-       const {
-         userContext: UU
-       } = (0, GU.c)(), oU = (0, pU.usePurchasesAllowed)(), [yU, DU] = (0, qU.useState)(AU.o);
-       (0, qU.useEffect)((() => (DU((0, AU.o)()), (0, AU.r)(DU))), []);
-       const VU = (0, QU.e)(UU);
-       ! function(UU, oU, yU) {
-         const [DU, VU] = (0, qU.useState)(0);
-         (0, qU.useEffect)((() => {
-           if (!oU || null === UU) return;
-           if (null !== yU) return void(0, QU.E)(UU, (0, AU.g)());
-           if (null !== (0, QU.k)(UU)) return;
-           let qU, DU = !1;
-           return (0, CU.getBillingClient)().getOfferings(RU).then((oU => {
-             let {
-               offering: yU
- ... (74 more removed lines; see GitHub link above)
+     function HU(UU, uU) {
+       return RU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, uU, ((uU, FU) => {
+         const tU = uU.createRadialGradient(FU / 2, FU / 2, 0, FU / 2, FU / 2, FU / 2);
+         tU.addColorStop(0, "rgba(255,255,255,1)"), tU.addColorStop(.25, UU), tU.addColorStop(1, "rgba(0,0,0,0)"), uU.fillStyle = tU, uU.fillRect(0, 0, FU, FU)
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L387-L404` → after: `L674-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L674-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L674-L744) · [Before (L387-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L387-L404)

```diff
-   },
-   36516: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => pU,
-       g: () => CU
-     });
-     yU(36518);
-     var qU = yU(68),
-       RU = yU(1350),
-       DU = yU.n(RU),
-       VU = yU(1440),
-       kU = yU(1799),
-       MU = yU(4020),
-       ZU = yU(1721),
-       nU = yU(3711),
-       TU = yU(4781),
- ... (2 more removed lines; see GitHub link above)
+     const mU = {
+       classic: UU => [fU("#e63946", UU), fU("#ffffff", UU), fU("#ffd166", UU), fU("#2a9d8f", UU), TU("#ffd166", UU, 14)],
+       blocks: UU => [lU("#6abe30", "#8a5a33", UU), lU("#8a5a33", "#6d4426", UU), lU("#9da3a6", "#7b8083", UU), lU("#7ff3f0", "#3fb7c0", UU)],
+       gems: UU => [OU("#b673ff", UU), OU("#ff7ad9", UU), OU("#6fe0ff", UU), OU("#ffffff", UU)],
+       stars: UU => [TU("#fff6b0", UU), TU("#ffffff", UU, 14), TU("#9fd0ff", UU, 12), HU("#9fd0ff", UU, 16)],
+       legend: UU => [fU("#ffc83d", UU), fU("#ff5d8f", UU), fU("#5ab8ff", UU), fU("#7cf29a", UU), TU("#ffc83d", UU), TU("#fff4c2", UU, 14)],
+       sweater: UU => [HU("#ffffff", UU, 18), HU("#dff3ff", UU, 12), TU("#ffffff", UU, 12)],
+       festive: UU => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((uU => function(UU, uU) {
+         return RU(26, uU, ((uU, FU) => {
+           uU.font = `${Math.round(.8*FU)}px sans-serif`, uU.textAlign = "center", uU.textBaseline = "middle", uU.fillText(UU, FU / 2, FU / 2 + .05 * FU)
+         }))
+       }(uU, UU)))
+     };
+     const wU = {
+       classic: {
+         gravity: 1e3,
+ ... (55 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L407-L418` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L747-L748) · [Before (L407-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L407-L418)

```diff
-       let {
-         endsAt: oU,
-         className: yU
-       } = UU;
-       return (0, PU.jsxs)("span", {
-         className: DU()("NewPlayerDealClock", yU),
-         children: [(0, PU.jsx)(ZU.c, {
-           name: "hourglass"
-         }), (0, PU.jsx)(MU.h, {
-           toTime: oU
-         })]
-       })
+       let [uU, FU] = UU;
+       return uU + Math.random() * (FU - uU)
```

#### 27. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L422-L469` → after: `L752-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L752-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L752-L812) · [Before (L422-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L422-L469)

```diff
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
-         }),
- ... (32 more removed lines; see GitHub link above)
+       return UU[Math.floor(Math.random() * UU.length)]
+     }
+     class DU {
+       constructor(UU, uU) {
+         var FU, tU, aU;
+         this.canvas = UU, this.options = uU, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const uU = Math.min(UU - this.lastAt, 50);
+           this.lastAt = UU, this.spawnLingering(uU), this.step(uU), this.draw();
+           const FU = UU < this.embersUntil || UU < this.rainUntil;
+           this.frame = this.particles.length > 0 || FU ? requestAnimationFrame(this.Bo) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = UU.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, uU.phone ? 1.5 : 2), this.sprites = (FU = uU.wrap, tU = XU[uU.tier], aU = this.scale, {
+           burst: mU[FU](aU),
+           spark: HU(tU, aU),
+           rain: [TU("#ffc83d", aU, 16), fU("#ffc83d", aU), fU("#fff1b8", aU)]
+         }), this.resize()
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L471-L472` → after: `L814-L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L814-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L814-L932) · [Before (L471-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L471-L472)

```diff
-         })]
-       })
+         }
+       }
+       burst(UU, uU, FU, tU) {
+         const aU = wU[this.options.wrap];
+         for (let gU = 0; gU < this.count(FU); gU++) {
+           const FU = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             gU = YU(aU.speed);
+           this.add({
+             sprite: VU(this.sprites.burst),
+             x: UU + 30 * (Math.random() - .5),
+             y: uU,
+             vx: Math.cos(FU) * gU,
+             pT: Math.sin(FU) * gU,
+             gravity: aU.gravity,
+             drag: aU.drag,
+             spin: 14 * (Math.random() - .5),
+ ... (103 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L477-L481` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L943) · [Before (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L477-L481)

```diff
-         view: oU,
-         needsLogin: yU,
-         busy: RU,
-         highlight: kU,
-         onBuy: MU
+         request: uU
```

#### 30. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L485-L492` → after: `L947-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L947-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L947-L1168) · [Before (L485-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L485-L492)

```diff
-       } = (0, VU.J)();
-       return (0, PU.jsxs)("div", {
-         className: DU()("NewPlayerDealPacks", oU.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [oU.packs.map(((UU, oU) => (0, PU.jsxs)(qU.Fragment, {
-           children: [oU > 0 && (0, PU.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, PU.jsx)("i", {})
+       } = (0, pU.C)(), {
+         userContext: aU
+       } = (0, eU.b)(), {
+         gift: CU,
+         preview: GU
+       } = uU, {
+         isTouchScreen: PU
+       } = (0, nU.m)(["isTouchScreen"]), hU = function(UU) {
+         var uU;
+         const FU = sU.q.find((uU => uU.id === UU));
+         return null !== (uU = null === FU || void 0 === FU ? void 0 : FU.id) && void 0 !== uU ? uU : "classic"
+       }(CU.wrap), JU = (SU = CU.gems) >= kU[3] ? 3 : SU >= kU[2] ? 2 : 1;
+       var SU;
+       const ZU = `${hU}:t${JU}`,
+         [QU] = (0, tU.useState)((() => function(UU, uU) {
+           const [FU] = UU.cosmeticPacks;
+ ... (206 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L494-L499` → after: `L1170-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1170-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L1170-L1179) · [Before (L494-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L494-L499)

```diff
-             offered: UU,
-             needsLogin: yU,
-             busy: RU,
-             highlight: kU === UU.pack.packageId,
-             onBuy: () => {
-               MU(UU)
+             gift: CU,
+             shown: "card" === rU || "done" === rU
+           }), "done" !== rU && (0, qU.jsx)("button", {
+             type: "button",
+             className: "GiftOpeningTap",
+             "data-pad-default-focus": !0,
+             "aria-label": FU("giftOpening:tapToOpen"),
+             onClick: () => {
+               var UU;
+               ("wait" !== rU || du) && (null === (UU = VU.current) || void 0 === UU || UU.tap())
```

#### 32. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L502-L508` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L1196) · [Before (L502-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L502-L508)

```diff
-         }, UU.pack.packageId))), (0, PU.jsx)("div", {
-           className: "NewPlayerDealUnder",
-           children: (0, PU.jsx)("span", {
-             className: "NewPlayerDealLimit",
-             children: ZU("newPlayerDeal:limit")
-           })
-         })]
+         })
```

#### 33. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L512` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L1200) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L512)

```diff
-   36523: (UU, oU, yU) => {
+   36814: (UU, uU, FU) => {
```

#### 34. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L514-L515` → after: `L1202-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1202-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L1202-L1204) · [Before (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L514-L515)

```diff
-       b: () => sU,
-       c: () => aU
+       e: () => nU,
+       h: () => aU,
+       i: () => oU
```

#### 35. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L517-L535` → after: `L1206-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1206-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L1206-L1233) · [Before (L517-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L517-L535)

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
+     var tU = FU(1906);
+ 
+     function aU(UU) {
+       var uU;
+       return {
+         ...nU.store,
+         yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
+       }
+     }
+     const gU = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       pU = {
+ ... (12 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L538-L541` → after: `L1236-L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1236-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L1236-L1238) · [Before (L538-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L538-L541)

```diff
-       null !== UU && (0, CU.p)(UU) || ((0, RU.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${oU.pack.packageId}`
-       }), null !== UU && (0, CU.t)(UU), sU(oU.pack.gems))
+       UU instanceof Promise ? UU.then(uU).catch((UU => {
+         console.error("Couldn't open the preview", UU)
+       })) : uU(UU)
```

#### 37. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L545-L552` → after: `L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L1389) · [Before (L545-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L545-L552)

```diff
-       nU.NotificationProvider.showCustomPopup({
-         body: oU => (0, FU.jsx)(rU, {
-           gems: UU,
-           close: oU
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       return UU === (0, aU.i)().FY ? (0, aU.i)().pY : UU
```

#### 38. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L555-L579` → after: `L1392-L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L1392-L1394) · [Before (L555-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L555-L579)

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
+     function pU(UU, uU) {
+       const FU = gU(uU);
+       return String(FU) === String(UU.pY) ? UU.pY : FU
```

#### 39. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L583-L627` → after: `L1398-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1398-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L1398-L1603) · [Before (L583-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L583-L627)

```diff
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
-         needsLogin: pU,
- ... (29 more removed lines; see GitHub link above)
+       return !(0, tU.Q)(UU) && gU(UU) === (0, aU.i)().pY
+     }
+     const NU = "gravity";
+ 
+     function dU() {
+       return (0, aU.i)().physics[NU][1]
+     }
+   },
+   39648: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => hU
+     });
+     var tU = FU(39651),
+       aU = FU(221),
+       gU = FU(6491),
+       pU = FU(39653),
+ ... (190 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L629-L630` → after: `L1605-L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1605-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L1605-L1640) · [Before (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L629-L630)

```diff
-             }(UU, yU, DU)
-           })) : pU ? RU(DU.pack.packageId, null) : lU((0, CU.e)(yU), DU)
+             })) return GU
+         }
+         return PU = bU.play(AU), PU.setRelativeVolume(uU), PU.setPannerAttr({
+           refDistance: NU
+         }), PU.setPosition([CU[0], CU[1] + aU.e.Eb * aU.e.playerEyeToHeightRatio, CU[2]]), !AU && (0, iU.k)() && (0, iU.g)(LU, UU, CU[0] - vU[0], CU[2] - vU[2]), PU
+       }
+       preload(UU) {
+         const uU = (0, tU.q)(UU) ? [UU] : (0, tU.u)(UU);
+         if (0 === uU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
+         for (const FU of uU) this.loadSound(this.stereoSounds, FU)
+       }
+       preloadAtIdle(UU) {
+         let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CU.b;
+         const FU = UU.filter((UU => !this.idlePreloads.has(UU)));
+         for (const aU of FU) this.idlePreloads.add(aU);
+         const tU = this.idlePreloadGeneration;
+ ... (20 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L634-L635` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/246.js#L1657) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/246.js#L634-L635)

```diff
-   },
-   36518: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/247.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/247.js#L4)

```diff
-   36526: (UU, oU, yU) => {
+   56230: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L8` → after: `L8-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L8-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/247.js#L8-L341) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/247.js#L8)

```diff
-     const qU = 10
+     var tU = FU(55),
+       aU = FU(4527);
+ 
+     function gU(UU, uU, FU) {
+       const gU = (0, tU.useRef)(null),
+         {
+           width: pU,
+           height: nU
+         } = (0, aU.b)(UU);
+       (0, tU.useEffect)((() => {
+         const FU = uU(UU.current);
+         return gU.current = FU, () => {
+           FU.close(), gU.current = null
+         }
+       }), [UU, uU]), (0, tU.useEffect)((() => {
+         pU <= 0 || nU <= 0 || gU.current.resize(pU, nU)
+ ... (318 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [247, 248];
+ export const ids = [248];
```

#### 2. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/248.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/248.js#L4)

```diff
-   39100: (UU, oU, yU) => {
+   56629: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       MobPreview: () => oU
+     });
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(56230),
+       nU = FU(36805),
+       NU = FU(56226),
+       dU = FU(1548);
+ 
+     function AU(UU) {
+       return nU.i.openMob(UU)
+     }
+     const oU = (0, tU.memo)((function(UU) {
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L6-L106` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/248.js#L40-L60) · [Before (L6-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/248.js#L6-L106)

```diff
-       c: () => CU,
-       e: () => PU,
-       g: () => mU
-     });
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(39140),
-       VU = yU(39131),
-       kU = yU(39156),
-       MU = yU(1440),
-       ZU = yU(39105),
-       nU = yU(39149),
-       TU = yU(1548);
- 
-     function hU(UU) {
-       let {
- ... (85 more removed lines; see GitHub link above)
+       d: () => gU
+     });
+     var tU = FU(55),
+       aU = FU(4527);
+ 
+     function gU(UU, uU, FU) {
+       const gU = (0, tU.useRef)(null),
+         {
+           width: pU,
+           height: nU
+         } = (0, aU.b)(UU);
+       (0, tU.useEffect)((() => {
+         const FU = uU(UU.current);
+         return gU.current = FU, () => {
+           FU.close(), gU.current = null
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L109-L165` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/248.js#L63) · [Before (L109-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/248.js#L109-L165)

```diff
-   39089: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       ProfileCardAchievements: () => hU,
-       default: () => TU
-     });
-     yU(39094);
-     var qU = yU(39184),
-       RU = yU(1440),
-       DU = yU(1721),
-       VU = yU(39100),
-       kU = yU(39149),
-       MU = yU(39166),
-       ZU = yU(39175),
-       nU = yU(1548);
- 
-     function TU(UU) {
- ... (41 more removed lines; see GitHub link above)
+   56226: (UU, uU, FU) => {
```

#### 5. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L169-L185` → after: `L67-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L67-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/248.js#L67-L128) · [Before (L169-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/248.js#L169-L185)

```diff
-       g: () => PU
-     });
-     var qU = yU(68),
-       RU = yU(1989),
-       DU = yU.n(RU),
-       VU = yU(1860),
-       kU = yU(1369);
-     const MU = new(DU())({
-         ttl: 6e4,
-         max: 100
-       }),
-       ZU = new Set;
- 
-     function nU() {
-       MU.clear();
-       for (const UU of ZU) UU()
- ... (1 more removed lines; see GitHub link above)
+       j: () => NU
+     });
+     var tU = FU(40463),
+       aU = FU(42011);
+ 
+     function gU(UU, uU) {
+       let [FU, tU, aU] = UU;
+       return [0, .5, 1].map((UU => ({
+         timeFraction: UU,
+         rotation: {
+           MU: "catmull-rom-spline",
+           point: [FU, tU, aU + (.5 === UU ? uU : 0)]
+         }
+       })))
+     }
+ 
+ ... (46 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L188-L272` → after: `L131-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L131-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/248.js#L131-L260) · [Before (L188-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/248.js#L188-L272)

```diff
-       var oU, yU, qU;
-       return `${null!==(oU=UU.playerUrlId)&&void 0!==oU?oU:""}|${null!==(yU=UU.playerLowerCaseName)&&void 0!==yU?yU:""}|${null!==(qU=UU.achScope)&&void 0!==qU?qU:""}|${!0===UU.achAll}`
-     }
- 
-     function hU(UU) {
-       return UU.urlId ? {
-         playerUrlId: UU.urlId
-       } : {
-         playerLowerCaseName: UU.name.toLowerCase()
-       }
-     }
- 
-     function PU(UU) {
-       const {
-         userContext: oU,
-         isUserContextUpdating: yU
- ... (69 more removed lines; see GitHub link above)
+       var uU;
+       return {
+         ...nU.store,
+         yaw: nU.store.yaw + (null !== (uU = tU.e[UU].previewYaw) && void 0 !== uU ? uU : 0)
+       }
+     }
+     const gU = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       pU = {
+         ...gU,
+         radius: 33,
+         target: [0, 3.9, 0]
+ ... (114 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L276` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/248.js#L264) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/248.js#L276)

```diff
-   39175: (UU, oU, yU) => {
+   36805: (UU, uU, FU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L278-L334` → after: `L266-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L266-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/248.js#L266-L298) · [Before (L278-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/248.js#L278-L334)

```diff
-       d: () => hU,
-       h: () => MU,
-       l: () => TU,
-       m: () => ZU,
-       n: () => VU,
-       q: () => kU
-     });
-     var qU = yU(39131),
-       RU = yU(39110),
-       DU = yU(39140);
- 
-     function VU(UU) {
-       return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
-     }
- 
-     function kU(UU, oU) {
- ... (41 more removed lines; see GitHub link above)
+       c: () => tU.e,
+       g: () => tU.h,
+       i: () => tU.i
+     });
+     var tU = FU(36814);
+     class aU {
+       constructor(UU) {
+         this.load = UU, this.loaded = null, this.loading = null
+       }
+       run(UU) {
+         return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
+           throw this.loading = null, UU
+         })), this.loading.then(UU))
+       }
+     }
+     class gU {
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 1. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/249.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/249.js#L2)

```diff
- export const ids = [247, 249];
+ export const ids = [249];
```

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L4` → after: `L4-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L4-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/249.js#L4-L388) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/249.js#L4)

```diff
-   39100: (UU, oU, yU) => {
+   39638: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       default: () => Fu
+     });
+     var tU = FU(55);
+     const aU = "newPlayerDeal",
+       gU = 36e5,
+       pU = [4, 12, 20, 20, 30];
+     const nU = 12 * gU;
+ 
+     function NU(UU) {
+       return UU - nU
+     }
+ 
+     function dU(UU, uU, FU) {
+       const tU = NU(FU);
+ ... (369 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L6` → after: `L390-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L390-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/249.js#L390-L513) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/249.js#L6)

```diff
-       c: () => CU,
+       d: () => xU,
+       f: () => eU
+     });
+     FU(36825);
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(1424),
+       nU = FU(1796),
+       NU = FU(4134),
+       dU = FU(1712),
+       AU = FU(3826),
+       oU = FU(4940),
+       WU = FU(3467),
+       KU = FU(1548);
+ 
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L10-L17` → after: `L517-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L517-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/249.js#L517-L533) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/249.js#L10-L17)

```diff
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(39140),
-       VU = yU(39131),
-       kU = yU(39156),
-       MU = yU(1440),
-       ZU = yU(39105),
-       nU = yU(39149),
+     FU(36825);
+     var tU = FU(4929),
+       aU = FU(1833),
+       gU = FU(4918),
+       pU = FU(4902),
+       nU = FU(4391),
+       NU = FU(4403),
+       dU = FU(1424),
+       AU = FU(1667),
+       oU = FU(1342),
+       WU = FU(1796),
+       KU = FU(1712),
+       xU = FU(3826),
+       LU = FU(4157),
+       eU = FU(4103),
+       bU = FU(4112),
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L22-L23` → after: `L557-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/249.js#L557-L558) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/249.js#L22-L23)

```diff
-         achievementKey: oU,
-         unlockedAt: yU
+         gems: uU,
+         close: FU
```

#### 6. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L48-L176` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/249.js#L562) · [Before (L48-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/249.js#L48-L176)

```diff
-       } = (0, MU.J)();
-       return null !== oU.achKey ? (0, TU.jsx)(hU, {
-         achievementKey: oU.achKey,
-         unlockedAt: oU.achUnlockedAt
-       }) : (0, TU.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: yU("achievements:secretTitle"),
-         children: (0, TU.jsx)(pU, {
-           scope: oU.achScope
-         })
-       })
-     }
- 
-     function pU(UU) {
-       let {
-         scope: oU
- ... (113 more removed lines; see GitHub link above)
+       } = (0, dU.C)();
```

#### 7. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L178-L197` → after: `L564-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L564-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/249.js#L564-L577) · [Before (L178-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/249.js#L178-L197)

```diff
-         className: "PlayerProfileAchievementsClaim",
-         children: [PU > 0 && (0, eU.jsx)(FU.l, {
-           className: "PlayerProfileAchievementsClaimButton",
-           disabled: MU === hU,
-           onClick: () => {
-             ZU(hU), TU(!1), yU(oU.keys).catch((UU => {
-               console.warn("Couldn't claim achievements", UU), TU(!0)
-             })).finally((() => {
-               ZU(null)
-             }))
-           },
-           children: [1 === PU ? RU("achievements:profileClaimOne") : RU("achievements:profileClaimMany", {
-             count: PU.toLocaleString(kU)
-           }), ...null === mU ? [] : [mU]].join(" \xb7 ")
-         }), nU && (0, eU.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
- ... (4 more removed lines; see GitHub link above)
+         className: "NewPlayerDealAdded",
+         children: [(0, CU.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, CU.jsx)(KU.c, {
+             name: "circle-check"
+           }), (0, CU.jsx)(xU.d, {
+             amount: uU
+           }), (0, CU.jsx)("span", {
+             children: tU("newPlayerDeal:added")
+           })]
+         }), (0, CU.jsx)(WU.r, {
+           className: "NewPlayerDealAddedOk",
+           onClick: FU,
+           children: tU("general:ok")
```

#### 8. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L203-L213` → after: `L583-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L583-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/249.js#L583-L630) · [Before (L203-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/249.js#L203-L213)

```diff
-       let {
-         player: oU,
-         isOwnProfile: yU
-       } = UU;
-       const qU = (0, TU.g)((0, TU.c)(oU));
-       return (0, eU.jsx)(rU, {
-         state: qU,
-         isOwnProfile: yU,
-         onClaim: hU,
-         onSeeAll: () => {
-           (0, pU.c)(oU, yU ? PU.e : null)
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: FU
+       } = (0, oU.b)(), aU = (UU, FU) => {
+         uU(), (0, gU.e)(UU, FU, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: nU,
+         notice: dU,
+         buy: AU
+       } = (0, pU.c)(aU), WU = (0, NU.usePageBillingEligible)(FU), KU = (0, bU.i)(), xU = null === KU ? !WU : KU.guest && !FU.isLoggedIn();
+       return {
+         purchaseUnderWay: nU,
+         notice: dU,
+         needsLogin: xU,
+ ... (32 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L215-L324` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/249.js#L632) · [Before (L215-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/249.js#L215-L324)

```diff
-       })
-     }
- 
-     function rU(UU) {
-       var oU;
-       let {
-         state: yU,
-         isOwnProfile: qU,
-         onClaim: RU,
-         onSeeAll: VU
-       } = UU;
-       const {
-         t: kU
-       } = (0, DU.J)(), MU = "loaded" === yU.status ? yU.response.achView : void 0;
-       if (null === MU || MU && !(0, KU.q)(MU, qU)) return null;
-       const ZU = "loaded" === yU.status && qU ? yU.response.achOwnClaimable : null;
- ... (94 more removed lines; see GitHub link above)
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L327-L386` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/249.js#L635) · [Before (L327-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/249.js#L327-L386)

```diff
-   39175: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => hU,
-       h: () => MU,
-       l: () => TU,
-       m: () => ZU,
-       n: () => VU,
-       q: () => kU
-     });
-     var qU = yU(39131),
-       RU = yU(39110),
-       DU = yU(39140);
- 
-     function VU(UU) {
-       return UU.achRecent.length > 0 || UU.achSets.some((UU => UU.achUnlocked > 0))
-     }
- ... (44 more removed lines; see GitHub link above)
+   36825: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/250.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/250.js#L2)

```diff
- export const ids = [247, 250];
+ export const ids = [250];
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/250.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/250.js#L4)

```diff
-   44375: (UU, oU, yU) => {
+   36838: (UU, uU, FU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L6-L742` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/250.js#L6) · [Before (L6-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/250.js#L6-L742)

```diff
-       e: () => PU,
-       h: () => TU
-     });
-     yU(44379);
-     var qU = yU(1350),
-       RU = yU.n(qU),
-       DU = yU(1440),
-       VU = yU(39105),
-       kU = yU(44363),
-       MU = yU(39149),
-       ZU = yU(44387),
-       nU = yU(1548);
- 
-     function TU() {
-       const {
-         t: UU
- ... (721 more removed lines; see GitHub link above)
+       c: () => tU
```

#### 4. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L745-L746` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/250.js#L9) · [Before (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/250.js#L745-L746)

```diff
-   },
-   44379: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L2)

```diff
- export const ids = [247, 251];
+ export const ids = [250, 251];
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L4-L11` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L4-L10) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L4-L11)

```diff
-   53844: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       GameAchievementsPanel: () => JU,
-       default: () => OU
-     });
-     yU(39094);
-     var qU = yU(68),
-       RU = yU(1350),
+   39525: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => eU,
+       d: () => KU,
+       f: () => LU
+     });
+     var tU = FU(1331),
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L13-L26` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L12-L17) · [Before (L13-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L13-L26)

```diff
-       VU = yU(1331),
-       kU = yU(39131),
-       MU = yU(44299),
-       ZU = yU(1440),
-       nU = yU(44289),
-       TU = yU(1799),
-       hU = yU(1721),
-       PU = yU(44314),
-       pU = yU(44363),
-       mU = (yU(44379), yU(39105)),
-       CU = yU(44350),
-       wU = yU(44367),
-       KU = yU(39149),
-       FU = yU(44335),
+       gU = FU(39566),
+       pU = FU(39564),
+       nU = FU(39582),
+       NU = FU(1424),
+       dU = FU(39533),
+       AU = FU(39573),
```

#### 4. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L31-L32` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L22-L23) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L31-L32)

```diff
-         view: oU,
-         context: yU
+         achievementKey: uU,
+         unlockedAt: FU
```

#### 5. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L37-L40` → after: `L28-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L28-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L28-L86) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L37-L40)

```diff
-       } = (0, ZU.J)(), VU = null === oU.unlockedAt, kU = (0, KU.h)(qU, oU), MU = VU || oU.toClaim ? (0, KU.G)(qU, RU.code, oU.xp) : null, nU = yU.rarities.get(oU.key);
-       return (0, eU.jsxs)("div", {
-         className: DU()("AchievementRow", (0, CU.e)(oU.difficulty), {
-           Locked: VU
+       } = (0, NU.C)(), nU = (0, gU.i)(uU), WU = pU.h.getDefinition(uU);
+       if (!nU || !WU) return null;
+       const KU = null === FU ? WU.title : `${WU.title}\n${tU("achievements:unlockedOn",{date:(0,AU.e)(aU.code,FU)})}`;
+       return (0, oU.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: KU,
+         children: (0, oU.jsx)(dU.c, {
+           scope: nU.scope,
+           id: nU.name,
+           locked: !1
+         })
+       })
+     }
+ 
+     function KU(UU) {
+       let {
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L42-L65` → after: `L88-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L88-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L88-L102) · [Before (L42-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L42-L65)

```diff
-         children: [(0, eU.jsx)(mU.b, {
-           className: "AchievementRowIcon",
-           scope: oU.scope,
-           id: oU.id,
-           locked: VU,
-           hidden: oU.hidden
-         }), (0, eU.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, eU.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, eU.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, KU.s)(qU, oU), oU.tier && (0, eU.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: qU("achievements:tier", {
-                   tier: `${oU.tier.index}/${oU.tier.count}`
- ... (8 more removed lines; see GitHub link above)
+         children: Array.from({
+           length: tU ? nU.e : gU.length
+         }, ((UU, uU) => {
+           const tU = uU < gU.length ? gU[uU] : null,
+             nU = null === tU ? null : pU.h.getDefinition(tU);
+           return (0, oU.jsxs)("div", {
+             className: aU()("AchievementShowcaseSlot", {
+               Empty: null === nU
+             }),
+             children: [null !== tU && (0, oU.jsx)(WU, {
+               achievementKey: tU,
+               unlockedAt: null
+             }), !FU && nU && (0, oU.jsx)("span", {
+               className: "AchievementShowcaseSlotTitle",
+               children: nU.title
```

#### 7. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L67-L99` → after: `L104-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L104-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L104-L137) · [Before (L67-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L67-L99)

```diff
-           }), kU && (0, eU.jsx)("span", {
-             className: "AchievementRowDescription",
-             children: kU
-           }), (0, eU.jsxs)("div", {
-             className: "AchievementRowMeta",
-             children: [oU.progress && (0, eU.jsx)(pU.e, {
-               value: oU.progress.value,
-               target: oU.progress.target
-             }), !VU && (0, eU.jsx)("span", {
-               children: qU("achievements:unlockedOn", {
-                 date: (0, KU.d)(RU.code, oU.unlockedAt)
-               })
-             }), oU.toClaim && (0, eU.jsx)("span", {
-               className: "AchievementRowToClaim",
-               children: qU("achievements:toClaimTag")
-             }), nU && (0, eU.jsx)(wU.e, {
- ... (17 more removed lines; see GitHub link above)
+           }, null !== tU && void 0 !== tU ? tU : `empty${uU}`)
+         }))
+       })
+     }
+   },
+   39508: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       ProfileCardAchievements: () => WU,
+       default: () => oU
+     });
+     FU(39516);
+     var tU = FU(39610),
+       aU = FU(1424),
+       gU = FU(1712),
+       pU = FU(39525),
+       nU = FU(39573),
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L104` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L142-L144) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L104)

```diff
-       } = (0, ZU.J)();
+       } = (0, aU.C)();
+       if (!tU.b && 0 === FU.achShowcase.length) return null;
+       const oU = (0, tU.e)(null !== (uU = FU.achXp) && void 0 !== uU ? uU : 0);
```

#### 9. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L106-L131` → after: `L146-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L146-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L146-L160) · [Before (L106-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L106-L131)

```diff
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, eU.jsx)(mU.b, {
-           className: "AchievementRowIcon",
-           scope: oU[0].scope,
-           id: oU[0].id,
-           locked: !0,
-           hidden: !0
-         }), (0, eU.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, eU.jsx)("span", {
-             className: "AchievementRowTitle",
-             children: 1 === oU.length ? yU("achievements:secretCountOne") : yU("achievements:secretCountMany", {
-               count: oU.length.toLocaleString(qU.code)
-             })
-           }), (0, FU.m)(oU).map((UU => {
-             let [oU, RU] = UU;
- ... (10 more removed lines; see GitHub link above)
+         className: "ProfileCardAchievements",
+         children: [tU.b && (0, AU.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, nU.G)(NU, dU.code, oU),
+           style: {
+             color: (0, tU.c)(oU.level)
+           },
+           children: [(0, AU.jsx)(gU.c, {
+             name: "trophy"
+           }), NU("achievements:accountLevel", {
+             level: oU.level.toLocaleString(dU.code)
+           })]
+         }), (0, AU.jsx)(pU.b, {
+           showcase: FU.achShowcase,
+           compact: !0
```

#### 10. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L135-L138` → after: `L164-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L164-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L164-L301) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L135-L138)

```diff
-     var rU = yU(39166);
-     const aU = 6;
- 
-     function OU(UU) {
+   },
+   39595: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => bU,
+       f: () => KU,
+       h: () => qU
+     });
+     var tU = FU(55),
+       aU = FU(2013),
+       gU = FU.n(aU),
+       pU = FU(177),
+       nU = FU(2204),
+       NU = FU(1849),
+       dU = FU(2030),
+       AU = FU(1342);
+     const oU = new(gU())({
+ ... (122 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L140-L230` → after: `L303-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L303-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L303-L335) · [Before (L140-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L140-L230)

```diff
-       let {
-         gameNameWithVariation: yU,
-         inEventPanel: qU
-       } = UU;
-       const RU = function(UU) {
-           var oU;
-           return null !== (oU = kU.g.getAchievementSetsForGame((0, VU.f)(UU, !0))[0]) && void 0 !== oU ? oU : null
-         }(yU),
-         DU = (0, rU.g)(RU && {
-           achScope: RU.scope
-         }),
-         ZU = "loaded" === DU.status ? DU.response : null;
-       return RU && null !== (null === ZU || void 0 === ZU ? void 0 : ZU.achView) && (0, MU.i)(null !== (oU = null === ZU || void 0 === ZU ? void 0 : ZU.achReleasedScopes) && void 0 !== oU ? oU : MU.e.releasedSets, RU.scope) ? (0, eU.jsx)(JU, {
-         set: RU,
-         response: ZU,
-         inEventPanel: qU
- ... (75 more removed lines; see GitHub link above)
+       return uU || (null !== (FU = UU.achXp) && void 0 !== FU ? FU : 0) > 0 || pU(UU)
+     }
+ 
+     function NU(UU) {
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.h;
+       const FU = [],
+         pU = [];
+       let nU = 0;
+       for (const tU of UU) {
+         const UU = uU.getDefinition(tU);
+         UU && (uU.isClaimableIn(tU, []) ? (FU.push(tU), nU += (0, aU.U)(UU)) : pU.push((0, gU.i)(tU).scope))
+       }
+       if (0 === FU.length && 0 === pU.length) return null;
+       const NU = new Set(pU);
+       return {
+         keys: FU,
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L233` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L338) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L233)

```diff
-   36526: (UU, oU, yU) => {
+   36838: (UU, uU, FU) => {
```

#### 13. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L235` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/251.js#L340) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/251.js#L235)

```diff
-       d: () => qU
+       c: () => tU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L2)

```diff
- export const ids = [252, 642];
+ export const ids = [250, 252];
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L4-L6)

```diff
-   55729: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       CharacterCustomisationUI: () => ko
+   44778: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => KU,
+       d: () => oU
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8-L14` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L9-L10) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L8-L14)

```diff
-     var qU = yU(68),
-       RU = yU(3383),
-       DU = yU(5366),
-       VU = yU(5336),
-       kU = yU(1369),
-       MU = yU(1377),
-       ZU = yU(1350),
+     FU(44783);
+     var tU = FU(1331),
```

#### 4. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L16-L134` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L12-L16) · [Before (L16-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L16-L134)

```diff
-       TU = yU(1493),
-       hU = yU(718),
-       PU = yU(703),
-       pU = yU(1440),
-       mU = yU(3444),
-       CU = yU(1913),
-       wU = yU(3990),
-       KU = yU(36544),
-       FU = yU(3453),
-       eU = yU(4904),
-       lU = yU(2385),
-       sU = yU(1799),
-       rU = yU(3392),
-       aU = yU(3628),
-       OU = yU(21),
-       JU = yU(4053),
- ... (103 more removed lines; see GitHub link above)
+       gU = FU(1424),
+       pU = FU(39533),
+       nU = FU(44768),
+       NU = FU(39573),
+       dU = FU(44786),
```

#### 5. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L137-L143` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L19) · [Before (L137-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L137-L143)

```diff
-     function XU(UU) {
-       let {
-         wornOutfit: oU,
-         onApply: yU,
-         onOverwrite: RU,
-         onDelete: DU
-       } = UU;
+     function oU() {
```

#### 6. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L146-L244` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L22-L26) · [Before (L146-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L146-L244)

```diff
-       } = (0, pU.J)(), {
-         accountId: MU,
-         data: ZU
-       } = (0, JU.h)(HU, !1), {
-         userContext: TU
-       } = (0, kU.c)();
- 
-       function hU(UU) {
-         var yU;
-         return (0, KU.b)(null !== (yU = HU.getState().data) && void 0 !== yU ? yU : [], oU, UU) ? (YU.g.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }), !1) : (HU.save(UU, oU), !0)
-       }
-       return (0, qU.useEffect)((() => {
-         HU.ensureLoaded()
-       }), []), null === ZU || MU !== TU.whamm ? null : (0, uU.jsxs)("div", {
- ... (83 more removed lines; see GitHub link above)
+       } = (0, gU.C)();
+       return (0, AU.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: UU("achievements:unverifiedHint"),
+         children: UU("achievements:unverified")
```

#### 7. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L250-L255` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L32) · [Before (L250-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L250-L255)

```diff
-         hR: oU,
-         PR: yU,
-         missingRanks: qU,
-         playerRanks: RU,
-         canBuy: DU,
-         closePopup: VU
+         snapshot: uU
```

#### 8. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L258-L320` → after: `L35-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L35-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L35-L64) · [Before (L258-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L258-L320)

```diff
-         t: kU
-       } = (0, pU.J)(), MU = (0, aU.s)(Date.now()), ZU = PU.s.find((UU => RU.includes(UU.rank))), nU = kU((void 0 === ZU ? MU : (0, aU.m)(ZU.id)).nameKey), {
-         title: TU,
-         subtitle: mU,
-         textOpts: CU,
-         soldRankUnlocks: wU
-       } = function(UU, oU, yU, qU) {
-         const RU = UU.find((UU => !(0, PU.k)(PU.s, UU)));
-         if (void 0 === RU) return {
-           title: yU.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === RU) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
- ... (47 more removed lines; see GitHub link above)
+         t: FU,
+         selectedLanguage: tU
+       } = (0, gU.C)(), pU = tU.code, nU = (0, dU.d)(uU);
+       return (0, AU.jsxs)("div", {
+         className: "AchievementCreatorGames",
+         children: [(0, AU.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === nU.length ? FU("achievements:creatorGamesEmpty") : FU("achievements:creatorGamesNotice")
+         }), nU.map((UU => (0, AU.jsxs)("section", {
+           className: aU()("AchievementCreatorGame", {
+             Current: UU.current
+           }),
+           children: [(0, AU.jsxs)("div", {
+             className: "AchievementCreatorGameHeading",
+             children: [(0, AU.jsx)("span", {
+               className: "AchievementCreatorGameName",
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L347` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L70) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L347)

```diff
-         gets: oU
+         snapshot: uU
```

#### 10. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L351-L370` → after: `L74-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L74-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L74-L82) · [Before (L351-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L351-L370)

```diff
-       } = (0, pU.J)();
-       return (0, uU.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: oU.map((UU => {
-           let {
-             kind: oU,
-             pack: qU
-           } = UU;
-           return (0, uU.jsxs)(sU.l, {
-             className: "CharCustomisationGetPiece",
-             onClick: () => {
-               (0, zU.e)(qU, "triedOnGet")
-             },
-             children: [(0, uU.jsx)(gU.c, {
-               name: "store"
-             }), "characters" === oU ? yU("homePage:getPack", {
- ... (4 more removed lines; see GitHub link above)
+       } = (0, gU.C)();
+       return 0 === (0, dU.d)(uU).length ? null : (0, AU.jsxs)("section", {
+         className: "AchievementCreatorGamesSection",
+         children: [(0, AU.jsx)("h3", {
+           className: "AchievementCreatorGamesSectionTitle",
+           children: FU("achievements:creatorGames")
+         }), (0, AU.jsx)(WU, {
+           snapshot: uU
+         })]
```

#### 11. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L377-L380` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L88) · [Before (L377-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L377-L380)

```diff
-         pack: oU,
-         ownedPacks: yU,
-         showStoreLink: qU = !1,
-         children: RU
+         view: uU
```

#### 12. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L383-L384` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L91-L93) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L383-L384)

```diff
-         t: DU
-       } = (0, pU.J)(), VU = xU.b[oU].purchasable && !yU.includes(oU) && xU.p.includes(oU), kU = zU.i[oU];
+         t: FU,
+         selectedLanguage: tU
+       } = (0, gU.C)(), dU = null === uU.unlockedAt;
```

#### 13. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L386-L387` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L95-L96) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L386-L387)

```diff
-         className: nU()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: VU
+         className: aU()("AchievementRow", {
+           Locked: dU
```

#### 14. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L389-L390` → after: `L98-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L98-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L98-L104) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L389-L390)

```diff
-         children: [kU && (0, uU.jsx)(kU, {}), (0, uU.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
+         children: [(0, AU.jsx)(pU.c, {
+           className: "AchievementRowIcon",
+           scope: uU.scope,
+           id: uU.id,
+           locked: dU
+         }), (0, AU.jsxs)("div", {
+           className: "AchievementRowBody",
```

#### 15. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L392-L398` → after: `L106-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L106-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L106-L118) · [Before (L392-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L392-L398)

```diff
-             className: "CosmeticPackGroupLabelName",
-             children: (0, oo.g)(oU)
-           }), (VU || qU) && (0, uU.jsxs)(sU.D, {
-             onClick: () => {
-               VU ? (0, zU.e)(oU) : (0, rU.m)({
-                 mode: "self",
-                 source: "characterCustomisation"
+             className: "AchievementRowTitle",
+             children: uU.title
+           }), (0, AU.jsx)("span", {
+             className: "AchievementRowDescription",
+             children: uU.description
+           }), (0, AU.jsxs)("div", {
+             className: "AchievementRowMeta",
+             children: [uU.progress && (0, AU.jsx)(nU.c, {
+               value: uU.progress.value,
+               target: uU.progress.target
+             }), null !== uU.unlockedAt && (0, AU.jsx)("span", {
+               children: FU("achievements:unlockedOn", {
+                 date: (0, NU.e)(tU.code, uU.unlockedAt)
```

#### 16. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L400-L403` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L120) · [Before (L400-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L400-L403)

```diff
-             },
-             children: [(0, uU.jsx)(gU.c, {
-               name: "store"
-             }), " ", DU("general:viewInShop")]
+             })]
```

#### 17. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L405` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L122) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L405)

```diff
-         }), VU && "bee" === oU && (0, uU.jsx)(zU.b, {}), RU]
+         })]
```

#### 18. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L411-L416` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L142-L143) · [Before (L411-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L411-L416)

```diff
-         equippedEmoteIds: oU,
-         ownedPacks: yU,
-         canBuy: qU,
-         onUpdateLoadout: RU,
-         onEmoteSelected: DU,
-         onEquipPreviewSkin: VU
+         difficulty: uU,
+         labelShown: FU = !0
```

#### 19. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L420-L516` → after: `L147-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L147-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L147-L159) · [Before (L420-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L420-L516)

```diff
-       } = (0, pU.J)(), MU = new Set(oU), ZU = new Map, hU = Object.keys(mU.g.emote).sort(((UU, oU) => {
-         var yU, qU, RU, DU;
-         return (null !== (yU = null === (qU = (0, mU.o)("emote", UU)) || void 0 === qU ? void 0 : qU.clientIdx) && void 0 !== yU ? yU : 0) - (null !== (RU = null === (DU = (0, mU.o)("emote", oU)) || void 0 === DU ? void 0 : DU.clientIdx) && void 0 !== RU ? RU : 0)
-       })).filter((UU => {
-         const oU = (0, mU.r)("emote", UU),
-           RU = (0, NU.E)("emote", UU, yU);
-         return !(oU.purchasable && !RU && !qU) && (oU.clientSelectable || RU)
-       }));
-       for (const nU of hU) {
-         const UU = (0, mU.o)("emote", nU).cosmeticPack;
-         ZU.has(UU) || ZU.set(UU, []), ZU.get(UU).push(nU)
-       }
-       const PU = Array.from(ZU.keys());
-       return (0, uU.jsxs)("div", {
-         className: "CharCustomisPartSelectorWrapper",
-         children: [!1, (0, uU.jsxs)("div", {
- ... (81 more removed lines; see GitHub link above)
+       } = (0, aU.C)(), dU = tU.d.indexOf(uU) + 1;
+       return (0, pU.jsxs)("span", {
+         className: `AchievementDifficultyPips ${nU(uU)}`,
+         children: [(0, pU.jsx)("span", {
+           className: "AchievementDifficultyPipRow",
+           "aria-hidden": !0,
+           children: tU.d.map(((UU, uU) => (0, pU.jsx)("span", {
+             className: uU < dU ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
+           }, UU)))
+         }), (0, pU.jsx)("span", {
+           className: FU ? "AchievementDifficultyLabel" : "VisuallyHidden",
+           children: (0, gU.g)(NU, uU)
+         })]
```

#### 20. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L519-L520` → after: `L162-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L162-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L162-L172) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L519-L520)

```diff
-     const ko = (0, qU.memo)((function(UU) {
-       var oU, yU;
+   },
+   44768: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => nU
+     });
+     var tU = FU(1331),
+       aU = FU.n(tU),
+       gU = FU(1424),
+       pU = FU(1548);
+ 
+     function nU(UU) {
```

#### 21. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L522` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L174-L176) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L522)

```diff
-         selectedTab: ZU
+         value: uU,
+         target: FU,
+         compact: tU = !1
```

#### 22. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L524-L708` → after: `L178-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L178-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L178-L199) · [Before (L524-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L524-L708)

```diff
-       const FU = "characters" === ZU ? "skin" : ZU,
-         {
-           t: rU
-         } = (0, pU.J)(),
-         {
-           userContext: JU,
-           isUserContextUpdating: GU
-         } = (0, kU.c)(),
-         YU = (0, RU.c)(),
-         {
-           gameState: QU
-         } = (0, OU.q)(["gameState"]),
-         [AU, zU] = (0, qU.useState)({}),
-         IU = (0, qU.useRef)(AU);
-       IU.current = AU;
-       const [jU, SU] = (0, qU.useState)({}), [WU, oo] = (0, qU.useState)(null), {
- ... (169 more removed lines; see GitHub link above)
+       const {
+         t: nU,
+         selectedLanguage: NU
+       } = (0, gU.C)(), dU = nU("achievements:progress", {
+         value: uU.toLocaleString(NU.code),
+         target: FU.toLocaleString(NU.code)
+       });
+       return (0, pU.jsxs)("div", {
+         className: aU()("AchievementProgress", {
+           Compact: tU
+         }),
+         children: [(0, pU.jsx)("div", {
+           className: "AchievementProgressBar",
+           role: "progressbar",
+           "aria-valuemin": 0,
+           "aria-valuemax": FU,
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L768-L993` → after: `L202-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L202-L204) · [Before (L768-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L768-L993)

```diff
-         }, oU)
-       }
-       return !to && (vo.length > 0 || null !== WU) && go(!0), (0, uU.jsxs)("div", {
-         className: "CharCustomisationBody",
-         children: [("cape" === FU || "nameColour" === FU) && !(0, PU.d)(so) && (0, uU.jsxs)("div", {
-           className: "CharCustomisationBodyHeader",
-           children: [(0, uU.jsx)(aU.i, {}), rU((0, aU.s)(Date.now()).unlockWithKey), eo && (0, uU.jsx)(sU.l, {
-             onClick: () => {
-               cU()
-             },
-             children: rU("general:getItNow")
-           })]
-         }), (0, uU.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: ["characters" === ZU && (0, uU.jsxs)("div", {
-             className: "CharCustomisPartSelectorWrapper",
- ... (210 more removed lines; see GitHub link above)
+         }), (0, pU.jsx)("span", {
+           className: "AchievementProgressLabel",
+           children: dU
```

#### 24. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L996` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L207) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L996)

```diff
-     }))
+     }
```

#### 25. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L998` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L209) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L998)

```diff
-   55736: (UU, oU, yU) => {
+   56214: (UU, uU, FU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1000-L1219` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L211) · [Before (L1000-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1000-L1219)

```diff
-       CharacterPreview: () => pU
-     });
-     var qU = yU(68),
-       RU = yU(4404),
-       DU = yU(1493),
-       VU = yU(3990),
-       kU = yU(36501),
-       MU = yU(4322),
-       ZU = yU(4935),
-       nU = yU(1548);
-     let TU = null;
-     const hU = [],
-       PU = .6 * Math.PI,
-       pU = (0, qU.memo)((0, qU.forwardRef)((function(UU, oU) {
-         let {
-           onReady: yU,
- ... (204 more removed lines; see GitHub link above)
+       default: () => IU
```

#### 27. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1221-L1226` → after: `L213-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L213-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L213-L218) · [Before (L1221-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1221-L1226)

```diff
-     var qU = yU(3977),
-       RU = yU(3983),
-       DU = yU(1695),
-       VU = yU(1440),
-       kU = yU(1369),
-       MU = yU(1548);
+     var tU = FU(55),
+       aU = FU(371),
+       gU = FU(22),
+       pU = FU(44698),
+       nU = FU(2305),
+       NU = FU(44705);
```

#### 28. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1228-L1231` → after: `L220-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L220-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L220-L229) · [Before (L1228-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1228-L1231)

```diff
-     function ZU(UU, oU) {
-       return null === UU ? null : {
-         collected: new Set(UU.collected),
-         ownedPacks: oU
+     function dU(UU) {
+       switch (UU.kind) {
+         case "unlock":
+           return [UU.event.key];
+         case "moreUnlocks":
+           return UU.events.map((UU => UU.key));
+         case "backfill":
+           return UU.backfill.keys;
+         case "claimed":
+           return UU.claimed.keys
```

#### 29. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1235-L1236` → after: `L233-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L233-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L233-L240) · [Before (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1235-L1236)

```diff
-     function nU(UU, oU, yU) {
-       return null !== UU && !(0, qU.h)(RU.e, oU, yU, UU.collected, UU.ownedPacks)
+     function AU(UU, uU) {
+       return "moreUnlocks" === UU.kind && "moreUnlocks" === uU.kind ? {
+         kind: "moreUnlocks",
+         events: [...UU.events, ...uU.events]
+       } : "claimed" === UU.kind && "claimed" === uU.kind ? {
+         kind: "claimed",
+         claimed: (0, NU.f)(UU.claimed, uU.claimed)
+       } : null
```

#### 30. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1240-L1243` → after: `L262-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L262-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L262-L299) · [Before (L1240-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1240-L1243)

```diff
-       return Object.entries(oU).some((oU => {
-         let [yU, qU] = oU;
-         return nU(UU, yU, qU)
-       }))
+       var FU;
+       const tU = null !== (FU = (0, xU.b)(uU.companions, UU)) && void 0 !== FU ? FU : null,
+         aU = (0, yU.c)(uU, UU);
+       if (aU) {
+         const {
+           scope: uU,
+           id: FU,
+           title: gU,
+           description: pU,
+           gameName: nU
+         } = aU;
+         return {
+           key: UU,
+           scope: uU,
+           id: FU,
+           title: gU,
+ ... (22 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1247-L1253` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L303) · [Before (L1247-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1247-L1253)

```diff
-       let {
-         locked: oU,
-         children: yU
-       } = UU;
-       return oU ? (0, MU.jsx)(PU, {
-         children: yU
-       }) : yU
+       return UU.reduce(((UU, uU) => bU.d.indexOf(uU.difficulty) > bU.d.indexOf(UU.difficulty) ? uU : UU))
```

#### 32. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1257-L1268` → after: `L307-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L307-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L307-L375) · [Before (L1257-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1257-L1268)

```diff
-       var oU;
-       let {
-         children: yU
-       } = UU;
-       const {
-         t: qU
-       } = (0, VU.J)(), {
-         userContext: RU
-       } = (0, kU.c)(), ZU = null !== (oU = RU.dailyDrop) && void 0 !== oU && oU.hidden ? qU("dailyDrop:lockedFromHidden") : qU("dailyDrop:lockedFrom");
-       return (0, MU.jsx)(DU.h, {
-         tooltipInner: (0, MU.jsx)(MU.Fragment, {
-           children: ZU
+       return UU.filter((UU => null !== UU && "" !== UU)).join(" \xb7 ")
+     }
+ 
+     function ZU(UU, uU, FU, tU, aU, gU) {
+       const pU = tU.length.toLocaleString(uU);
+       if ("claimed" === FU.kind) {
+         const aU = SU((0, EU.y)(UU, uU, FU.claimed.xp, FU.claimed.rewards)),
+           gU = "" === aU ? null : aU;
+         return 1 === tU.length ? {
+           name: tU[0].title,
+           happened: UU("achievements:toastClaimedOne"),
+           gains: gU,
+           description: null
+         } : {
+           name: UU("achievements:toastClaimedMany", {
+             count: pU
+ ... (53 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1270-L1271` → after: `L377-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L377-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L377-L380) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1270-L1271)

```diff
-         children: yU
-       })
+         happened: null,
+         gains: dU,
+         description: null
+       }
```

#### 34. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1273-L1276` → after: `L382-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L382-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L382-L465) · [Before (L1273-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1273-L1276)

```diff
-   },
-   36534: (UU, oU, yU) => {
-     yU.d(oU, {
-       e: () => VU
+ 
+     function jU(UU, uU) {
+       return "claimed" !== UU.kind && dU(UU).some((UU => uU.claimable.includes(UU)))
+     }
+ 
+     function QU(UU) {
+       const uU = function(UU, uU) {
+         const FU = dU(UU).flatMap((UU => {
+           var FU;
+           return uU.claimable.includes(UU) && null !== (FU = zU(UU, uU)) && void 0 !== FU ? FU : []
+         }));
+         return FU.length > 0 ? JU(FU).key : null
+       }(UU, pU.achievementClientState.getSnapshot());
+       null !== uU && (0, sU.g)(uU), gU.d.set({
+         openEverythingMenuName: aU.A
+       })
+ ... (68 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1281-L1282` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L468-L469) · [Before (L1281-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1281-L1282)

```diff
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       constructor(UU) {
+         this.options = UU, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
```

#### 36. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1284-L1293` → after: `L471-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L471-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L471-L486) · [Before (L1284-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1284-L1293)

```diff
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
+       attach(UU) {
+         const uU = [UU.onUnlock((UU => {
+           this.push(UU)
+         })), UU.onBackfill((UU => {
+           this.pushBackfill(UU)
+         })), UU.onClaimed((UU => {
+           this.pushClaimed(UU)
+         })), UU.subscribe((() => {
+           !0 === UU.getSnapshot().hidden && this.clear()
+         })), nU.i.addListener((() => {
+           this.scheduleFeed()
+         }))];
+         return () => {
+           for (const UU of uU) UU();
+           this.clear()
+         }
```

#### 37. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1295-L1296` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L488-L489) · [Before (L1295-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1295-L1296)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       setHeld(UU) {
+         this.isHeld = UU, this.feed()
```

#### 38. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1298-L1303` → after: `L491-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L491-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L491-L554) · [Before (L1298-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1298-L1303)

```diff
-       send(UU) {
-         const oU = Array.from(this.pending, (UU => {
-           let [oU, yU] = UU;
-           return {
-             hR: oU,
-             PR: yU
+       achievementsMenuOpened() {
+         this.pending = [], this.waiting = this.waiting.filter((UU => "claimed" === UU.kind)), nU.i.hideAchievements((UU => "claimed" !== UU.kind))
+       }
+       push(UU) {
+         this.pending.push(UU), this.flushTimeout ??= setTimeout((() => {
+           this.flushTimeout = null, this.flush()
+         }), 250)
+       }
+       pushBackfill(UU) {
+         !this.options.isAchievementsMenuOpen() && UU.keys.some(this.options.isAnnounceable) && this.enqueue({
+           kind: "backfill",
+           backfill: UU
+         })
+       }
+       pushClaimed(UU) {
+         UU.keys.some(this.options.isAnnounceable) && this.enqueue({
+ ... (48 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1310` → after: `L557-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L557-L561) · [Before (L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1310)

```diff
-     };
+     }({
+       isAchievementsMenuOpen: () => gU.d.get("openEverythingMenuName") === aU.A,
+       isAnnounceable: UU => null !== zU(UU, pU.achievementClientState.getSnapshot()),
+       getShownLimit: () => gU.d.get("isTouchScreen") ? 2 : 3
+     });
```

#### 40. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1312-L1319` → after: `L563-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L563-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L563-L572) · [Before (L1312-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1312-L1319)

```diff
-     function VU(UU, oU) {
-       for (const [yU, qU] of oU) UU.setPlayerCosmetics(yU, qU);
-       if (null === qU.gameBridge.latest("connectedGame").websocketUrl) DU.save(UU, oU);
-       else
-         for (const [yU, RU] of oU) qU.gameBridge.send("updateMyCosmetic", {
-           hR: yU,
-           PR: RU
-         })
+     function IU() {
+       const {
+         openEverythingMenuName: UU,
+         loadingOverlayVisible: uU
+       } = (0, gU.m)(["openEverythingMenuName", "loadingOverlayVisible"]), FU = UU === aU.A;
+       return (0, tU.useEffect)((() => {
+         rU.setHeld(uU || FU)
+       }), [uU, FU]), (0, tU.useEffect)((() => rU.attach(pU.achievementClientState)), []), (0, tU.useEffect)((() => {
+         FU && rU.achievementsMenuOpened()
+       }), [FU]), null
```

#### 41. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1322` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L575) · [Before (L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1322)

```diff
-   36540: (UU, oU, yU) => {
+   44732: (UU, uU, FU) => {
```

#### 42. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1325-L1331` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L579) · [Before (L1325-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1325-L1331)

```diff
-       i: () => pU,
-       j: () => nU,
-       m: () => wU,
-       p: () => ZU,
-       s: () => TU,
-       t: () => mU,
-       w: () => PU
+       g: () => KU
```

#### 43. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1333-L1338` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L581-L582) · [Before (L1333-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1333-L1338)

```diff
-     var qU = yU(3439),
-       RU = yU(1909),
-       DU = yU(3444),
-       VU = yU(1913),
-       kU = yU(36544),
-       MU = yU(1493);
+     var tU = FU(55),
+       aU = FU(44698);
```

#### 44. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1340-L1341` → after: `L584-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L584-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L584-L597) · [Before (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1340-L1341)

```diff
-     function ZU(UU, oU, yU) {
-       return !(0, qU.s)(UU, oU) && !(0, qU.E)(UU, oU, yU)
+     function gU(UU) {
+       let {
+         achRarities: uU
+       } = UU;
+       return new Map(Object.entries(uU).map((UU => {
+         let [uU, {
+           achPercent: FU,
+           achTier: tU
+         }] = UU;
+         return [uU, {
+           percent: FU,
+           tier: tU
+         }]
+       })))
```

#### 45. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1344-L1348` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L603-L607) · [Before (L1344-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1344-L1348)

```diff
-     function nU(UU, oU, yU, qU) {
-       return Object.entries(UU).filter((UU => {
-         let [RU, DU] = UU;
-         return oU[RU] !== DU && !ZU(RU, DU, yU) && !qU(RU, DU)
-       }))
+     function dU() {
+       const [UU, uU] = (0, tU.useState)((() => aU.achievementClientState.getSnapshot()));
+       return (0, tU.useEffect)((() => (uU(aU.achievementClientState.getSnapshot()), aU.achievementClientState.subscribe((() => {
+         uU(aU.achievementClientState.getSnapshot())
+       })))), []), UU
```

#### 46. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1351-L1352` → after: `L641-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L641-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L641-L645) · [Before (L1351-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1351-L1352)

```diff
-     function TU(UU, oU) {
-       return !(0, qU.B)(UU, oU)
+     function oU() {
+       const [UU, uU] = (0, tU.useState)((() => AU.get()));
+       return (0, tU.useEffect)((() => (AU.load(), uU(AU.get()), AU.subscribe((() => {
+         uU(AU.get())
+       })))), []), UU
```

#### 47. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1355-L1359` → after: `L649-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L649-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L649-L657) · [Before (L1355-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1355-L1359)

```diff
-     function hU(UU) {
-       return Object.entries(UU).filter((UU => {
-         let [oU, yU] = UU;
-         return !(0, qU.s)(oU, yU)
-       }))
+     function KU() {
+       const UU = (0, tU.useContext)(WU),
+         {
+           gameState: uU
+         } = (0, NU.m)(["gameState"]),
+         {
+           hasRecord: FU
+         } = dU();
+       return null !== UU && void 0 !== UU ? UU : "inGame" === uU && FU
```

#### 48. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1362-L1366` → after: `L669-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L669-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L669-L673) · [Before (L1362-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1362-L1366)

```diff
-     function PU(UU, oU) {
-       return TU(UU, oU) && hU(UU).some((UU => {
-         let [yU, RU] = UU;
-         return (0, qU.E)(yU, RU, oU)
-       }))
+     function gU(UU) {
+       aU = {
+         key: UU,
+         atMs: performance.now()
+       }
```

#### 49. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1369-L1370` → after: `L676-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L676-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L676-L677) · [Before (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1369-L1370)

```diff
-     function pU(UU) {
-       return RU.j.find((oU => (0, RU.e)(oU) === UU))
+     function pU() {
+       return aU && performance.now() - aU.atMs < tU ? aU.key : null
```

#### 50. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1373-L1374` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L680-L681) · [Before (L1373-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1373-L1374)

```diff
-     function mU(UU, oU) {
-       return RU.p.includes(UU) && null === (0, qU.k)(UU, oU)
+     function nU() {
+       aU = null
```

#### 51. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1377-L1381` → after: `L691-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L691-L697) · [Before (L1377-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1377-L1381)

```diff
-     function CU(UU, oU, yU) {
-       var RU;
-       if (!ZU(UU, oU, yU)) return null;
-       const VU = (0, DU.o)(UU, oU).cosmeticPack;
-       return mU(VU, yU) ? VU : null !== (RU = (0, qU.d)(UU, oU).find((UU => mU(UU, yU)))) && void 0 !== RU ? RU : null
+     function aU(UU, uU) {
+       let FU = 0;
+       for (const gU in UU.unlocks) {
+         var aU;
+         (null === (aU = (0, tU.i)(gU)) || void 0 === aU ? void 0 : aU.scope) === uU && FU++
+       }
+       return FU
```

#### 52. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1384-L1393` → after: `L700-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L700-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L700-L722) · [Before (L1384-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1384-L1393)

```diff
-     function wU(UU, oU, yU) {
-       const DU = function(UU, oU) {
-           for (const [RU, DU] of Object.entries(VU.c)) {
-             var yU;
-             if (!(0, kU.e)(DU.cosmetics, UU) || !TU(DU.cosmetics, oU)) continue;
-             const VU = null !== (yU = pU(RU)) && void 0 !== yU ? yU : DU.cosmeticPack;
-             if (Object.entries(DU.cosmetics).every((UU => {
-                 let [yU, RU] = UU;
-                 return !ZU(yU, RU, oU) || (0, qU.b)(VU, yU, RU)
-               })) && mU(VU, oU)) return VU
+     function gU(UU) {
+       const {
+         creatorSet: uU
+       } = UU, FU = [];
+       if (uU) {
+         const {
+           scope: gU,
+           name: pU
+         } = uU.game, nU = uU.achievements.map((uU => {
+           const FU = (0, tU.f)(gU, uU.id),
+             aU = Object.hasOwn(UU.unlocks, FU) ? UU.unlocks[FU] : null,
+             pU = Object.hasOwn(UU.counters, FU) ? UU.counters[FU] : 0;
+           return {
+             key: FU,
+             scope: gU,
+             id: uU.id,
+ ... (7 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1395-L1413` → after: `L724-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L724-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L724-L732) · [Before (L1395-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1395-L1413)

```diff
-           return null
-         }(oU, yU),
-         nU = null === DU ? [] : [{
-           kind: "characters",
-           pack: DU
-         }],
-         hU = "characters" === UU ? MU.u : [UU, ...MU.u.filter((oU => oU !== UU))];
-       for (const VU of hU) {
-         const UU = oU[VU];
-         if (void 0 === UU || null !== DU && (0, qU.b)(DU, VU, UU)) continue;
-         const kU = CU(VU, UU, yU);
-         if (null === kU) continue;
-         const MU = void 0 === (0, RU.e)(kU) ? -1 : nU.findIndex((UU => UU.pack === kU)); - 1 === MU ? nU.push({
-           kind: VU,
-           pack: kU
-         }) : nU[MU] = {
- ... (3 more removed lines; see GitHub link above)
+         }));
+         FU.push({
+           scope: gU,
+           name: pU,
+           current: !0,
+           unlocked: aU(UU, gU),
+           total: nU.length,
+           achievements: [...nU.filter((UU => null !== UU.unlockedAt)), ...nU.filter((UU => null === UU.unlockedAt))]
+         })
```

#### 54. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1417` → after: `L744-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L744-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/252.js#L744-L761) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/252.js#L1417)

```diff
-   }
+ 
+     function pU(UU, uU) {
+       const FU = (0, tU.i)(uU);
+       if (!FU || !(0, tU.h)(FU.scope)) return null;
+       const [aU] = gU(UU), pU = null !== aU && void 0 !== aU && aU.current && aU.scope === FU.scope ? aU.achievements.find((UU => UU.key === uU)) : void 0;
+       return pU ? {
+         ...pU,
+         gameName: aU.name
+       } : null
+     }
+   },
+   36838: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => tU
+     });
+     const tU = 10
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/253.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/253.js#L2)

```diff
- export const ids = [253];
+ export const ids = [250, 253];
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4` → after: `L4-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/253.js#L4-L234) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/253.js#L4)

```diff
-   36592: (UU, oU, yU) => {
+   54271: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       GameAchievementsPanel: () => yU,
+       default: () => EU
+     });
+     FU(39516);
+     var tU = FU(55),
+       aU = FU(1331),
+       gU = FU.n(aU),
+       pU = FU(1314),
+       nU = FU(39564),
+       NU = FU(44718),
+       dU = FU(1424),
+       AU = FU(44710),
+       oU = FU(1796),
+       WU = FU(1712),
+ ... (215 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L6-L8` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/253.js#L236) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/253.js#L6-L8)

```diff
-       c: () => kU,
-       d: () => DU,
-       g: () => RU
+       c: () => tU
```

#### 4. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L10-L163` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/253.js#L238) · [Before (L10-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/253.js#L10-L163)

```diff
-     let qU = "/";
- 
-     function RU(UU) {
-       qU = UU
-     }
- 
-     function DU() {
-       return qU
-     }
-     let VU = !1;
-     async function kU(UU, oU) {
-       if (!VU) {
-         VU = !0;
-         try {
-           const [{
-             reloadBloxd: qU
- ... (138 more removed lines; see GitHub link above)
+     const tU = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L2)

```diff
- export const ids = [254];
+ export const ids = [254, 645];
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L4-L7)

```diff
-   36623: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => RU,
-       f: () => DU
+   56179: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       CharacterCustomisationUI: () => nu
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L9-L20` → after: `L8-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L8-L115) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L9-L20)

```diff
-     var qU = yU(5101);
- 
-     function RU() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const UU = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const oU = new BroadcastChannel(qU.h);
-         oU.postMessage({
-           stored: UU
-         }), oU.close()
-       } catch {
-         return null
+     var tU = FU(55),
+       aU = FU(3450),
+       gU = FU(5510),
+       pU = FU(5483),
+       nU = FU(1342),
+       NU = FU(1345),
+       dU = FU(1331),
+       AU = FU.n(dU),
+       oU = FU(1487),
+       WU = FU(703),
+       KU = FU(692),
+       xU = FU(1424),
+       LU = FU(3516),
+       eU = FU(1906),
+       bU = FU(4089),
+       qU = FU(36857),
+ ... (92 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L26-L46` → after: `L138-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L138-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L138-L234) · [Before (L26-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L26-L46)

```diff
-       const oU = "object" === typeof UU && null !== UU ? UU.stored : null;
-       return "string" === typeof oU ? oU : null
-     }
-   },
-   36621: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => VU,
-       e: () => RU,
-       f: () => DU
-     });
-     var qU = yU(5101);
-     async function RU(UU, oU, yU) {
-       let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const DU = VU(await UU.getItem(qU.c, oU));
-       if (null === DU || RU()) return null;
-       const kU = await UU.getItem(qU.e, oU);
- ... (5 more removed lines; see GitHub link above)
+       let {
+         wornOutfit: uU,
+         onApply: FU,
+         onOverwrite: aU,
+         onDelete: gU
+       } = UU;
+       const {
+         t: pU
+       } = (0, xU.C)(), {
+         accountId: NU,
+         data: dU
+       } = (0, EU.i)(SU, !1), {
+         userContext: oU
+       } = (0, nU.b)();
+ 
+       function WU(UU) {
+ ... (81 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L50-L53` → after: `L240-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L240-L245) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L50-L53)

```diff
-     function DU(UU) {
-       return (0, qU.o)() ? Promise.resolve(null) : RU(UU, !1, (UU => {
-         console.error("Error removing temporary texture pack: ", UU)
-       }), qU.o)
+     function YU() {
+       (0, GU.p)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L57-L64` → after: `L249-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L249-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L249-L321) · [Before (L57-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L57-L64)

```diff
-       if ("object" !== typeof UU || null === UU) return null;
-       const oU = UU.metaData;
-       return "object" !== typeof oU || null === oU || "string" !== typeof oU.id ? null : UU
-     }
-   },
-   57043: (UU, oU, yU) => {
-     function qU(UU) {
-       return null === UU.gameSource ? "player" : "customGame"
+       let {
+         hU: uU,
+         EU: FU,
+         missingRanks: tU,
+         playerRanks: aU,
+         canBuy: gU,
+         closePopup: pU
+       } = UU;
+       const {
+         t: nU
+       } = (0, xU.C)(), NU = (0, PU.l)(Date.now()), dU = KU.n.find((UU => aU.includes(UU.rank))), AU = nU((void 0 === dU ? NU : (0, PU.j)(dU.id)).nameKey), {
+         title: oU,
+         subtitle: LU,
+         textOpts: eU,
+         soldRankUnlocks: bU
+       } = function(UU, uU, FU, tU) {
+ ... (57 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L66-L72` → after: `L323-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L323-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L323-L343) · [Before (L66-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L66-L72)

```diff
-     yU.d(oU, {
-       b: () => DU,
-       c: () => mU,
-       f: () => pU,
-       h: () => qU
-     });
-     const RU = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
+     var DU = FU(36846),
+       Uu = FU(36848),
+       uu = FU(3591);
+     const Fu = {
+       skin: "homePage:getTriedOnSkin",
+       hat: "homePage:getTriedOnHat",
+       head: "homePage:getTriedOnHead",
+       eyebrows: "homePage:getTriedOnEyebrows",
+       eyes: "homePage:getTriedOnEyes",
+       back: "homePage:getTriedOnBack",
+       body: "homePage:getTriedOnBody",
+       legs: "homePage:getTriedOnLegs",
+       shoes: "homePage:getTriedOnShoes",
+       cape: "homePage:getTriedOnCape",
+       nameColour: "homePage:getTriedOnNameColour",
+       profileEffect: "homePage:getTriedOnProfileEffect",
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L75` → after: `L346-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L346-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L346-L371) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L75)

```diff
-       return "" === UU || "string" === typeof UU && RU.test(UU)
+       let {
+         gets: uU
+       } = UU;
+       const {
+         t: FU
+       } = (0, xU.C)();
+       return (0, TU.jsx)("div", {
+         className: "CharCustomisationGetTriedOn",
+         children: uU.map((UU => {
+           let {
+             kind: uU,
+             pack: tU
+           } = UU;
+           return (0, TU.jsxs)(sU.r, {
+             className: "CharCustomisationGetPiece",
+             onClick: () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L79-L82` → after: `L376-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L376-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L376-L406) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L79-L82)

```diff
-       return "object" === typeof UU && null !== UU && ("earth" === UU.type || Object.entries(UU).every((UU => {
-         let [oU, yU] = UU;
-         return "type" === oU || DU(yU)
-       })))
+       let {
+         pack: uU,
+         ownedPacks: FU,
+         showStoreLink: tU = !1,
+         children: aU
+       } = UU;
+       const {
+         t: gU
+       } = (0, xU.C)(), pU = jU.e[uU].purchasable && !FU.includes(uU) && jU.y.includes(uU), nU = rU.l[uU];
+       return (0, TU.jsxs)("div", {
+         className: AU()("CosmeticPackGroup", {
+           CosmeticPackGroupLocked: pU
+         }),
+         children: [nU && (0, TU.jsx)(nU, {}), (0, TU.jsxs)("div", {
+           className: "CosmeticPackGroupLabel",
+           children: [(0, TU.jsx)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L93-L95` → after: `L521-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L521-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L521-L555) · [Before (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L93-L95)

```diff
-       if (UU.includes("\\") || kU.test(UU)) return !0;
-       const qU = [...UU.matchAll(MU)];
-       return qU.length !== (null !== (oU = null === (yU = UU.match(ZU)) || void 0 === yU ? void 0 : yU.length) && void 0 !== oU ? oU : 0) || !qU.every((UU => {
+       let {
+         selectedTab: dU
+       } = UU;
+       const CU = "characters" === dU ? "skin" : dU,
+         {
+           t: GU
+         } = (0, xU.C)(),
+         {
+           userContext: EU,
+           isUserContextUpdating: yU
+         } = (0, nU.b)(),
+         cU = (0, aU.d)(),
+         {
+           gameState: zU
+         } = (0, hU.m)(["gameState"]),
+         [JU, rU] = (0, tU.useState)({}),
+ ... (19 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L98` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L585) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L98)

```diff
-           groups: RU
+           undoable: FU
```

#### 12. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L100-L104` → after: `L587-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L587-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L587-L1070) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L100-L104)

```diff
-         return function(UU) {
-           try {
-             return nU.every((oU => {
-               const yU = new URL(UU, oU);
-               return "data:" === yU.protocol || TU.has(yU.origin) || hU.has(yU.href)
+         Object.keys(JU).length > 0 && rU({});
+         const tU = (0, Uu.e)(UU, Nu.current, qu, ((UU, uU) => (0, au.e)(Cu, UU, uU)));
+         FU ? tU.length > 0 && uu({
+           kind: "worn",
+           outfit: (0, qU.j)(Nu.current)
+         }) : uu(null);
+         for (const [aU, gU] of tU) Lu(aU, gU, !1);
+         tU.length > 0 && (0, DU.e)(EU, tU)
+       }(0, iU.c)("cosmeticsUpdated", (UU => {
+         let uU = !1;
+         for (const {
+             local: FU,
+             hU: tU,
+             EU: aU
+           }
+           of UU) {
+ ... (468 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L106-L107` → after: `L1072-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1072-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1072-L1117) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L106-L107)

```diff
-           } catch {
-             return !1
+           }), []);
+         return (0, tU.useImperativeHandle)(uU, (() => {
+           const UU = (UU, uU) => {
+             var FU;
+             (cU.current[UU] = uU, null !== qU && void 0 !== qU && qU[UU]) || (null === (FU = yU.current) || void 0 === FU || FU.setCosmetic(UU, uU), XU())
+           };
+           return {
+             updateCosmetic: UU,
+             setAllCosmetics(uU) {
+               for (const tU of gU.r) {
+                 var FU;
+                 UU(tU, null !== (FU = uU[tU]) && void 0 !== FU ? FU : (0, pU.e)(tU))
+               }
+             },
+             isReady() {
+               var UU, uU;
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L109-L110` → after: `L1119-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1119-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1119-L1232) · [Before (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L109-L110)

```diff
-         }(null !== (oU = null !== (yU = null !== (qU = null === RU || void 0 === RU ? void 0 : RU.doubleQuoted) && void 0 !== qU ? qU : null === RU || void 0 === RU ? void 0 : RU.singleQuoted) && void 0 !== yU ? yU : null === RU || void 0 === RU ? void 0 : RU.unquoted) && void 0  … [truncated]
-       }))
+         }), [qU, bU, XU]), (0, tU.useEffect)((() => {
+           const UU = NU.e.register(eU);
+           let uU = !0;
+           const FU = UU => {
+             const FU = yU.current,
+               tU = nU.i.openCharacter(GU.current, bU);
+             if (yU.current = tU, oU = tU, FU) {
+               FU.close();
+               const {
+                 width: UU,
+                 height: uU
+               } = EU.current;
+               UU > 0 && uU > 0 && tU.resize(UU, uU)
+             }
+             zU.current = {}, SU(!1), tU.ready.then((() => {
+               if (uU && yU.current === tU)
+ ... (98 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L113-L117` → after: `L1235-L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1235-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1235-L1236) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L113-L117)

```diff
-     function pU(UU) {
-       var oU, yU, qU, RU, kU, MU, ZU;
-       const nU = [...Object.values(null !== (oU = UU.textureOverrides) && void 0 !== oU ? oU : {}), ...Object.values(null !== (yU = UU.modelOverrides) && void 0 !== yU ? yU : {})],
-         TU = [...Object.values(null !== (qU = null === (RU = UU.customCss) || void 0 === RU ? void 0 : RU.fontFaces) && void 0 !== qU ? qU : {}), ...Object.values(null !== (kU = null === (MU = UU.customCss) || void 0 === MU ? void 0 : MU.classStyles) && void 0 !== kU ? kU : {})]. … [truncated]
-       return !nU.every(DU) || !Object.values(null !== (ZU = UU.skyBoxes) && void 0 !== ZU ? ZU : {}).every(VU) || TU.some((UU => "string" === typeof UU && PU(UU)))
+     function AU(UU, uU, FU) {
+       return null !== UU && !(0, tU.h)(aU.c, uU, FU, UU.collected, UU.ownedPacks)
```

#### 16. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L121-L137` → after: `L1240-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1240-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1240-L1243) · [Before (L121-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L121-L137)

```diff
-       if (null === UU || "player" === oU || !pU(UU)) return UU;
-       const yU = {
-         ...UU
-       };
-       return UU.textureOverrides && (yU.textureOverrides = wU(UU.textureOverrides, DU, "texture")), UU.modelOverrides && (yU.modelOverrides = wU(UU.modelOverrides, DU, "model")), UU.skyBoxes && (yU.skyBoxes = wU(UU.skyBoxes, VU, "sky")), UU.customCss && (yU.customCss = function(U … [truncated]
-         const oU = UU => wU(UU, (UU => "string" === typeof UU && !PU(UU)), "CSS"),
-           {
-             fontFaces: yU,
-             classStyles: qU
-           } = CU(UU) ? UU : {},
-           RU = {};
-         for (const [DU, VU] of Object.entries(CU(qU) ? qU : {})) RU[DU] = oU(VU);
-         return {
-           fontFaces: (Array.isArray(yU) ? yU : []).map(oU),
-           classStyles: RU
-         }
- ... (1 more removed lines; see GitHub link above)
+       return Object.entries(uU).some((uU => {
+         let [FU, tU] = uU;
+         return AU(UU, FU, tU)
+       }))
```

#### 17. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L141` → after: `L1247-L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1247-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1247-L1253) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L141)

```diff
-       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
+       let {
+         locked: uU,
+         children: FU
+       } = UU;
+       return uU ? (0, NU.jsx)(KU, {
+         children: FU
+       }) : FU
```

#### 18. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L144-L160` → after: `L1256-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1256-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1256-L1271) · [Before (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L144-L160)

```diff
-     function wU(UU, oU, yU) {
-       const qU = Object.entries(CU(UU) ? UU : {}),
-         RU = qU.filter((UU => {
-           let [, yU] = UU;
-           return !oU(yU)
-         }));
-       if (RU.length > 0) {
-         const UU = RU.map((UU => {
-           let [oU] = UU;
-           return oU
-         }));
-         console.warn(`Ignoring a custom game texture pack's ${yU} files that name another site: ${UU.join(", ")}`)
-       }
-       return Object.fromEntries(qU.filter((UU => {
-         let [, yU] = UU;
-         return oU(yU)
- ... (1 more removed lines; see GitHub link above)
+     function KU(UU) {
+       var uU;
+       let {
+         children: FU
+       } = UU;
+       const {
+         t: tU
+       } = (0, pU.C)(), {
+         userContext: aU
+       } = (0, nU.b)(), dU = null !== (uU = aU.dailyDrop) && void 0 !== uU && uU.hidden ? tU("dailyDrop:lockedFromHidden") : tU("dailyDrop:lockedFrom");
+       return (0, NU.jsx)(gU.e, {
+         tooltipInner: (0, NU.jsx)(NU.Fragment, {
+           children: dU
+         }),
+         children: FU
+       })
```

#### 19. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L163` → after: `L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1274) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L163)

```diff
-   57052: (UU, oU, yU) => {
+   36846: (UU, uU, FU) => {
```

#### 20. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L165-L167` → after: `L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1276) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L165-L167)

```diff
-       e: () => pU,
-       g: () => FU,
-       j: () => KU
+       e: () => pU
```

#### 21. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L169-L190` → after: `L1278-L1282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1278-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1278-L1282) · [Before (L169-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L169-L190)

```diff
-     var qU = yU(1320),
-       RU = yU(2720),
-       DU = yU(5093),
-       VU = yU(5101),
-       kU = yU(36623),
-       MU = yU(36621),
-       ZU = yU(57043),
-       nU = yU(44193),
-       TU = yU(44170),
-       hU = yU(6537);
-     const PU = {
-       pack: null,
-       gameSource: null
-     };
-     class pU {
-       constructor(UU) {
- ... (6 more removed lines; see GitHub link above)
+     var tU = FU(2400),
+       aU = FU(1849);
+     const gU = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
```

#### 22. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L192-L193` → after: `L1284-L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1284-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1284-L1293) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L192-L193)

```diff
-       current() {
-         return this.state
+       save(UU, uU) {
+         UU !== this.userContext && this.sendHeld(), this.userContext = UU;
+         for (const [tU, aU] of uU) this.pending.set(tU, aU);
+         if (null !== this.timer) return;
+         const FU = this.lastSentAt + 1100 - Date.now();
+         FU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), FU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 23. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L195-L217` → after: `L1295-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1295-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1295-L1296) · [Before (L195-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L195-L217)

```diff
-       playerState() {
-         return {
-           pack: this.playerPack,
-           gameSource: null
-         }
-       }
-       onPlayerPackChange(UU) {
-         return this.ownListeners.add(UU), () => {
-           this.ownListeners.delete(UU)
-         }
-       }
-       isUsingCustomGameTexturePack(UU) {
-         return (0, TU.f)(this.state, UU)
-       }
-       setGamePackConfirm(UU) {
-         this.confirmGamePack = UU
- ... (7 more removed lines; see GitHub link above)
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 24. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L219-L262` → after: `L1298-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1298-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1298-L1303) · [Before (L219-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L219-L262)

```diff
-       async setPlayerPack(UU) {
-         const oU = CU(UU) ? null : UU;
-         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(oU), this.change({
-           pack: oU,
-           gameSource: null
-         }, !1);
-         const yU = await this.storePlayerPack(oU);
-         return yU && this.announce(), yU
-       }
-       async packForGame(UU, oU, yU) {
-         let RU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
-         await this.readyWithin(Math.max(0, (null !== yU && void 0 !== yU ? yU : performance.now() + nU.b) - performance.now()));
-         const DU = ++this.picks,
-           VU = () => this.Np || this.picks !== DU || !RU(),
-           kU = () => {
-             this.Np || this.picks !== DU || RU() || this.usePlayerPack()
- ... (28 more removed lines; see GitHub link above)
+       send(UU) {
+         const uU = Array.from(this.pending, (UU => {
+           let [uU, FU] = UU;
+           return {
+             hU: uU,
+             EU: FU
```

#### 25. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L264-L347` → after: `L1305-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1305-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1305-L1307) · [Before (L264-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L264-L347)

```diff
-         } finally {
-           pU.clear()
-         }
-         if (null !== PU) return void(VU() || this.isUsingCustomGameTexturePack(MU) || !await this.retryAfterFailure(MU, PU.error) || VU() || await this.packForGame(UU, oU, void 0, RU));
-         if (VU()) return void kU();
-         null !== TU && (0, ZU.f)(TU.pack) && (this.host.warn(`the texture pack of ${MU} names files on other sites: the player's own shows`, null), TU = null);
-         const CU = null !== TU && null !== this.playerPack && (0, hU.b)(TU.pack, this.playerPack),
-           wU = null === TU || CU || await this.confirmed(TU.pack, MU) ? null : TU.key;
-         VU() ? kU() : (null !== wU && (this.skippedKey = wU, TU = null), null === TU ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
-           pack: TU.pack,
-           gameSource: TU.key
-         }, !0)))
-       }
-       endGamePack() {
-         this.picks++, this.usePlayerPack()
-       }
- ... (68 more removed lines; see GitHub link above)
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now(), aU.e.updateCosmetics(UU, uU).catch((UU => {
+           console.error("Failed to update cosmetics", UU)
```

#### 26. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L350-L416` → after: `L1310-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1310-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1310-L1319) · [Before (L350-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L350-L416)

```diff
-       takeStoredOwn(UU) {
-         if (this.playerPicked || this.Np) return;
-         if (this.ownChanges++, this.setOwn(wU(UU)), this.onGamePack) return;
-         const oU = {
-           pack: this.playerPack,
-           gameSource: null
-         };
-         0 === this.changes ? this.state = oU : this.change(oU, !1)
-       }
-       async update() {
-         const UU = this.playerPack,
-           oU = null === UU || void 0 === UU ? void 0 : UU.metaData.id;
-         if (!UU || !oU || !this.host.fetchLatest || oU === RU.c || oU === RU.r.CUSTOM) return;
-         const yU = RU.t[oU];
-         if (void 0 === yU || UU.metaData.version >= yU) return;
-         let qU;
- ... (51 more removed lines; see GitHub link above)
+     };
+ 
+     function pU(UU, uU) {
+       for (const [FU, tU] of uU) UU.setPlayerCosmetics(FU, tU);
+       if (null === tU.gameBridge.latest("connectedGame").websocketUrl) gU.save(UU, uU);
+       else
+         for (const [FU, aU] of uU) tU.gameBridge.send("updateMyCosmetic", {
+           hU: FU,
+           EU: aU
+         })
```

#### 27. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L418-L431` → after: `L1321-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1321-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1321-L1341) · [Before (L418-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L418-L431)

```diff
-     async function mU(UU, oU, yU) {
-       const qU = (0, MU.d)(await yU.fetchPack(oU));
-       if (null !== qU) return {
-         pack: qU,
-         key: oU
-       };
-       const RU = await yU.packKey(UU);
-       if (null === RU) return null;
-       const DU = (0, MU.d)(await yU.fetchPack(RU));
-       if (null === DU) throw new Error(`no texture pack at ${RU}`);
-       return {
-         pack: DU,
-         key: RU
-       }
+   },
+   36848: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => WU,
+       d: () => xU,
+       e: () => AU,
+       f: () => bU,
+       i: () => dU,
+       k: () => oU,
+       m: () => LU,
+       q: () => KU
+     });
+     var tU = FU(3509),
+       aU = FU(1900),
+       gU = FU(3516),
+       pU = FU(1906),
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L434-L435` → after: `L1344-L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1344-L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1344-L1352) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L434-L435)

```diff
-     function CU(UU) {
-       return null === UU || UU.metaData.id === RU.c
+     function AU(UU, uU, FU, tU) {
+       return Object.entries(UU).filter((UU => {
+         let [aU, gU] = UU;
+         return uU[aU] !== gU && !dU(aU, gU, FU) && !tU(aU, gU)
+       }))
+     }
+ 
+     function oU(UU, uU) {
+       return !(0, tU.D)(UU, uU)
```

#### 29. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L439-L440` → after: `L1356-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1356-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1356-L1359) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L439-L440)

```diff
-       const oU = (0, MU.d)(UU);
-       return CU(oU) ? null : oU
+       return Object.entries(UU).filter((UU => {
+         let [uU, FU] = UU;
+         return !(0, tU.x)(uU, FU)
+       }))
```

#### 30. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L442-L448` → after: `L1361-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1361-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1361-L1366) · [Before (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L442-L448)

```diff
-     async function KU(UU) {
-       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DU.e;
-       if (null === UU.pack) return null;
-       const {
-         packAssets: qU
-       } = await Promise.all([yU.e(256), yU.e(57)]).then((() => yU(66978)));
-       return qU(UU, oU)
+ 
+     function KU(UU, uU) {
+       return oU(UU, uU) && WU(UU).some((UU => {
+         let [FU, aU] = UU;
+         return (0, tU.G)(FU, aU, uU)
+       }))
```

#### 31. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L452-L457` → after: `L1370-L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1370-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/254.js#L1370-L1415) · [Before (L452-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/254.js#L452-L457)

```diff
-       const oU = (0, VU.s)();
-       return null === oU ? () => {} : (oU.onmessage = oU => {
-         UU.readPlayerPack((0, kU.f)(oU.data))
-       }, () => {
-         oU.close()
-       })
+       return aU.q.find((uU => (0, aU.i)(uU) === UU))
+     }
+ 
+     function LU(UU, uU) {
+       return aU.y.includes(UU) && null === (0, tU.n)(UU, uU)
+     }
+ 
+     function eU(UU, uU, FU) {
+       var aU;
+       if (!dU(UU, uU, FU)) return null;
+       const pU = (0, gU.i)(UU, uU).cosmeticPack;
+       return LU(pU, FU) ? pU : null !== (aU = (0, tU.h)(UU, uU).find((UU => LU(UU, FU)))) && void 0 !== aU ? aU : null
+     }
+ 
+     function bU(UU, uU, FU) {
+       const gU = function(UU, uU) {
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4-L9` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/255.js#L4-L8) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/255.js#L4-L9)

```diff
-   36626: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       packDisplayName: () => mU,
-       packModelMessage: () => CU,
-       packModelSummary: () => KU,
-       refusedPackModels: () => wU
+   36915: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => nU,
+       i: () => gU,
+       m: () => aU
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L11-L18` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/255.js#L10) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/255.js#L11-L18)

```diff
-     var qU = yU(36631),
-       RU = yU(36635);
-     const DU = "DRACO",
-       VU = 0,
-       kU = 1,
-       MU = 0,
-       ZU = 1,
-       nU = 32768;
+     let tU = "/";
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L21-L82` → after: `L13-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L13-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/255.js#L13-L38) · [Before (L21-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/255.js#L21-L82)

```diff
-       const oU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
-       let yU = 0;
-       const qU = () => {
-           if (yU >= UU.byteLength) throw new RangeError("past the stream");
-           return UU[yU++]
-         },
-         RU = () => {
-           if (yU + 4 > UU.byteLength) throw new RangeError("past the stream");
-           const qU = oU.getUint32(yU, !0);
-           return yU += 4, qU
-         },
-         TU = () => {
-           let UU = 0;
-           for (let oU = 0; oU < 35; oU += 7) {
-             const yU = qU();
-             if (UU += (127 & yU) * 2 ** oU, 0 === (128 & yU)) return UU
- ... (46 more removed lines; see GitHub link above)
+       tU = UU
+     }
+ 
+     function gU() {
+       return tU
+     }
+     let pU = !1;
+     async function nU(UU, uU) {
+       if (!pU) {
+         pU = !0;
+         try {
+           const [{
+             reloadBloxd: tU
+           }, {
+             NotificationProvider: aU
+           }] = await Promise.all([Promise.resolve().then((() => FU(2155))), Promise.resolve().then((() => FU(1667)))]);
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L84-L93` → after: `L40-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L40-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/255.js#L40-L58) · [Before (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/255.js#L84-L93)

```diff
-         if (pU !== ZU) return null;
-         qU(), hU < 2 && TU();
-         const wU = TU();
-         return {
-           faces: TU(),
-           vertices: wU,
-           minor: hU
-         }
-       } catch {
-         return null
+         pU = !1
+       }
+     }
+   },
+   44574: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => AU,
+       g: () => pU,
+       j: () => NU,
+       n: () => gU,
+       o: () => nU,
+       q: () => dU
+     });
+     let tU = null,
+       aU = null;
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L97-L116` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/255.js#L62-L64) · [Before (L97-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/255.js#L97-L116)

```diff
-     function hU(UU, oU, yU) {
-       var qU, RU;
-       if (null === (qU = null === (RU = UU.extensionsUsed) || void 0 === RU ? void 0 : RU.includes("KHR_draco_mesh_compression")) || void 0 === qU || !qU) return null;
-       for (const mU of null !== (DU = UU.meshes) && void 0 !== DU ? DU : []) {
-         var DU;
-         for (const qU of mU.primitives) {
-           var VU, kU, MU, ZU, nU, hU;
-           const RU = null === (VU = qU.extensions) || void 0 === VU ? void 0 : VU.KHR_draco_mesh_compression;
-           if ("object" !== typeof RU || null === RU) continue;
-           const DU = null === (kU = UU.bufferViews) || void 0 === kU ? void 0 : kU[RU.bufferView];
-           if (null === oU || void 0 === DU) return PU;
-           const mU = null !== (MU = DU.byteOffset) && void 0 !== MU ? MU : 0,
-             CU = TU(oU.subarray(mU, mU + DU.byteLength));
-           if (null === CU && !yU) continue;
-           const wU = null !== (ZU = UU.accessors) && void 0 !== ZU ? ZU : [],
-             KU = null === (nU = wU[qU.attributes.POSITION]) || void 0 === nU ? void 0 : nU.count,
- ... (4 more removed lines; see GitHub link above)
+     function pU() {
+       return null === aU ? null : {
+         ...aU
```

#### 6. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L125` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/255.js#L70-L72) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/255.js#L125)

```diff
-       return null !== (oU = UU.name) && void 0 !== oU ? oU : UU.fromFolderName || UU.id
+       null !== (uU = tU) && void 0 !== uU && uU(UU) && (aU = {
+         ...UU
+       })
```

#### 7. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L128-L129` → after: `L75-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L75-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/255.js#L75-L81) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/255.js#L128-L129)

```diff
-     function CU(UU, oU, yU) {
-       return `Texture pack "${UU}": model "${oU}" was not loaded because it ${yU}. The default model is used instead.`
+     function NU() {
+       return "undefined" === typeof location ? null : function(UU) {
+         const uU = new URLSearchParams(UU).get("renderDistanceMax");
+         if (null === uU || !/^\d{1,2}$/.test(uU)) return null;
+         const FU = Number(uU);
+         return FU >= 1 && FU <= 64 ? FU : null
+       }(location.search)
```

#### 8. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L132-L151` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/255.js#L84-L87) · [Before (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/255.js#L132-L151)

```diff
-     function wU(UU, oU, yU) {
-       let {
-         strictDraco: DU = !1
-       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const VU = {};
-       for (const [kU, MU] of Object.entries(oU)) {
-         let oU;
-         if (MU.startsWith("data:")) try {
-           const UU = new Uint8Array((0, RU.y)(MU));
-           if (oU = (0, qU.b)(UU), null === oU) {
-             const {
-               json: yU,
-               bin: qU
-             } = (0, RU.J)(UU);
-             oU = hU(yU, qU, DU)
-           }
- ... (4 more removed lines; see GitHub link above)
+     function dU(UU, uU) {
+       return null === uU ? UU : {
+         horizontal: Math.min(UU.horizontal, uU),
+         vertical: UU.vertical
```

#### 9. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L156-L161` → after: `L134-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L134-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/255.js#L134-L162) · [Before (L156-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/255.js#L156-L161)

```diff
-     function KU(UU, oU) {
-       const yU = Object.keys(oU);
-       if (0 === yU.length) return null;
-       if (1 === yU.length) return CU(UU, yU[0], oU[yU[0]]);
-       const qU = yU.map((UU => `"${UU}" ${oU[UU]}`)).join("; ");
-       return `Texture pack "${UU}": ${yU.length} models were not loaded (${qU}). The default models are used instead.`
+     function NU() {
+       return gU
+     }
+ 
+     function dU(UU) {
+       aU = UU, gU++, (0, tU.e)();
+       for (const uU of pU) uU()
+     }
+ 
+     function AU(UU) {
+       pU.add(UU)
+     }
+   },
+   44637: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => gU,
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/256.js#L4-L163) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/256.js#L4)

```diff
-   36631: (UU, oU, yU) => {
+   36956: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => aU,
+       h: () => gU
+     });
+     var tU = FU(5258);
+ 
+     function aU() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const UU = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const uU = new BroadcastChannel(tU.f);
+         uU.postMessage({
+           stored: UU
+         }), uU.close()
+       } catch {
+ ... (144 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L8` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/256.js#L167) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/256.js#L8)

```diff
-       h: () => QU
+       i: () => qU
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L10` → after: `L169-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L169-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/256.js#L169-L178) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/256.js#L10)

```diff
-     var qU = yU(36635);
+     var tU = FU(1299),
+       aU = FU(2769),
+       gU = FU(5242),
+       pU = FU(5258),
+       nU = FU(36956),
+       NU = FU(36948),
+       dU = FU(57681),
+       AU = FU(44644),
+       oU = FU(44622),
+       WU = FU(6665);
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L12-L334` → after: `L180-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L180-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/256.js#L180-L250) · [Before (L12-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/256.js#L12-L334)

```diff
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
-       },
-       DU = {
-         items: 1024,
-         perFile: 1024,
-         surfaces: 256,
-         few: 64,
- ... (307 more removed lines; see GitHub link above)
+       pack: null,
+       gameSource: null
+     };
+     class xU {
+       constructor(UU) {
+         this.host = UU, this.ready = void 0, this.state = KU, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
+       }
+       readyWithin(UU) {
+         return Promise.race([this.ready, new Promise((uU => {
+           setTimeout(uU, UU)
+         }))])
+       }
+       current() {
+         return this.state
+       }
+       playerState() {
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L337-L343` → after: `L253-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L253-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/256.js#L253-L262) · [Before (L337-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/256.js#L337-L343)

```diff
-           let wo = 0,
-             Ko = 0,
-             Fo = 0;
-           for (let qU = 0; qU < iU.length; qU++) {
-             const UU = iU[qU].mesh;
-             if (void 0 !== UU && Vo.has(qU))
-               for (const oU of fU[UU].primitives) Fo++, wo += EU[oU.attributes.POSITION].count, void 0 !== oU.indices && (Ko += EU[oU.indices].count)
+         }(2e4);
+         try {
+           const UU = await Promise.race([uU.packKey(NU), xU.passed]);
+           if (null !== UU && this.onGamePack && this.state.gameSource === UU) return void nU();
+           if (null !== UU && UU === this.skippedKey) return void(this.Rx || this.picks !== gU || this.usePlayerPack());
+           oU = null === UU ? null : await Promise.race([LU(NU, UU, uU), xU.passed])
+         } catch (qU) {
+           const UU = !this.Rx && this.picks === gU && this.holdsOtherGamePack(NU);
+           this.host.warn(`the texture pack of ${NU} didn't load: ${UU?"the player's own shows":"the pack in play stays"}`, qU), UU && this.usePlayerPack(), nU(), KU = {
+             error: qU
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L345-L359` → after: `L264-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L264-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/256.js#L264-L413) · [Before (L345-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/256.js#L345-L359)

```diff
-           const eo = null !== (LU = null !== (IU = wU(wo, RU.vertices, "vertices")) && void 0 !== IU ? IU : wU(Ko, RU.indices, "indices")) && void 0 !== LU ? LU : wU(Fo, RU.primitives, "primitives");
-           if (eo) return eo;
-           for (const qU of Uo) {
-             var so, ro;
-             if (void 0 !== qU.emissiveTexture) return "uses an emissive texture";
-             const oU = null !== (so = qU.alphaMode) && void 0 !== so ? so : "OPAQUE";
-             if ("OPAQUE" !== oU && "MASK" !== oU && "BLEND" !== oU) return kU;
-             const yU = null === (ro = qU.pbrMetallicRoughness) || void 0 === ro ? void 0 : ro.baseColorTexture;
-             if (yU) {
-               var ao, Oo, Jo, Go, Yo;
-               const oU = null !== (ao = UU.extensionsUsed) && void 0 !== ao && ao.includes("KHR_texture_transform") ? null === (Oo = yU.extensions) || void 0 === Oo ? void 0 : Oo.KHR_texture_transform : void 0;
-               if (0 !== (null !== (Jo = yU.texCoord) && void 0 !== Jo ? Jo : 0) || 0 !== (null !== (Go = null === oU || void 0 === oU ? void 0 : oU.texCoord) && void 0 !== Go ? Go : 0)) return "uses a second UV set";
-               const qU = oo[yU.index];
-               if (!qU || !KU(qU.source, yo.length) || void 0 !== qU.sampler && !KU(qU.sampler, null === (Yo = UU.samplers) || void 0 === Yo ? void 0 : Yo.length)) return kU
-             }
+         } finally {
+           xU.clear()
+         }
+         if (null !== KU) return void(pU() || this.isUsingCustomGameTexturePack(NU) || !await this.retryAfterFailure(NU, KU.error) || pU() || await this.packForGame(UU, uU, void 0, aU));
+         if (pU()) return void nU();
+         null !== oU && (0, dU.g)(oU.pack) && (this.host.warn(`the texture pack of ${NU} names files on other sites: the player's own shows`, null), oU = null);
+         const eU = null !== oU && null !== this.playerPack && (0, WU.d)(oU.pack, this.playerPack),
+           bU = null === oU || eU || await this.confirmed(oU.pack, NU) ? null : oU.key;
+         pU() ? nU() : (null !== bU && (this.skippedKey = bU, oU = null), null === oU ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: oU.pack,
+           gameSource: oU.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+ ... (134 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L361-L472` → after: `L415-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L415-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/256.js#L415-L427) · [Before (L361-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/256.js#L361-L472)

```diff
-           for (const qU of yo) {
-             if (void 0 !== qU.uri) return MU;
-             if (void 0 === qU.bufferView) return kU;
-             const yU = GU(UU, oU, qU.bufferView);
-             if (!yU) return kU;
-             if ("image/png" !== qU.mimeType) {
-               var Qo, Ao, Ho;
-               return `has ${OU(null!==(Qo=null!==(Ao={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(Ho=qU.mimeType)&&void 0!==Ho?Ho:""])&&void 0!==Ao?Ao:qU.mimeType)&&void 0!==Qo?Qo:"untyped")} image`
-             }
-             if (!aU(yU)) return `has ${OU(rU(yU))} image`;
-             const DU = new DataView(yU.buffer, yU.byteOffset, yU.byteLength),
-               VU = DU.getUint32(16),
-               ZU = DU.getUint32(20);
-             if (VU > RU.imageSide || ZU > RU.imageSide) return `has a ${VU} \xd7 ${ZU} image (the limit is ${RU.imageSide})`
-           }
-           return null
- ... (96 more removed lines; see GitHub link above)
+         }
+       }
+     }
+     async function LU(UU, uU, FU) {
+       const tU = (0, NU.b)(await FU.fetchPack(uU));
+       if (null !== tU) return {
+         pack: tU,
+         key: uU
+       };
+       const aU = await FU.packKey(UU);
+       if (null === aU) return null;
+       const gU = (0, NU.b)(await FU.fetchPack(aU));
+       if (null === gU) throw new Error(`no texture pack at ${aU}`);
```

#### 8. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L474-L487` → after: `L429-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L429-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/256.js#L429-L440) · [Before (L474-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/256.js#L474-L487)

```diff
-         json: kU,
-         bin: mU,
-         fileBytes: yU.byteLength
-       }
-     }
- 
-     function TU(UU) {
-       const oU = UU.slice(UU.indexOf(",") + 1),
-         yU = Uint8Array.fromBase64;
-       if (yU) return yU(oU).buffer;
-       const qU = atob(oU),
-         RU = new Uint8Array(qU.length);
-       for (let DU = 0; DU < qU.length; DU++) RU[DU] = qU.charCodeAt(DU);
-       return RU.buffer
+         pack: gU,
+         key: aU
+       }
+     }
+ 
+     function eU(UU) {
+       return null === UU || UU.metaData.id === aU.c
+     }
+ 
+     function bU(UU) {
+       const uU = (0, NU.b)(UU);
+       return eU(uU) ? null : uU
```

#### 9. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L490-L531` → after: `L443-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L443-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/256.js#L443-L458) · [Before (L490-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/256.js#L490-L531)

```diff
-       if (UU.startsWith("data:")) return TU(UU);
-       const oU = await fetch(UU);
-       if (!oU.ok) throw new VU(`fetching ${UU} failed: ${oU.status} ${oU.statusText}`);
-       return await oU.arrayBuffer()
-     }
-     const PU = {
-         5120: "i8",
-         5121: "u8",
-         5122: "i16",
-         5123: "u16",
-         5125: "u32",
-         5126: "f32"
-       },
-       pU = {
-         5120: 1,
-         5121: 1,
- ... (26 more removed lines; see GitHub link above)
+       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gU.c;
+       if (null === UU.pack) return null;
+       const {
+         packAssets: tU
+       } = await Promise.all([FU.e(258), FU.e(58)]).then((() => FU(67538)));
+       return tU(UU, uU)
+     }
+ 
+     function CU(UU) {
+       const uU = (0, pU.q)();
+       return null === uU ? () => {} : (uU.onmessage = uU => {
+         UU.readPlayerPack((0, nU.h)(uU.data))
+       }, () => {
+         uU.close()
+       })
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/257.js#L4)

```diff
-   36643: (UU, oU, yU) => {
+   36964: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L6-L15` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/257.js#L6-L9) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/257.js#L6-L15)

```diff
-       animatedBlockTextures: () => MU,
-       armourAtlasUrl: () => VU,
-       averageColors: () => ZU,
-       blockAtlasUrls: () => DU,
-       blockAtlasWidth: () => qU,
-       buildHash: () => TU,
-       builtTextureIndexFingerprint: () => nU,
-       imagesPerAtlas: () => RU,
-       outputHash: () => hU,
-       rotatedBlockTextures: () => kU
+       packDisplayName: () => LU,
+       packModelMessage: () => eU,
+       packModelSummary: () => qU,
+       refusedPackModels: () => bU
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L17-L11103` → after: `L11-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L11-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/257.js#L11-L162) · [Before (L17-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/257.js#L17-L11103)

```diff
-     const qU = 8,
-       RU = [256, 256, 256, 256, 256, 256, 130],
-       DU = [yU(36651), yU(36656), yU(36663), yU(36667), yU(36669), yU(36677), yU(36680)],
-       VU = yU(36684),
-       kU = {
-         "alloy_kiln_top[rot[1": yU(36690),
-         "alloy_kiln_top[rot[2": yU(36693),
-         "alloy_kiln_top[rot[3": yU(36702),
-         "alloy_kiln_top[rot[4": yU(36709),
-         "auto_bench_top[rot[1": yU(36714),
-         "auto_bench_top[rot[2": yU(36720),
-         "auto_bench_top[rot[3": yU(36725),
-         "auto_bench_top[rot[4": yU(36731),
-         "belt_tunnel_exit_top[rot[1": yU(36735),
-         "belt_tunnel_exit_top[rot[2": yU(36739),
-         "belt_tunnel_exit_top[rot[3": yU(36747),
- ... (11071 more removed lines; see GitHub link above)
+     var tU = FU(36972),
+       aU = FU(36975);
+     const gU = "DRACO",
+       pU = 0,
+       nU = 1,
+       NU = 0,
+       dU = 1,
+       AU = 32768;
+ 
+     function oU(UU) {
+       const uU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+       let FU = 0;
+       const tU = () => {
+           if (FU >= UU.byteLength) throw new RangeError("past the stream");
+           return UU[FU++]
+         },
+ ... (136 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L4-L6)

```diff
-   38575: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       WasmTextureWorker: () => KU
+   36972: (UU, uU, FU) => {
+     FU.d(uU, {
+       c: () => SU,
+       g: () => JU,
+       j: () => zU
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L8-L11` → after: `L10-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L10-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L10-L71) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L8-L11)

```diff
-     var qU = yU(727),
-       RU = yU(5038),
-       DU = yU(38577),
-       VU = yU.n(DU);
+     var tU = FU(36975);
+     const aU = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       gU = {
+         items: 1024,
+         perFile: 1024,
+ ... (46 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L13-L14` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L73-L74) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L13-L14)

```diff
-     function kU() {
-       return VU()('(()=>{var UU={d:(oU,yU)=>{for(var qU in yU)UU.o(yU,qU)&&!UU.o(oU,qU)&&Object.defineProperty(oU,qU,{enumerable:!0,get:yU[qU]})},o:(UU,oU)=>Object.prototype.hasOwnProperty.call(UU,oU),r:UU=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(U … [truncated]
+     function bU(UU, uU, FU) {
+       return UU > uU ? `has ${eU(UU)} ${FU} (the limit is ${eU(uU)})` : null
```

#### 4. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L22-L23` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L77-L78) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L22-L23)

```diff
-     function PU(UU) {
-       return "" === UU ? [] : UU.split("\0")
+     function qU(UU, uU) {
+       return Number.isInteger(UU) && UU >= 0 && UU < (null !== uU && void 0 !== uU ? uU : 0)
```

#### 5. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L27-L28` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L82) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L27-L28)

```diff
-       if ("" !== UU)
-         for (const oU of UU.split("\n")) console.error(oU)
+       return Number.isInteger(UU) && UU >= 0
```

#### 6. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L32-L76` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L86) · [Before (L32-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L32-L76)

```diff
-       return async function(UU, oU) {
-         const yU = Object.keys(UU),
-           qU = [],
-           RU = new Map,
-           DU = new Uint32Array(yU.length);
-         for (const [VU, kU] of yU.entries()) {
-           const {
-             url: oU
-           } = UU[kU];
-           RU.has(oU) || (RU.set(oU, qU.length), qU.push(oU)), DU[VU] = RU.get(oU)
-         }
-         return {
-           sources: await oU(qU),
-           names: yU.join("\0"),
-           sourceOfName: DU
-         }
- ... (29 more removed lines; see GitHub link above)
+       return void 0 !== UU && (!Array.isArray(UU) || UU.length > uU)
```

#### 7. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L80-L81` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L90) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L80-L81)

```diff
-       const yU = nU.m.from(UU, oU ? nU.j.Optional : nU.j.Error);
-       return yU.code !== nU.j.Fetch && yU.code !== nU.j.Error && (0, ZU.f)(yU.message), yU
+       return "object" === typeof UU && null !== UU && Object.keys(UU).length > uU
```

#### 8. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L85` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L94-L95) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L85)

```diff
-       return UU.message ? new Error(`the texture worker failed: ${UU.message}`) : new nU.m(nU.j.Load, "the texture worker failed to start")
+       var uU;
+       return `${UU.normalized?"normalized ":""}${null!==(uU=tU.e[UU.componentType])&&void 0!==uU?uU:UU.componentType} ${UU.type}`
```

#### 9. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L87-L157` → after: `L97-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L97-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L97-L201) · [Before (L87-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L87-L157)

```diff
-     class KU {
-       constructor(UU) {
-         this.worker = UU, this.failure = void 0, this.abandonStep = null, UU.addEventListener("error", (UU => {
-           UU.preventDefault(), this.failure ??= wU(UU)
-         }))
-       }
-       static async generateRequired(UU, oU, yU, DU) {
-         let VU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nU.e,
-           ZU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const hU = (0, MU.o)();
-         if (null !== hU) throw CU(new nU.m(nU.j.Load, hU), !1);
-         let PU;
-         const wU = new AbortController;
-         try {
-           PU = new KU(function() {
-             try {
- ... (55 more removed lines; see GitHub link above)
+ 
+     function GU(UU) {
+       const uU = uU => {
+         var FU;
+         return null !== (FU = UU[uU]) && void 0 !== FU ? FU : -1
+       };
+       return 255 === uU(0) && 216 === uU(1) ? "JPEG" : 82 === uU(0) && 73 === uU(1) && 87 === uU(8) && 69 === uU(9) ? "WebP" : 171 === uU(0) && 75 === uU(1) && 84 === uU(2) && 88 === uU(3) ? "KTX2" : "non-PNG"
+     }
+ 
+     function PU(UU) {
+       return UU.length >= 24 && [137, 80, 78, 71, 13, 10, 26, 10].every(((uU, FU) => UU[FU] === uU)) && 73 === UU[12] && 72 === UU[13] && 68 === UU[14] && 82 === UU[15]
+     }
+ 
+     function hU(UU) {
+       return /^[aeiou]/i.test(UU) ? `an ${UU}` : `a ${UU}`
+     }
+ ... (89 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L164-L198` → after: `L204-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L204-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L204-L212) · [Before (L164-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L164-L198)

```diff
-             })(),
-             [FU, {
-               inputs: eU,
-               sources: lU
-             }] = await Promise.all([hU, CU]),
-             sU = [eU.blocks.buffer, eU.numbers.buffer, eU.index.buffer, eU.armour.buffer, lU.sourceOfName.buffer];
-           for (const UU of lU.sources) sU.push(UU.buffer);
-           const rU = [],
-             {
-               assets: aU,
-               layerCap: OU,
-               warnings: JU
-             } = await PU.request({
-               type: "required",
-               module: FU,
-               inputs: eU,
- ... (19 more removed lines; see GitHub link above)
+               return !1
+             }(UU, RU)) return nU;
+           const fU = null === (FU = UU.asset) || void 0 === FU ? void 0 : FU.version;
+           if ("string" !== typeof fU || !/^2\.\d+/.test(fU)) return `uses glTF version ${null!==fU&&void 0!==fU?fU:"(none)"}`;
+           const lU = null === (pU = UU.asset) || void 0 === pU ? void 0 : pU.minVersion;
+           if (void 0 !== lU && "2.0" !== lU) return `uses glTF version ${lU}`;
+           for (const tU of null !== (OU = UU.extensionsRequired) && void 0 !== OU ? OU : []) {
+             var OU;
+             if (!dU.has(tU)) return `requires the glTF extension ${tU}`
```

#### 11. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L200-L228` → after: `L214-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L214-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L214-L248) · [Before (L200-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L200-L228)

```diff
-         } catch (eU) {
-           var FU;
-           throw wU.abort(), null === (FU = PU) || void 0 === FU || FU.terminate(), CU(eU, !1)
-         }
-       }
-       async generateOptional() {
-         let UU;
-         try {
-           UU = await this.request({
-             type: "optional"
-           }, [])
-         } catch (oU) {
-           throw CU(oU, !0)
-         } finally {
-           this.terminate()
-         }
- ... (13 more removed lines; see GitHub link above)
+           if (null !== (oU = UU.animations) && void 0 !== oU && oU.length) return "has animations";
+           if (null !== (eU = UU.skins) && void 0 !== eU && eU.length) return "uses skins";
+           const TU = null !== (CU = UU.buffers) && void 0 !== CU ? CU : [];
+           for (const [tU, aU] of TU.entries()) {
+             if (void 0 !== aU.uri) return NU;
+             if (tU > 0 || !uU) return nU
+           }
+           for (const [tU, aU] of(null !== (HU = UU.bufferViews) && void 0 !== HU ? HU : []).entries()) {
+             var HU;
+             if (!yU(UU, uU, tU) || !EU(aU)) return nU
+           }
+           const mU = null !== (zU = UU.accessors) && void 0 !== zU ? zU : [];
+           for (const tU of mU) {
+             if (void 0 !== tU.sparse) return "uses sparse accessors";
+             const uU = Number.isInteger(tU.count) ? bU(tU.count, aU.accessorElements, "elements in an accessor") : null;
+             if (uU) return uU;
+ ... (19 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L230-L240` → after: `L250-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L250-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L250-L273) · [Before (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L230-L240)

```diff
-             return RU
-           }(UU)
-       }
-       terminate() {
-         var UU;
-         this.worker.terminate(), null === (UU = this.abandonStep) || void 0 === UU || UU.call(this)
-       }
-       request(UU, oU, yU) {
-         return new Promise(((qU, RU) => {
-           if (void 0 !== this.failure) return void RU(this.failure);
-           let DU = nU.q.None,
+           const pu = new Set,
+             nu = UU => {
+               var uU;
+               return !pu.has(UU) && (pu.add(UU), (null !== (uU = VU[UU].children) && void 0 !== uU ? uU : []).every(nu))
+             };
+           for (const tU of null !== (Nu = wU[0].nodes) && void 0 !== Nu ? Nu : []) {
+             var Nu;
+             if (!qU(tU, VU.length) || au.has(tU) || !nu(tU)) return nU
+           }
+           for (const tU of VU) {
+             if (void 0 !== tU.matrix) return "uses node matrices";
+             if (void 0 !== tU.skin) return "uses skins";
+             if (void 0 !== tU.weights) return "uses morph targets";
+             if (void 0 !== tU.mesh && !qU(tU.mesh, DU.length)) return nU;
+             const UU = [
+               [tU.translation, 3],
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L243-L276` → after: `L276-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L276-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L276-L359) · [Before (L243-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L243-L276)

```diff
-           const MU = () => {
-             var UU;
-             null === (UU = kU) || void 0 === UU || UU.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
-           };
-           this.abandonStep = () => {
-             MU(), RU(new Error("the texture worker was terminated"))
-           }, this.worker.onmessage = oU => {
-             let {
-               data: ZU
-             } = oU;
-             var TU;
-             if ("progress" === ZU.type) return DU = ZU.stage, VU = ZU.wasmBytes, void(null === (TU = kU) || void 0 === TU || TU.restart(DU === nU.q.Generating ? nU.h : nU.i));
-             "sheet" === ZU.type && yU ? yU(ZU.sheet, ZU.pixels) : (MU(), "failed" === ZU.type ? RU(ZU.moduleLoad ? new nU.m(nU.j.Load, ZU.reason) : function(UU, oU) {
-               let {
-                 reason: yU,
-                 stack: qU
- ... (18 more removed lines; see GitHub link above)
+           for (const aU of DU) {
+             if (void 0 !== aU.weights) return "uses morph targets";
+             if (0 === aU.primitives.length) return nU;
+             for (const FU of aU.primitives) {
+               var Ku, xu;
+               const aU = null !== (Ku = FU.mode) && void 0 !== Ku ? Ku : 4;
+               var Lu;
+               if (4 !== aU && 0 !== aU) return `uses ${null!==(Lu=xU[aU])&&void 0!==Lu?Lu:`mode ${aU}`} primitives`;
+               if (void 0 !== FU.targets) return "uses morph targets";
+               if (void 0 !== FU.material && !qU(FU.material, Uu.length)) return nU;
+               const gU = RU ? null === (xu = FU.extensions) || void 0 === xu ? void 0 : xu.KHR_draco_mesh_compression : void 0;
+               if (gU) {
+                 if (4 !== aU) return "uses Draco-compressed points";
+                 if (!yU(UU, uU, gU.bufferView) || "object" !== typeof gU.attributes) return nU
+               }
+               const pU = FU.attributes;
+ ... (68 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L278` → after: `L361-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L361-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L361-L379) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L278)

```diff
-         }))
+           for (const tU of Fu) {
+             if (void 0 !== tU.uri) return NU;
+             if (void 0 === tU.bufferView) return nU;
+             const FU = yU(UU, uU, tU.bufferView);
+             if (!FU) return nU;
+             if ("image/png" !== tU.mimeType) {
+               var cu, zu, Ju;
+               return `has ${hU(null!==(cu=null!==(zu={"image/jpeg":"JPEG","image/webp":"WebP","image/ktx2":"KTX2"}[null!==(Ju=tU.mimeType)&&void 0!==Ju?Ju:""])&&void 0!==zu?zu:tU.mimeType)&&void 0!==cu?cu:"untyped")} image`
+             }
+             if (!PU(FU)) return `has ${hU(GU(FU))} image`;
+             const gU = new DataView(FU.buffer, FU.byteOffset, FU.byteLength),
+               pU = gU.getUint32(16),
+               dU = gU.getUint32(20);
+             if (pU > aU.imageSide || dU > aU.imageSide) return `has a ${pU} \xd7 ${dU} image (the limit is ${aU.imageSide})`
+           }
+           return null
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L282-L283` → after: `L383-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L383-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L383-L395) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L282-L283)

```diff
-     function FU(UU, oU) {
-       return oU > 0 ? `${UU}, its module's memory ${Math.round(oU/2**20)} MiB` : UU
+     function SU(UU) {
+       const uU = zU(UU.byteLength);
+       if (uU) return uU;
+       try {
+         const {
+           json: uU,
+           bin: FU
+         } = (0, tU.u)(UU);
+         return JU(uU, FU)
+       } catch (FU) {
+         if (FU instanceof tU.j) return FU.reason;
+         throw FU
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L286` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L398) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L286)

```diff
-   38595: (UU, oU, yU) => {
+   36975: (UU, uU, FU) => {
```

#### 17. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L289-L291` → after: `L402-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L402-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L402-L409) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L289-L291)

```diff
-       g: () => RU,
-       i: () => DU,
-       m: () => VU
+       f: () => eU,
+       h: () => pU,
+       j: () => gU,
+       k: () => LU,
+       l: () => oU,
+       p: () => WU,
+       s: () => nU,
+       u: () => AU
```

#### 18. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L293-L294` → after: `L411-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L411-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L411-L422) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L293-L294)

```diff
-     const qU = 1024,
-       RU = 1024 * qU;
+     const tU = 1179937895,
+       aU = 1313821514;
+     class gU extends Error {
+       constructor(UU) {
+         super(`GLB refused: it ${UU}`), this.reason = UU, this.name = "GlbRefused"
+       }
+     }
+     class pU extends Error {
+       constructor(UU) {
+         super(UU), this.name = "GlbError"
+       }
+     }
```

#### 19. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L297` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L425) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L297)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, UU / RU)))
+       return Reflect.get(UU, "scene")
```

#### 20. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L301-L309` → after: `L431-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L431-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L431-L439) · [Before (L301-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L301-L309)

```diff
-       return (UU / RU).toFixed(1)
-     }
-   },
-   38577: UU => {
-     UU.exports = function(UU, oU, yU, qU) {
-       var RU = self || window;
-       try {
-         try {
-           var DU;
+       var uU;
+       const FU = UU instanceof Uint8Array ? UU : new Uint8Array(UU),
+         pU = function(UU) {
+           const uU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
+           if (UU.byteLength < 20 || uU.getUint32(0, !0) !== tU || 2 !== uU.getUint32(4, !0)) return null;
+           const FU = Math.min(uU.getUint32(8, !0), UU.byteLength),
+             gU = uU.getUint32(12, !0);
+           if (uU.getUint32(16, !0) !== aU || 20 + gU > FU) return null;
+           let pU;
```

#### 21. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L311-L313` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L441-L443) · [Before (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L311-L313)

```diff
-             DU = new RU.Blob([UU])
-           } catch (ZU) {
-             (DU = new(RU.BlobBuilder || RU.WebKitBlobBuilder || RU.MozBlobBuilder || RU.MSBlobBuilder)).append(UU), DU = DU.getBlob()
+             pU = JSON.parse((new TextDecoder).decode(UU.subarray(20, 20 + gU)))
+           } catch {
+             return null
```

#### 22. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L315-L324` → after: `L445-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L445-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/258.js#L445-L465) · [Before (L315-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/258.js#L315-L324)

```diff
-           var VU = RU.URL || RU.webkitURL,
-             kU = VU.createObjectURL(DU),
-             MU = new RU[oU](kU, yU);
-           return VU.revokeObjectURL(kU), MU
-         } catch (ZU) {
-           return new RU[oU]("data:application/javascript,".concat(encodeURIComponent(UU)), yU)
-         }
-       } catch (ZU) {
-         if (!qU) throw Error("Inline worker is not supported");
-         return new RU[oU](qU, yU)
+           return "object" === typeof pU && null !== pU ? {
+             json: pU,
+             jsonEnd: 20 + gU,
+             length: FU
+           } : null
+         }(FU);
+       if (null === pU) throw new gU(dU);
+       const nU = pU.json,
+         {
+           jsonEnd: AU,
+           length: oU
+         } = pU,
+         WU = new DataView(FU.buffer, FU.byteOffset, FU.byteLength);
+       let KU = -1,
+         xU = 0;
+       for (let tU = AU; tU < oU;) {
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L5-L209` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/259.js#L4-L15) · [Before (L5-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/259.js#L5-L209)

```diff
-   42847: (UU, oU, yU) => {
-     function qU() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function RU(UU) {
-       return UU instanceof Uint8Array && (!qU() || !Buffer.isBuffer(UU))
-     }
- 
-     function DU(UU) {
-       return UU instanceof ArrayBuffer
-     }
- 
-     function VU(UU) {
-       return !!qU() && Buffer.isBuffer(UU)
-     }
- ... (189 more removed lines; see GitHub link above)
+   36979: (UU, uU, FU) => {
+     FU.r(uU), FU.d(uU, {
+       animatedBlockTextures: () => NU,
+       armourAtlasUrl: () => pU,
+       averageColors: () => dU,
+       blockAtlasUrls: () => gU,
+       blockAtlasWidth: () => tU,
+       buildHash: () => oU,
+       builtTextureIndexFingerprint: () => AU,
+       imagesPerAtlas: () => aU,
+       outputHash: () => WU,
+       rotatedBlockTextures: () => nU
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L211-L3800` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/259.js#L17-L20) · [Before (L211-L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/259.js#L211-L3800)

```diff
-     var qU = yU(42974);
-     const RU = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       DU = [-1, 1, 2, 3, 4, 5, 6, 8],
-       VU = UU => {
-         if (!UU || UU.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const oU = new qU.b(UU),
-           yU = kU(oU),
-           {
-             frequencyIndex: RU,
-             sampleRate: VU
-           } = MU(oU),
-           ZU = oU.readBits(4);
-         let nU = null;
-         ZU >= 1 && ZU <= 7 && (nU = DU[ZU]);
-         let TU = yU,
-           hU = !1,
- ... (3574 more removed lines; see GitHub link above)
+     const tU = 8,
+       aU = [256, 256, 256, 256, 256, 256, 130],
+       gU = [FU(36983), FU(36991), FU(36999), FU(37008), FU(37013), FU(37022), FU(37025)],
+       pU = FU(37033),
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L3802-L4353` → after: `L22-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L22-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/259.js#L22-L305) · [Before (L3802-L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/259.js#L3802-L4353)

```diff
-         video: () => tU("vmhd", 0, 1, [rU(0), rU(0), rU(0), rU(0)]),
-         audio: () => tU("smhd", 0, 0, [rU(0), rU(0)]),
-         subtitle: () => tU("nmhd", 0, 0)
-       },
-       oo = () => vU("dinf", void 0, [yo()]),
-       yo = () => tU("dref", 0, 0, [JU(1)], [qo()]),
-       qo = () => tU("url ", 0, 1),
-       Ro = UU => {
-         const oU = UU.compositionTimeOffsetTable.length > 1 || UU.compositionTimeOffsetTable.some((UU => 0 !== UU.sampleCompositionTimeOffset));
-         return vU("stbl", void 0, [Do(UU), ao(UU), oU ? Qo(UU) : null, oU ? Ao(UU) : null, Jo(UU), Go(UU), Yo(UU), Oo(UU)])
-       },
-       Do = UU => {
-         let oU;
-         if ("video" === UU.type) oU = Vo(yy(UU.track.source._codec, UU.info.decoderConfig.codec), UU);
-         else if ("audio" === UU.type) {
-           const yU = Ry(UU.track.source._codec, UU.info.decoderConfig.codec, UU.muxer.isQuickTime);
- ... (536 more removed lines; see GitHub link above)
+         "alloy_kiln_top[rot[1": FU(37042),
+         "alloy_kiln_top[rot[2": FU(37045),
+         "alloy_kiln_top[rot[3": FU(37052),
+         "alloy_kiln_top[rot[4": FU(37055),
+         "auto_bench_top[rot[1": FU(37057),
+         "auto_bench_top[rot[2": FU(37063),
+         "auto_bench_top[rot[3": FU(37065),
+         "auto_bench_top[rot[4": FU(37067),
+         "belt_tunnel_exit_top[rot[1": FU(37069),
+         "belt_tunnel_exit_top[rot[2": FU(37074),
+         "belt_tunnel_exit_top[rot[3": FU(37081),
+         "belt_tunnel_exit_top[rot[4": FU(37089),
+         "belt_tunnel_top[rot[1": FU(37095),
+         "belt_tunnel_top[rot[2": FU(37100),
+         "belt_tunnel_top[rot[3": FU(37107),
+         "belt_tunnel_top[rot[4": FU(37110),
+ ... (268 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4356` → after: `L308-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L308-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/259.js#L308-L537) · [Before (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/259.js#L4356)

```diff
-         webvtt: "wvtt"
+         "Active Radar2": FU(38591),
+         "Active Radar3": FU(38593),
+         "Active Radar4": FU(38596),
+         "Active Radar5": FU(38599),
+         "Active Radar|meta|rot22": FU(38591),
+         "Active Radar|meta|rot23": FU(38593),
+         "Active Radar|meta|rot24": FU(38596),
+         "Active Radar|meta|rot25": FU(38599),
+         "Active Radar|meta|rot32": FU(38591),
+         "Active Radar|meta|rot33": FU(38593),
+         "Active Radar|meta|rot34": FU(38596),
+         "Active Radar|meta|rot35": FU(38599),
+         "Active Radar|meta|rot42": FU(38591),
+         "Active Radar|meta|rot43": FU(38593),
+         "Active Radar|meta|rot44": FU(38596),
+         "Active Radar|meta|rot45": FU(38599),
+ ... (214 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4359-L8246` → after: `L540-L10032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L540-L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/259.js#L540-L10032) · [Before (L4359-L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/259.js#L4359-L8246)

```diff
-         webvtt: UU => vU("vttC", [...kU.od.encode(UU.info.config.description)])
-       },
-       My = UU => {
-         (0, kU.S)(3 === UU.length);
-         let oU = 0;
-         for (let yU = 0; yU < 3; yU++) oU <<= 5, oU += UU.charCodeAt(yU) - 96;
-         return oU
-       };
-     var Zy = yU(43006),
-       ny = yU(43015);
-     const Ty = UU => {
-         const oU = UU.filePos,
-           yU = nU(UU, 9),
-           qU = new CU.b(yU);
-         if (4095 !== qU.readBits(12)) return null;
-         qU.skipBits(1);
- ... (3872 more removed lines; see GitHub link above)
+         Unloaded: [
+           [244, 0, 255],
+           [0, 0, 0]
+         ],
+         Dirt: [
+           [133, 98, 77],
+           [139, 102, 80],
+           [127, 92, 74]
+         ],
+         "Messy Dirt": [
+           [123, 87, 59],
+           [129, 90, 62],
+           [118, 81, 57]
+         ],
+         "Grass Block": [
+           [93, 141, 53],
+ ... (9477 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L8248-L8304` → after: `L10034-L11103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR10034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L10034-L11103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/259.js#L10034-L11103) · [Before (L8248-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/259.js#L8248-L8304)

```diff
-   43006: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => RU
-     });
-     var qU = yU(42948);
-     class RU {
-       constructor(UU, oU) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, UU._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = UU, UU._setMonotonicity(oU), UU._writerAcquired = !0
-       }
-       start() {
-         (0, qU.S)(!this.started), this.target._start(), this.started = !0
-       }
-       write(UU) {
-         (0, qU.S)(this.started && !this.finalized), this.maybeTrackWrites(UU), this.target._write(UU, this.pos), this.pos += UU.byteLength
-       }
- ... (41 more removed lines; see GitHub link above)
+   38591: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABFElEQVR42tWVsQrCQAyG+ziCqBR9J8FNF0FxFJ0ddHEsjoKbm+DsO1W+QsIlUlu5Q3RISf/+10v+JHfZbLEuscl0aUzwjMfpMSo3l3453ncqwwerCLABVkXPGBjfKgKrPAEsEYFAwsDCgDWLxjQbCfxyXnRVB3ww1QHA … [truncated]
+   },
+   38593: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABDElEQVR42q1VvQrCMBDu4wiiUvSdBDddBMVRdHbQxbE4Cm5ugrPvFPkqF+7Say7EDNeQy0e/n6NptdrsHWqx3IqifoXH/DwQdXiM3e0z+wGARmPXjEShh7MWAHQIwJvSAVEKU2SSTROwbobta4mC9j4HNI73iTs9ay8S … [truncated]
+   },
+   38596: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABFElEQVR42tVVMQrCQBDMcwRRCfonwU4bQbEUrS20sQyWgp2dYO2fInMwy+4aL4YcosUcd5shmZ1MNtlssS6ByXRpwHqGZbzvlJtLvzw9RgHYoxYIYOOwKnoGqOFaIgKe6QmoBQKEaGFasHRR22YtYV50A3BrgGfxAcXt … [truncated]
+   },
+   38599: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABDUlEQVR42q1VuwrCQBDM5wiiEvSfBDttBMVStLbQxjJYCnZ2grX/dDIHc9x7w+WKTcjusDszS+6aze6oEKv13gnmGzwev4U6vaZqeR05oQFAo3joJk4gh5oGAO0D0LU/IDtCJNlLpghA+203Nq35bXzAB8ld3q06P2c6 … [truncated]
+   },
+   38602: UU => {
+     UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAABACAYAAAAnBDaKAAAACXBIWXMAAAsTAAALEwEAmpwYAAABC0lEQVR42mPQN7b6jw8zgIjFq7b8L65qRcEgMbiCsJi0/zJyKv+f5Nn/f9UNYbt4BqEqAEn+vzT3///PF//fDJbDVACT/P+g6///nemYCkD2gowGYRAbRQHIQSABZIziSILepE44NLgZ/f+0IO//1/1z/ldbKmL6Aqbg … [truncated]
+   },
+   38608: UU => {
+ ... (1054 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/260.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/260.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073)

#### 1. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/260.js#L4)

```diff
-   44549: (UU, oU, yU) => {
+   39001: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/260.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/260.js#L6)

```diff
-       default: () => DU
+       WasmTextureWorker: () => qU
```

#### 3. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L8` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/260.js#L8-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/260.js#L8)

```diff
-     var qU = yU(38577),
+     var tU = FU(708),
+       aU = FU(5185),
+       gU = FU(39003),
```

#### 4. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L12` → after: `L14-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L14-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/260.js#L14-L301) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/260.js#L12)

```diff
-       return RU()('/*! For license information please see replayMoments.worker.66662c32.worker.js.LICENSE.txt */\n(()=>{var UU={6:(UU,oU,yU)=>{var qU=yU(15),RU=yU(32);UU.exports={Protocol:qU.Service,assemble:qU.assembleProtocol},RU.copyOwnProperties(qU,UU.exports)},15:(UU,oU,yU)= … [truncated]
+       return pU()('(()=>{var UU={d:(uU,FU)=>{for(var tU in FU)UU.o(FU,tU)&&!UU.o(uU,tU)&&Object.defineProperty(uU,tU,{enumerable:!0,get:FU[tU]})},o:(UU,uU)=>Object.prototype.hasOwnProperty.call(UU,uU),r:UU=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(U … [truncated]
+     }
+     var NU = FU(39007),
+       dU = FU(5218),
+       AU = FU(5242),
+       oU = FU(5235),
+       WU = FU(5193);
+ 
+     function KU(UU) {
+       return "" === UU ? [] : UU.split("\0")
+     }
+ 
+     function xU(UU) {
+       if ("" !== UU)
+         for (const uU of UU.split("\n")) console.error(uU)
+     }
+ ... (272 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/260.js` (Changed code · before: `L15` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-4cda4ba6f7318ce2a593317e3378685e922bacf61f65ccc3af787ed8dedc3073) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/260.js#L304) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/260.js#L15)

```diff
-   38577: UU => {
+   39003: UU => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/261.js` (rnibpp.06cc369f → gn1nl.b9ab5dee)

- **File**: `bundles/bloxd.io/chunks/js/261.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9)

#### 1. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L4-L43` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L5) · [Before (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L4-L43)

```diff
-   55957: (UU, oU, yU) => {
-     yU.r(oU), yU.d(oU, {
-       loadGlbAsset: () => Go,
-       loadGlbTree: () => Jo
-     });
-     var qU = yU(40832),
-       RU = yU(142),
-       DU = yU(1456);
- 
-     function VU(UU) {
-       return (0, RU.isDiscordClient)() ? `https://${DU.b.discordDomain}/${UU.href}` : UU.href
-     }
-     const kU = {
-       scriptUrl: VU(new yU.U(yU(55961))),
-       wasmBinaryUrl: VU(new yU.U(yU(55966)))
-     };
- ... (24 more removed lines; see GitHub link above)
+   43237: (UU, uU, FU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L45-L72` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L7) · [Before (L45-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L45-L72)

```diff
-       if (!wU) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
-       const {
-         scriptUrl: UU,
-         wasmBinaryUrl: oU
-       } = wU;
-       return KU ??= (0, MU.P)(oU), KU.catch((() => {
-         KU = null
-       })), sU.workersStarted++, Promise.all([KU, (0, pU.p)()]).then((oU => {
-         let [yU] = oU;
-         return new Promise(((oU, qU) => {
-           const RU = new TU;
-           RU.onerror = UU => {
-             RU.onmessage = null, RU.onerror = null, RU.terminate(), qU(new Error("Draco: the decode worker failed to start" + (UU.message ? `: ${UU.message}` : " (its script did not load)")))
-           }, RU.onmessage = UU => {
-             let {
-               data: yU
- ... (12 more removed lines; see GitHub link above)
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 3. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L76-L117` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L11) · [Before (L76-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L76-L117)

```diff
-       const oU = FU.indexOf(UU); - 1 !== oU && FU.splice(oU, 1);
-       const yU = eU.shift();
-       yU && GU(yU)
-     }
- 
-     function JU(UU, oU) {
-       UU.busy = !0, UU.releaseTimer && (clearTimeout(UU.releaseTimer), UU.releaseTimer = null);
-       UU.worker.then((yU => {
-         const qU = lU++;
-         yU.onmessage = RU => {
-           let {
-             data: DU
-           } = RU;
-           if (("decoded" === DU.id || "decodeError" === DU.id) && DU.seq === qU) {
-             if (yU.onmessage = null, yU.onerror = null, "decoded" === DU.id) return sU.decodes++, oU.resolve({
-               indices: DU.indices,
- ... (26 more removed lines; see GitHub link above)
+       return UU instanceof Uint8Array && (!tU() || !Buffer.isBuffer(UU))
```

#### 4. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L121-L148` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L15) · [Before (L121-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L121-L148)

```diff
-       const oU = FU.find((UU => !UU.busy));
-       if (oU) JU(oU, UU);
-       else {
-         if (rU ??= (0, PU.f)() ? 1 : function(UU, oU) {
-             const yU = UU ? Math.max(1, Math.min(Math.floor(.5 * UU), 4)) : 1;
-             return oU ? Math.min(yU, mU) : yU
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hU.isMobile)()), FU.length < rU) {
-           const oU = {
-             worker: aU(),
-             busy: !0,
-             releaseTimer: null
-           };
-           return FU.push(oU), sU.mostWorkers = Math.max(sU.mostWorkers, FU.length), void JU(oU, UU)
-         }
-         eU.push(UU)
-       }
- ... (12 more removed lines; see GitHub link above)
+       return UU instanceof ArrayBuffer
```

#### 5. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L163-L339` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L19) · [Before (L163-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L163-L339)

```diff
-       const oU = (0, bU.h)(UU.byteLength);
-       if (oU) throw new HU.r(oU);
-       const {
-         json: yU,
-         bin: qU
-       } = (0, HU.J)(UU), RU = (0, bU.e)(yU, qU);
-       if (RU) throw new HU.r(RU);
-       try {
-         return function(UU, oU) {
-           var yU, qU, RU, DU, VU, kU, MU, ZU, nU, TU, hU, PU, pU, mU, CU;
-           const wU = new Map,
-             KU = yU => {
-               let qU = wU.get(yU);
-               if (!qU) {
-                 var RU;
-                 const DU = UU.bufferViews[yU],
- ... (161 more removed lines; see GitHub link above)
+       return !!tU() && Buffer.isBuffer(UU)
```

#### 6. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L341-L359` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L21-L35) · [Before (L341-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L341-L359)

```diff
-     async function zU(UU, oU) {
-       var yU, qU;
-       const RU = UU.draco;
-       if (!RU) throw new HU.n("not a Draco primitive");
-       let DU;
-       try {
-         DU = await oU(RU.bufferView.bytes, RU.attributeIds, RU.expected)
-       } catch (ZU) {
-         throw new HU.n(`Draco decoding failed: ${ZU instanceof Error?ZU.message:String(ZU)}`)
-       }
-       const {
-         vertices: VU,
-         indices: kU,
-         components: MU
-       } = RU.expected;
-       if (DU.totalVertices !== VU || (null !== (yU = null === (qU = DU.indices) || void 0 === qU ? void 0 : qU.length) && void 0 !== yU ? yU : 0) !== kU || DU.attributes.some((UU => UU.size !== MU[UU.kind] || UU.data.length !== VU * UU.size))) throw new HU.n("Draco decoding gave  … [truncated]
- ... (3 more removed lines; see GitHub link above)
+     var nU = FU(43239).c,
+       NU = FU(43247).b,
+       dU = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     uU.e = function(UU) {
+       if (!aU(UU) && !gU(UU) && !pU(UU)) throw new TypeError(dU);
+       var uU = !1,
+         FU = !1;
+       aU(UU) ? uU = !0 : gU(UU) && (FU = !0, UU = new Uint8Array(UU));
+       var tU, nU, AU, oU = new NU(UU),
+         WU = oU.maxCompressedLength();
+       if (uU ? (tU = new Uint8Array(WU), AU = oU.compressToBuffer(tU)) : FU ? (tU = new ArrayBuffer(WU), nU = new Uint8Array(tU), AU = oU.compressToBuffer(nU)) : (tU = Buffer.alloc(WU), AU = oU.compressToBuffer(tU)), !tU.slice) {
+         var KU = new Uint8Array(Array.prototype.slice.call(tU, 0, AU));
+         if (uU) return KU;
+         if (FU) return KU.buffer;
+         throw new Error("Not implemented")
```

#### 7. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L361` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L37) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L361)

```diff
-       return DU
+       return tU.slice(0, AU)
```

#### 8. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L363` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L39-L41) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L363)

```diff
-     const vU = new WeakMap;
+   },
+   43247: (UU, uU) => {
+     var FU = new Array(15);
```

#### 9. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L366-L376` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L44) · [Before (L366-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L366-L376)

```diff
-       var yU;
-       const qU = null !== (yU = vU.get(UU)) && void 0 !== yU ? yU : oU(UU);
-       return vU.set(UU, qU), qU
-     }
- 
-     function gU(UU) {
-       const oU = UU.bufferView,
-         yU = 5125 === UU.componentType ? Uint32Array : Uint16Array,
-         qU = oU.bytes.buffer,
-         RU = oU.bytes.byteOffset + (UU.byteOffset || 0);
-       return RU % yU.BYTES_PER_ELEMENT !== 0 ? new yU(qU.slice(RU, RU + UU.count * yU.BYTES_PER_ELEMENT), 0) : new yU(qU, RU, UU.count)
+       return 506832829 * UU >>> uU
```

#### 10. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L380-L388` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L48) · [Before (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L380-L388)

```diff
-       if (UU.min && UU.max) return [new Float64Array(UU.min), new Float64Array(UU.max)];
-       const yU = oU.find((UU => {
-           let {
-             kind: oU
-           } = UU;
-           return "position" === oU
-         })),
-         qU = yU ? (0, AU.f)(yU, UU.count) : new Float32Array(0);
-       return (0, AU.r)(qU.length / 3, ((UU, oU) => qU[3 * UU + oU]))
+       return UU[uU] + (UU[uU + 1] << 8) + (UU[uU + 2] << 16) + (UU[uU + 3] << 24)
```

#### 11. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L391-L429` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L51-L53) · [Before (L391-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L391-L429)

```diff
-     function IU(UU) {
-       const oU = UU.attributes.map((UU => {
-           var oU, yU;
-           let {
-             kind: qU,
-             accessor: RU
-           } = UU;
-           const {
-             bufferView: DU,
-             numComponents: VU
-           } = RU;
-           if (!DU) {
-             return {
-               kind: qU,
-               data: tU(RU, (() => new Float32Array(VU * RU.count))),
-               offset: 0,
- ... (23 more removed lines; see GitHub link above)
+     function gU(UU, uU, FU) {
+       return UU[uU] === UU[FU] && UU[uU + 1] === UU[FU + 1] && UU[uU + 2] === UU[FU + 2] && UU[uU + 3] === UU[FU + 3]
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L431-L451` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L55-L60) · [Before (L431-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L431-L451)

```diff
-     function jU(UU, oU) {
-       const yU = oU.attributes.map((UU => {
-         let {
-           kind: oU,
-           data: yU,
-           size: qU,
-           byteOffset: RU,
-           byteStride: DU,
-           normalized: VU
-         } = UU;
-         return {
-           kind: oU,
-           data: yU,
-           offset: RU,
-           stride: DU,
-           components: qU,
- ... (5 more removed lines; see GitHub link above)
+     function pU(UU, uU, FU, tU, aU) {
+       return FU <= 60 ? (tU[aU] = FU - 1 << 2, aU += 1) : FU < 256 ? (tU[aU] = 240, tU[aU + 1] = FU - 1, aU += 2) : (tU[aU] = 244, tU[aU + 1] = FU - 1 & 255, tU[aU + 2] = FU - 1 >>> 8, aU += 3),
+         function(UU, uU, FU, tU, aU) {
+           var gU;
+           for (gU = 0; gU < aU; gU++) FU[tU + gU] = UU[uU + gU]
+         }(UU, uU, tU, aU, FU), aU + FU
```

#### 13. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L454-L456` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L63-L64) · [Before (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L454-L456)

```diff
-     function SU(UU) {
-       const oU = UU.lastIndexOf("/");
-       return oU < 0 ? UU : UU.substring(oU + 1)
+     function nU(UU, uU, FU, tU) {
+       return tU < 12 && FU < 2048 ? (UU[uU] = 1 + (tU - 4 << 2) + (FU >>> 8 << 5), UU[uU + 1] = 255 & FU, uU + 2) : (UU[uU] = 2 + (tU - 1 << 2), UU[uU + 1] = 255 & FU, UU[uU + 2] = FU >>> 8, uU + 3)
```

#### 14. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L459-L461` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L67-L69) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L459-L461)

```diff
-     function dU(UU) {
-       const oU = UU.lastIndexOf("/");
-       return oU < 0 ? "" : UU.substring(0, oU + 1)
+     function NU(UU, uU, FU, tU) {
+       for (; tU >= 68;) uU = nU(UU, uU, FU, 64), tU -= 64;
+       return tU > 64 && (uU = nU(UU, uU, FU, 60), tU -= 60), nU(UU, uU, FU, tU)
```

#### 15. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L464-L465` → after: `L72-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L72-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L72-L105) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L464-L465)

```diff
-     function uU(UU) {
-       return UU.name || `node${UU.index}`
+     function dU(UU, uU, nU, dU, AU) {
+       for (var oU = 1; 1 << oU <= nU && oU <= 14;) oU += 1;
+       var WU = 32 - (oU -= 1);
+       "undefined" === typeof FU[oU] && (FU[oU] = new Uint16Array(1 << oU));
+       var KU, xU = FU[oU];
+       for (KU = 0; KU < xU.length; KU++) xU[KU] = 0;
+       var LU, eU, bU, qU, CU, vU, iU, sU, GU, PU, hU = uU + nU,
+         EU = uU,
+         yU = uU,
+         cU = !0;
+       if (nU >= 15)
+         for (LU = hU - 15, bU = tU(aU(UU, uU += 1), WU); cU;) {
+           vU = 32, qU = uU;
+           do {
+             if (eU = bU, iU = vU >>> 5, vU += 1, qU = (uU = qU) + iU, uU > LU) {
+               cU = !1;
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L488-L490` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L109) · [Before (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L488-L490)

```diff
-       var oU, yU, qU, RU;
-       const DU = null !== (oU = UU.minFilter) && void 0 !== oU ? oU : 9987;
-       return 9729 === (null !== (yU = UU.magFilter) && void 0 !== yU ? yU : 9729) ? null !== (qU = EU[DU]) && void 0 !== qU ? qU : 3 : null !== (RU = WU[DU]) && void 0 !== RU ? RU : 4
+       this.array = UU
```

#### 17. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L492-L495` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L111-L129) · [Before (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L492-L495)

```diff
-     const iU = {
-       33071: 0,
-       33648: 2
-     };
+     AU.prototype.maxCompressedLength = function() {
+       var UU = this.array.length;
+       return 32 + UU + Math.floor(UU / 6)
+     }, AU.prototype.compressToBuffer = function(UU) {
+       var uU, FU = this.array,
+         tU = FU.length,
+         aU = 0,
+         gU = 0;
+       for (gU = function(UU, uU, FU) {
+           do {
+             uU[FU] = 127 & UU, (UU >>>= 7) > 0 && (uU[FU] += 128), FU += 1
+           } while (UU > 0);
+           return FU
+         }(tU, UU, gU); aU < tU;) gU = dU(FU, aU, uU = Math.min(tU - aU, 65536), UU, gU), aU += uU;
+       return gU
+     }, uU.b = AU
+ ... (3 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L497` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L131) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L497)

```diff
-     function fU(UU) {
+     function tU(UU, uU, FU, tU, aU) {
```

#### 19. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L499` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L133) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L499)

```diff
-       return null !== (oU = iU[null !== UU && void 0 !== UU ? UU : 10497]) && void 0 !== oU ? oU : 1
+       for (gU = 0; gU < aU; gU++) FU[tU + gU] = UU[uU + gU]
```

#### 20. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L502-L503` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L136-L138) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L502-L503)

```diff
-     function Uo(UU) {
-       return 9728 === UU.minFilter || 9729 === UU.minFilter
+     function aU(UU, uU, FU, tU) {
+       var aU;
+       for (aU = 0; aU < tU; aU++) UU[uU + aU] = UU[uU - FU + aU]
```

#### 21. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L507-L523` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L142) · [Before (L507-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L507-L523)

```diff
-       var oU, yU, qU;
-       const RU = Float64Array.from(null !== (oU = UU.scale) && void 0 !== oU ? oU : [1, 1, 1]);
-       return UU.hasCamera && (RU[0] = -1), {
-         translation: Float64Array.from(null !== (yU = UU.translation) && void 0 !== yU ? yU : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (qU = UU.rotation) && void 0 !== qU ? qU : [0, 0, 0, 1]),
-         scale: RU
-       }
-     }
- 
-     function yo(UU, oU) {
-       let {
-         translation: yU,
-         rotation: qU,
-         scale: RU
-       } = UU;
-       const DU = new Float32Array(16);
- ... (1 more removed lines; see GitHub link above)
+       this.array = UU, this.pos = 0
```

#### 22. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L525-L563` → after: `L144-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L144-L148) · [Before (L525-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L525-L563)

```diff
-     class qo {
-       constructor(UU, oU, yU, qU) {
-         this.model = UU, this.decode = oU, this.fileInfo = yU, this.uniqueRootUrl = qU, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const RU = new Set,
-           DU = (oU, yU) => {
-             const qU = UU.nodes[oU];
-             if (this.parents.has(qU)) throw new HU.n(`/nodes/${oU}: Invalid recursive node hierarchy`);
-             this.parents.set(qU, yU);
-             const VU = null === qU.mesh ? [] : UU.meshes[qU.mesh].primitives,
-               kU = VU.map((UU => {
-                 const oU = VU.length > 1;
-                 return {
-                   name: oU ? `${uU(qU)}_primitive${UU.index}` : uU(qU),
-                   node: qU,
-                   primitive: UU,
-                   part: oU,
- ... (23 more removed lines; see GitHub link above)
+     gU.prototype.readUncompressedLength = function() {
+       for (var UU, uU, FU = 0, tU = 0; tU < 32 && this.pos < this.array.length;) {
+         if (UU = this.array[this.pos], this.pos += 1, (uU = 127 & UU) << tU >>> tU !== uU) return -1;
+         if (FU |= uU << tU, UU < 128) return FU;
+         tU += 7
```

#### 23. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L565-L676` → after: `L150-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L150-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L150-L171) · [Before (L565-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L565-L676)

```diff
-       parentOf(UU) {
-         var oU;
-         return null !== (oU = this.parents.get(UU)) && void 0 !== oU ? oU : null
-       }
-       meshesUnder(UU) {
-         const oU = this.model.nodes.filter((UU => this.uses.has(UU)));
-         for (const qU of oU) {
-           const oU = this.uses.get(qU),
-             yU = oU.find((oU => oU.name === UU));
-           if (yU) return 1 === oU.length ? this.subtree(qU) : this.own.get(qU).includes(yU) ? [yU] : []
-         }
-         const yU = oU.find((oU => 1 !== this.uses.get(oU).length && uU(oU) === UU));
-         return yU ? this.subtree(yU) : null
-       }
-       subtree(UU) {
-         return [...this.own.get(UU), ...UU.children.flatMap((UU => this.subtree(this.model.nodes[UU])))]
- ... (96 more removed lines; see GitHub link above)
+       return -1
+     }, gU.prototype.uncompressToBuffer = function(UU) {
+       for (var uU, gU, pU, nU, NU = this.array, dU = NU.length, AU = this.pos, oU = 0; AU < NU.length;)
+         if (uU = NU[AU], AU += 1, 0 === (3 & uU)) {
+           if ((gU = 1 + (uU >>> 2)) > 60) {
+             if (AU + 3 >= dU) return !1;
+             pU = gU - 60, gU = 1 + ((gU = NU[AU] + (NU[AU + 1] << 8) + (NU[AU + 2] << 16) + (NU[AU + 3] << 24)) & FU[pU]), AU += pU
+           }
+           if (AU + gU > dU) return !1;
+           tU(NU, AU, UU, oU, gU), AU += gU, oU += gU
+         } else {
+           switch (3 & uU) {
+             case 1:
+               gU = 4 + (uU >>> 2 & 7), nU = NU[AU] + (uU >>> 5 << 8), AU += 1;
+               break;
+             case 2:
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L678-L680` → after: `L173-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L173-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L173-L180) · [Before (L678-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L678-L680)

```diff
-         }(yU, UU, RU),
-         MU = {};
-       oU.addPendingData(MU);
+           if (0 === nU || nU > oU) return !1;
+           aU(UU, oU, nU, gU), oU += gU
+         } return !0
+     }, uU.c = gU
+   },
+   39003: UU => {
+     UU.exports = function(UU, uU, FU, tU) {
+       var aU = self || window;
```

#### 25. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L682-L733` → after: `L182-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L182-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L182-L194) · [Before (L682-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L682-L733)

```diff
-         const yU = NU(await async function(UU, oU) {
-             return "string" !== typeof oU ? oU : UU.url.startsWith("data:") ? (0, HU.y)(UU.url) : await (0, HU.B)(UU.url)
-           }(kU, UU)),
-           MU = new qo(yU, qU, kU, function(UU, oU) {
-             let {
-               rootUrl: yU,
-               name: qU
-             } = UU;
-             return !yU.startsWith("file:") && qU ? yU : `${yU}${oU()}/`
-           }(kU, RU));
-         return await DU(MU), oU.importedMeshesFiles && (oU.loadingPluginName = "yE", VU && oU.importedMeshesFiles.push(kU.url)), MU
-       } finally {
-         oU.removePendingData(MU)
-       }
-     }
-     var Do = yU(40389),
- ... (36 more removed lines; see GitHub link above)
+         try {
+           var gU;
+           try {
+             gU = new aU.Blob([UU])
+           } catch (dU) {
+             (gU = new(aU.BlobBuilder || aU.WebKitBlobBuilder || aU.MozBlobBuilder || aU.MSBlobBuilder)).append(UU), gU = gU.getBlob()
+           }
+           var pU = aU.URL || aU.webkitURL,
+             nU = pU.createObjectURL(gU),
+             NU = new aU[uU](nU, FU);
+           return pU.revokeObjectURL(nU), NU
+         } catch (dU) {
+           return new aU[uU]("data:application/javascript,".concat(encodeURIComponent(UU)), FU)
```

#### 26. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L735-L747` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L196-L198) · [Before (L735-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L735-L747)

```diff
-         return DU
-       }
-       layoutVertexBuffer(UU, oU) {
-         let {
-           kind: yU,
-           offset: qU,
-           stride: RU,
-           components: DU,
-           glType: VU,
-           isNormalized: kU
-         } = oU;
-         const MU = this.kC.Ep();
-         return new((0, Do.c)().VertexBuffer)(MU, UU, yU, !1, void 0, RU, void 0, qU, DU, VU, kU, !0, void 0, !0)
+       } catch (dU) {
+         if (!tU) throw Error("Inline worker is not supported");
+         return new aU[uU](tU, FU)
```

#### 27. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L749-L763` → after: `L200-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L200-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L200-L234) · [Before (L749-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L749-L763)

```diff
-       load(UU, oU, yU) {
-         const qU = (0, Vo.d)(yU),
-           RU = UU => {
-             qU || (yU._delayInfo = yU._delayInfo || [], -1 === yU._delayInfo.indexOf(UU) && yU._delayInfo.push(UU))
-           },
-           DU = oU.draco;
-         if (DU) {
-           for (const UU in DU.attributeIds) RU(UU);
-           let VU = this.dracoGeometry.get(DU.bufferView.index);
-           return VU || (VU = this.viewBytes(DU.bufferView).then((async () => {
-             let RU;
-             try {
-               RU = await zU(oU, this.decode)
-             } catch (MU) {
-               throw new HU.n(`${UU}: ${MU instanceof Error?MU.message:String(MU)}`)
+     }
+   },
+   43372: (UU, uU, FU) => {
+     FU.d(uU, {
+       d: () => gU,
+       e: () => aU,
+       h: () => dU,
+       l: () => KU,
+       m: () => pU,
+       p: () => xU
+     });
+     var tU = FU(43380);
+     const aU = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       gU = [-1, 1, 2, 3, 4, 5, 6, 8],
+       pU = UU => {
+         if (!UU || UU.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+ ... (19 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L765-L772` → after: `L236-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L236-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L236-L244) · [Before (L765-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L765-L772)

```diff
-             const DU = jU(oU, RU);
-             if (qU) return DU;
-             const VU = Mo(oU.position),
-               kU = new((0, Do.c)().MirroredGeometry)(yU.name, this.kC);
-             VU && (kU._boundingInfo = VU, kU.useBoundingInfoFromGeometry = !0), DU.indexData && kU.setIndices(DU.indexData);
-             for (const UU of DU.vertexAttributes) kU.setVerticesBuffer(this.layoutVertexBuffer(UU.data, UU), DU.vertexCount);
-             return kU.link(DU), kU
-           })), this.dracoGeometry.set(DU.bufferView.index, VU)), VU
+             uU.pos = UU + 1
+           }
+         return null !== AU && AU > 1 && (WU = !1), {
+           objectType: FU,
+           coreObjectType: oU,
+           frequencyIndex: aU,
+           channelConfiguration: dU,
+           outputSampleRate: KU,
+           outputNumberOfChannels: WU && 1 === AU ? 2 : AU
```

#### 29. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L774-L777` → after: `L246-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L246-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L246-L288) · [Before (L774-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L774-L777)

```diff
-         const VU = [],
-           kU = IU(oU);
-         if (qU) return yU.isUnIndexed = !kU.indexData, yU.hasVertexAlpha = (0, ko.d)(oU), Promise.resolve(kU);
-         const MU = new((0, Do.c)().MirroredGeometry)(yU.name, this.kC),
+       },
+       nU = UU => {
+         const uU = UU.readBits(5);
+         return 31 === uU ? 32 + UU.readBits(6) : uU
+       },
+       NU = UU => {
+         const uU = UU.readBits(4);
+         return 15 === uU ? {
+           frequencyIndex: uU,
+           sampleRate: UU.readBits(24)
+         } : {
+           frequencyIndex: uU,
+           sampleRate: uU < aU.length ? aU[uU] : null
+         }
+       },
+       dU = UU => {
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L779-L815` → after: `L290-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L290-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L290-L301) · [Before (L779-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L779-L815)

```diff
-             indexData: ZU
-           } = kU;
-         ZU ? VU.push(this.viewBytes(oU.indices.bufferView).then((() => {
-           MU.setIndices(ZU)
-         }))) : yU.isUnIndexed = !0;
-         for (const [nU, {
-             kind: TU,
-             accessor: hU
-           }] of oU.attributes.entries()) RU(TU), VU.push(this.vertexBuffer(hU, kU.vertexAttributes[nU]).then((UU => {
-           if ("position" === UU.getKind()) {
-             const UU = Mo(hU);
-             UU && (MU._boundingInfo = UU, MU.useBoundingInfoFromGeometry = !0)
-           }
-           MU.setVerticesBuffer(UU, kU.vertexCount)
-         })));
-         return (0, ko.d)(oU) && (yU.hasVertexAlpha = !0), Promise.all(VU).then((() => (MU.link(kU), MU)))
- ... (21 more removed lines; see GitHub link above)
+             coreObjectType: aU,
+             frequencyIndex: gU,
+             channelConfiguration: pU
+           } = UU,
+           nU = aU - 1;
+         return FU.writeBits(12, 4095), FU.writeBits(1, 0), FU.writeBits(2, 0), FU.writeBits(1, 1), FU.writeBits(2, nU), FU.writeBits(4, gU), FU.writeBits(1, 0), FU.writeBits(3, pU), FU.writeBits(1, 0), FU.writeBits(1, 0), FU.writeBits(1, 0), FU.writeBits(1, 0), FU.skipBits(13), F … [truncated]
+           header: uU,
+           bitstream: FU
+         }
+       },
+       xU = (UU, uU) => {
+         UU.pos = 30, UU.writeBits(13, uU)
```

#### 31. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L817-L821` → after: `L303-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L303-L307) · [Before (L817-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L817-L821)

```diff
-     }
- 
-     function so(UU, oU) {
-       oU.position = UU.translation ? Po.cp.FromArray(UU.translation) : Po.cp.Zero(), oU.rotationQuaternion = UU.rotation ? Po.Quaternion.FromArray(UU.rotation) : Po.Quaternion.Identity(), oU.AT = UU.scale ? Po.cp.FromArray(UU.scale) : Po.cp.One()
-     }
+   },
+   43380: (UU, uU, FU) => {
+     FU.d(uU, {
+       e: () => tU
+     });
```

#### 32. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L823-L835` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L309-L310) · [Before (L823-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L823-L835)

```diff
-       constructor(UU, oU) {
-         if (this.kC = UU, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, oU) {
-           const oU = UU.Ep(),
-             yU = UU.fW.add((() => {
-               this.dispose()
-             })),
-             qU = oU.Xp.add((() => {
-               for (const UU of [...this.geometries, ...this.meshes, ...this.textures]) UU._rebuild()
-             }));
-           this.release = () => {
-             UU.fW.remove(yU), oU.Xp.remove(qU)
-           }
-         }
+       constructor(UU) {
+         this.bytes = UU, this.pos = 0
```

#### 33. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L837-L838` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L312-L313) · [Before (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L837-L838)

```diff
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
+       seekToByte(UU) {
+         this.pos = 8 * UU
```

#### 34. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L840-L848` → after: `L315-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L315-L320) · [Before (L840-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L840-L848)

```diff
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const UU of this.meshes) this.kC.vVU(UU);
-           for (const UU of this.materials) this.kC.addMaterial(UU);
-           for (const UU of this.geometries) this.kC.addGeometry(UU);
-           for (const UU of this.transformNodes) this.kC.addTransformNode(UU);
-           for (const UU of this.textures) this.kC.addTexture(UU)
-         }
+       readBit() {
+         const UU = Math.floor(this.pos / 8),
+           uU = this.bytes[UU] ?? 0,
+           FU = 7 - (7 & this.pos),
+           tU = (uU & 1 << FU) >> FU;
+         return this.pos++, tU
```

#### 35. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L850-L854` → after: `L322-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L322-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L322-L334) · [Before (L850-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L850-L854)

```diff
-       dispose() {
-         var UU;
-         for (const oU of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
-           for (const UU of oU.slice()) UU.dispose();
-           oU.length = 0
+       readBits(UU) {
+         if (1 === UU) return this.readBit();
+         let uU = 0;
+         for (let FU = 0; FU < UU; FU++) uU <<= 1, uU |= this.readBit();
+         return uU
+       }
+       writeBits(UU, uU) {
+         const FU = this.pos + UU;
+         for (let tU = this.pos; tU < FU; tU++) {
+           const UU = Math.floor(tU / 8);
+           let aU = this.bytes[UU];
+           const gU = 7 - (7 & tU);
+           aU &= ~(1 << gU), aU |= (uU & 1 << FU - tU - 1) >> FU - tU - 1 << gU, this.bytes[UU] = aU
```

#### 36. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L856` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L336) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L856)

```diff
-         null === (UU = this.release) || void 0 === UU || UU.call(this), this.release = null
+         this.pos = FU
```

#### 37. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L858-L861` → after: `L338-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L338-L342) · [Before (L858-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L858-L861)

```diff
-     }
-     class ao {
-       constructor(UU, oU, yU, qU, RU, DU, VU) {
-         this.asset = UU, this.kC = oU, this.tree = yU, this.geometryData = RU, this.materials = DU, this.lite = VU, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = qU ? yU : null
+       copyBits(UU, uU) {
+         let FU = 0;
+         for (; FU < UU - 7; FU += 8) this.writeBits(8, uU.readBits(8));
+         const tU = UU - FU;
+         tU > 0 && this.writeBits(tU, uU.readBits(tU))
```

#### 38. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L863-L872` → after: `L344-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L344-L348) · [Before (L863-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L863-L872)

```diff
-       create(UU) {
-         if (this.lite) return UU();
-         const oU = this.kC;
-         oU._blockEntityCollection = !!this.container;
-         try {
-           const oU = UU();
-           return this.container && (oU._parentContainer = this.container), oU
-         } finally {
-           oU._blockEntityCollection = !1
-         }
+       readAlignedByte() {
+         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
+         const UU = this.pos / 8,
+           uU = this.bytes[UU] ?? 0;
+         return this.pos += 8, uU
```

#### 39. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L874-L875` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L350-L351) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L874-L875)

```diff
-       node(UU, oU) {
-         return this.create((() => this.lite ? oU ? (0, po.f)(this.lite, UU) : (0, po.o)(this.lite, UU) : oU ? new((0, Do.c)().Mesh)(UU, this.kC) : new((0, Do.c)().TransformNode)(UU, this.kC)))
+       skipBits(UU) {
+         this.pos += UU
```

#### 40. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L877-L915` → after: `L353-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L353-L354) · [Before (L877-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L877-L915)

```diff
-       async load() {
-         var UU;
-         this.asset.model.json.nodes && this.createRoot();
-         const oU = this.lite ? null : this.kC,
-           yU = null !== (UU = null === oU || void 0 === oU ? void 0 : oU.blockMaterialDirtyMechanism) && void 0 !== UU && UU;
-         let qU;
-         oU && (oU.blockMaterialDirtyMechanism = !0);
-         try {
-           qU = this.loadScene()
-         } finally {
-           null === oU || void 0 === oU || oU._forceBlockMaterialDirtyMechanism(yU)
-         }
-         await qU;
-         const {
-           root: RU,
-           tree: DU
- ... (23 more removed lines; see GitHub link above)
+       getBitsLeft() {
+         return 8 * this.bytes.length - this.pos
```

#### 41. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L917-L947` → after: `L356-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L356-L358) · [Before (L917-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L917-L947)

```diff
-       loadNode(UU, oU) {
-         const yU = `/nodes/${UU.index}`,
-           qU = [],
-           RU = RU => {
-             if (Fo(RU, yU), so(UU, RU), UU.hasCamera && !this.kC.useRightHandedSystem) {
-               const {
-                 AT: UU
-               } = RU;
-               UU.set(-1, UU.y, UU.z)
-             }
-             for (const oU of UU.children) qU.push(this.loadNode(this.asset.model.nodes[oU], (UU => {
-               UU.parent = RU
-             })));
-             (yU => {
-               eo(yU, UU.extras), oU(yU)
-             })(RU)
- ... (15 more removed lines; see GitHub link above)
+       clone() {
+         const UU = new tU(this.bytes);
+         return UU.pos = this.pos, UU
```

#### 42. `bundles/bloxd.io/chunks/js/261.js` (Changed code · before: `L949-L959` → after: `L360-L7078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-701aecaa205282a5219a7b80a710c525dc41535680624cceeee508bbb1159da9) · [After (L360-L7078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/261.js#L360-L7078) · [Before (L949-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/261.js#L949-L959)

```diff
-       loadMesh(UU, oU, yU, qU) {
-         const RU = [],
-           DU = uU(oU);
-         if (1 === yU.primitives.length) {
-           const qU = yU.primitives[0];
-           RU.push(this.loadPrimitive(`${UU}/primitives/${qU.index}`, DU, qU, (UU => {
-             this.nodeObjects.set(oU.index, UU), this.nodePrimitives.set(oU.index, [UU])
-           })))
-         } else {
-           const qU = this.node(DU, !1);
-           this.nodeObjects.set(oU.index, qU);
+     }
+   },
+   43387: (UU, uU, FU) => {
+     FU.d(uU, {
+       b: () => DU,
+       f: () => NU,
+       i: () => Uu,
+       m: () => wU,
+       o: () => dU,
+       r: () => fU,
+       s: () => xu,
+       v: () => bU,
+       w: () => qU,
+       y: () => YU,
+       A: () => iU,
+       D: () => IU,
+ ... (6703 more added lines; see GitHub link above)
```
