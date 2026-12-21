# Changed — Bundle Modifications Report (Part 010 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `10 / 73` (**279** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (239 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 61. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1886-L1887` → after: `L1283-L1287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1283-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1283-L1287) · [Before (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1886-L1887)

```diff
-       releaseHeld() {
-         this.held && this.drainBacklog()
+       finite(EE) {
+         return this._addCheck({
+           kind: "finite",
+           message: RE.toString(EE)
+         })
```

#### 62. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1889-L1892` → after: `L1289-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1289-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1289-L1300) · [Before (L1889-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1889-L1892)

```diff
-       setTarget(kk) {
-         this.target = {
-           ...kk
-         }
+       safe(EE) {
+         return this._addCheck({
+           kind: "min",
+           inclusive: !0,
+           value: Number.MIN_SAFE_INTEGER,
+           message: RE.toString(EE)
+         })._addCheck({
+           kind: "max",
+           inclusive: !0,
+           value: Number.MAX_SAFE_INTEGER,
+           message: RE.toString(EE)
+         })
```

#### 63. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1894-L1897` → after: `L1302-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1302-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1302-L1305) · [Before (L1894-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1894-L1897)

```diff
-       distanceCeiling() {
-         return null === this.ceiling ? null : {
-           ...this.ceiling
-         }
+       get minValue() {
+         let EE = null;
+         for (const mE of this._def.checks) "min" === mE.kind && (null === EE || mE.value > EE) && (EE = mE.value);
+         return EE
```

#### 64. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1899-L1900` → after: `L1307-L1310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1307-L1310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1307-L1310) · [Before (L1899-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1899-L1900)

```diff
-       pacing() {
-         return null !== this.joinedAt && this.viewed && !this.loadsReleased
+       get maxValue() {
+         let EE = null;
+         for (const mE of this._def.checks) "max" === mE.kind && (null === EE || mE.value < EE) && (EE = mE.value);
+         return EE
```

#### 65. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1902-L1903` → after: `L1312-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1312-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1312-L1313) · [Before (L1902-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1902-L1903)

```diff
-       get waiting() {
-         return this.queue.length
+       get isInt() {
+         return !!this._def.checks.find((EE => "int" === EE.kind || "multipleOf" === EE.kind && DE.isInteger(EE.value)))
```

#### 66. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1905-L1906` → after: `L1315-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1315-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1315-L1322) · [Before (L1905-L1906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1905-L1906)

```diff
-       sessionStopped() {
-         this.queue.length > 0 && this.log(`${this.queue.length} waiting loads dropped: the session stopped`), this.queue.length = 0, this.held = !1, this.generation++, this.running = 0, this.draining = !1, this.pressureSince = null, this.cancelPump(), null !== this.joinedAt && th … [truncated]
+       get isFinite() {
+         let EE = null,
+           mE = null;
+         for (const XE of this._def.checks) {
+           if ("finite" === XE.kind || "int" === XE.kind || "multipleOf" === XE.kind) return !0;
+           "min" === XE.kind ? (null === mE || XE.value > mE) && (mE = XE.value) : "max" === XE.kind && (null === EE || XE.value < EE) && (EE = XE.value)
+         }
+         return Number.isFinite(mE) && Number.isFinite(EE)
```

#### 67. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1908-L1935` → after: `L1324-L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1324-L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1324-L1371) · [Before (L1908-L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1908-L1935)

```diff
-       sessionPace() {
-         const {
-           generation: kk
-         } = this;
-         return Rk => kk !== this.generation ? new Promise((() => {})) : this.pace(Rk)
-       }
-       check() {
-         if (null === this.joinedAt) return;
-         const kk = this.clock.now(),
-           Rk = kk - this.joinedAt,
-           jk = Rk >= 36e4,
-           rk = jk ? !this.gcHigh() : this.calm();
-         Rk >= 3e4 && this.signals.markBaseline(), kk - this.lastLogAt >= 3e4 && (this.lastLogAt = kk, this.logState(Rk)), !this.loadsReleased && Rk >= 18e4 && rk && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(Rk/1e3)} s after the join`), this.drainBacklo … [truncated]
-         const {
-           ceiling: Yk
-         } = this, Qk = this.reachableTarget(), wk = this.signals.sheds() > this.shedsAtJoin;
- ... (12 more removed lines; see GitHub link above)
+     }
+     Om.create = EE => new Om({
+       checks: [],
+       typeName: rm.ZodNumber,
+       coerce: (null === EE || void 0 === EE ? void 0 : EE.coerce) || !1,
+       ...WE(EE)
+     });
+     class pm extends xE {
+       constructor() {
+         super(...arguments), this.min = this.gte, this.max = this.lte
+       }
+       _parse(EE) {
+         this._def.coerce && (EE.data = BigInt(EE.data));
+         if (this._getType(EE) !== cE.bigint) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+ ... (32 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1941-L1945` → after: `L1374-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1374-L1375) · [Before (L1941-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1941-L1945)

```diff
-       scheduleCheck() {
-         var kk;
-         null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = this.clock.after(1e3, (() => {
-           this.stopCheck = null, this.check()
-         }))
+       gte(EE, mE) {
+         return this.setLimit("min", EE, !0, RE.toString(mE))
```

#### 69. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1947-L1951` → after: `L1377-L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1377-L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1377-L1378) · [Before (L1947-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1947-L1951)

```diff
-       logState(kk) {
-         const Rk = this.signals.gc(),
-           jk = this.signals.headroomBytes(),
-           Yk = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
-         this.log(`${Math.round(kk/1e3)} s: rings ${this.rings}, ceiling ${Yk}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===Rk?"-":Rk.full30s}${!0===(null===Rk||void 0===Rk?void 0:Rk.high)?" high":""}, headroom ` + (null === jk ? "- … [truncated]
+       gt(EE, mE) {
+         return this.setLimit("min", EE, !1, RE.toString(mE))
```

#### 70. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1953-L1960` → after: `L1380-L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1380-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1380-L1384) · [Before (L1953-L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1953-L1960)

```diff
-       snapshot() {
-         var kk, Rk;
-         return null === this.joinedAt ? {} : {
-           rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
-           rampRings: this.rings,
-           rampCeiling: null !== (kk = null === (Rk = this.ceiling) || void 0 === Rk ? void 0 : Rk.horizontal) && void 0 !== kk ? kk : -1,
-           rampPaced: this.pacing()
-         }
+       lte(EE, mE) {
+         return this.setLimit("max", EE, !0, RE.toString(mE))
+       }
+       lt(EE, mE) {
+         return this.setLimit("max", EE, !1, RE.toString(mE))
```

#### 71. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1962-L1964` → after: `L1386-L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1386-L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1386-L1395) · [Before (L1962-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1962-L1964)

```diff
-       calm() {
-         const kk = this.signals.gc();
-         return null === kk || kk.full30s <= 1 && !kk.high
+       setLimit(EE, mE, XE, uE) {
+         return new pm({
+           ...this._def,
+           checks: [...this._def.checks, {
+             kind: EE,
+             value: mE,
+             inclusive: XE,
+             message: RE.toString(uE)
+           }]
+         })
```

#### 72. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1966-L1968` → after: `L1397-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1397-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1397-L1401) · [Before (L1966-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1966-L1968)

```diff
-       gcHigh() {
-         var kk;
-         return !0 === (null === (kk = this.signals.gc()) || void 0 === kk ? void 0 : kk.high)
+       _addCheck(EE) {
+         return new pm({
+           ...this._def,
+           checks: [...this._def.checks, EE]
+         })
```

#### 73. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1970-L1972` → after: `L1403-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1403-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1403-L1408) · [Before (L1970-L1972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1970-L1972)

```diff
-       setCeiling(kk) {
-         this.ceiling = kk, this.onCeiling(null === kk ? null : {
-           ...kk
+       positive(EE) {
+         return this._addCheck({
+           kind: "min",
+           value: BigInt(0),
+           inclusive: !1,
+           message: RE.toString(EE)
```

#### 74. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1975-L1976` → after: `L1411-L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1411-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1411-L1417) · [Before (L1975-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1975-L1976)

```diff
-       end() {
-         this.endPacing(), this.drainBacklog()
+       negative(EE) {
+         return this._addCheck({
+           kind: "max",
+           value: BigInt(0),
+           inclusive: !1,
+           message: RE.toString(EE)
+         })
```

#### 75. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1978-L1981` → after: `L1419-L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1419-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1419-L1424) · [Before (L1978-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1978-L1981)

```diff
-       endPacing() {
-         var kk, Rk, jk;
-         this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = null, null !== this.ceiling && (Rk = this.ceiling, jk = Yk, Rk.horizontal === jk.horizontal && Rk.vertical === jk.vertical)  … [truncated]
-           ...Yk
+       nonpositive(EE) {
+         return this._addCheck({
+           kind: "max",
+           value: BigInt(0),
+           inclusive: !0,
+           message: RE.toString(EE)
```

#### 76. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1984-L2005` → after: `L1427-L1433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1427-L1433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1427-L1433) · [Before (L1984-L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1984-L2005)

```diff
-       drainBacklog() {
-         this.held = !1, this.draining = this.queue.length > 0, this.pump()
-       }
-       reachableTarget() {
-         return null === this.target ? null : this.signals.reachable(this.target)
-       }
-       pump() {
-         if (this.cancelPump(), this.held) return;
-         const kk = this.pacing() || this.draining;
-         for (; this.queue.length > 0 && (!kk || 0 === this.running);) {
-           if (this.pacing() && !this.calm()) {
-             const kk = this.clock.now();
-             if (this.pressureSince ??= kk, kk - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
-               this.stopPump = null, this.pump()
-             })))
-           }
- ... (6 more removed lines; see GitHub link above)
+       nonnegative(EE) {
+         return this._addCheck({
+           kind: "min",
+           value: BigInt(0),
+           inclusive: !0,
+           message: RE.toString(EE)
+         })
```

#### 77. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2007-L2009` → after: `L1435-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1435-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1435-L1440) · [Before (L2007-L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2007-L2009)

```diff
-       cancelPump() {
-         var kk;
-         null === (kk = this.stopPump) || void 0 === kk || kk.call(this), this.stopPump = null
+       multipleOf(EE, mE) {
+         return this._addCheck({
+           kind: "multipleOf",
+           value: EE,
+           message: RE.toString(mE)
+         })
```

#### 78. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2011-L2022` → after: `L1442-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1442-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1442-L1450) · [Before (L2011-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2011-L2022)

```diff
-       start(kk) {
-         this.running++;
-         const {
-           generation: Rk
-         } = this;
-         let jk = !1,
-           rk = null;
-         const Yk = () => {
-           var kk;
-           jk || (jk = !0, null === (kk = rk) || void 0 === kk || kk(), Rk === this.generation && (this.running--, this.pump()))
-         };
-         rk = this.clock.after(1e4, Yk), kk().finally(Yk)
+       get minValue() {
+         let EE = null;
+         for (const mE of this._def.checks) "min" === mE.kind && (null === EE || mE.value > EE) && (EE = mE.value);
+         return EE
+       }
+       get maxValue() {
+         let EE = null;
+         for (const mE of this._def.checks) "max" === mE.kind && (null === EE || mE.value < EE) && (EE = mE.value);
+         return EE
```

#### 79. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2025-L2027` → after: `L1453-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1453-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1453-L1474) · [Before (L2025-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2025-L2027)

```diff
- 
-     function ck(kk, Rk) {
-       return Rk.horizontal <= kk.horizontal && Rk.vertical <= kk.vertical
+     pm.create = EE => {
+       var mE;
+       return new pm({
+         checks: [],
+         typeName: rm.ZodBigInt,
+         coerce: null !== (mE = null === EE || void 0 === EE ? void 0 : EE.coerce) && void 0 !== mE && mE,
+         ...WE(EE)
+       })
+     };
+     class lm extends xE {
+       _parse(EE) {
+         this._def.coerce && (EE.data = Boolean(EE.data));
+         if (this._getType(EE) !== cE.boolean) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+ ... (6 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2029-L2035` → after: `L1476-L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1476-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1476-L1479) · [Before (L2029-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2029-L2035)

```diff
-   },
-   41708: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Tk,
-       d: () => Yk,
-       e: () => wk,
-       i: () => ck
+     lm.create = EE => new lm({
+       typeName: rm.ZodBoolean,
+       coerce: (null === EE || void 0 === EE ? void 0 : EE.coerce) || !1,
+       ...WE(EE)
```

#### 81. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2037-L2047` → after: `L1481-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1481-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1481-L1517) · [Before (L2037-L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2037-L2047)

```diff
-     var rk = jk(7802);
-     const Yk = 3e4,
-       Qk = 900;
- 
-     function wk(kk, Rk) {
-       const jk = null === kk ? 0 : Rk - kk;
-       return jk <= Qk ? jk : 0
-     }
-     class Tk {
-       constructor(kk) {
-         this.lA = kk, this.waitedMs = 0, this.lastMs = null
+     class Um extends xE {
+       _parse(EE) {
+         this._def.coerce && (EE.data = new Date(EE.data));
+         if (this._getType(EE) !== cE.date) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.date,
+             received: mE.parsedType
+           }), bE
+         }
+         if (isNaN(EE.data.getTime())) {
+           return TE(this._getOrReturnCtx(EE), {
+             code: ME.invalid_date
+           }), bE
+         }
+ ... (21 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2049-L2050` → after: `L1519-L1547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1519-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1519-L1547) · [Before (L2049-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2049-L2050)

```diff
-       frame(kk, Rk) {
-         return !!Rk || (this.waitedMs += wk(this.lastMs, kk), this.lastMs = kk, !(this.waitedMs < Yk) && (this.lA(), !0))
+       _addCheck(EE) {
+         return new Um({
+           ...this._def,
+           checks: [...this._def.checks, EE]
+         })
+       }
+       min(EE, mE) {
+         return this._addCheck({
+           kind: "min",
+           value: EE.getTime(),
+           message: RE.toString(mE)
+         })
+       }
+       max(EE, mE) {
+         return this._addCheck({
+           kind: "max",
+ ... (13 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2053-L2064` → after: `L1550-L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1550-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1550-L1554) · [Before (L2053-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2053-L2064)

```diff
- 
-     function ck(kk, Rk) {
-       return 0 === (kk & rk.V.ChunkRequested) ? "no_chunk_request" : 0 === (kk & rk.V.ChunkStored) ? "chunk_not_stored" : 0 === (kk & rk.V.MeshLanded) ? "not_meshed" : null === Rk ? "no_frame_drawn" : 0 === Rk.terrainParts ? "no_terrain_parts" : Rk.terrainCompiling > 0 ? "terrain … [truncated]
-     }
-   },
-   41702: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => ck,
-       d: () => wk,
-       f: () => Ak,
-       g: () => Uk,
-       i: () => yk
+     Um.create = EE => new Um({
+       checks: [],
+       coerce: (null === EE || void 0 === EE ? void 0 : EE.coerce) || !1,
+       typeName: rm.ZodDate,
+       ...WE(EE)
```

#### 84. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2066-L2127` → after: `L1556-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1556-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1556-L1564) · [Before (L2066-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2066-L2127)

```diff
-     var rk = jk(920),
-       Yk = jk(41708);
-     const Qk = ["view", "startup", "skipped"];
- 
-     function wk(kk) {
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
-       return 0 === kk.clientWidth || 0 === kk.clientHeight || 0 === Rk.width || 0 === Rk.height
-     }
- 
-     function Tk(kk) {
-       if (null === kk) return "none";
-       const [Rk, jk, rk, Yk] = kk, Qk = [
-         ["link", Rk],
-         ["terrain", jk],
-         ["held", rk],
-         ["other", Yk]
- ... (46 more removed lines; see GitHub link above)
+     class Dm extends xE {
+       _parse(EE) {
+         if (this._getType(EE) !== cE.symbol) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.symbol,
+             received: mE.parsedType
+           }), bE
```

#### 85. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2131-L2157` → after: `L1569-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1569-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1569-L1583) · [Before (L2131-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2131-L2157)

```diff
- 
-     function yk(kk) {
-       return kk < 5e3 ? "brief" : kk < 15e3 ? "short" : kk < 6e4 ? "long" : "very_long"
-     }
- 
-     function Uk(kk, Rk) {
-       var jk, rk;
-       const Yk = [...null === kk.page ? [] : kk.page.split(" "), ...Qk.filter((Rk => kk.undrawn[Rk] > 0)).map((kk => `undrawn:${kk}`)), ...Rk.canvasEmpty ? ["canvas:empty"] : []];
-       return Ak([
-         ["", `first view unshown, ${Rk.cause}, ended ${kk.end}`],
-         [", ", 0 === kk.visibleMs ? "visible none" : `visible ${yk(kk.visibleMs)}`],
-         [", ", 0 === kk.frames ? "no frames" : `drew ${yk(kk.drawnMs)}`], ...Yk.map(((kk, Rk) => [0 === Rk ? ", " : " ", kk])), [", ", `waited ${yk(kk.waitedMs)}`],
-         [", ", Rk.bound ? "bound" : "unbound"], ...Rk.preload ? [
-           [", ", "preload"]
-         ] : [],
-         [", ", Rk.startupLoaded ? "startup in" : "startup out"],
- ... (11 more removed lines; see GitHub link above)
+     Dm.create = EE => new Dm({
+       typeName: rm.ZodSymbol,
+       ...WE(EE)
+     });
+     class qm extends xE {
+       _parse(EE) {
+         if (this._getType(EE) !== cE.undefined) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.undefined,
+             received: mE.parsedType
+           }), bE
+         }
+         return hE(EE.data)
```

#### 86. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2161-L2172` → after: `L1586-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1586-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1586-L1588) · [Before (L2161-L2172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2161-L2172)

```diff
-   },
-   41718: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => rk,
-       f: () => bk,
-       i: () => Lk,
-       j: () => Dk,
-       k: () => Ck,
-       m: () => Ek,
-       o: () => Uk,
-       p: () => Ak,
-       s: () => Gk
+     qm.create = EE => new qm({
+       typeName: rm.ZodUndefined,
+       ...WE(EE)
```

#### 87. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2174-L2178` → after: `L1590-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1590-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1590-L1600) · [Before (L2174-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2174-L2178)

```diff
-     class rk extends Error {
-       constructor(kk) {
-         super(`the join's code did not load: ${kk instanceof Error?kk.message:String(kk)}`, {
-           cause: kk
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === kk || void 0 === kk ? void 0 : kk.request
+     class Cm extends xE {
+       _parse(EE) {
+         if (this._getType(EE) !== cE.null) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.null,
+             received: mE.parsedType
+           }), bE
+         }
+         return hE(EE.data)
```

#### 88. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2181-L2191` → after: `L1603-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1603-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1603-L1609) · [Before (L2181-L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2181-L2191)

```diff
-     let Yk = null,
-       Qk = null,
-       wk = null;
-     const Tk = [];
-     let ck = null;
- 
-     function yk(kk, Rk) {
-       try {
-         kk(Rk)
-       } catch (jk) {
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", jk)
+     Cm.create = EE => new Cm({
+       typeName: rm.ZodNull,
+       ...WE(EE)
+     });
+     class Im extends xE {
+       constructor() {
+         super(...arguments), this._any = !0
```

#### 89. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2193-L2217` → after: `L1611-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1611-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1611-L1612) · [Before (L2193-L2217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2193-L2217)

```diff
-     }
- 
-     function Uk() {
-       return ck
-     }
- 
-     function Ak(kk) {
-       null === ck ? Tk.push(kk) : yk(kk, ck)
-     }
- 
-     function Ck(kk) {
-       return Yk ??= Promise.all([jk.e(104), jk.e(139), jk.e(219), jk.e(110), jk.e(260), jk.e(296), jk.e(137), jk.e(315), jk.e(132), jk.e(351), jk.e(294), jk.e(352), jk.e(115), jk.e(116), jk.e(264), jk.e(61), jk.e(128), jk.e(363), jk.e(337), jk.e(354), jk.e(168), jk.e(314), jk.e(3 … [truncated]
-         Rk.loadAudio(kk), ck = Rk;
-         for (const kk of Tk.splice(0)) yk(kk, Rk);
-         return Rk
-       })).catch((kk => {
- ... (9 more removed lines; see GitHub link above)
+       _parse(EE) {
+         return hE(EE.data)
```

#### 90. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2220-L2224` → after: `L1615-L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1615-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1615-L1624) · [Before (L2220-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2220-L2224)

```diff
- 
-     function Gk(kk, Rk) {
-       Qk = {
-         running: kk,
-         shell: Rk
+     Im.create = EE => new Im({
+       typeName: rm.ZodAny,
+       ...WE(EE)
+     });
+     class cm extends xE {
+       constructor() {
+         super(...arguments), this._unknown = !0
+       }
+       _parse(EE) {
+         return hE(EE.data)
```

#### 91. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2227-L2244` → after: `L1627-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1627-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1627-L1656) · [Before (L2227-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2227-L2244)

```diff
- 
-     function Lk() {
-       return wk
-     }
-     async function Dk(kk) {
-       const Rk = Qk;
-       if ((null === Rk || void 0 === Rk ? void 0 : Rk.running) !== kk) throw new Error("the core's session has ended");
-       const jk = await Ck(Rk.shell.audio).catch((kk => {
-         throw new rk(kk)
-       }));
-       if (null !== wk) return wk;
-       if (Qk !== Rk || kk.isStopped) throw new Error("the core stopped while the game code loaded");
-       if (wk = jk.startGameHost(kk, Rk.shell), null === wk) throw new Error("the core's shared tables didn't read, so the game can't start");
-       return wk
-     }
- 
- ... (2 more removed lines; see GitHub link above)
+     cm.create = EE => new cm({
+       typeName: rm.ZodUnknown,
+       ...WE(EE)
+     });
+     class Lm extends xE {
+       _parse(EE) {
+         const mE = this._getOrReturnCtx(EE);
+         return TE(mE, {
+           code: ME.invalid_type,
+           expected: cE.never,
+           received: mE.parsedType
+         }), bE
+       }
+     }
+     Lm.create = EE => new Lm({
+       typeName: rm.ZodNever,
+ ... (14 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2246-L2258` → after: `L1658-L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1658-L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1658-L1660) · [Before (L2246-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2246-L2258)

```diff
-   },
-   41720: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => yk,
-       d: () => Qk,
-       f: () => wk,
-       i: () => Yk,
-       l: () => Ek,
-       o: () => Uk,
-       s: () => ck,
-       u: () => Ck,
-       y: () => Ak,
-       z: () => Tk
+     Mm.create = EE => new Mm({
+       typeName: rm.ZodVoid,
+       ...WE(EE)
```

#### 93. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2260-L2263` → after: `L1662-L1737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1662-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1662-L1737) · [Before (L2260-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2260-L2263)

```diff
-     var rk = jk(2486);
-     const Yk = new Uint8Array([12]),
-       Qk = 2e3,
-       wk = 257;
+     class em extends xE {
+       _parse(EE) {
+         const {
+           ctx: mE,
+           status: XE
+         } = this._processInputParams(EE), uE = this._def;
+         if (mE.parsedType !== cE.array) return TE(mE, {
+           code: ME.invalid_type,
+           expected: cE.array,
+           received: mE.parsedType
+         }), bE;
+         if (null !== uE.exactLength) {
+           const EE = mE.data.length > uE.exactLength.value,
+             OE = mE.data.length < uE.exactLength.value;
+           (EE || OE) && (TE(mE, {
+             code: EE ? ME.too_big : ME.too_small,
+ ... (60 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2266-L2269` → after: `L1740-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1740-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1740-L1764) · [Before (L2266-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2266-L2269)

```diff
-       const Rk = new Uint8Array(4);
-       return new DataView(Rk.buffer).setUint32(0, kk, !0), Rk
-     }
-     class ck extends Error {
+       if (EE instanceof Pm) {
+         const mE = {};
+         for (const XE in EE.shape) {
+           const uE = EE.shape[XE];
+           mE[XE] = gm.create(Am(uE))
+         }
+         return new Pm({
+           ...EE._def,
+           shape: () => mE
+         })
+       }
+       return EE instanceof em ? new em({
+         ...EE._def,
+         type: Am(EE.element)
+       }) : EE instanceof gm ? gm.create(Am(EE.unwrap())) : EE instanceof Wm ? Wm.create(Am(EE.unwrap())) : EE instanceof Hm ? Hm.create(EE.items.map((EE => Am(EE)))) : EE
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2271` → after: `L1766-L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1766-L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1766-L1775) · [Before (L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2271)

```diff
-         super("the game was left while it reconnected"), this.name = "AbortError"
+         super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend
+       }
+       _getCached() {
+         if (null !== this._cached) return this._cached;
+         const EE = this._def.shape(),
+           mE = DE.objectKeys(EE);
+         return this._cached = {
+           shape: EE,
+           keys: mE
+         }
```

#### 96. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2273-L2279` → after: `L1777-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1777-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1777-L1872) · [Before (L2273-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2273-L2279)

```diff
-     }
-     class yk extends Error {
-       constructor(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         super(kk), this.stage = Rk, this.code = jk, this.serverText = rk, this.socketOpened = Yk, this.name = "JoinError"
+       _parse(EE) {
+         if (this._getType(EE) !== cE.object) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.object,
+             received: mE.parsedType
+           }), bE
+         }
+         const {
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE), {
+           shape: uE,
+           keys: OE
+         } = this._getCached(), pE = [];
+ ... (80 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2281-L2284` → after: `L1874-L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1874-L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1874-L1878) · [Before (L2281-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2281-L2284)

```diff
-     }
-     class Uk extends Error {
-       constructor(kk) {
-         super(kk), this.final = !0, this.name = "ResumeRefusedError"
+       strip() {
+         return new Pm({
+           ...this._def,
+           unknownKeys: "strip"
+         })
```

#### 98. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2286-L2291` → after: `L1880-L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1880-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1880-L1884) · [Before (L2286-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2286-L2291)

```diff
-     }
-     class Ak extends Error {
-       constructor(kk) {
-         super((0, rk.f)(kk), {
-           cause: kk
-         }), this.name = "TrafficCheckError"
+       passthrough() {
+         return new Pm({
+           ...this._def,
+           unknownKeys: "passthrough"
+         })
```

#### 99. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2293-L2299` → after: `L1886-L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1886-L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1886-L2050) · [Before (L2293-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2293-L2299)

```diff
-     }
-     class Ck extends Error {
-       constructor(kk, Rk, jk) {
-         let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         super(kk, {
-           cause: jk
-         }), this.networkLost = Rk, this.httpStatus = rk, this.name = "SeatRequestError"
+       extend(EE) {
+         return new Pm({
+           ...this._def,
+           shape: () => ({
+             ...this._def.shape(),
+             ...EE
+           })
+         })
+       }
+       merge(EE) {
+         return new Pm({
+           unknownKeys: EE._def.unknownKeys,
+           catchall: EE._def.catchall,
+           shape: () => ({
+             ...this._def.shape(),
+             ...EE._def.shape()
+ ... (149 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2302-L2305` → after: `L2053-L2111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2053-L2111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2053-L2111) · [Before (L2302-L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2302-L2305)

```diff
-     class Ek extends Error {
-       constructor(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(kk), this.code = Rk, this.serverText = jk, this.name = "MatchmakeError"
+     om.create = (EE, mE) => new om({
+       options: EE,
+       typeName: rm.ZodUnion,
+       ...WE(mE)
+     });
+     const Jm = EE => EE instanceof Sm ? Jm(EE.schema) : EE instanceof Km ? Jm(EE.innerType()) : EE instanceof im ? [EE.value] : EE instanceof Rm ? EE.options : EE instanceof Bm ? DE.objectValues(EE.enum) : EE instanceof xm ? Jm(EE._def.innerType) : EE instanceof qm ? [void 0] : E … [truncated]
+     class Tm extends xE {
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE);
+         if (mE.parsedType !== cE.object) return TE(mE, {
+           code: ME.invalid_type,
+           expected: cE.object,
+           received: mE.parsedType
+         }), bE;
+ ... (43 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2332-L2334` → after: `L2116-L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2116-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2116-L2120) · [Before (L2332-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2332-L2334)

```diff
-       if (kk instanceof wk.e) return {
-         at: ck[Rk],
-         code: 0
+       const XE = LE(EE),
+         uE = LE(mE);
+       if (EE === mE) return {
+         valid: !0,
+         data: EE
```

#### 102. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2336-L2340` → after: `L2122-L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2122-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2122-L2160) · [Before (L2336-L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2336-L2340)

```diff
-       const jk = (0, Qk.g)(kk),
-         rk = "number" === typeof jk ? jk : 0;
-       return null !== (0, Tk.f)(rk).name ? {
-         at: "refused",
-         code: rk
+       if (XE === cE.object && uE === cE.object) {
+         const XE = DE.objectKeys(mE),
+           uE = DE.objectKeys(EE).filter((EE => -1 !== XE.indexOf(EE))),
+           OE = {
+             ...EE,
+             ...mE
+           };
+         for (const pE of uE) {
+           const XE = ym(EE[pE], mE[pE]);
+           if (!XE.valid) return {
+             valid: !1
+           };
+           OE[pE] = XE.data
+         }
+         return {
+           valid: !0,
+ ... (23 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2342-L2343` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2162) · [Before (L2342-L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2342-L2343)

```diff
-         at: yk[Rk],
-         code: rk
+         valid: !1
```

#### 104. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2346-L2356` → after: `L2165-L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2165-L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2165-L2199) · [Before (L2346-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2346-L2356)

```diff
-     var Ak = jk(41720),
-       Ck = jk(41743);
-     const Ek = "seat reservation expired.",
-       Gk = "early_leave";
- 
-     function Lk(kk) {
-       if (kk instanceof wk.e) return "expected";
-       if (kk instanceof Ak.u) return kk.networkLost ? "expected" : "unrecognised";
-       if (kk instanceof Ak.c) {
-         if ("closed" === kk.stage && (0 === kk.code || (0, Yk.h)(kk.code))) return "expected";
-         if ("roomError" === kk.stage && (kk.serverText === Ek || kk.serverText === Gk)) return "expected"
+     class bm extends xE {
+       _parse(EE) {
+         const {
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE), uE = (EE, uE) => {
+           if (jE(EE) || jE(uE)) return bE;
+           const OE = ym(EE.value, uE.value);
+           return OE.valid ? ((zE(EE) || zE(uE)) && mE.JF(), {
+             status: mE.value,
+             value: OE.data
+           }) : (TE(XE, {
+             code: ME.invalid_intersection_types
+           }), bE)
+         };
+         return XE.common.async ? Promise.all([this._def.left._parseAsync({
+ ... (19 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2395-L2429` → after: `L2202-L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2202-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2202-L2206) · [Before (L2395-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2395-L2429)

```diff
- 
-     function yk(kk) {
-       const Rk = kk.getItem(Yk);
-       return Array.isArray(Rk) ? Rk.filter(ck).slice(0, Qk) : []
-     }
- 
-     function Uk(kk) {
-       var Rk;
-       const jk = yk(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rk.k),
-         Yk = null === kk ? jk[0] : jk.find((Rk => Rk.game === kk));
-       return Uint32Array.from(null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.codes.slice(0, wk)) && void 0 !== Rk ? Rk : [])
-     }
- 
-     function Ak() {
-       var kk, Rk;
-       return null !== (kk = null === (Rk = yk(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rk.k)[0]) || void 0 === Rk ? void 0 : Rk.game) && void 0 !== kk ? kk : null
- ... (19 more removed lines; see GitHub link above)
+     bm.create = (EE, mE, XE) => new bm({
+       left: EE,
+       right: mE,
+       typeName: rm.ZodIntersection,
+       ...WE(XE)
```

#### 106. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2431-L2442` → after: `L2208-L2246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2208-L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2208-L2246) · [Before (L2431-L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2431-L2442)

```diff
-     var rk = jk(3373),
-       Yk = jk(7800),
-       Qk = jk(41768),
-       wk = jk(41772),
-       Tk = jk(41781),
-       ck = jk(41354);
-     const yk = 395,
-       Uk = 2147483648,
-       Ak = new Uint8Array(0);
-     class Ck extends Error {
-       constructor() {
-         super(...arguments), this.name = "ModelRingError"
+     class Hm extends xE {
+       _parse(EE) {
+         const {
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE);
+         if (XE.parsedType !== cE.array) return TE(XE, {
+           code: ME.invalid_type,
+           expected: cE.array,
+           received: XE.parsedType
+         }), bE;
+         if (XE.data.length < this._def.items.length) return TE(XE, {
+           code: ME.too_small,
+           minimum: this._def.items.length,
+           inclusive: !0,
+           exact: !1,
+ ... (23 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2445-L2447` → after: `L2249-L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2249-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2249-L2299) · [Before (L2445-L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2445-L2447)

```diff
-     class Ek extends Error {
-       constructor() {
-         super(...arguments), this.name = "ModelPackRefusedError"
+     Hm.create = (EE, mE) => {
+       if (!Array.isArray(EE)) throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
+       return new Hm({
+         items: EE,
+         typeName: rm.ZodTuple,
+         rest: null,
+         ...WE(mE)
+       })
+     };
+     class hm extends xE {
+       get keySchema() {
+         return this._def.keyType
+       }
+       get valueSchema() {
+         return this._def.valueType
+       }
+ ... (35 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2450-L2522` → after: `L2302-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2302-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2302-L2304) · [Before (L2450-L2522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2450-L2522)

```diff
-     class Gk {
-       constructor(kk, Rk, jk) {
-         var rk, Yk, Tk, ck, yk;
-         let Uk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-         this.files = kk, this.onFailure = jk, this.ready = [], this.pending = new Map, this.written = new Map, this.drawn = new Map, this.undrawn = new Set, this.DA = new Map, this.keptTotal = 0, this.refusedPack = new Map, this.startupLeft = void 0, this.fetchFile = void 0, this … [truncated]
-         const Ak = null !== (rk = Uk.pace) && void 0 !== rk ? rk : Qk.i,
-           Ck = null !== (Yk = Uk.fetchFile) && void 0 !== Yk ? Yk : kk => (0, wk.j)(kk);
-         this.fetchFile = kk => Ak((() => Ck(kk))), this.build = (kk, jk) => Ak((() => Rk(kk, jk))), this.onWritten = null !== (Tk = Uk.onWritten) && void 0 !== Tk ? Tk : null, this.onTaken = null !== (ck = Uk.onTaken) && void 0 !== ck ? ck : null, this.onPackFileFailed = null !== … [truncated]
-         for (const Qk of kk.startup) this.request(Qk)
-       }
-       get startupDone() {
-         return 0 === this.startupLeft.size
-       }
-       get waiting() {
-         return this.ready.length
-       }
- ... (57 more removed lines; see GitHub link above)
+     class jm extends xE {
+       get keySchema() {
+         return this._def.keyType
```

#### 109. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2524-L2528` → after: `L2306-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2306-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2306-L2307) · [Before (L2524-L2528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2524-L2528)

```diff
-       taken(kk, Rk) {
-         const jk = new Set,
-           rk = new Set;
-         for (const Yk of Array.from(Rk)) 0 === (Yk & Uk) ? jk.add(Yk) : rk.add((Yk & ~Uk) >>> 0);
-         for (const [Yk, Qk] of this.written) Qk.seq > kk || (this.written.delete(Yk), jk.has(Qk.seq) ? this.refusedFile(Yk, Qk) : this.takenFile(Yk, Qk, !Qk.empty && !rk.has(Qk.seq)))
+       get valueSchema() {
+         return this._def.valueType
```

#### 110. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2530` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2309) · [Before (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2530)

```diff
-       takenFile(kk, Rk, jk) {
+       _parse(EE) {
```

#### 111. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2532-L2540` → after: `L2311-L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2311-L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2311-L2352) · [Before (L2532-L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2532-L2540)

```diff
-           attempt: rk
-         } = Rk;
-         if (jk) {
-           var Yk;
-           this.drawn.set(kk, Rk.url), this.undrawn.delete(kk), void 0 !== rk.inPlaceOf ? this.refusedPack.set(kk, rk.inPlaceOf) : rk.held || this.refusedPack.delete(kk), null === (Yk = this.onTaken) || void 0 === Yk || Yk.call(this, kk, !0);
-           const jk = this.pending.get(kk);
-           if (!0 === (null === jk || void 0 === jk ? void 0 : jk.held) && jk.url !== Rk.url) {
-             const jk = this.HA(kk, !0);
-             jk.held = !0, jk.recheck = !0, this.fetch(kk, jk, Rk.url)
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE);
+         if (XE.parsedType !== cE.map) return TE(XE, {
+           code: ME.invalid_type,
+           expected: cE.map,
+           received: XE.parsedType
+         }), bE;
+         const uE = this._def.keyType,
+           OE = this._def.valueType,
+           pE = [...XE.data.entries()].map(((EE, mE) => {
+             let [pE, lE] = EE;
+             return {
+               key: uE._parse(new KE(XE, pE, XE.path, [mE, "key"])),
+               value: OE._parse(new KE(XE, lE, XE.path, [mE, "value"]))
+             }
+ ... (26 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2548-L2560` → after: `L2356-L2401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2356-L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2356-L2401) · [Before (L2548-L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2548-L2560)

```diff
-       refusedFile(kk, Rk) {
-         var jk, rk;
-         if (null === (jk = this.onTaken) || void 0 === jk || jk.call(this, kk, !1), this.refusedPack.set(kk, Rk.url), this.pending.has(kk)) return void(null === (rk = this.onPackFileFailed) || void 0 === rk || rk.call(this, kk, Lk(Rk.url)));
-         const Yk = this.HA(kk, Rk.attempt.ask);
-         Yk.recheck = Rk.attempt.recheck, this.afterRefusal(kk, Yk, Rk.url)
-       }
-       async afterRefusal(kk, Rk, jk) {
-         var rk;
-         let Yk;
-         try {
-           Yk = await this.wanted(kk)
-         } catch (Qk) {
-           return void(this.pending.get(kk) === Rk && this.giveUp(kk, Rk, jk, Qk))
+     }
+     jm.create = (EE, mE, XE) => new jm({
+       valueType: mE,
+       keyType: EE,
+       typeName: rm.ZodMap,
+       ...WE(XE)
+     });
+     class zm extends xE {
+       _parse(EE) {
+         const {
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE);
+         if (XE.parsedType !== cE.set) return TE(XE, {
+           code: ME.invalid_type,
+           expected: cE.set,
+ ... (30 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2562` → after: `L2403-L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2403-L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2403-L2413) · [Before (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2562)

```diff
-         this.pending.get(kk) === Rk && (Yk.inPlaceOf !== jk ? Rk.ask || (null !== (rk = Yk.url) && void 0 !== rk ? rk : void 0) !== this.drawn.get(kk) ? this.fetch(kk, Rk, Yk.url, Yk.inPlaceOf) : this.pending.delete(kk) : this.fallBack(kk, Rk, jk, Lk(jk)))
+         const lE = [...XE.data.values()].map(((EE, mE) => OE._parse(new KE(XE, EE, XE.path, mE))));
+         return XE.common.async ? Promise.all(lE).then((EE => pE(EE))) : pE(lE)
+       }
+       min(EE, mE) {
+         return new zm({
+           ...this._def,
+           minSize: {
+             value: EE,
+             message: RE.toString(mE)
+           }
+         })
```

#### 114. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2564-L2574` → after: `L2415-L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2415-L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2415-L2422) · [Before (L2564-L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2564-L2574)

```diff
-       HA(kk, Rk) {
-         const jk = {
-           url: void 0,
-           ask: Rk,
-           held: !1,
-           recheck: !1,
-           inPlaceOf: void 0
-         };
-         this.pending.set(kk, jk);
-         for (let rk = this.ready.length - 1; rk >= 0; rk--) this.ready[rk].file === kk && this.ready.splice(rk, 1);
-         return jk
+       max(EE, mE) {
+         return new zm({
+           ...this._def,
+           maxSize: {
+             value: EE,
+             message: RE.toString(mE)
+           }
+         })
```

#### 115. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2576-L2584` → after: `L2424-L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2424-L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2424-L2425) · [Before (L2576-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2576-L2584)

```diff
-       async wanted(kk) {
-         const Rk = await this.files.url(kk);
-         return null !== Rk && this.refusedPack.get(kk) === Rk ? {
-           url: await this.files.shippedUrl(kk),
-           inPlaceOf: Rk
-         } : {
-           url: Rk,
-           inPlaceOf: void 0
-         }
+       size(EE, mE) {
+         return this.min(EE, mE).max(EE, mE)
```

#### 116. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2586-L2633` → after: `L2427-L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2427-L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2427-L2428) · [Before (L2586-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2586-L2633)

```diff
-       fetchWanted(kk, Rk) {
-         const jk = this.files.url(kk);
-         jk instanceof Promise ? jk.then((jk => {
-           this.fetchFound(kk, Rk, jk)
-         }), (jk => {
-           this.pending.get(kk) === Rk && this.giveUp(kk, Rk, "", jk)
-         })) : this.fetchFound(kk, Rk, jk)
-       }
-       fetchFound(kk, Rk, jk) {
-         null !== jk && this.refusedPack.get(kk) === jk ? Promise.resolve(this.files.shippedUrl(kk)).then((rk => {
-           this.fetch(kk, Rk, rk, jk)
-         }), (rk => {
-           this.pending.get(kk) === Rk && this.giveUp(kk, Rk, jk, rk)
-         })) : this.fetch(kk, Rk, jk)
-       }
-       fetch(kk, Rk, jk, rk) {
- ... (32 more removed lines; see GitHub link above)
+       nonempty(EE) {
+         return this.min(1, EE)
```

#### 117. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2635-L2642` → after: `L2430-L2461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2430-L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2430-L2461) · [Before (L2635-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2635-L2642)

```diff
-       async fallBack(kk, Rk, jk, rk) {
-         var Yk;
-         let Qk = null,
-           wk = rk;
-         try {
-           Qk = await this.files.shippedUrl(kk)
-         } catch (Tk) {
-           wk = Tk
+     }
+     zm.create = (EE, mE) => new zm({
+       valueType: EE,
+       minSize: null,
+       maxSize: null,
+       typeName: rm.ZodSet,
+       ...WE(mE)
+     });
+     class Qm extends xE {
+       constructor() {
+         super(...arguments), this.validate = this.implement
+       }
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE);
+ ... (16 more added lines; see GitHub link above)
```

#### 118. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2644-L2693` → after: `L2463-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2463-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2463-L2471) · [Before (L2644-L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2644-L2693)

```diff
-         this.pending.get(kk) === Rk && (null !== Qk && Qk !== jk ? (null === (Yk = this.onPackFileFailed) || void 0 === Yk || Yk.call(this, kk, rk), Rk.ask || this.drawn.get(kk) !== Qk ? (Rk.url = Qk, Rk.inPlaceOf = jk, this.load(kk, Rk, Qk)) : this.pending.delete(kk)) : this.giv … [truncated]
-       }
-       ringRefused(kk, Rk, jk, rk) {
-         let Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         (0, wk.m)(jk) ? this.fallBack(kk, Rk, jk, rk): this.giveUp(kk, Rk, jk, rk, Yk)
-       }
-       giveUp(kk, Rk, jk, Yk) {
-         let Qk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         this.onFailure({
-           file: kk,
-           url: Dk(jk),
-           error: Yk,
-           startup: this.startupLeft.has(kk)
-         }), Rk.ask || !this.drawn.has(kk) ? (0, rk.O)(Yk) ? this.queueRecord(kk, Rk, jk, Ak, Promise.resolve((0, Tk.n)(kk, (0, ck.k)(Yk))), Qk) : this.buildFile(kk, Rk, jk, Ak, Qk) : this.pending.delete(kk)
-       }
-       async resendIfChanged(kk) {
- ... (34 more removed lines; see GitHub link above)
+ 
+         function uE(EE, XE) {
+           return JE({
+             data: EE,
+             path: mE.path,
+             errorMaps: [mE.common.contextualErrorMap, mE.schemaErrorMap, oE(), AE].filter((EE => !!EE)),
+             issueData: {
+               code: ME.invalid_return_type,
+               returnTypeError: XE
```

#### 119. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2695-L2700` → after: `L2473-L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2473-L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2473-L2502) · [Before (L2695-L2700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2695-L2700)

```diff
-           } else {
-             if (null === Rk || 0 === wk.glb.byteLength || Rk(wk.payload.byteLength)) return;
-             this.ready.splice(rk, 1);
-             const kk = new Ck(`${Dk(wk.url)}'s record is ${wk.payload.byteLength-Tk.c} bytes, more than the cmd ring can grow to take`);
-             this.ringRefused(wk.file, wk.attempt, wk.url, kk, !0)
-           }
+           })
+         }
+         const OE = {
+             errorMap: mE.common.contextualErrorMap
+           },
+           pE = mE.data;
+         if (this._def.returns instanceof fm) {
+           const EE = this;
+           return hE((async function() {
+             for (var mE = arguments.length, lE = new Array(mE), UE = 0; UE < mE; UE++) lE[UE] = arguments[UE];
+             const DE = new eE([]),
+               qE = await EE._def.args.parseAsync(lE, OE).catch((EE => {
+                 throw DE.addIssue(XE(lE, EE)), DE
+               })),
+               CE = await Reflect.apply(pE, this, qE);
+             return await EE._def.returns._def.type.parseAsync(CE, OE).catch((EE => {
+ ... (14 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2704-L2710` → after: `L2539-L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2539-L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2539-L2552) · [Before (L2704-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2704-L2710)

```diff
- 
-     function Lk(kk) {
-       return new Ek(`presentation refused ${Dk(kk)}`)
-     }
- 
-     function Dk(kk) {
-       return kk.startsWith("data:") ? `${kk.slice(0,Math.min(Math.max(kk.indexOf(","),5),64))},...` : kk
+     class Sm extends xE {
+       get schema() {
+         return this._def.getter()
+       }
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE);
+         return this._def.getter()._parse({
+           data: mE.data,
+           path: mE.path,
+           parent: mE
+         })
+       }
```

#### 121. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2712-L2720` → after: `L2554-L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2554-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2554-L2557) · [Before (L2712-L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2712-L2720)

```diff
-   },
-   41772: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => wk,
-       g: () => Qk,
-       j: () => Uk,
-       m: () => Tk,
-       n: () => yk,
-       p: () => ck
+     Sm.create = (EE, mE) => new Sm({
+       getter: EE,
+       typeName: rm.ZodLazy,
+       ...WE(mE)
```

#### 122. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2722-L2752` → after: `L2559-L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2559-L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2559-L2575) · [Before (L2722-L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2722-L2752)

```diff
-     var rk = jk(3373),
-       Yk = jk(6239);
-     const Qk = 2147483648,
-       wk = 1073741824;
- 
-     function Tk(kk) {
-       return kk.startsWith("data:")
-     }
- 
-     function ck(kk) {
-       let {
-         onTableFailed: Rk,
-         packUrl: jk
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const rk = yk();
-       rk.catch((kk => {
- ... (15 more removed lines; see GitHub link above)
+     class im extends xE {
+       _parse(EE) {
+         if (EE.data !== this._def.value) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             received: mE.data,
+             code: ME.invalid_literal,
+             expected: this._def.value
+           }), bE
+         }
+         return {
+           status: "valid",
+           value: EE.data
+         }
+       }
+       get value() {
+ ... (1 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2756-L2762` → after: `L2579-L2583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2579-L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2579-L2583) · [Before (L2756-L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2756-L2762)

```diff
-     function yk() {
-       return jk.e(61).then((() => jk(46400)))
-     }
-     async function Uk(kk) {
-       let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-       return kk.startsWith("data:") ? (0, Yk.d)(kk.slice(kk.indexOf(",") + 1), Rk) : (0, rk.E)(kk, {
-         spare: Rk
+     function sm(EE, mE) {
+       return new Rm({
+         values: EE,
+         typeName: rm.ZodEnum,
+         ...WE(mE)
```

#### 124. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2765-L2773` → after: `L2586-L2589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2586-L2589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2586-L2589) · [Before (L2765-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2765-L2773)

```diff
-   },
-   41781: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => ck,
-       g: () => yk,
-       j: () => Gk,
-       n: () => Ck,
-       p: () => Ak,
-       r: () => Ek
+     im.create = (EE, mE) => new im({
+       value: EE,
+       typeName: rm.ZodLiteral,
+       ...WE(mE)
```

#### 125. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2775-L2802` → after: `L2591-L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2591-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2591-L2647) · [Before (L2775-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2775-L2802)

```diff
-     const rk = 826427981,
-       Yk = 1,
-       Qk = 2,
-       wk = 44,
-       Tk = 58,
-       ck = 8,
-       yk = 4;
- 
-     function Uk(kk, Rk, jk) {
-       const Yk = (new TextEncoder).encode(jk),
-         Qk = ck + 4 * (Rk.length + 2),
-         wk = new Uint8Array(Qk + (Yk.byteLength + 3 & -4)),
-         Tk = new DataView(wk.buffer);
-       return Tk.setUint32(0, kk, !0), Tk.setUint32(ck, rk, !0), Rk.forEach(((kk, Rk) => {
-         Tk.setUint32(ck + 4 * (Rk + 1), kk, !0)
-       })), Tk.setUint32(Qk - 4, Yk.byteLength, !0), wk.set(Yk, Qk), wk
- ... (12 more removed lines; see GitHub link above)
+     class Rm extends xE {
+       constructor() {
+         super(...arguments), BE.set(this, void 0)
+       }
+       _parse(EE) {
+         if ("string" !== typeof EE.data) {
+           const mE = this._getOrReturnCtx(EE),
+             XE = this._def.values;
+           return TE(mE, {
+             expected: DE.joinValues(XE),
+             received: mE.parsedType,
+             code: ME.invalid_type
+           }), bE
+         }
+         if (iE(this, BE) || sE(this, BE, new Set(this._def.values)), !iE(this, BE).has(EE.data)) {
+           const mE = this._getOrReturnCtx(EE),
+ ... (41 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2804-L2809` → after: `L2649-L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2649-L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2649-L2677) · [Before (L2804-L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2804-L2809)

```diff
- 
-     function Gk(kk) {
-       const Rk = ck;
-       if (kk.byteLength < Rk + 12) return !1;
-       const jk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
-       return jk.getUint32(Rk, !0) === rk && jk.getUint32(Rk + 4, !0) === Yk && jk.getUint32(Rk + 8, !0) === wk
+     BE = new WeakMap, Rm.create = sm;
+     class Bm extends xE {
+       constructor() {
+         super(...arguments), fE.set(this, void 0)
+       }
+       _parse(EE) {
+         const mE = DE.getValidEnumValues(this._def.values),
+           XE = this._getOrReturnCtx(EE);
+         if (XE.parsedType !== cE.string && XE.parsedType !== cE.number) {
+           const EE = DE.objectValues(mE);
+           return TE(XE, {
+             expected: DE.joinValues(EE),
+             received: XE.parsedType,
+             code: ME.invalid_type
+           }), bE
+         }
+ ... (13 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2811-L2817` → after: `L2679-L2815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2679-L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2679-L2815) · [Before (L2811-L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2811-L2817)

```diff
-   },
-   41574: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Yk,
-       h: () => Uk,
-       i: () => wk,
-       m: () => ck
+     fE = new WeakMap, Bm.create = (EE, mE) => new Bm({
+       values: EE,
+       typeName: rm.ZodNativeEnum,
+       ...WE(mE)
+     });
+     class fm extends xE {
+       unwrap() {
+         return this._def.type
+       }
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE);
+         if (mE.parsedType !== cE.promise && !1 === mE.common.async) return TE(mE, {
+           code: ME.invalid_type,
+           expected: cE.promise,
+ ... (121 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2819-L2825` → after: `L2817-L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2817-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2817-L2822) · [Before (L2819-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2819-L2825)

```diff
-     var rk = jk(41354);
-     class Yk extends Error {
-       constructor(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         super(`${kk}: the module trapped${jk?" in an earlier call":""}: ${String(Rk)}`, {
-           cause: Rk
-         }), this.site = kk, this.trap = Rk, this.earlier = jk, this.name = "ModuleTrapError", Rk instanceof Error && void 0 !== Rk.stack && (this.stack = `${this.name}: ${this.message}\n${Rk.stack}`)
+     class gm extends xE {
+       _parse(EE) {
+         return this._getType(EE) === cE.undefined ? hE(void 0) : this._def.innerType._parse(EE)
+       }
+       unwrap() {
+         return this._def.innerType
```

#### 129. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2828-L2831` → after: `L2825-L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2825-L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2825-L2836) · [Before (L2828-L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2828-L2831)

```diff
-     const Qk = new WeakMap;
- 
-     function wk(kk) {
-       return Qk.has(kk)
+     gm.create = (EE, mE) => new gm({
+       innerType: EE,
+       typeName: rm.ZodOptional,
+       ...WE(mE)
+     });
+     class Wm extends xE {
+       _parse(EE) {
+         return this._getType(EE) === cE.null ? hE(null) : this._def.innerType._parse(EE)
+       }
+       unwrap() {
+         return this._def.innerType
+       }
```

#### 130. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2833-L2835` → after: `L2838-L2857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2838-L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2838-L2857) · [Before (L2833-L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2833-L2835)

```diff
- 
-     function Tk(kk, Rk) {
-       Qk.has(kk) || Qk.set(kk, Rk)
+     Wm.create = (EE, mE) => new Wm({
+       innerType: EE,
+       typeName: rm.ZodNullable,
+       ...WE(mE)
+     });
+     class xm extends xE {
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE);
+         let XE = mE.data;
+         return mE.parsedType === cE.undefined && (XE = this._def.defaultValue()), this._def.innerType._parse({
+           data: XE,
+           path: mE.path,
+           parent: mE
+         })
+ ... (4 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2837-L2839` → after: `L2859-L2902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2859-L2902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2859-L2902) · [Before (L2837-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2837-L2839)

```diff
- 
-     function ck(kk, Rk) {
-       return !!(0, rk.g)(Rk) && (Tk(kk, Rk), !0)
+     xm.create = (EE, mE) => new xm({
+       innerType: EE,
+       typeName: rm.ZodDefault,
+       defaultValue: "function" === typeof mE.default ? mE.default : () => mE.default,
+       ...WE(mE)
+     });
+     class Nm extends xE {
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE), XE = {
+           ...mE,
+           common: {
+             ...mE.common,
+             issues: []
+           }
+ ... (28 more added lines; see GitHub link above)
```

#### 132. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2841-L2870` → after: `L2904-L2918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2904-L2918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2904-L2918) · [Before (L2841-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2841-L2870)

```diff
-     const yk = [
-       ["error", kk => kk.error],
-       ["unhandledrejection", kk => kk.reason]
-     ];
- 
-     function Uk(kk, Rk, jk) {
-       let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
-       return Qk.has(kk) ? Promise.reject(new Yk(Rk, Qk.get(kk), !0)) : new Promise(((Qk, ck) => {
-         const Uk = jk => {
-             Tk(kk, jk), Ek(), ck(new Yk(Rk, jk))
-           },
-           Ak = kk => {
-             kk instanceof WebAssembly.RuntimeError ? Uk(kk) : (Ek(), ck(kk))
-           },
-           Ck = yk.map((kk => {
-             let [Rk, jk] = kk;
- ... (14 more removed lines; see GitHub link above)
+     Nm.create = (EE, mE) => new Nm({
+       innerType: EE,
+       typeName: rm.ZodCatch,
+       catchValue: "function" === typeof mE.catch ? mE.catch : () => mE.catch,
+       ...WE(mE)
+     });
+     class Fm extends xE {
+       _parse(EE) {
+         if (this._getType(EE) !== cE.nan) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.nan,
+             received: mE.parsedType
+           }), bE
```

#### 133. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2872-L2875` → after: `L2920-L2924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2920-L2924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2920-L2924) · [Before (L2872-L2875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2872-L2875)

```diff
-         Gk.then((kk => {
-           Ek(), Qk(kk)
-         }), Ak)
-       }))
+         return {
+           status: "valid",
+           value: EE.data
+         }
+       }
```

#### 134. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2877-L2898` → after: `L2926-L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2926-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2926-L2928) · [Before (L2877-L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2877-L2898)

```diff
-   },
-   41659: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       C: () => Vk,
-       G: () => qk,
-       K: () => lk,
-       M: () => Sk,
-       Q: () => Ok,
-       R: () => rR,
-       S: () => jR,
-       T: () => YR,
-       W: () => Xk,
-       X: () => ik,
-       _: () => tk,
-       e: () => Nk,
-       h: () => vk,
- ... (6 more removed lines; see GitHub link above)
+     Fm.create = EE => new Fm({
+       typeName: rm.ZodNaN,
+       ...WE(EE)
```

#### 135. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2900-L2942` → after: `L2930-L2944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2930-L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2930-L2944) · [Before (L2900-L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2900-L2942)

```diff
-     var rk = jk(920),
-       Yk = jk(7802),
-       Qk = jk(41664),
-       wk = jk(38831);
-     const Tk = 1,
-       ck = 18,
-       yk = 19,
-       Uk = 20,
-       Ak = 21,
-       Ck = 22,
-       Ek = 25,
-       Gk = 23,
-       Lk = 24,
-       Dk = {
-         [Tk]: "link",
-         2: "draw",
- ... (27 more removed lines; see GitHub link above)
+     const wm = Symbol("zod_brand");
+     class Gm extends xE {
+       _parse(EE) {
+         const {
+           ctx: mE
+         } = this._processInputParams(EE), XE = mE.data;
+         return this._def.type._parse({
+           data: XE,
+           path: mE.path,
+           parent: mE
+         })
+       }
+       unwrap() {
+         return this._def.type
+       }
```

#### 136. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2944-L2957` → after: `L2946-L2987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2946-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2946-L2987) · [Before (L2944-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2944-L2957)

```diff
-     const Bk = 6,
-       Ik = 7,
-       dk = {
-         1: "renderer",
-         2: "sky",
-         3: "meshes",
-         4: "terrain",
-         5: "scene warm stuck",
-         [Bk]: "meshes pack retry recovered",
-         [Ik]: "meshes pack retry failed"
-       };
- 
-     function lk(kk, Rk) {
-       return kk !== Yk.m.RenderInternal ? null : Rk === Bk ? "recovered" : Rk === Ik ? "failed" : null
+     class nm extends xE {
+       _parse(EE) {
+         const {
+           status: mE,
+           ctx: XE
+         } = this._processInputParams(EE);
+         if (XE.common.async) {
+           return (async () => {
+             const EE = await this._def.in._parseAsync({
+               data: XE.data,
+               path: XE.path,
+               parent: XE
+             });
+             return "aborted" === EE.status ? bE : "JF" === EE.status ? (mE.JF(), HE(EE.value)) : this._def.out._parseAsync({
+               data: EE.value,
+               path: XE.path,
+ ... (26 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2959-L2961` → after: `L2989-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2989-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L2989-L2997) · [Before (L2959-L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2959-L2961)

```diff
- 
-     function Sk(kk, Rk) {
-       return void 0 !== kk && null !== Rk && kk.includes("model code") ? `${Rk} pack: ${kk}` : kk
+     class Vm extends xE {
+       _parse(EE) {
+         const mE = this._def.innerType._parse(EE),
+           XE = EE => (QE(EE) && (EE.value = Object.freeze(EE.value)), EE);
+         return SE(mE) ? mE.then((EE => XE(EE))) : XE(mE)
+       }
+       unwrap() {
+         return this._def.innerType
+       }
```

#### 138. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2965` → after: `L3001-L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3001-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3001-L3019) · [Before (L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2965)

```diff
-       return "recovered" === kk ? "CORE-ModelPackRetryRecovered" : "CORE-ModelPackRetryFailed"
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         XE = arguments.length > 2 ? arguments[2] : void 0;
+       return EE ? Im.create().superRefine(((uE, OE) => {
+         var pE, lE;
+         if (!EE(uE)) {
+           const EE = "function" === typeof mE ? mE(uE) : "string" === typeof mE ? {
+               message: mE
+             } : mE,
+             UE = null === (lE = null !== (pE = EE.fatal) && void 0 !== pE ? pE : XE) || void 0 === lE || lE,
+             DE = "string" === typeof EE ? {
+               message: EE
+             } : EE;
+           OE.addIssue({
+             code: "custom",
+             ...DE,
+             fatal: UE
+ ... (3 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2968-L2979` → after: `L3027-L3066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3027-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3027-L3066) · [Before (L2968-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2968-L2979)

```diff
-         0: "transform",
-         1: "object",
-         2: "instance batch",
-         3: "material",
-         4: "terrain part",
-         5: "particle system",
-         6: "geometry",
-         7: "texture",
-         9: "shader pack",
-         10: "text plane",
-         11: "object chunk"
-       },
+       object: Pm.lazycreate
+     };
+     var rm;
+     ! function(EE) {
+       EE.ZodString = "ZodString", EE.ZodNumber = "ZodNumber", EE.ZodNaN = "ZodNaN", EE.ZodBigInt = "ZodBigInt", EE.ZodBoolean = "ZodBoolean", EE.ZodDate = "ZodDate", EE.ZodSymbol = "ZodSymbol", EE.ZodUndefined = "ZodUndefined", EE.ZodNull = "ZodNull", EE.ZodAny = "ZodAny", EE.Zod … [truncated]
+     }(rm || (rm = {}));
+     const Zm = Xm.create,
+       dm = Om.create,
+       am = Fm.create,
+       tm = pm.create,
+       EX = lm.create,
+       mX = Um.create,
+       XX = Dm.create,
+       uX = qm.create,
+       OX = Cm.create,
+       pX = Im.create,
+ ... (24 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2981-L2985` → after: `L3068-L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3068-L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3068-L3087) · [Before (L2981-L2985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2981-L2985)

```diff
-         1: "mesh undecodable",
-         2: "part refused",
-         3: "terrain ids full",
-         4: "unknown terrain id",
-         5: "buffer failed"
+         string: EE => Xm.create({
+           ...EE,
+           coerce: !0
+         }),
+         number: EE => Om.create({
+           ...EE,
+           coerce: !0
+         }),
+         boolean: EE => lm.create({
+           ...EE,
+           coerce: !0
+         }),
+         bigint: EE => pm.create({
+           ...EE,
+           coerce: !0
+         }),
+ ... (4 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2987-L2989` → after: `L3089-L3211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3089-L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3089-L3211) · [Before (L2987-L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2987-L2989)

```diff
-       ak = 13,
-       pk = 14,
-       zk = 15,
+       RX = bE;
+     var BX, fX = Object.freeze({
+         __proto__: null,
+         defaultErrorMap: AE,
+         setErrorMap: function(EE) {
+           PE = EE
+         },
+         getErrorMap: oE,
+         makeIssue: JE,
+         EMPTY_PATH: [],
+         addIssueToContext: TE,
+         ParseStatus: yE,
+         INVALID: bE,
+         DIRTY: HE,
+         OK: hE,
+         isAborted: jE,
+ ... (107 more added lines; see GitHub link above)
```

#### 142. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2991-L2992` → after: `L3213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3213) · [Before (L2991-L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2991-L2992)

```diff
-         [ak]: "underwater twins path",
-         [zk]: "underwater twins built"
+         exports: {}
```

#### 143. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2995-L2997` → after: `L3227-L3229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3227-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3227-L3229) · [Before (L2995-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2995-L2997)

```diff
-     function Hk(kk) {
-       return kk >>> 8 & 15
-     }
+           function DE(EE, mE) {
+             this.value = EE, this.sign = mE, this.isSmall = !1
+           }
```

#### 144. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2999-L3002` → after: `L3231-L3233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3231-L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3231-L3233) · [Before (L2999-L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L2999-L3002)

```diff
-     function Zk(kk) {
-       var Rk;
-       return null !== (Rk = rk.Wb[kk - 1]) && void 0 !== Rk ? Rk : null
-     }
+           function qE(EE) {
+             this.value = EE, this.sign = EE < 0, this.isSmall = !0
+           }
```

#### 145. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3004-L3010` → after: `L3235-L3237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3235-L3237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3235-L3237) · [Before (L3004-L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3004-L3010)

```diff
-     function tk(kk, Rk) {
-       if (kk !== Yk.m.RenderSerialLinks || (255 & Rk) !== ak) return null;
-       const jk = Hk(Rk);
-       if (0 === jk) return "twins_on";
-       const rk = Zk(jk);
-       return null === rk ? null : `twins_off_${rk}`
-     }
+           function CE(EE) {
+             this.value = EE
+           }
```

#### 146. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3012-L3035` → after: `L3239-L3241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3239-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3239-L3241) · [Before (L3012-L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3012-L3035)

```diff
-     function Xk(kk) {
-       var Rk;
-       const jk = null === (Rk = /\(([A-Za-z0-9_.:+-]{1,64}) \d+ ms\)$/.exec(null !== kk && void 0 !== kk ? kk : "")) || void 0 === Rk ? void 0 : Rk[1];
-       return null !== jk && void 0 !== jk ? jk : null
-     }
-     const xk = {
-         11: "none read after view",
-         12: "some read after view"
-       },
-       Jk = {
-         1: "view waited drained",
-         2: "view waited capped",
-         3: "none after view",
-         4: "some after view",
-         5: "no wait no clock",
-         6: "no wait parallel links",
- ... (8 more removed lines; see GitHub link above)
+           function IE(EE) {
+             return -uE < EE && EE < uE
+           }
```

#### 147. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3037-L3039` → after: `L3243-L3245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3243-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3243-L3245) · [Before (L3037-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3037-L3039)

```diff
-     function ik(kk, Rk, jk) {
-       return kk === Yk.m.RenderSerialLinks && (Rk & (1 << fk) - 1) === jk ? Rk >>> fk : null
-     }
+           function cE(EE) {
+             return EE < 1e7 ? [EE] : EE < 1e14 ? [EE % 1e7, Math.floor(EE / 1e7)] : [EE % 1e7, Math.floor(EE / 1e7) % 1e7, Math.floor(EE / 1e14)]
+           }
```

#### 148. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3041-L3043` → after: `L3247-L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3247-L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3247-L3261) · [Before (L3041-L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3041-L3043)

```diff
-     function Vk(kk, Rk) {
-       return kk === Yk.m.RenderSerialLinks && (255 & Rk) === pk
-     }
+           function LE(EE) {
+             ME(EE);
+             var mE = EE.length;
+             if (mE < 4 && sE(EE, OE) < 0) switch (mE) {
+               case 0:
+                 return 0;
+               case 1:
+                 return EE[0];
+               case 2:
+                 return EE[0] + EE[1] * XE;
+               default:
+                 return EE[0] + (EE[1] + EE[2] * XE) * XE
+             }
+             return EE
+           }
```

#### 149. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3045-L3052` → after: `L3263-L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3263-L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3263-L3266) · [Before (L3045-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3045-L3052)

```diff
-     function sk(kk, Rk) {
-       return kk === Yk.m.RenderSerialLinks && (void 0 !== Fk[255 & Rk] || null !== ik(kk, Rk, Nk) || null !== ik(kk, Rk, vk))
-     }
-     const uk = {
-       8: "view",
-       9: "minute",
-       10: "loss"
-     };
+           function ME(EE) {
+             for (var mE = EE.length; 0 === EE[--mE];);
+             EE.length = mE + 1
+           }
```

#### 150. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3054-L3056` → after: `L3268-L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3268-L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3268-L3271) · [Before (L3054-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3054-L3056)

```diff
-     function Pk(kk, Rk) {
-       return kk === Yk.m.RenderSerialLinks && void 0 !== xk[Rk]
-     }
+           function eE(EE) {
+             for (var mE = new Array(EE), XE = -1; ++XE < EE;) mE[XE] = 0;
+             return mE
+           }
```

#### 151. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3058-L3060` → after: `L3273-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3273-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3273-L3275) · [Before (L3058-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3058-L3060)

```diff
-     function mk(kk, Rk) {
-       return kk === Yk.m.RenderInternal && (Rk >>> 8 & 255) === Ck
-     }
+           function AE(EE) {
+             return EE > 0 ? Math.floor(EE) : Math.ceil(EE)
+           }
```

#### 152. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3062-L3064` → after: `L3277-L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3277-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3277-L3286) · [Before (L3062-L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3062-L3064)

```diff
-     function hk(kk, Rk) {
-       return kk === Yk.m.RenderInternal && (Rk >>> 8 & 255) === Ek
-     }
+           function PE(EE, mE) {
+             var uE, OE, pE = EE.length,
+               lE = mE.length,
+               UE = new Array(pE),
+               DE = 0,
+               qE = XE;
+             for (OE = 0; OE < lE; OE++) DE = (uE = EE[OE] + mE[OE] + DE) >= qE ? 1 : 0, UE[OE] = uE - DE * qE;
+             for (; OE < pE;) DE = (uE = EE[OE] + DE) === qE ? 1 : 0, UE[OE++] = uE - DE * qE;
+             return DE > 0 && UE.push(DE), UE
+           }
```

#### 153. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3066-L3076` → after: `L3288-L3290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3288-L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3288-L3290) · [Before (L3066-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3066-L3076)

```diff
-     function gk(kk, Rk) {
-       return kk === Yk.m.RenderSerialLinks && void 0 !== uk[15 & Rk]
-     }
-     const ek = {
-       1280: "invalid enum",
-       1281: "invalid value",
-       1282: "invalid operation",
-       1285: "out of memory",
-       1286: "invalid framebuffer operation",
-       37442: "context lost"
-     };
+           function oE(EE, mE) {
+             return EE.length >= mE.length ? PE(EE, mE) : PE(mE, EE)
+           }
```

#### 154. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3078-L3081` → after: `L3292-L3299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3292-L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3292-L3299) · [Before (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3078-L3081)

```diff
-     function Wk(kk, Rk) {
-       var jk;
-       return null !== (jk = kk[Rk]) && void 0 !== jk ? jk : (0, wk.c)(Rk)
-     }
+           function JE(EE, mE) {
+             var uE, OE, pE = EE.length,
+               lE = new Array(pE),
+               UE = XE;
+             for (OE = 0; OE < pE; OE++) uE = EE[OE] - UE + mE, mE = Math.floor(uE / UE), lE[OE] = uE - mE * UE, mE += 1;
+             for (; mE > 0;) lE[OE++] = mE % UE, mE = Math.floor(mE / UE);
+             return lE
+           }
```

#### 155. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3083-L3085` → after: `L3301-L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3301-L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3301-L3317) · [Before (L3083-L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3083-L3085)

```diff
-     function Ok() {
-       return (0, wk.c)((0, Qk.b)())
-     }
+           function TE(EE, mE) {
+             var uE, OE, pE = EE.length,
+               lE = mE.length,
+               UE = new Array(pE),
+               DE = 0,
+               qE = XE;
+             for (uE = 0; uE < lE; uE++)(OE = EE[uE] - DE - mE[uE]) < 0 ? (OE += qE, DE = 1) : DE = 0, UE[uE] = OE;
+             for (uE = lE; uE < pE; uE++) {
+               if (!((OE = EE[uE] - DE) < 0)) {
+                 UE[uE++] = OE;
+                 break
+               }
+               OE += qE, UE[uE] = OE
+             }
+             for (; uE < pE; uE++) UE[uE] = EE[uE];
+             return ME(UE), UE
+ ... (1 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3087-L3099` → after: `L3319-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3319-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3319-L3325) · [Before (L3087-L3099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3087-L3099)

```diff
-     function Mk(kk, Rk) {
-       switch (kk) {
-         case Yk.m.RenderSceneRowNotDrawn:
-           return {
-             words: ` ${Wk(nk,Rk)}`, instance: String(Rk), group: String(kk)
-           };
-         case Yk.m.RenderChunkMeshNotDrawn: {
-           const jk = 0 === (128 & Rk) ? "" : " shortage",
-             rk = Rk >>> 8;
-           return {
-             words: ` ${Wk(Kk,127&Rk)}${jk}${0===rk?"":` kind ${(0,wk.c)(rk)}`}`,
-             instance: String(Rk),
-             group: String(kk)
+           function yE(EE, mE, uE) {
+             var OE, pE, lE = EE.length,
+               UE = new Array(lE),
+               CE = -mE,
+               IE = XE;
+             for (OE = 0; OE < lE; OE++) pE = EE[OE] + CE, CE = Math.floor(pE / IE), pE %= IE, UE[OE] = pE < 0 ? pE + IE : pE;
+             return "number" === typeof(UE = LE(UE)) ? (uE && (UE = -UE), new qE(UE)) : new DE(UE, uE)
```

#### 157. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3101-L3117` → after: `L3327-L3335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3327-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3327-L3335) · [Before (L3101-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3101-L3117)

```diff
-         }
-         case Yk.m.RenderInternal: {
-           const jk = Wk(dk, 255 & Rk),
-             rk = Rk >>> 8 & 255;
-           if (0 === rk) {
-             const rk = lk(kk, Rk);
-             return null !== rk ? {
-               words: ` ${jk}`,
-               instance: String(Rk),
-               group: "model pack retry",
-               gpuDetails: {
-                 modelPackRetry: rk
-               }
-             } : {
-               words: ` ${jk}`,
-               instance: String(Rk),
- ... (1 more removed lines; see GitHub link above)
+ 
+           function bE(EE, mE) {
+             var uE, OE, pE, lE, UE = EE.length,
+               DE = mE.length,
+               qE = eE(UE + DE),
+               CE = XE;
+             for (pE = 0; pE < UE; ++pE) {
+               lE = EE[pE];
+               for (var IE = 0; IE < DE; ++IE) uE = lE * mE[IE] + qE[pE + IE], OE = Math.floor(uE / CE), qE[pE + IE] = uE - OE * CE, qE[pE + IE + 1] += OE
```

#### 158. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3120-L3128` → after: `L3339-L3381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3339-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3339-L3381) · [Before (L3120-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3120-L3128)

```diff
-           const Yk = Wk(Dk, rk),
-             Qk = Rk >>> 16;
-           return {
-             words: ` ${jk} ${Yk} program ${(0,wk.c)(Qk)}`,
-             instance: `${jk} ${Yk} ${Qk}`,
-             group: bk(rk, Yk, jk),
-             gpuDetails: {
-               programFailure: Yk,
-               program: String(Qk)
+ 
+           function HE(EE, mE) {
+             var uE, OE, pE = EE.length,
+               lE = new Array(pE),
+               UE = XE,
+               DE = 0;
+             for (OE = 0; OE < pE; OE++) uE = EE[OE] * mE + DE, DE = Math.floor(uE / UE), lE[OE] = uE - DE * UE;
+             for (; DE > 0;) lE[OE++] = DE % UE, DE = Math.floor(DE / UE);
+             return lE
+           }
+ 
+           function hE(EE, mE) {
+             for (var XE = []; mE-- > 0;) XE.push(0);
+             return XE.concat(EE)
+           }
+ 
+ ... (27 more added lines; see GitHub link above)
```

#### 159. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3131-L3144` → after: `L3385-L3471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3385-L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3385-L3471) · [Before (L3131-L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3131-L3144)

```diff
-         }
-         case Yk.m.RenderSerialLinks: {
-           if (gk(kk, Rk)) {
-             const kk = function(kk) {
-               const Rk = (Rk, jk) => (0, wk.c)(kk >>> Rk & (1 << jk) - 1),
-                 jk = kk >>> 30 & 1 ? " restored" : "";
-               return `link census ${uk[15&kk]} linked ${Rk(22,8)} failed ${Rk(4,6)} retried ${Rk(10,6)} fallback ${Rk(16,6)}${jk}`
-             }(Rk);
-             return {
-               words: ` ${kk}`,
-               instance: String(15 & Rk),
-               group: "link census",
-               gpuDetails: {
-                 linkCensus: kk
+ 
+           function SE(EE, mE) {
+             var uE, OE, pE, lE, UE = EE.length,
+               DE = eE(UE),
+               qE = XE;
+             for (pE = 0, uE = UE - 1; uE >= 0; --uE) pE = (lE = pE * qE + EE[uE]) - (OE = AE(lE / mE)) * mE, DE[uE] = 0 | OE;
+             return [DE, 0 | pE]
+           }
+ 
+           function iE(EE, mE) {
+             var uE, OE = dE(mE);
+             if (lE) return [new CE(EE.value / OE.value), new CE(EE.value % OE.value)];
+             var pE, IE = EE.value,
+               PE = OE.value;
+             if (0 === PE) throw new Error("Cannot divide by zero");
+             if (EE.isSmall) return OE.isSmall ? [new qE(AE(IE / PE)), new qE(IE % PE)] : [UE[0], EE];
+ ... (71 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3148-L3159` → after: `L3771-L3785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3771-L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3771-L3785) · [Before (L3148-L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3148-L3159)

```diff
-           const jk = 255 & Rk;
-           if (jk === pk || void 0 !== Fk[jk]) {
-             const Yk = Wk(Jk, jk),
-               Qk = jk === pk ? function(kk) {
-                 var Rk;
-                 const jk = Hk(kk),
-                   Yk = {
-                     twinsTrip: null !== (Rk = Zk(jk)) && void 0 !== Rk ? Rk : String(jk)
-                   },
-                   Qk = rk.Vb[(kk >>> 12 & 15) - 1];
-                 return void 0 !== Qk && (Yk.twinsCall = Qk, Yk.twinsCallMs = String(kk >>> 16)), Yk
-               }(Rk) : void 0;
+ 
+           function wE(EE, XE) {
+             if (XE.compareTo(EE) <= 0) {
+               var uE = wE(EE, XE.square(XE)),
+                 OE = uE.p,
+                 pE = uE.e,
+                 lE = OE.multiply(XE);
+               return lE.compareTo(EE) <= 0 ? {
+                 p: lE,
+                 e: 2 * pE + 1
+               } : {
+                 p: OE,
+                 e: 2 * pE
+               }
+             }
```

#### 161. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3161-L3168` → after: `L3787-L3788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3787-L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3787-L3788) · [Before (L3161-L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3161-L3168)

```diff
-               words: ` ${Yk}`,
-               instance: String(jk),
-               group: String(kk),
-               gpuDetails: {
-                 serialLinks: Yk,
-                 ...Qk
-               },
-               countContext: Qk
+               p: mE(1),
+               e: 0
```

#### 162. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3171-L3179` → after: `L3791-L3839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3791-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3791-L3839) · [Before (L3171-L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3171-L3179)

```diff
-           const Yk = ik(kk, Rk, Nk),
-             Qk = ik(kk, Rk, vk),
-             Tk = null !== Yk ? `underwater twins ready ${Yk} ms after view` : null !== Qk ? `underwater twins slowest step ${Qk} ms` : Wk(Jk, Rk);
-           return {
-             words: ` ${Tk}`,
-             instance: String(Rk),
-             group: String(kk),
-             gpuDetails: {
-               serialLinks: Tk
+ 
+           function GE(EE, mE) {
+             return EE = dE(EE), mE = dE(mE), EE.greater(mE) ? EE : mE
+           }
+ 
+           function vE(EE, mE) {
+             return EE = dE(EE), mE = dE(mE), EE.lesser(mE) ? EE : mE
+           }
+ 
+           function nE(EE, mE) {
+             if (EE = dE(EE).abs(), mE = dE(mE).abs(), EE.equals(mE)) return EE;
+             if (EE.isZero()) return mE;
+             if (mE.isZero()) return EE;
+             for (var XE, uE, OE = UE[1]; EE.isEven() && mE.isEven();) XE = vE(FE(EE), FE(mE)), EE = EE.divide(XE), mE = mE.divide(XE), OE = OE.multiply(XE);
+             for (; EE.isEven();) EE = EE.divide(FE(EE));
+             do {
+ ... (33 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3182-L3193` → after: `L3850-L3877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3850-L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3850-L3877) · [Before (L3182-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3182-L3193)

```diff
-         }
-         case Yk.m.RenderGlErrorAfterRestore: {
-           const jk = Wk(ek, 65535 & Rk),
-             rk = Rk >>> 16,
-             Yk = 65535 !== rk;
-           return {
-             words: ` ${jk}${Yk?` program ${(0,wk.c)(rk)}`:""}`,
-             instance: String(Rk),
-             group: String(kk),
-             gpuDetails: Yk ? {
-               glError: jk,
-               program: String(rk)
+ 
+           function kE(EE, XE) {
+             if ((XE = mE(XE)).isZero()) {
+               if (EE.isZero()) return {
+                 value: [0],
+                 isNegative: !1
+               };
+               throw new Error("Cannot convert nonzero numbers to base 0.")
+             }
+             if (XE.equals(-1)) {
+               if (EE.isZero()) return {
+                 value: [0],
+                 isNegative: !1
+               };
+               if (EE.isNegative()) return {
+                 value: [].concat.apply([], Array.apply(null, Array(-EE.toJSNumber())).map(Array.prototype.valueOf, [1, 0])),
+ ... (12 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3195` → after: `L3879-L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3879-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3879-L3889) · [Before (L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3195)

```diff
-               glError: jk
+               value: Array.apply(null, Array(EE.toJSNumber())).map(Number.prototype.valueOf, 1),
+               isNegative: OE
+             };
+             for (var pE, lE = [], UE = EE; UE.isNegative() || UE.compareAbs(XE) >= 0;) {
+               pE = UE.divmod(XE), UE = pE.quotient;
+               var DE = pE.remainder;
+               DE.isNegative() && (DE = XE.minus(DE).abs(), UE = UE.next()), lE.push(DE.toJSNumber())
+             }
+             return lE.push(UE.toJSNumber()), {
+               value: lE.reverse(),
+               isNegative: OE
```

#### 165. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3214-L3216` → after: `L3893-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3893-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3893-L3900) · [Before (L3214-L3216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3214-L3216)

```diff
-     function rR() {
-       return RR.size > 0
-     }
+           function rE(EE, mE, XE) {
+             var uE = kE(EE, mE);
+             return (uE.isNegative ? "-" : "") + uE.value.map((function(EE) {
+               return function(EE, mE) {
+                 return EE < (mE = mE || pE).length ? mE[EE] : "<" + EE + ">"
+               }(EE, XE)
+             })).join("")
+           }
```

#### 166. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3218-L3236` → after: `L3902-L3924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3902-L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3902-L3924) · [Before (L3218-L3236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3218-L3236)

```diff
-     function YR() {
-       RR.clear()
-     }
-   },
-   41743: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => ak,
-       i: () => Xk
-     });
-     var rk = jk(5739),
-       Yk = jk(5744),
-       Qk = jk(2503),
-       wk = jk(29),
-       Tk = jk(6691),
-       ck = jk(5907),
-       yk = jk(975),
- ... (3 more removed lines; see GitHub link above)
+           function ZE(EE) {
+             if (IE(+EE)) {
+               var mE = +EE;
+               if (mE === AE(mE)) return lE ? new CE(BigInt(mE)) : new qE(mE);
+               throw new Error("Invalid integer: " + EE)
+             }
+             var XE = "-" === EE[0];
+             XE && (EE = EE.slice(1));
+             var uE = EE.split(/e/i);
+             if (uE.length > 2) throw new Error("Invalid integer: " + uE.join("e"));
+             if (2 === uE.length) {
+               var OE = uE[1];
+               if ("+" === OE[0] && (OE = OE.slice(1)), (OE = +OE) !== AE(OE) || !IE(OE)) throw new Error("Invalid integer: " + OE + " is not a valid exponent.");
+               var pE = uE[0],
+                 UE = pE.indexOf(".");
+               if (UE >= 0 && (OE -= pE.length - UE - 1, pE = pE.slice(0, UE) + pE.slice(UE + 1)), OE < 0) throw new Error("Cannot include negative exponent part for integers");
+ ... (7 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3238-L3253` → after: `L3926-L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3926-L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3926-L3980) · [Before (L3238-L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3238-L3253)

```diff
-     function Ek() {
-       const kk = (0, yk.t)(),
-         Rk = null === kk ? void 0 : function(kk) {
-           return "adreno_6" === kk ? (0, Ak.f)() ? .1 : 1 : "adreno_7" === kk ? .1 : void 0
-         }(kk);
-       return void 0 !== Rk && function() {
-         const kk = Uk.k.getItem(Ck);
-         if ("number" === typeof kk && kk >= 0 && kk < 1) return kk;
-         const Rk = Math.random();
-         return Uk.k.setItem(Ck, Rk), Rk
-       }() >= Rk
-     }
-     var Gk = jk(7802),
-       Lk = jk(41748),
-       Dk = jk(41755),
-       bk = jk(10129);
+           function dE(EE) {
+             return "number" === typeof EE ? function(EE) {
+               if (lE) return new CE(BigInt(EE));
+               if (IE(EE)) {
+                 if (EE !== AE(EE)) throw new Error(EE + " is not an integer.");
+                 return new qE(EE)
+               }
+               return ZE(EE.toString())
+             }(EE) : "string" === typeof EE ? ZE(EE) : "bigint" === typeof EE ? new CE(EE) : EE
+           }
+           DE.prototype.toArray = function(EE) {
+             return kE(this, EE)
+           }, qE.prototype.toArray = function(EE) {
+             return kE(this, EE)
+           }, CE.prototype.toArray = function(EE) {
+             return kE(this, EE)
+ ... (39 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3255-L3270` → after: `L3982-L3987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3982-L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3982-L3987) · [Before (L3255-L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3255-L3270)

```diff
-     function Bk(kk, Rk) {
-       const jk = Dk.m[Rk.policy];
-       if (void 0 !== Rk.builtIn) return kk.setShaderPackPreset((0, rk.e)(Rk.builtIn, Rk.plantless), jk);
-       const Yk = (0, bk.d)(Rk.variants);
-       return kk.setShaderPack(Yk.variantFlags, Yk.hooks, Yk.moduleCodes, (0, Dk.K)(Rk.layers), jk, Rk.keepCircleShadows)
-     }
-     var Ik = jk(41758);
-     const dk = 0,
-       lk = 1,
-       Sk = 2,
-       qk = 3,
-       nk = 4,
-       Kk = "shaderPack:failedToCompile";
-     class ak extends Error {
-       constructor(kk) {
-         super(`the shader pack can't run in this game: ${kk}`), this.messageKey = kk, this.name = "ShaderPackJoinError"
+     function xX(EE, mE, XE) {
+       let uE = 0;
+       for (let OE = 0; OE < XE; OE++) {
+         const XE = EE[mE + OE];
+         if (void 0 === XE) break;
+         uE += XE * 16 ** OE
```

#### 169. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3277-L3278` → after: `L3993-L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L3993-L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L3993-L3998) · [Before (L3277-L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3277-L3278)

```diff
-       var Rk;
-       return null !== (Rk = kk.harnessPolicy) && void 0 !== Rk ? Rk : zk
+       const mE = [];
+       for (let XE = 0; XE < EE.length; XE++) {
+         let uE = Number(EE[XE]);
+         for (let EE = 0; uE || EE < mE.length; EE++) uE += 10 * (mE[EE] || 0), mE[EE] = uE % 16, uE = (uE - mE[EE]) / 16
+       }
+       return mE
```

#### 170. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3281-L3325` → after: `L4001-L4013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4001-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4001-L4013) · [Before (L3281-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3281-L3325)

```diff
-       constructor(kk) {
-         this.deps = kk, this.pagePack = void 0, this.loaded = null, this.policy = zk, this.failedPolicies = new Set, this.fallbackPolicies = new Map, this.refused = !1, this.joined = !1, this.playing = !1, this.game = 0, this.replayGame = null, this.failedWhileJoining = !1, this. … [truncated]
-           status: "none"
-         }))).then((async kk => (this.loaded = kk, "active" === kk.status && (this.handOverToPreviews(kk.pack, Fk(kk)), this.policy = await this.homePolicy(kk), this.handOver()), kk)))
-       }
-       async join(kk) {
-         this.leave();
-         const Rk = this.game,
-           [jk, Qk] = await Promise.all([this.pagePack, this.policyOf(kk)]);
-         if (Rk !== this.game || "none" === jk.status || pk) return null;
-         const wk = "active" === jk.status ? (0, rk.t)(jk.pack, Qk) : (0, Yk.n)(jk.variants, Qk);
-         if (wk && "active" === jk.status && null === this.packCore()) return this.joined = !0, this.offInThisGame = !0, this.couldntRun = this.deps.noWebGpu.messageKey, null;
-         if (wk) {
-           const kk = this.cantRun(jk, Qk);
-           if (null !== kk) return kk
-         } else if ("blocked" === jk.status || null === this.packCore()) return null;
- ... (29 more removed lines; see GitHub link above)
+       static fromString(EE) {
+         return new FX(function(EE) {
+           const mE = NX(EE),
+             XE = Array(4);
+           for (let uE = 0; uE < 4; uE++) XE[3 - uE] = xX(mE, 4 * uE, 4);
+           return XE
+         }(EE), EE)
+       }
+       static fromBit(EE) {
+         const mE = Array(4),
+           XE = Math.floor(EE / 16);
+         for (let uE = 0; uE < 4; uE++) mE[3 - uE] = uE === XE ? 1 << EE - 16 * XE : 0;
+         return new FX(mE)
```

#### 171. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3327-L3343` → after: `L4015-L4016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4015-L4016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4015-L4016) · [Before (L3327-L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3327-L3343)

```diff
-       joinedGlLook() {
-         return this.runsInJoinedGame() ? "low" : "classic"
-       }
-       reachInJoinedGame() {
-         const kk = this.codeInJoinedGame();
-         return null === kk ? null : (0, Ik.d)(kk, this.policy)
-       }
-       implInJoinedGame() {
-         const kk = this.codeInJoinedGame();
-         return null === kk ? null : (0, Ik.c)(kk)
-       }
-       codeInJoinedGame() {
-         var kk;
-         return this.runsInJoinedGame() && "active" === (null === (kk = this.loaded) || void 0 === kk ? void 0 : kk.status) ? this.loaded.pack : null
-       }
-       couldntRunInJoinedGame() {
- ... (1 more removed lines; see GitHub link above)
+       constructor(EE, mE) {
+         this.parts = EE, this.str = mE
```

#### 172. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3345-L3351` → after: `L4018-L4022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4018-L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4018-L4022) · [Before (L3345-L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3345-L3351)

```diff
-       playable() {
-         if (this.joined && !this.playing)
-           if (this.playing = !0, this.failedWhileJoining) this.fail(Kk);
-           else {
-             null !== this.couldntRun ? this.notify(Tk.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
-             for (const [kk, Rk] of this.fallbackPolicies) Rk.has(this.policy) && this.notifyFallback(kk)
-           }
+       and(EE) {
+         let {
+           parts: mE
+         } = EE;
+         return new FX(this.parts.map(((EE, XE) => EE & mE[XE])))
```

#### 173. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3353-L3354` → after: `L4024-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4024-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4024-L4028) · [Before (L3353-L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3353-L3354)

```diff
-       leave() {
-         this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
+       or(EE) {
+         let {
+           parts: mE
+         } = EE;
+         return new FX(this.parts.map(((EE, XE) => EE | mE[XE])))
```

#### 174. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3356-L3379` → after: `L4030-L4034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4030-L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4030-L4034) · [Before (L3356-L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3356-L3379)

```diff
-       coreErrors(kk) {
-         for (const {
-             code: Rk,
-             detail: jk
-           }
-           of kk) {
-           if (Rk !== Gk.m.RenderShaderPackNotRun) continue;
-           const kk = 255 & jk;
-           if (null === this.deps.looks || kk === qk) switch (kk) {
-             case dk:
-               this.refused = !0, this.failed();
-               break;
-             case lk:
-               this.failedPolicies.add(this.policy), this.failed();
-               break;
-             case Sk:
- ... (8 more removed lines; see GitHub link above)
+       xor(EE) {
+         let {
+           parts: mE
+         } = EE;
+         return new FX(this.parts.map(((EE, XE) => EE ^ mE[XE])))
```

#### 175. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3381-L3399` → after: `L4036-L4037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4036-L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4036-L4037) · [Before (L3381-L3399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3381-L3399)

```diff
-       dropToClassic() {
-         if (pk) return;
-         pk = !0, this.deps.droppedToClassic();
-         const {
-           looks: kk,
-           core: Rk,
-           previews: jk
-         } = this.deps, rk = () => {
-           for (const kk of [Rk, jk]) null !== kk && kk.setShaderPack(void 0, new Uint8Array, [], new Uint32Array, 0, !1)
-         };
-         if (null === kk) return void rk();
-         (async () => {
-           for (let jk = 1;; jk++) try {
-             return void await kk.ensure("classic")
-           } catch (Rk) {
-             if (3 === jk) return void this.deps.warn("the default's WebGL2 look did not load: terrain waits for it", Rk);
- ... (3 more removed lines; see GitHub link above)
+       not() {
+         return new FX(this.parts.map((EE => ~EE)))
```

#### 176. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3401-L3402` → after: `L4039-L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4039-L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4039-L4043) · [Before (L3401-L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3401-L3402)

```diff
-       failed() {
-         this.runsInJoinedGame() && (this.playing ? this.fail(Kk) : this.failedWhileJoining = !0)
+       equals(EE) {
+         let {
+           parts: mE
+         } = EE;
+         return this.parts.every(((EE, XE) => EE === mE[XE]))
```

#### 177. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3404-L3406` → after: `L4045-L4051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4045-L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4045-L4051) · [Before (L3404-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3404-L3406)

```diff
-       fail(kk) {
-         const Rk = this.replayGame !== this.game;
-         this.leave(), this.deps.failInGame(kk, Rk)
+       toString() {
+         if (null != this.str) return this.str;
+         const EE = new Array(16);
+         return this.parts.forEach(((mE, XE) => {
+           const uE = NX(mE.toString());
+           for (let OE = 0; OE < 4; OE++) EE[OE + 4 * XE] = uE[3 - OE] || 0
+         })), this.str = WX.CI(EE, 16).toString()
```

#### 178. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3408-L3409` → after: `L4053-L4054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4053-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4053-L4054) · [Before (L3408-L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3408-L3409)

```diff
-       notifyFallback(kk) {
-         this.notified.has(kk) || (this.notified.add(kk), this.notify(Tk.k[kk].notice))
+       toJSON() {
+         return this.toString()
```

#### 179. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3411-L3413` → after: `L4056-L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4056-L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4056-L4061) · [Before (L3411-L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3411-L3413)

```diff
-       notify(kk, Rk) {
-         const jk = this.game;
-         this.deps.notify(kk, (() => jk === this.game && this.joined), Rk)
+     }
+     const wX = function() {
+       try {
+         return BigInt, !0
+       } catch (EE) {
+         return !1
```

#### 180. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3415-L3417` → after: `L4063-L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4063-L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4063-L4126) · [Before (L3415-L3417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3415-L3417)

```diff
-       packCore() {
-         const kk = this.loaded;
-         return null === this.deps.looks || "active" === (null === kk || void 0 === kk ? void 0 : kk.status) && void 0 !== kk.pack.builtIn ? this.deps.core : null
+     }();
+     wX && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
+       return this.toString()
+     });
+     const GX = {},
+       vX = wX ? function(EE) {
+         return BigInt(EE)
+       } : function(EE) {
+         return EE instanceof FX ? EE : ("number" === typeof EE && (EE = EE.toString()), null != GX[EE] || (GX[EE] = FX.fromString(EE)), GX[EE])
+       },
+       nX = vX(0),
+       VX = wX ? function() {
+         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nX) & (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nX)
+       } : function() {
+         let EE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nX;
+         return (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nX).and(EE)
+ ... (48 more added lines; see GitHub link above)
```

#### 181. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3419` → after: `L4128-L4194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4128-L4194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4128-L4194) · [Before (L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3419)

```diff
-       handOver() {
+     };
+     ! function(EE) {
+       EE[EE.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", EE[EE.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", EE[EE.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", EE[EE.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", EE[EE.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", EE[EE.RATELIMITED = 4002] … [truncated]
+     }(ZX || (ZX = {})),
+     function(EE) {
+       EE[EE.INVALID_PAYLOAD = 4e3] = "INVALID_PAYLOAD", EE[EE.INVALID_COMMAND = 4002] = "INVALID_COMMAND", EE[EE.INVALID_GUILD = 4003] = "INVALID_GUILD", EE[EE.INVALID_EVENT = 4004] = "INVALID_EVENT", EE[EE.INVALID_CHANNEL = 4005] = "INVALID_CHANNEL", EE[EE.INVALID_PERMISSIONS =  … [truncated]
+     }(dX || (dX = {})),
+     function(EE) {
+       EE.LANDSCAPE = "landscape", EE.PORTRAIT = "portrait"
+     }(aX || (aX = {})),
+     function(EE) {
+       EE.MOBILE = "mobile", EE.DESKTOP = "desktop"
+     }(tX || (tX = {}));
+     Object.freeze({
+       CREATE_INSTANT_INVITE: Eu.getFlag(0),
+       KICK_MEMBERS: Eu.getFlag(1),
+ ... (51 more added lines; see GitHub link above)
```

#### 182. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3421-L3442` → after: `L4196-L4201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4196-L4201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4196-L4201) · [Before (L3421-L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3421-L3442)

```diff
-         const Rk = this.packCore();
-         null !== Rk && "active" === (null === (kk = this.loaded) || void 0 === kk ? void 0 : kk.status) && (Bk(Rk, {
-           ...this.loaded.pack,
-           policy: this.policy
-         }) || (this.refused = !0, this.deps.warn("the core refused the shader pack: the games it runs in fail", null)))
-       }
-       handOverToPreviews(kk, Rk) {
-         const {
-           previews: jk
-         } = this.deps;
-         null === jk || null !== this.deps.looks && void 0 === kk.builtIn || Bk(jk, {
-           ...kk,
-           policy: Rk
-         })
-       }
-       homePolicy(kk) {
- ... (6 more removed lines; see GitHub link above)
+         const [uE] = null !== (XE = Object.entries(EE).find((EE => {
+           let [, XE] = EE;
+           return XE === mE
+         }))) && void 0 !== XE ? XE : [];
+         return null != mE && void 0 === uE ? EE.UNHANDLED : mE
+       }), Zm().or(dm()))
```

#### 183. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3447-L3458` → after: `L4204-L4207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4204-L4207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4204-L4207) · [Before (L3447-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3447-L3458)

```diff
-     function Xk(kk, Rk, Yk, Qk, yk) {
-       let Uk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-       const Ak = Promise.all([Promise.resolve().then((() => jk(5784))), Promise.resolve().then((() => jk(5802)))]).then((Rk => {
-         let [{
-           noteShaderPackPresetRenderer: jk
-         }, {
-           noteShaderPackPresetV2Renderer: rk,
-           presetV2RendererOf: Yk
-         }] = Rk;
-         jk((() => Promise.resolve(null !== kk && "webgpu" === (null === yk || void 0 === yk ? void 0 : yk.backend)))), rk(Yk(null !== kk, yk))
-       })).catch((kk => {
-         Qk("the shader pack preset test could not load", kk)
+     function Xu(EE) {
+       const mE = Ym().transform((mE => {
+         const XE = EE.safeParse(mE);
+         return XE.success ? XE.data : EE._def.defaultValue()
```

#### 184. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3460-L3524` → after: `L4209-L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4209-L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4209-L4419) · [Before (L3460-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3460-L3524)

```diff
-       return tk || (tk = !0, wk.l.subscribe(Zk, (kk => {
-         let {
-           translationKey: Rk,
-           stillCurrent: jk,
-           reasonKey: rk
-         } = kk;
-         jk() && wk.l.EA("chat", (0, Tk.m)(Rk, rk))
-       }))), new Hk({
-         load: async () => (await Ak, async function(kk, Rk) {
-           const {
-             shaderPackPage: Yk,
-             harnessShaderPackMode: Qk
-           } = await Promise.resolve().then((() => jk(5713))), wk = await Yk.load();
-           if ("active" !== wk.status) return wk;
-           const {
-             pack: Tk
- ... (49 more removed lines; see GitHub link above)
+       return mE.overlayType = EE, mE
+     }
+     const uu = fX.object({
+         image_url: fX.string()
+       }).describe('Response for "INITIATE_IMAGE_UPLOAD" Command'),
+       Ou = fX.object({
+         mediaUrl: fX.string().max(1024)
+       }).describe('Request for "OPEN_SHARE_MOMENT_DIALOG" Command'),
+       pu = fX.object({
+         access_token: fX.union([fX.string(), fX.null()]).optional()
+       }).describe('Request for "AUTHENTICATE" Command'),
+       lu = fX.object({
+         access_token: fX.string(),
+         user: fX.object({
+           username: fX.string(),
+           discriminator: fX.string(),
+ ... (195 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3526-L3534` → after: `L4421-L4423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4421-L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4421-L4423) · [Before (L3526-L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3526-L3534)

```diff
-         failInGame: (kk, Rk) => {
-           Rk && jk.e(330).then((() => jk(44022))).then((kk => {
-             let {
-               reportShaderPackFailedInGame: Rk
-             } = kk;
-             Rk()
-           })).catch((kk => {
-             Qk("the shader pack's failure could not be reported", kk)
-           })), wk.l.EA(Tk.g, kk)
+         [bu.OPEN_SHARE_MOMENT_DIALOG]: {
+           request: Ou,
+           response: Hu
```

#### 186. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3536-L3545` → after: `L4425-L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4425-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4425-L4427) · [Before (L3536-L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3536-L3545)

```diff
-         looks: Uk,
-         droppedToClassic: () => {
-           (0, ck.g)(), jk.e(330).then((() => jk(44022))).then((kk => {
-             let {
-               reportLowDroppedToClassic: Rk
-             } = kk;
-             Rk()
-           })).catch((kk => {
-             Qk("the built-in Low's drop to the default look could not be reported", kk)
-           }))
+         [bu.AUTHENTICATE]: {
+           request: pu,
+           response: lu
```

#### 187. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3547-L3576` → after: `L4429-L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4429-L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4429-L5082) · [Before (L3547-L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3547-L3576)

```diff
-         warn: Qk
-       })
-     }
-     async function xk(kk) {
-       var Rk;
-       const [{
-         shaderPackPage: rk,
-         harnessShaderPackMode: Yk
-       }, {
-         getShaderPackPolicy: Qk
-       }] = await Promise.all([Promise.resolve().then((() => jk(5713))), jk.e(331).then((() => jk(55211)))]);
-       return await rk.load(), null !== (Rk = Yk()) && void 0 !== Rk ? Rk : Qk(kk)
-     }
-   },
-   41788: (kk, Rk, jk) => {
-     jk.d(Rk, {
- ... (14 more removed lines; see GitHub link above)
+         [bu.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS]: {
+           request: hu,
+           response: Uu
+         },
+         [bu.SHARE_INTERACTION]: {
+           request: Du,
+           response: qu
+         },
+         [bu.SHARE_LINK]: {
+           request: Cu,
+           response: Iu
+         },
+         [bu.GET_RELATIONSHIPS]: {
+           request: hu,
+           response: cu
+         },
+ ... (638 more added lines; see GitHub link above)
```

#### 188. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3578` → after: `L5084-L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5084-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5084-L5166) · [Before (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3578)

```diff
-     }
+     };
+     const yO = CX({}).nullable(),
+       bO = CX({
+         code: Zm()
+       }),
+       HO = CX({
+         guilds: qX(CX({
+           id: Zm(),
+           name: Zm()
+         }))
+       }),
+       hO = CX({
+         id: Zm(),
+         name: Zm(),
+         icon_url: Zm().optional(),
+         members: qX(Ru)
+ ... (67 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3581-L3593` → after: `L5169-L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5169-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5169-L5276) · [Before (L3581-L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3581-L3593)

```diff
-       if (!kk.startsWith(Qk)) return null;
-       const Rk = Number(kk.slice(Qk.length));
-       return Number.isInteger(Rk) && Rk >= 0 ? Rk : null
-     }
-     async function yk() {
-       const kk = await jk.e(10).then((() => jk(39373)));
-       return {
-         atlasSheets: kk.blockAtlasUrls,
-         texture: Rk => {
-           var jk, rk, Qk;
-           return null !== (jk = null !== (rk = null !== (Qk = kk.animatedBlockTextures[Rk]) && void 0 !== Qk ? Qk : kk.rotatedBlockTextures[Rk]) && void 0 !== rk ? rk : Yk.c[Rk]) && void 0 !== jk ? jk : null
-         }
-       }
+       let {
+         cmd: mE,
+         data: XE
+       } = EE;
+       switch (mE) {
+         case Qu.AUTHORIZE:
+           return bO.parse(XE);
+         case Qu.CAPTURE_SHORTCUT:
+           return sO.parse(XE);
+         case Qu.ENCOURAGE_HW_ACCELERATION:
+           return xO.parse(XE);
+         case Qu.GET_CHANNEL:
+           return jO.parse(XE);
+         case Qu.GET_CHANNELS:
+           return zO.parse(XE);
+         case Qu.GET_CHANNEL_PERMISSIONS:
+ ... (92 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3595-L3612` → after: `L5278-L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5278-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5278-L5283) · [Before (L3595-L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3595-L3612)

```diff
-     async function Uk(kk) {
-       const Rk = new AbortController,
-         jk = setTimeout((() => {
-           Rk.abort(new DOMException(`${kk} took over ${wk} ms`, "TimeoutError"))
-         }), wk);
-       let rk;
-       try {
-         const jk = await fetch(kk, {
-           signal: Rk.signal
-         });
-         if (!jk.ok) throw new Tk(kk, jk.status);
-         rk = await jk.blob()
-       } finally {
-         clearTimeout(jk)
-       }
-       const Yk = await createImageBitmap(rk, {
- ... (2 more removed lines; see GitHub link above)
+ 
+     function kO(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+       const OE = Su.extend({
+         cmd: yX(mE),
+         data: XE
```

#### 191. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3614-L3617` → after: `L5285-L5291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5285-L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5285-L5291) · [Before (L3614-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3614-L3617)

```diff
-       try {
-         return Ck(Yk)
-       } finally {
-         Yk.close()
+       return async XE => {
+         const pE = await EE({
+           cmd: mE,
+           args: XE,
+           transfer: uE(XE)
+         });
+         return OE.parse(pE).data
```

#### 192. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3623-L3661` → after: `L5296-L5354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5296-L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5296-L5354) · [Before (L3623-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3623-L3661)

```diff
-       const {
-         width: Rk,
-         height: jk
-       } = kk, Yk = Math.max(1, Math.min(jk, Ak)), Qk = (0, rk.e)(Rk, Yk, {
-         willReadFrequently: !0
-       });
-       if (!Qk) throw new Error("no 2D context to read the texture back");
-       Qk.globalCompositeOperation = "copy";
-       const wk = new Uint8Array(Rk * jk * 4);
-       for (let rk = 0; rk < jk; rk += Yk) {
-         const Tk = Math.min(Yk, jk - rk);
-         Qk.drawImage(kk, 0, rk, Rk, Tk, 0, 0, Rk, Tk), wk.set(Qk.getImageData(0, 0, Rk, Tk).data, rk * Rk * 4)
-       }
-       return {
-         width: Rk,
-         height: jk,
- ... (23 more removed lines; see GitHub link above)
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const XE = ju[EE].response,
+         uE = Su.extend({
+           cmd: yX(EE),
+           data: XE
+         });
+       return XE => async OE => {
+         const pE = await XE({
+           cmd: EE,
+           args: OE,
+           transfer: mE(OE)
+         });
+         return uE.parse(pE).data
+       }
+     }
+     const ZO = EE => kO(EE, Qu.AUTHORIZE, bO),
+ ... (43 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3663-L3668` → after: `L5356-L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5356-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5356-L5361) · [Before (L3663-L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3663-L3668)

```diff
-             const Rk = await Uk;
-             if (Rk.pixels.byteLength !== Rk.width * Rk.height * 4) throw new Error(`decoded ${Rk.pixels.byteLength} bytes for ${Rk.width}x${Rk.height} texels`);
-             return {
-               name: kk,
-               texture: Rk
-             }
+             const uE = await mE({
+               cmd: XE,
+               args: EE,
+               transfer: pE(EE)
+             });
+             return lE.parse(uE).data
```

#### 194. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3670-L3674` → after: `L5363-L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5363-L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5363-L5372) · [Before (L3670-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3670-L3674)

```diff
-             return rk.push({
-               name: kk,
-               url: yk,
-               error: Ak
-             }), null
+             if (uE.code === dX.INVALID_PAYLOAD) {
+               const uE = OE(EE),
+                 UE = await mE({
+                   cmd: XE,
+                   args: uE,
+                   transfer: pE(uE)
+                 });
+               return lE.parse(UE).data
+             }
+             throw uE
```

#### 195. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3676-L3701` → after: `L5374-L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5374-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5374-L5399) · [Before (L3676-L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3676-L3701)

```diff
-         }))),
-         wk = Yk.filter((kk => null !== kk)),
-         Tk = new Uint32Array(2 * wk.length);
-       wk.forEach(((kk, Rk) => {
-         let {
-           texture: jk
-         } = kk;
-         Tk[2 * Rk] = jk.width, Tk[2 * Rk + 1] = jk.height
-       }));
-       return {
-         handOver: {
-           names: wk.map((kk => {
-             let {
-               name: Rk
-             } = kk;
-             return Rk
- ... (10 more removed lines; see GitHub link above)
+         }
+       }({
+         sendCommand: EE,
+         cmd: Qu.SET_ORIENTATION_LOCK_STATE,
+         response: yO,
+         fallbackTransform: qp
+       }),
+       Ip = EE => kO(EE, Qu.START_PURCHASE, KO),
+       cp = EE => kO(EE, Qu.USER_SETTINGS_GET_LOCALE, WO),
+       Lp = rO(bu.AUTHENTICATE),
+       Mp = rO(bu.GET_ACTIVITY_INSTANCE_CONNECTED_PARTICIPANTS),
+       ep = rO(bu.GET_QUEST),
+       Ap = rO(bu.GET_QUEST_ENROLLMENT_STATUS),
+       Pp = rO(bu.GET_RELATIONSHIPS),
+       op = rO(bu.GET_USER),
+       Jp = rO(bu.INITIATE_IMAGE_UPLOAD),
+ ... (10 more added lines; see GitHub link above)
```

#### 196. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3704` → after: `L5402-L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5402-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5402-L5409) · [Before (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3704)

```diff
-     const Gk = [2e3, 1e4, 3e4, 6e4, 12e4];
+     const Qp = ["log", "warn", "debug", "info", "error"];
+     var Sp = {
+       randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
+     };
+     let ip;
+     const sp = new Uint8Array(16);
+     const Rp = [];
+     for (let Tl = 0; Tl < 256; ++Tl) Rp.push((Tl + 256).toString(16).slice(1));
```

#### 197. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3706` → after: `L5411-L5431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5411-L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5411-L5431) · [Before (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3706)

```diff
-     function Lk() {}
+     function Bp(EE, mE, XE) {
+       if (Sp.randomUUID && !mE && !EE) return Sp.randomUUID();
+       const uE = (EE = EE || {}).random ?? EE.rng?.() ?? function() {
+         if (!ip) {
+           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
+           ip = crypto.getRandomValues.bind(crypto)
+         }
+         return ip(sp)
+       }();
+       if (uE.length < 16) throw new Error("Random bytes length must be >= 16");
+       return uE[6] = 15 & uE[6] | 64, uE[8] = 63 & uE[8] | 128,
+         function(EE) {
+           let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+           return (Rp[EE[mE + 0]] + Rp[EE[mE + 1]] + Rp[EE[mE + 2]] + Rp[EE[mE + 3]] + "-" + Rp[EE[mE + 4]] + Rp[EE[mE + 5]] + "-" + Rp[EE[mE + 6]] + Rp[EE[mE + 7]] + "-" + Rp[EE[mE + 8]] + Rp[EE[mE + 9]] + "-" + Rp[EE[mE + 10]] + Rp[EE[mE + 11]] + Rp[EE[mE + 12]] + Rp[EE[mE + 13] … [truncated]
+         }(uE)
+     }
+ ... (5 more added lines; see GitHub link above)
```

#### 198. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3708-L3731` → after: `L5433-L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5433-L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5433-L5503) · [Before (L3708-L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3708-L3731)

```diff
-       constructor(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gk,
-           jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1048576;
-         this.core = kk, this.retryMs = Rk, this.keepBelow = jk, this.started = 0, this.landed = 0, this.current = null, this.restoring = null
-       }
-       async swap(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yk,
-           jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const rk = ++this.started,
-           Yk = {
-             decode: jk.decode,
-             wholeAtlas: jk.wholeAtlas
-           };
-         return this.loadAndHandOver(Rk, Yk, kk, (() => {
-           var kk;
-           return rk < this.landed || !1 === (null === (kk = jk.wanted) || void 0 === kk ? void 0 : kk.call(jk))
- ... (8 more removed lines; see GitHub link above)
+       getTransfer(EE) {
+         var mE;
+         switch (EE.cmd) {
+           case Qu.SUBSCRIBE:
+           case Qu.UNSUBSCRIBE:
+             return;
+           default:
+             return null !== (mE = EE.transfer) && void 0 !== mE ? mE : void 0
+         }
+       }
+       constructor(EE, mE) {
+         var XE;
+         if (this.sdkVersion = "2.5.0", this.mobileAppVersion = null, this.source = null, this.sourceOrigin = "", this.eventBus = new IE, this.pendingCommands = new Map, this.sendCommand = EE => {
+             var mE;
+             if (null == this.source) throw new Error("Attempting to send message before initialization");
+             const XE = Bp();
+ ... (55 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3733-L3734` → after: `L5505-L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5505-L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5505-L5521) · [Before (L3733-L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3733-L3734)

```diff
-           }
-         })
+           }, this.isReady = !1, this.clientId = EE, this.configuration = null !== mE && void 0 !== mE ? mE : {
+             disableConsoleLogOverride: !1
+           }, "undefined" !== typeof window && window.addEventListener("message", this.handleMessage), "undefined" === typeof window) return this.frameId = "", this.instanceId = "", this.customId = null, this.referrerId = null, this.platform = tX.DESKTOP, this.guildId = null, this … [truncated]
+         const uE = new URLSearchParams(this._getSearch()),
+           OE = uE.get("frame_id");
+         if (!OE) throw new Error("frame_id query param is not defined");
+         this.frameId = OE;
+         const pE = uE.get("instance_id");
+         if (!pE) throw new Error("instance_id query param is not defined");
+         this.instanceId = pE;
+         const lE = uE.get("platform");
+         if (!lE) throw new Error("platform query param is not defined");
+         if (lE !== tX.DESKTOP && lE !== tX.MOBILE) throw new Error(`Invalid query param "platform" of "${lE}". Valid values are "${tX.DESKTOP}" or "${tX.MOBILE}"`);
+         this.platform = lE, this.customId = uE.get("custom_id"), this.referrerId = uE.get("referrer_id"), this.guildId = uE.get("guild_id"), this.channelId = uE.get("channel_id"), this.locationId = uE.get("location_id"), this.mobileAppVersion = uE.get("mobile_app_version"), [this … [truncated]
+           var EE;
+           return [null !== (EE = window.parent.opener) && void 0 !== EE ? EE : window.parent, document.referrer ? document.referrer : "*"]
+ ... (1 more added lines; see GitHub link above)
```

#### 200. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3736` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5523) · [Before (L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3736)

```diff
-       restore(kk) {
+       close(EE, mE) {
```

#### 201. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3738-L3747` → after: `L5525-L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5525-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5525-L5554) · [Before (L3738-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3738-L3747)

```diff
-         const jk = this.current;
-         if (null === jk) return Promise.resolve(null);
-         if ((null === (Rk = this.restoring) || void 0 === Rk ? void 0 : Rk.mine) === jk.mine) return this.restoring.done;
-         const rk = {
-           mine: jk.mine,
-           done: this.restoreLanded(jk, kk).finally((() => {
-             this.restoring === rk && (this.restoring = null)
-           }))
-         };
-         return this.restoring = rk, rk.done
+         window.removeEventListener("message", this.handleMessage);
+         const uE = Bp();
+         null === (XE = this.source) || void 0 === XE || XE.postMessage([fp.CLOSE, {
+           code: EE,
+           message: mE,
+           nonce: uE
+         }], this.sourceOrigin)
+       }
+       async subscribe(EE, mE) {
+         for (var XE = arguments.length, uE = new Array(XE > 2 ? XE - 2 : 0), OE = 2; OE < XE; OE++) uE[OE - 2] = arguments[OE];
+         const [pE] = uE, lE = this.eventBus.listenerCount(EE), UE = this.eventBus.on(EE, mE);
+         return Object.values(eO).includes(EE) && EE !== eO.READY && 0 === lE && await this.sendCommand({
+           cmd: Qu.SUBSCRIBE,
+           args: pE,
+           evt: EE
+         }), UE
+ ... (14 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3749-L3765` → after: `L5556-L5560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5556-L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5556-L5560) · [Before (L3749-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3749-L3765)

```diff
-       async restoreLanded(kk, Rk) {
-         const jk = () => this.landed !== kk.mine,
-           {
-             DA: rk
-           } = kk;
-         if (null !== rk) return this.stopped() ? null : this.core.setTerrainTextures(rk.names, rk.textures, rk.sizes);
-         let Yk = Rk;
-         for (let Qk = 0;; Qk++) {
-           const Rk = this.retryMs.at(Qk),
-             rk = {
-               allOrNothingExcept: void 0 === Rk ? void 0 : kk.failed
-             },
-             wk = await this.loadAndHandOver(kk.sources, kk.load, Yk, jk, rk);
-           if (!1 !== wk || void 0 === Rk || this.stopped()) return wk;
-           if (Yk = Lk, await new Promise((kk => {
-               setTimeout(kk, Rk)
- ... (1 more removed lines; see GitHub link above)
+       parseMajorMobileVersion() {
+         if (this.mobileAppVersion && this.mobileAppVersion.includes(".")) try {
+           return parseInt(this.mobileAppVersion.split(".")[0])
+         } catch (EE) {
+           return -1
```

#### 203. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3768-L3774` → after: `L5564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5564) · [Before (L3768-L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3768-L3774)

```diff
-       stopped() {
-         return !0 === this.core.isStopped
-       }
-       async loadAndHandOver(kk, Rk, jk, rk) {
-         let Yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-         if (this.stopped()) return null;
-         const Qk = this.core.terrainTextureNames();
+       handshake() {
```

#### 204. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3776-L3777` → after: `L5566-L5606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5566-L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5566-L5606) · [Before (L3776-L3777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3776-L3777)

```diff
-         if (0 === Qk.length) return null === (wk = Yk.onTaken) || void 0 === wk || wk.call(Yk, null, new Set), !0;
-         let Tk, yk;
+         const mE = {
+             v: 1,
+             encoding: "json",
+             client_id: this.clientId,
+             frame_id: this.frameId
+           },
+           XE = this.parseMajorMobileVersion();
+         (this.platform === tX.DESKTOP || XE >= 250) && (mE.sdk_version = this.sdkVersion), null === (EE = this.source) || void 0 === EE || EE.postMessage([fp.HANDSHAKE, mE], this.sourceOrigin)
+       }
+       addOnReadyListener() {
+         this.eventBus.once(eO.READY, (() => {
+           this.overrideConsoleLogging(), this.isReady = !0
+         }))
+       }
+       overrideConsoleLogging() {
+         if (this.configuration.disableConsoleLogOverride) return;
+ ... (25 more added lines; see GitHub link above)
```

#### 205. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3779` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5608) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3779)

```diff
-           Tk = await kk(), yk = await Ek(Qk, Tk, Rk.decode)
+           uE = YO(EE)
```

#### 206. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3781-L3785` → after: `L5610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5610) · [Before (L3781-L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3781-L3785)

```diff
-           return rk() ? null : (jk({
-             name: null,
-             url: null,
-             error: Dk
-           }), !1)
+           return console.error("Failed to parse", EE), void console.error(OE)
```

#### 207. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3787-L3826` → after: `L5612-L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5612-L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5612-L5619) · [Before (L3787-L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3787-L3826)

```diff
-         if (rk() || this.stopped()) return null;
-         for (const ck of yk.failures) jk(ck);
-         const Uk = Yk.allOrNothingExcept;
-         if (void 0 !== Uk && yk.failures.some((kk => {
-             let {
-               name: Rk
-             } = kk;
-             return null === Rk || !Uk.has(Rk)
-           })) || !0 === Rk.wholeAtlas && yk.failures.some((kk => {
-             let {
-               name: Rk
-             } = kk;
-             return null === Rk || null !== ck(Rk)
-           }))) return !1;
-         const {
-           handOver: Ak
- ... (24 more removed lines; see GitHub link above)
+         if ("DISPATCH" === uE.cmd) this.eventBus.emit(uE.evt, uE.data);
+         else {
+           if (uE.evt === MO) {
+             if (null != uE.nonce) return null === (mE = this.pendingCommands.get(uE.nonce)) || void 0 === mE || mE.reject(uE.data), void this.pendingCommands.delete(uE.nonce);
+             this.eventBus.emit("error", new zp(uE.data.code, uE.data.message))
+           }
+           if (null == uE.nonce) return void console.error("Missing nonce", EE);
+           null === (XE = this.pendingCommands.get(uE.nonce)) || void 0 === XE || XE.resolve(uE), this.pendingCommands.delete(uE.nonce)
```

#### 208. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3828` → after: `L5621-L5623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5621-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5621-L5623) · [Before (L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3828)

```diff
-         return Gk
+       }
+       _getSearch() {
+         return "undefined" === typeof window ? "" : window.location.search
```

#### 209. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3831-L3846` → after: `L5626-L5637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5626-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5626-L5637) · [Before (L3831-L3846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3831-L3846)

```diff
-   },
-   41796: (kk, Rk, jk) => {
-     function rk(kk) {
-       return "fetch" === kk || "timeout" === kk || "integrity" === kk ? "download" : "browser"
-     }
-     jk.d(Rk, {
-       d: () => Yk,
-       h: () => ck,
-       k: () => Uk,
-       l: () => Tk,
-       p: () => wk,
-       s: () => yk,
-       u: () => rk,
-       x: () => Qk
-     });
-     const Yk = "https://discord.gg/playbloxd";
+     var Wp, xp = 1e9,
+       Np = !0,
+       Fp = "[DecimalError] ",
+       wp = Fp + "Invalid argument: ",
+       Gp = Fp + "Exponent out of range: ",
+       vp = Math.floor,
+       np = Math.pow,
+       Vp = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
+       Yp = 1e7,
+       kp = 9007199254740991,
+       rp = vp(1286742750677284.5),
+       Zp = {};
```

#### 210. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3849-L3872` → after: `L5640-L5645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5640-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5640-L5645) · [Before (L3849-L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3849-L3872)

```diff
-       return "download" === kk ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === kk || "noContext" === kk || "graphicsLost" === kk ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${kk}Title`,
-         help: `wasmUnsupported:${kk}Help${Rk?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (8 more removed lines; see GitHub link above)
+       var XE, uE, OE, pE, lE, UE, DE, qE, CE = EE.constructor,
+         IE = CE.precision;
+       if (!EE.s || !mE.s) return mE.s || (mE = new CE(EE)), Np ? Ul(mE, IE) : mE;
+       if (DE = EE.d, qE = mE.d, lE = EE.e, OE = mE.e, DE = DE.slice(), pE = lE - OE) {
+         for (pE < 0 ? (uE = DE, pE = -pE, UE = qE.length) : (uE = qE, OE = lE, UE = DE.length), pE > (UE = (lE = Math.ceil(IE / 7)) > UE ? lE + 1 : UE + 1) && (pE = UE, uE.length = 1), uE.reverse(); pE--;) uE.push(0);
+         uE.reverse()
```

#### 211. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3876-L3880` → after: `L5652-L5653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5652-L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5652-L5653) · [Before (L3876-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3876-L3880)

```diff
-     function wk(kk, Rk) {
-       return {
-         ...Qk(kk, Rk),
-         help: Rk ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${kk}StillHelp`
-       }
+     function ap(EE, mE, XE) {
+       if (EE !== ~~EE || EE < mE || EE > XE) throw Error(wp + EE)
```

#### 212. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3884-L3891` → after: `L5657-L5800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5657-L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5657-L5800) · [Before (L3884-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3884-L3891)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${kk}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+       var mE, XE, uE, OE = EE.length - 1,
+         pE = "",
+         lE = EE[0];
+       if (OE > 0) {
+         for (pE += lE, mE = 1; mE < OE; mE++)(XE = 7 - (uE = EE[mE] + "").length) && (pE += Ol(XE)), pE += uE;
+         (XE = 7 - (uE = (lE = EE[mE]) + "").length) && (pE += Ol(XE))
+       } else if (0 === lE) return "0";
+       for (; lE % 10 === 0;) lE /= 10;
+       return pE + lE
+     }
+     Zp.absoluteValue = Zp.abs = function() {
+       var EE = new this.constructor(this);
+       return EE.s && (EE.s = 1), EE
+     }, Zp.comparedTo = Zp.cmp = function(EE) {
+       var mE, XE, uE, OE, pE = this;
+       if (EE = new pE.constructor(EE), pE.s !== EE.s) return pE.s || -EE.s;
+ ... (128 more added lines; see GitHub link above)
```

#### 213. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3893` → after: `L5802-L5868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5802-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5802-L5868) · [Before (L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3893)

```diff
-     }
+       if (UE.eq(Wp)) return UE;
+       if (uE = DE.precision, EE.eq(Wp)) return Ul(UE, uE);
+       if (lE = (mE = EE.e) >= (XE = EE.d.length - 1), pE = UE.s, lE) {
+         if ((XE = qE < 0 ? -qE : qE) <= kp) {
+           for (OE = new DE(Wp), mE = Math.ceil(uE / 7 + 4), Np = !1; XE % 2 && Cl((OE = OE.times(UE)).d, mE), 0 !== (XE = vp(XE / 2));) Cl((UE = UE.times(UE)).d, mE);
+           return Np = !0, EE.s < 0 ? new DE(Wp).div(OE) : Ul(OE, uE)
+         }
+       } else if (pE < 0) throw Error(Fp + "NaN");
+       return pE = pE < 0 && 1 & EE.d[Math.max(mE, XE)] ? -1 : 1, UE.s = 1, Np = !1, OE = EE.times(pl(UE, uE + 12)), Np = !0, (OE = ml(OE)).s = pE, OE
+     }, Zp.toPrecision = function(EE, mE) {
+       var XE, uE, OE = this,
+         pE = OE.constructor;
+       return void 0 === EE ? uE = ql(OE, (XE = Xl(OE)) <= pE.toExpNeg || XE >= pE.toExpPos) : (ap(EE, 1, xp), void 0 === mE ? mE = pE.rounding : ap(mE, 0, 8), uE = ql(OE = Ul(new pE(OE), EE, mE), EE <= (XE = Xl(OE)) || XE <= pE.toExpNeg, EE)), uE
+     }, Zp.toSignificantDigits = Zp.tosd = function(EE, mE) {
+       var XE = this.constructor;
+       return void 0 === EE ? (EE = XE.precision, mE = XE.rounding) : (ap(EE, 1, xp), void 0 === mE ? mE = XE.rounding : ap(mE, 0, 8)), Ul(new XE(this), EE, mE)
+ ... (51 more added lines; see GitHub link above)
```

#### 214. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3896-L3905` → after: `L5871-L5883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5871-L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5871-L5883) · [Before (L3896-L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3896-L3905)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Rk ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: kk.code
-         },
-         discordLink: Rk,
-         confirm: "general:reload",
-         cancel: "general:back"
+       var XE, uE, OE, pE, lE, UE = 0,
+         DE = 0,
+         qE = EE.constructor,
+         CE = qE.precision;
+       if (Xl(EE) > 16) throw Error(Gp + Xl(EE));
+       if (!EE.s) return new qE(Wp);
+       for (null == mE ? (Np = !1, lE = CE) : lE = mE, pE = new qE(.03125); EE.abs().gte(.1);) EE = EE.times(pE), DE += 5;
+       for (lE += Math.log(np(2, DE)) / Math.LN10 * 2 + 5 | 0, XE = uE = OE = new qE(Wp), qE.precision = lE;;) {
+         if (uE = Ul(uE.times(EE), lE), XE = XE.times(++UE), tp((pE = OE.plus(El(uE, XE, lE))).d).slice(0, lE) === tp(OE.d).slice(0, lE)) {
+           for (; DE--;) OE = Ul(OE.times(OE), lE);
+           return qE.precision = CE, null == mE ? (Np = !0, Ul(OE, CE)) : OE
+         }
+         OE = pE
```

#### 215. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3909-L3918` → after: `L5887-L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5887-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5887-L5889) · [Before (L3909-L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3909-L3918)

```diff
-     function yk() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+     function Xl(EE) {
+       for (var mE = 7 * EE.e, XE = EE.d[0]; XE >= 10; XE /= 10) mE++;
+       return mE
```

#### 216. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3922-L3932` → after: `L5893-L5894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5893-L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5893-L5894) · [Before (L3922-L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3922-L3932)

```diff
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: jk ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: kk.reason
-         },
-         discordLink: null === kk.name,
-         confirm: Rk ? "general:reconnect" : kk.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+       if (mE > EE.LN10.sd()) throw Np = !0, XE && (EE.precision = XE), Error(Fp + "LN10 precision limit exceeded");
+       return Ul(new EE(EE.LN10), mE)
```

#### 217. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3945-L3955` → after: `L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5898) · [Before (L3945-L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3945-L3955)

```diff
-       return kk.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
-     }
-     let Tk = null;
- 
-     function ck() {
-       if (null === Tk) try {
-         kk = (0, rk.getBrowserName)(), Rk = (0, rk.getBrowserVersion)(), jk = (0, rk.getOperatingSystem)(), Yk = (0, rk.getOperatingSystemVersion)(), Tk = `${kk.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Rk?"unknown":wk(Rk)}-${jk}${void 0===Yk?"":`_${wk(Yk)}`}`
-       } catch (Qk) {
-         console.warn("The user agent couldn't be read for its browser code", Qk), Tk = "unknown"
-       }
-       var kk, Rk, jk, Yk;
+       for (var mE = ""; EE--;) mE += "0";
```

#### 218. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L3959-L4000` → after: `L5902-L5915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5902-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5902-L5915) · [Before (L3959-L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L3959-L4000)

```diff
-     function yk() {
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const Rk = `WGPU-${ck()}`,
-         rk = (kk, rk) => {
-           const {
-             reason: wk,
-             message: Tk
-           } = rk, ck = String(Tk);
-           if ((0, Yk.x)(wk, ck)) return;
-           const yk = {
-             pipeline: null !== kk && void 0 !== kk ? kk : "",
-             reason: String(wk),
-             browserMessage: ck
-           };
-           Promise.resolve().then((() => jk(41650))).then((kk => {
-             let {
- ... (26 more removed lines; see GitHub link above)
+     function pl(EE, mE) {
+       var XE, uE, OE, pE, lE, UE, DE, qE, CE, IE = 1,
+         cE = EE,
+         LE = cE.d,
+         ME = cE.constructor,
+         eE = ME.precision;
+       if (cE.s < 1) throw Error(Fp + (cE.s ? "NaN" : "-Infinity"));
+       if (cE.eq(Wp)) return new ME(0);
+       if (null == mE ? (Np = !1, qE = eE) : qE = mE, cE.eq(10)) return null == mE && (Np = !0), ul(ME, qE);
+       if (qE += 10, ME.precision = qE, uE = (XE = tp(LE)).charAt(0), pE = Xl(cE), !(Math.abs(pE) < 15e14)) return DE = ul(ME, qE + 2, eE).times(pE + ""), cE = pl(new ME(uE + "." + XE.slice(1)), qE - 10).plus(DE), ME.precision = eE, null == mE ? (Np = !0, Ul(cE, eE)) : cE;
+       for (; uE < 7 && 1 != uE || 1 == uE && XE.charAt(1) > 3;) uE = (XE = tp((cE = cE.times(EE)).d)).charAt(0), IE++;
+       for (pE = Xl(cE), uE > 1 ? (cE = new ME("0." + XE), pE++) : cE = new ME(uE + "." + XE.slice(1)), UE = lE = cE = El(cE.minus(Wp), cE.plus(Wp), qE), CE = Ul(cE.times(cE), qE), OE = 3;;) {
+         if (lE = Ul(lE.times(CE), qE), tp((DE = UE.plus(El(lE, new ME(OE), qE))).d).slice(0, qE) === tp(UE.d).slice(0, qE)) return UE = UE.times(2), 0 !== pE && (UE = UE.plus(ul(ME, qE + 2, eE).times(pE + ""))), UE = El(UE, new ME(IE), qE), ME.precision = eE, null == mE ? (Np = ! … [truncated]
+         UE = DE, OE += 2
```

#### 219. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4030-L4033` → after: `L5919-L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5919-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5919-L5930) · [Before (L4030-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4030-L4033)

```diff
-     function lk(kk) {
-       if (!kk) return 0;
-       const Rk = dk.indexOf(kk);
-       if (Rk <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
+     function ll(EE, mE) {
+       var XE, uE, OE;
+       for ((XE = mE.indexOf(".")) > -1 && (mE = mE.replace(".", "")), (uE = mE.search(/e/i)) > 0 ? (XE < 0 && (XE = uE), XE += +mE.slice(uE + 1), mE = mE.substring(0, uE)) : XE < 0 && (XE = mE.length), uE = 0; 48 === mE.charCodeAt(uE);) ++uE;
+       for (OE = mE.length; 48 === mE.charCodeAt(OE - 1);) --OE;
+       if (mE = mE.slice(uE, OE)) {
+         if (OE -= uE, XE = XE - uE - 1, EE.e = vp(XE / 7), EE.d = [], uE = (XE + 1) % 7, XE < 0 && (uE += 7), uE < OE) {
+           for (uE && EE.d.push(+mE.slice(0, uE)), OE -= 7; uE < OE;) EE.d.push(+mE.slice(uE, uE += 7));
+           uE = 7 - (mE = mE.slice(uE)).length
+         } else uE -= OE;
+         for (; uE--;) mE += "0";
+         if (EE.d.push(+mE), Np && (EE.e > rp || EE.e < -rp)) throw Error(Gp + XE)
+       } else EE.s = 0, EE.e = 0, EE.d = [0];
```

#### 220. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4037-L4040` → after: `L5934-L5954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5934-L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5934-L5954) · [Before (L4037-L4040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4037-L4040)

```diff
-     function Sk(kk) {
-       if (0 === kk) return null;
-       const Rk = dk[kk];
-       if (void 0 === Rk) throw new Error(`${kk} is not a shader pack hook function id`);
+     function Ul(EE, mE, XE) {
+       var uE, OE, pE, lE, UE, DE, qE, CE, IE = EE.d;
+       for (lE = 1, pE = IE[0]; pE >= 10; pE /= 10) lE++;
+       if ((uE = mE - lE) < 0) uE += 7, OE = mE, qE = IE[CE = 0];
+       else {
+         if ((CE = Math.ceil((uE + 1) / 7)) >= (pE = IE.length)) return EE;
+         for (qE = pE = IE[CE], lE = 1; pE >= 10; pE /= 10) lE++;
+         OE = (uE %= 7) - 7 + lE
+       }
+       if (void 0 !== XE && (UE = qE / (pE = np(10, lE - OE - 1)) % 10 | 0, DE = mE < 0 || void 0 !== IE[CE + 1] || qE % pE, DE = XE < 4 ? (UE || DE) && (0 == XE || XE == (EE.s < 0 ? 3 : 2)) : UE > 5 || 5 == UE && (4 == XE || DE || 6 == XE && (uE > 0 ? OE > 0 ? qE / np(10, lE - OE … [truncated]
+       if (0 == uE ? (IE.length = CE, pE = 1, CE--) : (IE.length = CE + 1, pE = np(10, 7 - uE), IE[CE] = OE > 0 ? (qE / np(10, lE - OE) % np(10, OE) | 0) * pE : 0), DE)
+         for (;;) {
+           if (0 == CE) {
+             (IE[0] += pE) == Yp && (IE[0] = 1, ++EE.e);
+             break
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 221. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4044-L4048` → after: `L5958-L5978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5958-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5958-L5978) · [Before (L4044-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4044-L4048)

```diff
-     function qk(kk) {
-       const Rk = rk.d.length;
-       return {
-         strict: kk >= Rk,
-         program: rk.d[kk % Rk]
+     function Dl(EE, mE) {
+       var XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE = EE.constructor,
+         LE = cE.precision;
+       if (!EE.s || !mE.s) return mE.s ? mE.s = -mE.s : mE = new cE(EE), Np ? Ul(mE, LE) : mE;
+       if (DE = EE.d, IE = mE.d, uE = mE.e, qE = EE.e, DE = DE.slice(), lE = qE - uE) {
+         for ((CE = lE < 0) ? (XE = DE, lE = -lE, UE = IE.length) : (XE = IE, uE = qE, UE = DE.length), lE > (OE = Math.max(Math.ceil(LE / 7), UE) + 2) && (lE = OE, XE.length = 1), XE.reverse(), OE = lE; OE--;) XE.push(0);
+         XE.reverse()
+       } else {
+         for ((CE = (OE = DE.length) < (UE = IE.length)) && (UE = OE), OE = 0; OE < UE; OE++)
+           if (DE[OE] != IE[OE]) {
+             CE = DE[OE] < IE[OE];
+             break
+           } lE = 0
+       }
+       for (CE && (XE = DE, DE = IE, IE = XE, mE.s = -mE.s), UE = DE.length, OE = IE.length - UE; OE > 0; --OE) DE[UE++] = 0;
+       for (OE = IE.length; OE > lE;) {
+ ... (5 more added lines; see GitHub link above)
```

#### 222. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4052-L4053` → after: `L5985-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5985-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5985-L5989) · [Before (L4052-L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4052-L4053)

```diff
-     function nk(kk) {
-       return Number(kk.strict) * rk.d.length + rk.d.indexOf(kk.program)
+     function ql(EE, mE, XE) {
+       var uE, OE = Xl(EE),
+         pE = tp(EE.d),
+         lE = pE.length;
+       return mE ? (XE && (uE = XE - lE) > 0 ? pE = pE.charAt(0) + "." + pE.slice(1) + Ol(uE) : lE > 1 && (pE = pE.charAt(0) + "." + pE.slice(1)), pE = pE + (OE < 0 ? "e" : "e+") + OE) : OE < 0 ? (pE = "0." + Ol(-OE - 1) + pE, XE && (uE = XE - lE) > 0 && (pE += Ol(uE))) : OE >= lE … [truncated]
```

#### 223. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4056-L4057` → after: `L5992-L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5992-L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5992-L5993) · [Before (L4056-L4057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4056-L4057)

```diff
-     function Kk(kk) {
-       return "" === kk ? [] : kk.split(" ")
+     function Cl(EE, mE) {
+       if (EE.length > mE) return EE.length = mE, !0
```

#### 224. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4061-L4065` → after: `L5997-L6288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR5997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L5997-L6288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L5997-L6288) · [Before (L4061-L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4061-L4065)

```diff
-       if (null === kk) return 0;
-       if (kk === rk.j) return Gk;
-       if (kk === rk.h) return Lk;
-       throw new Error(`"${kk}" is not what bloxdSky calls`)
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

#### 225. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4067-L4072` → after: `L6290-L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6290-L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6290-L6482) · [Before (L4067-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4067-L4072)

```diff
-     function pk(kk) {
-       const Rk = {
-         variantFlags: new Uint16Array(Yk),
-         hooks: new Uint8Array(Yk * Qk),
-         moduleCodes: Array(Yk).fill(""),
-         reads: Array(2 * Yk).fill("")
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
+ ... (177 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4074-L4077` → after: `L6484-L6587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6484-L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6484-L6587) · [Before (L4074-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4074-L4077)

```diff
-       for (const jk of kk) {
-         const kk = nk(jk.key),
-           rk = (kk, Rk) => null === jk.hooks.surface || jk.reads.fragment.includes(kk) ? 0 : Rk;
-         Rk.variantFlags[kk] = (jk.sceneDepth ? wk : 0) | (jk.movesVertices ? Tk : 0) | (jk.sunShadow ? ck : 0) | (jk.airShadow ? yk : 0) | (jk.discards ? Uk : 0) | rk("localPosition", Ak) | rk("enchantSpeed", Ck) | rk("enchantTier", Ek) | ak(jk.sky) | (jk.noise ? Dk : 0) | (jk.st … [truncated]
+       var im = function(EE, mE, XE) {
+         for (var uE = -1, OE = Object(EE), pE = XE(EE), lE = pE.length; lE--;) {
+           var UE = pE[++uE];
+           if (!1 === mE(OE[UE], UE, OE)) break
+         }
+         return EE
+       };
+ 
+       function sm(EE, mE) {
+         return EE && im(EE, mE, CX)
+       }
+ 
+       function Rm(EE, mE) {
+         for (var XE = 0, uE = (mE = Vm(mE, EE) ? [mE] : xm(mE)).length; null != EE && XE < uE;) EE = EE[Zm(mE[XE++])];
+         return XE && XE == uE ? EE : void 0
+       }
+ ... (88 more added lines; see GitHub link above)
```

#### 227. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4079-L4082` → after: `L6589-L6592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6589-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6589-L6592) · [Before (L4079-L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4079-L4082)

```diff
-       if (kk.some((kk => void 0 !== kk.retryModuleCode))) {
-         const jk = Array(Yk).fill("");
-         for (const Rk of kk) jk[nk(Rk.key)] = Rk.retryModuleCode ?? "";
-         Rk.moduleCodes.push(...jk)
+ 
+       function Km(EE) {
+         return !(!pX(EE) || (mE = EE, ZE && ZE in mE)) && (uX(EE) || wE(EE) ? Em : QE).test(dm(EE));
+         var mE
```

#### 228. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4087-L4121` → after: `L6595-L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6595-L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6595-L6698) · [Before (L4087-L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4087-L4121)

```diff
-     function zk(kk) {
-       const {
-         hooks: Rk,
-         moduleCodes: jk,
-         reads: Ak
-       } = kk;
-       return Array.from(kk.variantFlags, ((kk, Ck) => {
-         const Ek = Ck * Qk,
-           dk = jk[Yk + Ck];
-         return {
-           key: qk(Ck),
-           hooks: {
-             vertex: Sk(Rk[Ek]),
-             surface: Sk(Rk[Ek + 1]),
-             light: Sk(Rk[Ek + 2])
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

#### 229. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4123-L4198` → after: `L6700-L6701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6700-L6701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6700-L6701) · [Before (L4123-L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4123-L4198)

```diff
-       }))
-     }
-   },
-   41755: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       D: () => Tk,
-       H: () => ck,
-       I: () => wk,
-       K: () => Ik,
-       M: () => Dk,
-       O: () => bk,
-       P: () => Bk,
-       e: () => Yk,
-       i: () => rk,
-       k: () => Lk,
-       l: () => Ek,
- ... (60 more removed lines; see GitHub link above)
+         return pE.delete(EE), pE.delete(mE), IE
+       }
```

#### 230. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4200-L4211` → after: `L6703-L6709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6703-L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6703-L6709) · [Before (L4200-L4211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4200-L4211)

```diff
-     function Dk() {
-       const kk = Gk.map((kk => {
-           let {
-             name: Rk,
-             type: jk
-           } = kk;
-           return `    ${Rk}: ${jk},\n`
-         })).join(""),
-         Rk = `@group(${rk})`,
-         jk = Uk;
-       return `struct ${Ck} {\n${kk}}\n${Rk} @binding(${Yk}) var<uniform> ${Ek}: ${Ck};\n${Rk} @binding(${jk.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${Rk} @binding(${jk.sampler}) var bloxdNoiseSampler: sampler;\n`
-     }
+       function Fm(EE, mE) {
+         var XE = EE.__data__;
+         return function(EE) {
+           var mE = typeof EE;
+           return "string" == mE || "number" == mE || "symbol" == mE || "boolean" == mE ? "__proto__" !== EE : null === EE
+         }(mE) ? XE["string" == typeof mE ? "string" : "hash"] : XE.map
+       }
```

#### 231. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4213-L4217` → after: `L6711-L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6711-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6711-L6715) · [Before (L4213-L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4213-L4217)

```diff
-     function bk() {
-       const kk = new Uint8Array(Ak * Ak * 4);
-       for (let Rk = 0; Rk < kk.length; Rk++) {
-         let jk = Rk ^ Rk >>> 16;
-         jk = Math.imul(jk, 2146121005), jk ^= jk >>> 15, jk = Math.imul(jk, 2221713035), kk[Rk] = (jk ^ jk >>> 16) >>> 24
+       function wm(EE, mE) {
+         var XE = function(EE, mE) {
+           return null == EE ? void 0 : EE[mE]
+         }(EE, mE);
+         return Km(XE) ? XE : void 0
```

#### 232. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4219-L4220` → after: `L6717-L6719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6717-L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6717-L6719) · [Before (L4219-L4220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4219-L4220)

```diff
-       return kk
-     }
+       var Gm = function(EE) {
+         return tE.call(EE)
+       };
```

#### 233. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4222-L4227` → after: `L6721-L6723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6721-L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6721-L6723) · [Before (L4222-L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4222-L4227)

```diff
-     function Bk(kk, Rk) {
-       const jk = new DataView(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Lk),
-         [rk, Yk, Qk, wk, Tk, ck] = Gk;
-       jk.setFloat32(rk.offset, Rk.seconds, !0), jk.setUint32(Yk.offset, Rk.lit ? 1 : 0, !0);
-       for (let yk = 0; yk < 3; yk++) jk.setInt32(Qk.offset + 4 * yk, Rk.renderOffset[yk], !0), jk.setFloat32(wk.offset + 4 * yk, Rk.sunDirection[yk], !0), jk.setFloat32(Tk.offset + 4 * yk, Rk.eyePosition[yk], !0), jk.setFloat32(ck.offset + 4 * yk, Rk.shadowDirection[yk], !0)
-     }
+       function nm(EE, mE) {
+         return !!(mE = null == mE ? uE : mE) && ("number" == typeof EE || SE.test(EE)) && EE > -1 && EE % 1 == 0 && EE < mE
+       }
```

#### 234. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4229-L4253` → after: `L6725-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6725-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6725-L6729) · [Before (L4229-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4229-L4253)

```diff
-     function Ik(kk) {
-       const Rk = new Uint32Array(Math.max(1, kk.length));
-       return kk.forEach(((kk, jk) => {
-         let {
-           id: rk,
-           rotation: Yk
-         } = kk;
-         Rk[jk] = 65535 & rk | (3 & Yk) << 16
-       })), Rk
-     }
-     const dk = {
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

#### 235. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4255-L4257` → after: `L6731-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6731-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6731-L6733) · [Before (L4255-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4255-L4257)

```diff
-     function Yk(kk, Rk) {
-       return Qk(kk, Rk) ? `trap=alloc_failed ${Rk} bytes` : `trap=${kk}`
-     }
+       function Ym(EE) {
+         return EE === EE && !pX(EE)
+       }
```

#### 236. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4259-L4261` → after: `L6735-L6769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6735-L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6735-L6769) · [Before (L4259-L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4259-L4261)

```diff
-     function Qk(kk, Rk) {
-       return "unreachable" === kk && Rk > 0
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

#### 237. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4263-L4270` → after: `L6771-L6842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6771-L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6771-L6842) · [Before (L4263-L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4263-L4270)

```diff
-     function wk(kk, Rk, jk) {
-       const rk = function(kk) {
-         return kk instanceof WebAssembly.RuntimeError ? /unreachable/i.test(kk.message) ? "unreachable" : /out of bounds/i.test(kk.message) ? "out_of_bounds" : "runtime_error" : (kk instanceof RangeError || kk instanceof Error && "InternalError" === kk.name) && /call stack|recurs … [truncated]
-       }(kk);
-       if ("unreachable" !== rk) return {
-         kind: rk,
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

#### 238. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4272-L4277` → after: `L6844-L6846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6844-L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6844-L6846) · [Before (L4272-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4272-L4277)

```diff
-       const Yk = Rk(),
-         Qk = jk();
-       return {
-         kind: rk,
-         panic: Qk > 0 ? null : Yk,
-         refusedBytes: Qk
+ 
+       function CX(EE) {
+         return XX(EE) ? Qm(EE) : Wm(EE)
```

#### 239. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4282-L4284` → after: `L6849-L6867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6849-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L6849-L6867) · [Before (L4282-L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4282-L4284)

```diff
-     function ck(kk) {
-       return kk.replace(/\s*\n\s*/g, " / ").slice(0, Tk)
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/201.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/201.js#L4-L9)

```diff
-   10129: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => pk,
-       h: () => zk,
-       k: () => nk,
-       o: () => qk
+   10260: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       BloxdMsnAccountSdk: () => IE,
+       MsnSdkAdaptor: () => eE
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L11-L28` → after: `L9-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L9-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/201.js#L9-L191) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/201.js#L11-L28)

```diff
-     var rk = jk(5744);
-     const Yk = 8,
-       Qk = 3,
-       wk = 1,
-       Tk = 2,
-       ck = 4,
-       yk = 8,
-       Uk = 16,
-       Ak = 32,
-       Ck = 64,
-       Ek = 128,
-       Gk = 256,
-       Lk = 512,
-       Dk = 1024,
-       bk = 2048,
-       Bk = 16384,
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

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L31-L45` → after: `L194-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L194-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/201.js#L194-L204) · [Before (L31-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/201.js#L31-L45)

```diff
-       if (!kk) return 0;
-       const Rk = dk.indexOf(kk);
-       if (Rk <= 0) throw new Error(`"${kk}" is not a shader pack hook function`);
-       return Rk
-     }
- 
-     function Sk(kk) {
-       if (0 === kk) return null;
-       const Rk = dk[kk];
-       if (void 0 === Rk) throw new Error(`${kk} is not a shader pack hook function id`);
-       return Rk
-     }
- 
-     function qk(kk) {
-       const Rk = rk.d.length;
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

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L47-L219` → after: `L206-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/201.js#L206-L210) · [Before (L47-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/201.js#L47-L219)

```diff
-         strict: kk >= Rk,
-         program: rk.d[kk % Rk]
-       }
-     }
- 
-     function nk(kk) {
-       return Number(kk.strict) * rk.d.length + rk.d.indexOf(kk.program)
-     }
- 
-     function Kk(kk) {
-       return "" === kk ? [] : kk.split(" ")
-     }
- 
-     function ak(kk) {
-       if (null === kk) return 0;
-       if (kk === rk.j) return Gk;
- ... (157 more removed lines; see GitHub link above)
+         x1: mE,
+         y1: XE,
+         x2: mE + EE.width,
+         y2: XE + EE.height
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L223-L283` → after: `L214-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/201.js#L214-L217) · [Before (L223-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/201.js#L223-L283)

```diff
-       const jk = new DataView(kk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Lk),
-         [rk, Yk, Qk, wk, Tk, ck] = Gk;
-       jk.setFloat32(rk.offset, Rk.seconds, !0), jk.setUint32(Yk.offset, Rk.lit ? 1 : 0, !0);
-       for (let yk = 0; yk < 3; yk++) jk.setInt32(Qk.offset + 4 * yk, Rk.renderOffset[yk], !0), jk.setFloat32(wk.offset + 4 * yk, Rk.sunDirection[yk], !0), jk.setFloat32(Tk.offset + 4 * yk, Rk.eyePosition[yk], !0), jk.setFloat32(ck.offset + 4 * yk, Rk.shadowDirection[yk], !0)
-     }
- 
-     function Ik(kk) {
-       const Rk = new Uint32Array(Math.max(1, kk.length));
-       return kk.forEach(((kk, jk) => {
-         let {
-           id: rk,
-           rotation: Yk
-         } = kk;
-         Rk[jk] = 65535 & rk | (3 & Yk) << 16
-       })), Rk
-     }
- ... (45 more removed lines; see GitHub link above)
+       const XE = AE(EE),
+         uE = AE(mE);
+       return !(XE.x2 <= uE.x1 || uE.x2 <= XE.x1 || XE.y2 <= uE.y1 || uE.y2 <= XE.y1)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/202.js#L4)

```diff
-   38775: (kk, Rk, jk) => {
+   10266: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/202.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/202.js#L6-L8)

```diff
-       compilePagePack: () => Uk,
-       prefetchCompiler: () => ck,
-       reconcileHint: () => yk
+       GameDistributionSdkAdaptor: () => pE
```

#### 3. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L10-L58` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/202.js#L8-L47) · [Before (L10-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/202.js#L10-L58)

```diff
-     var rk = jk(10111),
-       Yk = jk(10144),
-       Qk = jk(5810),
-       wk = jk(10133),
-       Tk = jk(10138);
- 
-     function ck() {
-       (0, rk.loadPageShaderPackCompiler)()
-     }
-     async function yk() {
-       const kk = await (0, rk.loadPageShaderPackCompiler)();
-       await (kk ? (0, Yk.reconcileStoredShaderPackHint)(kk) : (0, Yk.forgetShaderPackActiveHint)())
-     }
-     async function Uk(kk) {
-       var Rk;
-       const jk = await (0, rk.loadPageShaderPackCompiler)();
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

#### 4. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L60` → after: `L49-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/202.js#L49-L53) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/202.js#L60)

```diff
-         }
+         }, await (0, OE.e)("https://html5.api.gamedistribution.com/main.min.js", {
+           id: "gamedistribution-jssdk"
+         }), new pE((mE => {
+           EE = mE
+         }))
```

#### 5. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L62-L89` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/202.js#L55-L56) · [Before (L62-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/202.js#L62-L89)

```diff
-     }
-   },
-   10133: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Uk,
-       f: () => Ek,
-       j: () => Ak
-     });
-     var rk = jk(5727),
-       Yk = jk(10138),
-       Qk = jk(10144),
-       wk = jk(5810),
-       Tk = jk(798);
-     const ck = 100,
-       yk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
- ... (12 more removed lines; see GitHub link above)
+       playVideoAd(EE, mE) {
+         this.setOnEndCb(EE), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L91-L141` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/202.js#L58-L59) · [Before (L91-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/202.js#L91-L141)

```diff
-     }
- 
-     function Ak(kk, Rk, jk) {
-       let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tk.F)();
-       return Ck(kk, kk.lN(Rk, (0, wk.shaderPackTextures)()), jk, rk)
-     }
-     async function Ck(kk, Rk, jk, Yk) {
-       if (Rk.errors.length > 0) return Gk(kk, Rk.errors, Rk);
-       const Qk = await
-       function(kk) {
-         return (0, Tk.d)(kk, "validate the shader pack")
-       }(Yk);
-       if (!Qk) return null;
-       if (void 0 !== jk && (0, rk.r)(jk)) return Gk(kk, [], Rk);
-       const wk = await async function(kk) {
-         try {
- ... (35 more removed lines; see GitHub link above)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L143-L168` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/202.js#L61-L64) · [Before (L143-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/202.js#L143-L168)

```diff
-     }
-     async function Ek(kk, Rk) {
-       var jk, rk;
-       let ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Rk.lN((0, Qk.storedShaderPackFiles)(kk), (0, wk.shaderPackTextures)());
-       if (!(0, Qk.shaderPackNeedsCheck)(kk, Rk) || (0, Qk.isOtherApiVersion)(kk) || null !== (jk = kk.validation) && void 0 !== jk && jk.failedInGame) return kk;
-       const yk = await Ck(Rk, ck(), (0, Yk.shippedPresetOf)(kk), (0, Tk.F)());
-       if (!yk) return kk;
-       const Uk = !1 === (null === (rk = kk.validation) || void 0 === rk ? void 0 : rk.ok) && !kk.validation.fromRecheck,
-         Ak = {
-           ...kk,
-           validation: Uk ? yk : {
-             ...yk,
-             fromRecheck: !0
-           }
-         };
-       return await (0, Qk.replaceShaderPack)(kk, Ak, Rk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ak
- ... (10 more removed lines; see GitHub link above)
+       renderBanner(EE) {
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(EE.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, EE.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: EE.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((EE => console.info(EE)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/203.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/203.js#L4-L7)

```diff
-   43802: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Ek,
-       installListedShaderPack: () => Ck
+   10272: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       CoolMathGamesSdkAdaptor: () => pE
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L9-L27` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/203.js#L8-L16) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/203.js#L9-L27)

```diff
-     var rk = jk(7891),
-       Yk = jk(5760),
-       Qk = jk(1543),
-       wk = jk(10111),
-       Tk = jk(5754),
-       ck = jk(5746),
-       yk = jk(5802),
-       Uk = jk(10144),
-       Ak = jk(10133);
-     async function Ck(kk) {
-       const Rk = await (0, wk.loadPageShaderPackCompiler)();
-       if (null === Rk) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const jk = await Ek(kk, Rk);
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

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L29-L35` → after: `L18-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L18-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/203.js#L18-L38) · [Before (L29-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/203.js#L29-L35)

```diff
-     }
-     async function Ek(kk, Rk) {
-       const jk = await async function(kk) {
-         let {
-           packId: Rk,
-           sourceHash: jk
-         } = kk;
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

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L37-L46` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/203.js#L40-L42) · [Before (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/203.js#L37-L46)

```diff
-           const kk = await fetch(`${Qk.clientSideServerUrls.s3Url}/${(0,rk.X)(Rk,jk)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!kk.ok) return console.error(`Failed to download shader pack ${Rk} (${kk.status})`), null;
-           const Yk = await kk.json();
-           return "object" !== typeof Yk || null === Yk ? (console.error(`Shader pack ${Rk}'s source isn't an object`), null) : Yk
-         } catch (Yk) {
-           return console.error(`Failed to download shader pack ${Rk}`, Yk), null
+           window.parent.cmgGameEvent("start")
+         } catch {
+           console.log("Couldn't access cmgGameEvent on parent")
```

#### 5. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L85-L112` → after: `L45-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/203.js#L45-L51) · [Before (L85-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/203.js#L85-L112)

```diff
-     }
-   },
-   10133: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Uk,
-       f: () => Ek,
-       j: () => Ak
-     });
-     var rk = jk(5727),
-       Yk = jk(10138),
-       Qk = jk(10144),
-       wk = jk(5810),
-       Tk = jk(798);
-     const ck = 100,
-       yk = ["Not implemented as constant expression", "invalid `switch` case selector value"];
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

#### 6. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L114-L192` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/203.js#L53) · [Before (L114-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/203.js#L114-L192)

```diff
-     }
- 
-     function Ak(kk, Rk, jk) {
-       let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tk.F)();
-       return Ck(kk, kk.lN(Rk, (0, wk.shaderPackTextures)()), jk, rk)
-     }
-     async function Ck(kk, Rk, jk, Yk) {
-       if (Rk.errors.length > 0) return Gk(kk, Rk.errors, Rk);
-       const Qk = await
-       function(kk) {
-         return (0, Tk.d)(kk, "validate the shader pack")
-       }(Yk);
-       if (!Qk) return null;
-       if (void 0 !== jk && (0, rk.r)(jk)) return Gk(kk, [], Rk);
-       const wk = await async function(kk) {
-         try {
- ... (63 more removed lines; see GitHub link above)
+       onGameExited() {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/204.js#L4)

```diff
-   10144: (kk, Rk, jk) => {
+   10278: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L6-L22` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/204.js#L6) · [Before (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/204.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => lk,
-       forgetShaderPackActiveHint: () => Xk,
-       isOtherApiVersion: () => Fk,
-       isShaderPackActive: () => pk,
-       loadOwnShaderPack: () => dk,
-       pageShaderPackValidationVersion: () => Hk,
-       reconcileStoredShaderPackHint: () => tk,
-       removeShaderPack: () => Kk,
-       removeShaderPackIf: () => ak,
-       replaceShaderPack: () => Sk,
-       restoreOwnShaderPack: () => Ik,
-       saveShaderPack: () => bk,
-       shaderPackNeedsCheck: () => Zk,
-       storedPackOutcome: () => zk,
-       storedShaderPackFiles: () => Gk,
-       switchShaderPack: () => Bk,
- ... (1 more removed lines; see GitHub link above)
+       AdMobSdkAdaptor: () => fE
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L24-L32` → after: `L8-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L8-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/204.js#L8-L378) · [Before (L24-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/204.js#L24-L32)

```diff
-     var rk = jk(5760),
-       Yk = jk(5754),
-       Qk = jk(39),
-       wk = jk(5727),
-       Tk = jk(1103),
-       ck = jk(5784),
-       yk = jk(5775),
-       Uk = jk(5810);
-     const Ak = "shaderPackOwn";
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

#### 4. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L47-L52` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/204.js#L382-L383) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/204.js#L47-L52)

```diff
-       return Object.keys(kk.files).map((Rk => ({
-         path: Rk,
-         source: kk.files[Rk]
-       })))
-     }
-     let Lk = Promise.resolve();
+       uE = EE
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L55-L177` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/204.js#L386) · [Before (L55-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/204.js#L55-L177)

```diff
-       const Rk = Lk.then(kk);
-       return Lk = Rk.catch((() => {})), Rk
-     }
- 
-     function bk(kk, Rk) {
-       return Dk((async () => {
-         const jk = await qk(kk, Rk);
-         return jk && void 0 === kk.preset && await Qk.g.removeItem(Ak), jk
-       }))
-     }
- 
-     function Bk(kk, Rk) {
-       return Dk((async () => {
-         const jk = await (0, yk.h)(!0);
-         return !(null !== jk && void 0 === jk.preset && !await Qk.g.setItem(Ak, jk)) && (null === kk ? (await nk(), !0) : qk(kk, Rk))
-       }))
- ... (107 more removed lines; see GitHub link above)
+       return null !== uE && uE(EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L4-L3061` → after: `L4-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/205.js#L4-L36) · [Before (L4-L3061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/205.js#L4-L3061)

```diff
-   12554: (kk, Rk, jk) => {
-     function rk(kk) {
-       return !(!kk.lobbyLeaderboardInfo && !kk.lobbyManage)
-     }
- 
-     function Yk(kk, Rk) {
-       return "inGame" === kk && rk(Rk)
-     }
-     jk.d(Rk, {
-       b: () => rk,
-       f: () => Yk
-     })
-   },
-   12781: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Tk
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

#### 2. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L3063-L3193` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/205.js#L38-L40) · [Before (L3063-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/205.js#L3063-L3193)

```diff
-           className: "FeaturedSettingsEntryIcon"
-         }), (0, Qk.jsxs)("span", {
-           className: "FeaturedSettingsEntryText",
-           children: [(0, Qk.jsx)("span", {
-             className: "FeaturedSettingsEntryTitle",
-             children: rk
-           }), (0, Qk.jsx)("span", {
-             className: "FeaturedSettingsEntrySub",
-             children: wk
-           })]
-         }), (0, Qk.jsx)("span", {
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

#### 3. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L3358-L3398` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/205.js#L43-L44) · [Before (L3358-L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/205.js#L3358-L3398)

```diff
-           wk = kk => {
-             jk || kk.buttons !== 1 << [0, 2, 1][kk.button] || rk()
-           };
-         return Rk.addEventListener("touchstart", Yk, !0), Rk.addEventListener("touchend", Yk, !0), Rk.addEventListener("touchcancel", Yk, !0), window.addEventListener("blur", Qk), document.addEventListener("mousedown", wk, !0), () => {
-           Rk.removeEventListener("touchstart", Yk, !0), Rk.removeEventListener("touchend", Yk, !0), Rk.removeEventListener("touchcancel", Yk, !0), window.removeEventListener("blur", Qk), document.removeEventListener("mousedown", wk, !0), document.removeEventListener("mousemove",  … [truncated]
-         }
-       }), []);
-       const Zk = (0, rk.useRef)(!1);
-       return (0, Gk.c)(Kk, {
-         adjust: kk => {
-           if (qk) return;
-           const rk = null !== Sk && void 0 !== Sk ? Sk : Math.max(wk, Math.round((Qk - jk) / 20 / wk) * wk),
-             Yk = pk(Rk + kk * rk * (yk ? -1 : 1));
-           Yk !== Rk && (null === Bk || void 0 === Bk || Bk(), Tk(Yk), null === lk || void 0 === lk || lk())
-         },
-         setFraction: kk => {
- ... (25 more removed lines; see GitHub link above)
+           afterAd: () => {
+             console.log("afterAd called"), window.adCompleteSoResume()
```

#### 4. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L3400-L3410` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/205.js#L46-L47) · [Before (L3400-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/205.js#L3400-L3410)

```diff
-           orientation: ck,
-           reverse: yk,
-           tooltip: Ak,
-           labels: Ck,
-           handleLabel: Ek,
-           format: bk,
-           onChangeStart: () => {
-             null === Bk || void 0 === Bk || Bk(), null === Uk || void 0 === Uk || Uk(!0)
-           },
-           onChangeComplete: () => {
-             Hk.current()
+           adBreakDone: mE => {
+             console.log("adBreakDone called", mE), clearTimeout(uE), XE || (console.log("Haven't called onEnd yet, calling it from adBreakDone."), EE())
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/206.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/206.js#L2)

```diff
- export const ids = [206, 303];
+ export const ids = [206];
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/206.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/206.js#L4-L8)

```diff
-   41822: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Dk,
-       d: () => Ek,
-       f: () => Lk
+   10291: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       AditudeSdkAdaptor: () => lE
```

#### 3. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L10-L126` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/206.js#L8-L35) · [Before (L10-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/206.js#L10-L126)

```diff
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(4484),
-       wk = jk(38636),
-       Tk = jk(41835),
-       ck = jk(1528),
-       yk = jk(38625),
-       Uk = jk(41826),
-       Ak = jk(1413);
- 
-     function Ck(kk) {
-       let {
-         achievementKey: Rk,
-         unlockedAt: jk
-       } = kk;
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

#### 4. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L236-L242` → after: `L38-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/206.js#L38-L45) · [Before (L236-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/206.js#L236-L242)

```diff
-       return (0, Gk.jsxs)("div", {
-         className: "PlayerProfileAchievementsClaim",
-         children: [ck > 0 && (0, Gk.jsx)(Sk.j, {
-           className: "PlayerProfileAchievementsClaimButton",
-           disabled: Tk.claiming,
-           onClick: () => {
-             Tk.send((() => jk(Rk.keys)))
+       getBaseDivId(EE, mE, XE) {
+         return `pb-slot-bloxdio-${mE}-${XE}${EE>1?`-${EE}`:""}`
+       }
+       playVideoOrRewarded(EE, mE, XE) {
+         var uE;
+         let OE = !1;
+         const lE = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", OE = !0
```

#### 5. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L244-L435` → after: `L47-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L47-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/206.js#L47-L78) · [Before (L244-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/206.js#L244-L435)

```diff
-           children: [1 === ck ? rk("achievements:profileClaimOne") : rk("achievements:profileClaimMany", {
-             count: ck.toLocaleString(wk)
-           }), ...null === Uk ? [] : [Uk]].join(" \xb7 ")
-         }), Tk.failed && (0, Gk.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: rk("achievements:claimFailed")
-         }), null !== Ak && (0, Gk.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: Ak
-         })]
-       })
-     }
- 
-     function Kk(kk) {
-       let {
-         player: Rk,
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L5-L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L5-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/207.js#L5-L3008) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/207.js#L4)

```diff
-   10203: (kk, Rk, jk) => {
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

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L6` → after: `L3010-L3011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3010-L3011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/207.js#L3010-L3011) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/207.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => Yk
+       e: () => OE,
+       i: () => pE
```

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L8-L12` → after: `L3013-L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R3013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L3013-L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/207.js#L3013-L3019) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/207.js#L8-L12)

```diff
-     var rk = jk(3454);
- 
-     function Yk(kk) {
-       return rk.h.toBuffer(kk)
-     }
+     var uE = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       OE = uE,
+       pE = uE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4-L8` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/208.js#L4-L28) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/208.js#L4-L8)

```diff
-   10230: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       BloxdDiscordSDK: () => Dk,
-       DiscordLoginCancelledError: () => Lk,
-       discordPopupTimeoutMs: () => Gk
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

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L10-L145` → after: `L30-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L30-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/208.js#L30-L281) · [Before (L10-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/208.js#L10-L145)

```diff
-     var rk = jk(761),
-       Yk = jk(454),
-       Qk = jk(1463),
-       wk = jk(1479),
-       Tk = jk.n(wk),
-       ck = jk(1543),
-       yk = jk(39),
-       Uk = jk(776),
-       Ak = jk(2519),
-       Ck = jk(1828),
-       Ek = jk(1545);
-     const Gk = 6e5;
-     class Lk extends Error {
-       constructor() {
-         super(...arguments), this.name = Qk.discordLoginCancelledErrorName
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L4-L133) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L4)

```diff
-   10243: (kk, Rk, jk) => {
+   12639: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => PE,
+       d: () => eE,
+       e: () => AE,
+       g: () => ME,
+       i: () => LE,
+       j: () => cE
+     });
+     XE(86);
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(787),
+       lE = XE(3291),
+       UE = XE(1530),
+       DE = XE(4976),
+ ... (114 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L7` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L136-L137) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L7)

```diff
-       f: () => Tk
+       e: () => zE,
+       i: () => QE
```

#### 3. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L9-L11` → after: `L139-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L139-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L139-L161) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L9-L11)

```diff
-     var rk = jk(117);
-     const Yk = "AW-16469618203",
-       Qk = !(0, rk.isMobileApp)();
+     var uE = XE(86),
+       OE = XE(7001),
+       pE = XE(1441),
+       lE = XE(1979),
+       UE = XE(33),
+       DE = XE(6464),
+       qE = XE(3291),
+       CE = XE(787),
+       IE = XE(2630),
+       cE = XE(2682),
+       LE = XE(1530),
+       ME = XE(25),
+       eE = XE(2200),
+       AE = XE(12639),
+       PE = XE(12650),
+       oE = XE(12642),
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L14` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L164) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L14)

```diff
-       Qk && window.gtag("config", Yk)
+       return null !== jE
```

#### 5. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L18-L50` → after: `L168-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L168-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L168-L263) · [Before (L18-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L18-L50)

```diff
-       Qk && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${Yk}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   10234: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       BloxdFirebaseSdk: () => Ek
-     });
-     var rk = jk(1220),
-       Yk = jk(5890),
-       Qk = jk(10243),
-       wk = jk(132),
-       Tk = jk(117),
-       ck = jk(2324),
-       yk = jk(2826);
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

#### 6. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L52-L65` → after: `L265-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L265-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L265-L289) · [Before (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L52-L65)

```diff
-       }
-       static async setupInternal() {
-         const kk = await Promise.all([jk.e(347), jk.e(346)]).then((() => jk(43808))),
-           Rk = await Promise.all([jk.e(347), jk.e(348)]).then((() => jk(43833))),
-           Gk = await Promise.all([jk.e(347), jk.e(349)]).then((() => jk(43840))),
-           Lk = kk.initializeApp({
-             ...Uk,
-             measurementId: Yk.bloxdGa4MeasurementId
-           });
-         (0, Yk.setUpGtag)(), window.gtag("config", Yk.bloxdGa4MeasurementId), (0, Yk.markBloxdGa4Configured)(), (0, Qk.c)();
-         const Dk = Rk.getAnalytics(Lk),
-           bk = {
-             portal: wk.currentUrl.getSearchParam("portal") || "root",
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

#### 7. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L67-L98` → after: `L291-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L291-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L291-L297) · [Before (L67-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L67-L98)

```diff
-         Rk.setUserProperties(Dk, bk);
-         const Bk = Gk.initializeAuth(Lk, {
-           persistence: [Gk.indexedDBLocalPersistence, Gk.browserLocalPersistence, Gk.browserSessionPersistence],
-           popupRedirectResolver: (0, Tk.isMobileApp)() ? void 0 : Gk.browserPopupRedirectResolver
-         });
-         Gk.useDeviceLanguage(Bk);
-         const Ik = new Gk.GoogleAuthProvider;
-         Ik.setCustomParameters({
-           prompt: "select_account"
-         });
-         const dk = new Gk.OAuthProvider(rk.k[rk.d.APPLE]),
-           lk = new Gk.OAuthProvider(rk.k[rk.d.MICROSOFT]);
-         lk.setCustomParameters({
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

#### 8. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L100-L107` → after: `L299-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L299-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L299-L320) · [Before (L100-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L100-L107)

```diff
-           const jk = await qk(kk);
-           if (null === jk) return null;
-           const Yk = jk.providerData.find((Rk => Rk.providerId === rk.k[kk]));
-           return null !== (Rk = null === Yk || void 0 === Yk ? void 0 : Yk.email) && void 0 !== Rk ? Rk : jk.email
-         };
-         class Kk extends Ek {
-           setUserProperties(kk) {
-             Rk.setUserProperties(Dk, kk)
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

#### 9. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L109-L115` → after: `L322-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L322-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L322-L462) · [Before (L109-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L109-L115)

```diff
-           onIdTokenChanged(kk) {
-             Gk.onIdTokenChanged(Bk, kk)
-           }
-           canSignIn() {
-             return !0
-           }
-           async signInWithPopup(kk) {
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

#### 10. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L117-L128` → after: `L464-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L464-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L464-L509) · [Before (L117-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L117-L128)

```diff
-             const jk = await Gk.signInWithPopup(Bk, Sk[kk]);
-             return null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.user) && void 0 !== Rk ? Rk : null
-           }
-           async getCurrentUser(kk) {
-             return await qk(kk)
-           }
-           async getCurrentUserEmail(kk) {
-             return await nk(kk)
-           }
-           async signOut(kk) {
-             null !== await this.getCurrentUser(kk) && await Gk.signOut(Bk)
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
+ ... (30 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L130-L134` → after: `L511-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L511-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L511-L924) · [Before (L130-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L130-L134)

```diff
-         async function ak(kk, Rk) {
-           const jk = await ck.appBridge.request(`${kk}.${Rk}`, {});
-           if (null === jk) return null;
-           const rk = "google" === kk ? Gk.GoogleAuthProvider.credential(jk.idToken) : dk.credential({
-             idToken: jk.idToken
+       }), []), !cE && !ME
+     }
+   },
+   12642: (EE, mE, XE) => {
+     XE.d(mE, {
+       B: () => cE,
+       F: () => LE,
+       c: () => pE,
+       d: () => UE,
+       g: () => qE,
+       i: () => DE,
+       m: () => lE,
+       n: () => OE,
+       q: () => uE,
+       u: () => ME,
+       w: () => IE,
+ ... (398 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L136` → after: `L926-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L926-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L926-L1012) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L136)

```diff
-           return (await Gk.signInWithCredential(Bk, rk)).user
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

#### 13. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L138-L150` → after: `L1014-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L1014-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L1014-L1300) · [Before (L138-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L138-L150)

```diff
-         class pk extends Ek {
-           setUserProperties(kk) {
-             Rk.setUserProperties(Dk, kk)
-           }
-           onIdTokenChanged(kk) {
-             Gk.onIdTokenChanged(Bk, kk)
-           }
-           canSignIn(kk) {
-             return null !== (0, yk.b)(kk)
-           }
-           async signInWithPopup(kk) {
-             const Rk = (0, yk.b)(kk);
-             if (null === Rk) return console.warn(`The app can't sign in with ${kk}; check canSignIn first`), null;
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

#### 14. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L152-L155` → after: `L1302-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L1302-L1304) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L152-L155)

```diff
-               return await ak(Rk, "signIn")
-             } catch (jk) {
-               if (jk instanceof Ck.e && "timeout" === jk.code) return null;
-               throw (0, Ak.reportClientError)("login_failed", jk, `app_${Rk}`), jk
+               mE = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
+             } catch {
+               return !1
```

#### 15. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L157-L166` → after: `L1306-L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L1306-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L1306-L1312) · [Before (L157-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L157-L166)

```diff
-           }
-           async getCurrentUser(kk) {
-             const Rk = await qk(kk);
-             if (null !== Rk) return Rk;
-             const jk = (0, yk.b)(kk);
-             if (null === jk) return null;
-             try {
-               return await ak(jk, "getCurrentUser")
-             } catch (rk) {
-               return console.error(`Failed to get the current ${kk} user from the app:`, rk), null
+             const XE = performance.now();
+             for (const [uE, OE] of Array.from(mE).entries()) {
+               if (!OE) continue;
+               const mE = (0, pE.i)(OE),
+                 lE = (0, DE.g)(mE) ? (0, qE.d)(mE) : mE,
+                 UE = EE(lE, uE, XE);
+               if (lE.buttons.some((EE => EE.pressed)) || UE.some((EE => Math.abs(EE) > LE))) return !0
```

#### 16. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L168-L177` → after: `L1314-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L1314-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L1314-L1340) · [Before (L168-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L168-L177)

```diff
-           }
-           async getCurrentUserEmail(kk) {
-             return await nk(kk)
-           }
-           async signOut(kk) {
-             const Rk = (0, yk.b)(kk);
-             null !== Rk && ck.appBridge.request(`${Rk}.signOut`, {}).catch((Rk => {
-               console.error(`Failed to sign out of ${kk} in the app:`, Rk)
-             })), null !== await qk(kk) && await Gk.signOut(Bk)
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

#### 17. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L182` → after: `L1344-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L1344-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/209.js#L1344-L1366) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/209.js#L182)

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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L4-L18` → after: `L4-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L4-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/210.js#L4-L210) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/210.js#L4-L18)

```diff
-   10249: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       BloxdDiscordActivitySdk: () => qk
-     });
-     var rk = jk(10258),
-       Yk = jk(454),
-       Qk = jk(776),
-       wk = jk(2375),
-       Tk = jk(1802),
-       ck = jk(21),
-       yk = jk(1545),
-       Uk = jk(147),
-       Ak = jk(1528),
-       Ck = jk(1583),
-       Ek = jk(3109);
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

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L20-L49` → after: `L212-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L212-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/210.js#L212-L296) · [Before (L20-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/210.js#L20-L49)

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

#### 3. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L52-L55` → after: `L410-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L410-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/210.js#L410-L412) · [Before (L52-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/210.js#L52-L55)

```diff
-         goalRush: "Playing",
-         heroesvbrainrots: "Battling",
-         hideseek: "Playing",
-         bingo: "Playing"
+         x: 0,
+         y: 0,
+         distSq: 0
```

#### 4. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L57-L62` → after: `L414-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L414-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/210.js#L414-L693) · [Before (L57-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/210.js#L57-L62)

```diff
-     async function Dk() {
-       const kk = (0, Tk.e)(),
-         {
-           verb: Rk,
-           title: jk
-         } = await async function(kk) {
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

#### 5. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L64-L92` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/210.js#L695-L698) · [Before (L64-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/210.js#L64-L92)

```diff
-           const jk = "Playing";
-           if ((0, Qk.B)(kk)) return {
-             verb: jk,
-             title: "Bloxd"
-           };
-           const rk = (0, Uk.m)(kk);
-           var Yk;
-           if (null !== rk) return {
-             verb: null !== (Yk = Lk[kk]) && void 0 !== Yk ? Yk : Gk[rk.type],
-             title: await (0, Ak.z)(Ck.e.ENGLISH, rk.title)
-           };
-           const wk = await (0, Ek.g)(kk);
-           return {
-             verb: null !== (Rk = wk && Gk[wk.gameCategory]) && void 0 !== Rk ? Rk : jk,
-             title: (null === wk || void 0 === wk ? void 0 : wk.name) || "a Custom World"
-           }
- ... (13 more removed lines; see GitHub link above)
+           return null !== (mE = HE.get(EE)) && void 0 !== mE ? mE : null
+         }(eE)) && void 0 !== IE ? IE : 0) > 0
+       }))
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L94-L213` → after: `L700-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L700-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/210.js#L700-L706) · [Before (L94-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/210.js#L94-L213)

```diff
-       constructor(kk, Rk, jk) {
-         this.fetchCount = kk, this.subscribeToCount = Rk, this.onChange = jk, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((kk => {
-           this.set(kk)
-         })).catch((kk => {
-           console.error("Failed to follow the Discord Activity's participants:", kk)
-         }));
-         try {
-           const kk = await this.fetchCount();
-           null === this.count && (this.count = kk)
-         } catch (kk) {
-           console.error("Failed to get the Discord Activity's participants:", kk)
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

#### 7. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L215-L388` → after: `L708-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L708-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/210.js#L708-L737) · [Before (L215-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/210.js#L215-L388)

```diff
-         Rk === this.activityUpdateId && (this.presence = {
-           details: jk,
-           state: rk,
-           partyCap: (Yk = "homePage" === kk, Qk = (0, Tk.m)((0, Tk.e)()), Yk || Qk ? bk.d : null)
-         }, await this.sendPresence())
-       }
-       async sendPresence() {
-         if (null === this.authenticatedAccessToken || null === this.presence) return;
-         const {
-           details: kk,
-           state: Rk,
-           partyCap: jk
-         } = this.presence, rk = (Yk = this.participants.getCount(), Qk = jk, null === Yk || null === Qk ? null : [Math.min(Yk, Qk), Qk]);
-         var Yk, Qk;
-         await (0, Ik.e)("setActivity", this.discordSdk.commands.setActivity({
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L4)

```diff
-   10258: (kk, Rk, jk) => {
+   41932: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6-L5637` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L6-L22) · [Before (L6-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6-L5637)

```diff
-       c: () => XQ,
-       d: () => Mj,
-       g: () => bw,
-       j: () => ej
-     });
-     var rk = {};
-     jk.r(rk), jk.d(rk, {
-       e: () => Nr,
-       m: () => ir,
-       i: () => fr,
-       n: () => pr,
-       p: () => ar,
-       r: () => UY,
-       w: () => Zr,
-       u: () => or,
-       z: () => EY,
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

#### 3. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5639-L5649` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L24-L28) · [Before (L5639-L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5639-L5649)

```diff
-     function eQ(kk, Rk) {
-       var jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk = kk.constructor,
-         Ak = Uk.precision;
-       if (!kk.s || !Rk.s) return Rk.s || (Rk = new Uk(kk)), NQ ? ww(Rk, Ak) : Rk;
-       if (ck = kk.d, yk = Rk.d, wk = kk.e, Yk = Rk.e, ck = ck.slice(), Qk = wk - Yk) {
-         for (Qk < 0 ? (rk = ck, Qk = -Qk, Tk = yk.length) : (rk = yk, Yk = wk, Tk = ck.length), Qk > (Tk = (wk = Math.ceil(Ak / 7)) > Tk ? wk + 1 : Tk + 1) && (Qk = Tk, rk.length = 1), rk.reverse(); Qk--;) rk.push(0);
-         rk.reverse()
-       }
-       for ((Tk = ck.length) - (Qk = yk.length) < 0 && (Qk = Tk, rk = yk, yk = ck, ck = rk), jk = 0; Qk;) jk = (ck[--Qk] = ck[Qk] + yk[Qk] + jk) / PQ | 0, ck[Qk] %= PQ;
-       for (jk && (ck.unshift(jk), ++Yk), Tk = ck.length; 0 == ck[--Tk];) ck.pop();
-       return Rk.d = ck, Rk.e = Yk, NQ ? ww(Rk, Ak) : Rk
+     function cE() {
+       var EE;
+       return (0, UE.f)(OE.g, (0, OE.C)()), (0, IE.jsx)(IE.Fragment, {
+         children: null === (EE = (0, OE.C)()) || void 0 === EE ? void 0 : EE.content
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5652-L5653` → after: `L31-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L31-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L31-L45) · [Before (L5652-L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5652-L5653)

```diff
-     function WQ(kk, Rk, jk) {
-       if (kk !== ~~kk || kk < Rk || kk > jk) throw Error(fQ + kk)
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

#### 5. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5657-L5665` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L50-L51) · [Before (L5657-L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5657-L5665)

```diff
-       var Rk, jk, rk, Yk = kk.length - 1,
-         Qk = "",
-         wk = kk[0];
-       if (Yk > 0) {
-         for (Qk += wk, Rk = 1; Rk < Yk; Rk++)(jk = 7 - (rk = kk[Rk] + "").length) && (Qk += rw(jk)), Qk += rk;
-         (jk = 7 - (rk = (wk = kk[Rk]) + "").length) && (Qk += rw(jk))
-       } else if (0 === wk) return "0";
-       for (; wk % 10 === 0;) wk /= 10;
-       return Qk + wk
+       let mE = ME.get(EE);
+       return mE || (mE = new DE.b, ME.set(EE, mE)), mE
```

#### 6. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5843-L5864` → after: `L54-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L54-L63) · [Before (L5843-L5864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5843-L5864)

```diff
-       function jk(kk, Rk, jk) {
-         for (var rk = 0; jk--;) kk[jk] -= rk, rk = kk[jk] < Rk[jk] ? 1 : 0, kk[jk] = rk * PQ + kk[jk] - Rk[jk];
-         for (; !kk[0] && kk.length > 1;) kk.shift()
-       }
-       return function(rk, Yk, Qk, wk) {
-         var Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk, Bk, Ik, dk, lk, Sk, qk, nk, Kk = rk.constructor,
-           ak = rk.s == Yk.s ? 1 : -1,
-           pk = rk.d,
-           zk = Yk.d;
-         if (!rk.s) return new Kk(rk);
-         if (!Yk.s) throw Error(vQ + "Division by zero");
-         for (ck = rk.e - Yk.e, qk = zk.length, lk = pk.length, Gk = (Ek = new Kk(ak)).d = [], yk = 0; zk[yk] == (pk[yk] || 0);) ++yk;
-         if (zk[yk] > (pk[yk] || 0) && --ck, (Bk = null == Qk ? Qk = Kk.precision : wk ? Qk + (Rw(rk) - Rw(Yk)) + 1 : Qk) < 0) return new Kk(0);
-         if (Bk = Bk / 7 + 2 | 0, yk = 0, 1 == qk)
-           for (Uk = 0, zk = zk[0], Bk++;
-             (yk < lk || Uk) && Bk--; yk++) Ik = Uk * PQ + (pk[yk] || 0), Gk[yk] = Ik / zk | 0, Uk = Ik % zk | 0;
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

#### 7. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5866-L5868` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L65-L66) · [Before (L5866-L5868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5866-L5868)

```diff
-         return Gk[0] || Gk.shift(), Ek.e = ck, ww(Ek, wk ? Qk + Rw(Ek) + 1 : Qk)
-       }
-     }();
+       })
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5870-L5884` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L68-L69) · [Before (L5870-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5870-L5884)

```diff
-     function kw(kk, Rk) {
-       var jk, rk, Yk, Qk, wk, Tk = 0,
-         ck = 0,
-         yk = kk.constructor,
-         Uk = yk.precision;
-       if (Rw(kk) > 16) throw Error(iQ + Rw(kk));
-       if (!kk.s) return new yk(xQ);
-       for (null == Rk ? (NQ = !1, wk = Uk) : wk = Rk, Qk = new yk(.03125); kk.abs().gte(.1);) kk = kk.times(Qk), ck += 5;
-       for (wk += Math.log(sQ(2, ck)) / Math.LN10 * 2 + 5 | 0, jk = rk = Yk = new yk(xQ), yk.precision = wk;;) {
-         if (rk = ww(rk.times(kk), wk), jk = jk.times(++Tk), OQ((Qk = Yk.plus(MQ(rk, jk, wk))).d).slice(0, wk) === OQ(Yk.d).slice(0, wk)) {
-           for (; ck--;) Yk = ww(Yk.times(Yk), wk);
-           return yk.precision = Uk, null == Rk ? (NQ = !0, ww(Yk, Uk)) : Yk
-         }
-         Yk = Qk
-       }
+     function PE(EE) {
+       return (0, DE.d)(eE(EE))
```

#### 9. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5888-L5889` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L73-L78) · [Before (L5888-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5888-L5889)

```diff
-       for (var Rk = 7 * kk.e, jk = kk.d[0]; jk >= 10; jk /= 10) Rk++;
-       return Rk
+       let {
+         children: mE,
+         placement: XE = "bottom"
+       } = EE;
+       const uE = PE(XE);
+       return uE ? (0, CE.createPortal)(mE, uE) : null
```

#### 10. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5892-L5894` → after: `L82-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L82-L92) · [Before (L5892-L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5892-L5894)

```diff
-     function jw(kk, Rk, jk) {
-       if (Rk > kk.LN10.sd()) throw NQ = !0, jk && (kk.precision = jk), Error(vQ + "LN10 precision limit exceeded");
-       return ww(new kk(kk.LN10), Rk)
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

#### 11. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5898-L5899` → after: `L124-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L124-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L124-L148) · [Before (L5898-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5898-L5899)

```diff
-       for (var Rk = ""; kk--;) Rk += "0";
-       return Rk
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

#### 12. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5901-L5915` → after: `L150-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L150-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L150-L168) · [Before (L5901-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5901-L5915)

```diff
- 
-     function Yw(kk, Rk) {
-       var jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak = 1,
-         Ck = kk,
-         Ek = Ck.d,
-         Gk = Ck.constructor,
-         Lk = Gk.precision;
-       if (Ck.s < 1) throw Error(vQ + (Ck.s ? "NaN" : "-Infinity"));
-       if (Ck.eq(xQ)) return new Gk(0);
-       if (null == Rk ? (NQ = !1, yk = Lk) : yk = Rk, Ck.eq(10)) return null == Rk && (NQ = !0), jw(Gk, yk);
-       if (yk += 10, Gk.precision = yk, rk = (jk = OQ(Ek)).charAt(0), Qk = Rw(Ck), !(Math.abs(Qk) < 15e14)) return ck = jw(Gk, yk + 2, Lk).times(Qk + ""), Ck = Yw(new Gk(rk + "." + jk.slice(1)), yk - 10).plus(ck), Gk.precision = Lk, null == Rk ? (NQ = !0, ww(Ck, Lk)) : Ck;
-       for (; rk < 7 && 1 != rk || 1 == rk && jk.charAt(1) > 3;) rk = (jk = OQ((Ck = Ck.times(kk)).d)).charAt(0), Ak++;
-       for (Qk = Rw(Ck), rk > 1 ? (Ck = new Gk("0." + jk), Qk++) : Ck = new Gk(rk + "." + jk.slice(1)), Tk = wk = Ck = MQ(Ck.minus(xQ), Ck.plus(xQ), yk), Uk = ww(Ck.times(Ck), yk), Yk = 3;;) {
-         if (wk = ww(wk.times(Uk), yk), OQ((ck = Tk.plus(MQ(wk, new Gk(Yk), yk))).d).slice(0, yk) === OQ(Tk.d).slice(0, yk)) return Tk = Tk.times(2), 0 !== Qk && (Tk = Tk.plus(jw(Gk, yk + 2, Lk).times(Qk + ""))), Tk = MQ(Tk, new Gk(Ak), yk), Gk.precision = Lk, null == Rk ? (NQ = ! … [truncated]
-         Tk = ck, Yk += 2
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

#### 13. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5919-L5931` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L198-L199) · [Before (L5919-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5919-L5931)

```diff
-     function Qw(kk, Rk) {
-       var jk, rk, Yk;
-       for ((jk = Rk.indexOf(".")) > -1 && (Rk = Rk.replace(".", "")), (rk = Rk.search(/e/i)) > 0 ? (jk < 0 && (jk = rk), jk += +Rk.slice(rk + 1), Rk = Rk.substring(0, rk)) : jk < 0 && (jk = Rk.length), rk = 0; 48 === Rk.charCodeAt(rk);) ++rk;
-       for (Yk = Rk.length; 48 === Rk.charCodeAt(Yk - 1);) --Yk;
-       if (Rk = Rk.slice(rk, Yk)) {
-         if (Yk -= rk, jk = jk - rk - 1, kk.e = VQ(jk / 7), kk.d = [], rk = (jk + 1) % 7, jk < 0 && (rk += 7), rk < Yk) {
-           for (rk && kk.d.push(+Rk.slice(0, rk)), Yk -= 7; rk < Yk;) kk.d.push(+Rk.slice(rk, rk += 7));
-           rk = 7 - (Rk = Rk.slice(rk)).length
-         } else rk -= Yk;
-         for (; rk--;) Rk += "0";
-         if (kk.d.push(+Rk), NQ && (kk.e > hQ || kk.e < -hQ)) throw Error(iQ + jk)
-       } else kk.s = 0, kk.e = 0, kk.d = [0];
-       return kk
+     function UE(EE, mE, XE) {
+       return Math.min(XE, Math.max(mE, EE))
```

#### 14. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5935-L5941` → after: `L203-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L203-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L203-L209) · [Before (L5935-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5935-L5941)

```diff
-       var rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak = kk.d;
-       for (wk = 1, Qk = Ak[0]; Qk >= 10; Qk /= 10) wk++;
-       if ((rk = Rk - wk) < 0) rk += 7, Yk = Rk, yk = Ak[Uk = 0];
-       else {
-         if ((Uk = Math.ceil((rk + 1) / 7)) >= (Qk = Ak.length)) return kk;
-         for (yk = Qk = Ak[Uk], wk = 1; Qk >= 10; Qk /= 10) wk++;
-         Yk = (rk %= 7) - 7 + wk
+       const uE = Math.min(1, XE * mE / EE),
+         OE = Math.min(1, EE / (XE * mE));
+       return {
+         x0: (1 - uE) / 2,
+         y0: (1 - OE) / 2,
+         x1: (1 + uE) / 2,
+         y1: (1 + OE) / 2
```

#### 15. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5943-L5955` → after: `L211-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L211-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L211-L217) · [Before (L5943-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5943-L5955)

```diff
-       if (void 0 !== jk && (Tk = yk / (Qk = sQ(10, wk - Yk - 1)) % 10 | 0, ck = Rk < 0 || void 0 !== Ak[Uk + 1] || yk % Qk, ck = jk < 4 ? (Tk || ck) && (0 == jk || jk == (kk.s < 0 ? 3 : 2)) : Tk > 5 || 5 == Tk && (4 == jk || ck || 6 == jk && (rk > 0 ? Yk > 0 ? yk / sQ(10, wk - Yk … [truncated]
-       if (0 == rk ? (Ak.length = Uk, Qk = 1, Uk--) : (Ak.length = Uk + 1, Qk = sQ(10, 7 - rk), Ak[Uk] = Yk > 0 ? (yk / sQ(10, wk - Yk) % sQ(10, Yk) | 0) * Qk : 0), ck)
-         for (;;) {
-           if (0 == Uk) {
-             (Ak[0] += Qk) == PQ && (Ak[0] = 1, ++kk.e);
-             break
-           }
-           if (Ak[Uk] += Qk, Ak[Uk] != PQ) break;
-           Ak[Uk--] = 0, Qk = 1
-         }
-       for (rk = Ak.length; 0 === Ak[--rk];) Ak.pop();
-       if (NQ && (kk.e > hQ || kk.e < -hQ)) throw Error(iQ + Rw(kk));
-       return kk
+     }
+ 
+     function qE(EE, mE, XE, uE) {
+       const OE = mE * (uE - XE);
+       if (OE <= 1) return .5 - mE * (XE + uE) / 2;
+       const pE = lE * Math.min(1, OE - 1);
+       return UE(EE, 1 - mE * uE - pE, pE - mE * XE)
```

#### 16. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5959-L5978` → after: `L221-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L221-L225) · [Before (L5959-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5959-L5978)

```diff
-       var jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck = kk.constructor,
-         Ek = Ck.precision;
-       if (!kk.s || !Rk.s) return Rk.s ? Rk.s = -Rk.s : Rk = new Ck(kk), NQ ? ww(Rk, Ek) : Rk;
-       if (ck = kk.d, Ak = Rk.d, rk = Rk.e, yk = kk.e, ck = ck.slice(), wk = yk - rk) {
-         for ((Uk = wk < 0) ? (jk = ck, wk = -wk, Tk = Ak.length) : (jk = Ak, rk = yk, Tk = ck.length), wk > (Yk = Math.max(Math.ceil(Ek / 7), Tk) + 2) && (wk = Yk, jk.length = 1), jk.reverse(), Yk = wk; Yk--;) jk.push(0);
-         jk.reverse()
-       } else {
-         for ((Uk = (Yk = ck.length) < (Tk = Ak.length)) && (Tk = Yk), Yk = 0; Yk < Tk; Yk++)
-           if (ck[Yk] != Ak[Yk]) {
-             Uk = ck[Yk] < Ak[Yk];
-             break
-           } wk = 0
-       }
-       for (Uk && (jk = ck, ck = Ak, Ak = jk, Rk.s = -Rk.s), Tk = ck.length, Yk = Ak.length - Tk; Yk > 0; --Yk) ck[Tk++] = 0;
-       for (Yk = Ak.length; Yk > wk;) {
-         if (ck[--Yk] < Ak[Yk]) {
- ... (4 more removed lines; see GitHub link above)
+       const XE = UE(EE.zoom, 1, OE);
+       return {
+         zoom: XE,
+         x: qE(EE.x, XE, mE.x0, mE.x1),
+         y: qE(EE.y, XE, mE.y0, mE.y1)
```

#### 17. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5985-L5989` → after: `L229-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L229-L237) · [Before (L5985-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5985-L5989)

```diff
-     function yw(kk, Rk, jk) {
-       var rk, Yk = Rw(kk),
-         Qk = OQ(kk.d),
-         wk = Qk.length;
-       return Rk ? (jk && (rk = jk - wk) > 0 ? Qk = Qk.charAt(0) + "." + Qk.slice(1) + rw(rk) : wk > 1 && (Qk = Qk.charAt(0) + "." + Qk.slice(1)), Qk = Qk + (Yk < 0 ? "e" : "e+") + Yk) : Yk < 0 ? (Qk = "0." + rw(-Yk - 1) + Qk, jk && (rk = jk - wk) > 0 && (Qk += rw(rk))) : Yk >= wk … [truncated]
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

#### 18. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5992-L5994` → after: `L240-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L240-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L240-L255) · [Before (L5992-L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5992-L5994)

```diff
-     function Uw(kk, Rk) {
-       if (kk.length > Rk) return kk.length = Rk, !0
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

#### 19. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L5997-L6007` → after: `L258-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L258-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L258-L267) · [Before (L5997-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L5997-L6007)

```diff
-       if (!kk || "object" !== typeof kk) throw Error(vQ + "Object expected");
-       var Rk, jk, rk, Yk = ["precision", 1, JQ, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (Rk = 0; Rk < Yk.length; Rk += 3)
-         if (void 0 !== (rk = kk[jk = Yk[Rk]])) {
-           if (!(VQ(rk) === rk && rk >= Yk[Rk + 1] && rk <= Yk[Rk + 2])) throw Error(fQ + jk + ": " + rk);
-           this[jk] = rk
-         } if (void 0 !== (rk = kk[jk = "LN10"])) {
-         if (rk != Math.LN10) throw Error(fQ + jk + ": " + rk);
-         this[jk] = new this(rk)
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

#### 20. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6009-L6043` → after: `L269-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L269-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L269-L292) · [Before (L6009-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6009-L6043)

```diff
-     var Cw = function kk(Rk) {
-       var jk, rk, Yk;
- 
-       function Qk(kk) {
-         var Rk = this;
-         if (!(Rk instanceof Qk)) return new Qk(kk);
-         if (Rk.constructor = Qk, kk instanceof Qk) return Rk.s = kk.s, Rk.e = kk.e, void(Rk.d = (kk = kk.d) ? kk.slice() : kk);
-         if ("number" === typeof kk) {
-           if (0 * kk !== 0) throw Error(fQ + kk);
-           if (kk > 0) Rk.s = 1;
-           else {
-             if (!(kk < 0)) return Rk.s = 0, Rk.e = 0, void(Rk.d = [0]);
-             kk = -kk, Rk.s = -1
-           }
-           return kk === ~~kk && kk < 1e7 ? (Rk.e = 0, void(Rk.d = [kk])) : Qw(Rk, kk.toString())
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

#### 21. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6045-L6226` → after: `L294-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L294-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L294-L378) · [Before (L6045-L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6045-L6226)

```diff
-       [Ew.AED]: 2,
-       [Ew.AFN]: 2,
-       [Ew.ALL]: 2,
-       [Ew.AMD]: 2,
-       [Ew.ANG]: 2,
-       [Ew.AOA]: 2,
-       [Ew.ARS]: 2,
-       [Ew.AUD]: 2,
-       [Ew.AWG]: 2,
-       [Ew.AZN]: 2,
-       [Ew.BAM]: 2,
-       [Ew.BBD]: 2,
-       [Ew.BDT]: 2,
-       [Ew.BGN]: 2,
-       [Ew.BHD]: 3,
-       [Ew.BIF]: 0,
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

#### 22. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6373-L6494` → after: `L381-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L381-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L381-L384) · [Before (L6373-L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6373-L6494)

```diff
-       function nR(kk) {
-         var Rk = -1,
-           jk = kk ? kk.length : 0;
-         for (this.clear(); ++Rk < jk;) {
-           var rk = kk[Rk];
-           this.set(rk[0], rk[1])
-         }
-       }
- 
-       function KR(kk) {
-         var Rk = -1,
-           jk = kk ? kk.length : 0;
-         for (this.clear(); ++Rk < jk;) {
-           var rk = kk[Rk];
-           this.set(rk[0], rk[1])
-         }
- ... (106 more removed lines; see GitHub link above)
+     function yE(EE, mE) {
+       const XE = document.createElement("img");
+       return XE.className = mE, XE.src = EE, XE.alt = "", XE.draggable = !1, XE
+     }
```

#### 23. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6496-L6499` → after: `L386-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L386-L388) · [Before (L6496-L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6496-L6499)

```diff
-       function oR(kk, Rk) {
-         for (var jk = 0, rk = (Rk = PR(Rk, kk) ? [Rk] : vR(Rk)).length; null != kk && jk < rk;) kk = kk[eR(Rk[jk++])];
-         return jk && jk == rk ? kk : void 0
-       }
+     function bE(EE) {
+       return Object.hasOwn(TE, EE) || EE.startsWith("npc_")
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6501-L6503` → after: `L390-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L390-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L390-L405) · [Before (L6501-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6501-L6503)

```diff
-       function tR(kk, Rk) {
-         return null != kk && Rk in Object(kk)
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

#### 25. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6505-L6588` → after: `L407-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L407-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L407-L425) · [Before (L6505-L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6505-L6588)

```diff
-       function XR(kk, Rk, jk, rk, Yk) {
-         return kk === Rk || (null == kk || null == Rk || !Qj(kk) && !wj(Rk) ? kk !== kk && Rk !== Rk : function(kk, Rk, jk, rk, Yk, Uk) {
-           var Gk = Rj(kk),
-             Ik = Rj(Rk),
-             Sk = wk,
-             qk = wk;
-           Gk || (Sk = (Sk = sR(kk)) == Qk ? Ek : Sk), Ik || (qk = (qk = sR(Rk)) == Qk ? Ek : qk);
-           var nk = Sk == Ek && !Vk(kk),
-             Kk = qk == Ek && !Vk(Rk),
-             ak = Sk == qk;
-           if (ak && !nk) return Uk || (Uk = new pR), Gk || yj(kk) ? fR(kk, Rk, jk, rk, Yk, Uk) : function(kk, Rk, jk, rk, Yk, Qk, wk) {
-             switch (jk) {
-               case lk:
-                 if (kk.byteLength != Rk.byteLength || kk.byteOffset != Rk.byteOffset) return !1;
-                 kk = kk.buffer, Rk = Rk.buffer;
-               case dk:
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

#### 26. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6590-L6593` → after: `L427-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L427-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L427-L438) · [Before (L6590-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6590-L6593)

```diff
-       function xR(kk) {
-         return !(!Qj(kk) || (Rk = kk, Wk && Wk in Rk)) && (rj(kk) || Vk(kk) ? RR : pk).test(WR(kk));
-         var Rk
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

#### 27. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6595-L6617` → after: `L440-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L440-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L440-L452) · [Before (L6595-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6595-L6617)

```diff
-       function JR(kk) {
-         return "function" == typeof kk ? kk : null == kk ? Aj : "object" == typeof kk ? Rj(kk) ? (Rk = kk[0], jk = kk[1], PR(Rk) && mR(jk) ? hR(eR(Rk), jk) : function(kk) {
-           var rk = function(kk, Rk, jk) {
-             var rk = null == kk ? void 0 : oR(kk, Rk);
-             return void 0 === rk ? jk : rk
-           }(kk, Rk);
-           return void 0 === rk && rk === jk ? function(kk, Rk) {
-             return null != kk && function(kk, Rk, jk) {
-               Rk = PR(Rk, kk) ? [Rk] : vR(Rk);
-               for (var rk, Yk = -1, Qk = Rk.length; ++Yk < Qk;) {
-                 var wk = eR(Rk[Yk]);
-                 if (!(rk = null != kk && jk(kk, wk))) break;
-                 kk = kk[wk]
-               }
-               return rk || !!(Qk = kk ? kk.length : 0) && Yj(Qk) && uR(wk, Qk) && (Rj(kk) || kj(kk))
-             }(kk, Rk, tR)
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

#### 28. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6619-L6636` → after: `L454-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L454-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L454-L482) · [Before (L6619-L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6619-L6636)

```diff
-             return Rk
-           }(kk);
-           return 1 == Rk.length && Rk[0][2] ? hR(Rk[0][0], Rk[0][1]) : function(jk) {
-             return jk === kk || function(kk, Rk, jk, rk) {
-               var Yk = jk.length,
-                 Qk = Yk;
-               if (null == kk) return !Qk;
-               for (kk = Object(kk); Yk--;) {
-                 var wk = jk[Yk];
-                 if (wk[2] ? wk[1] !== kk[wk[0]] : !(wk[0] in kk)) return !1
-               }
-               for (; ++Yk < Qk;) {
-                 var Tk = (wk = jk[Yk])[0],
-                   ck = kk[Tk],
-                   yk = wk[1];
-                 if (wk[2]) {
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

#### 29. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6638-L6753` → after: `L484-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L484-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L484-L499) · [Before (L6638-L6753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6638-L6753)

```diff
-               return !0
-             }(jk, 0, Rk)
-           }
-         }(kk) : function(kk) {
-           return PR(kk) ? (Rk = eR(kk), function(kk) {
-             return null == kk ? void 0 : kk[Rk]
-           }) : function(kk) {
-             return function(Rk) {
-               return oR(Rk, kk)
-             }
-           }(kk);
-           var Rk
-         }(kk);
-         var Rk, jk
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

#### 30. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6755-L6784` → after: `L501-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L501-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L501-L506) · [Before (L6755-L6784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6755-L6784)

```diff
-         return Rk
-       });
-       var gR = OR((function(kk) {
-         var Rk;
-         kk = null == (Rk = kk) ? "" : function(kk) {
-           if ("string" == typeof kk) return kk;
-           if (Tj(kk)) return SR ? SR.call(kk) : "";
-           var Rk = kk + "";
-           return "0" == Rk && 1 / kk == -1 / 0 ? "-0" : Rk
-         }(Rk);
-         var jk = [];
-         return nk.test(kk) && jk.push(""), kk.replace(Kk, (function(kk, Rk, rk, Yk) {
-           jk.push(rk ? Yk.replace(ak, "$1") : Rk || kk)
-         })), jk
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

#### 31. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6836-L6837` → after: `L698-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L698-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L698-L718) · [Before (L6836-L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6836-L6837)

```diff
-       function Tj(kk) {
-         return "symbol" == typeof kk || wj(kk) && kR.call(kk) == Bk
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

#### 32. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6839-L6846` → after: `L720-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L720-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L720-L734) · [Before (L6839-L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6839-L6846)

```diff
-       var cj, yj = vk ? (cj = vk, function(kk) {
-         return cj(kk)
-       }) : function(kk) {
-         return wj(kk) && Yj(kk.length) && !!Fk[kR.call(kk)]
-       };
- 
-       function Uj(kk) {
-         return jj(kk) ? zR(kk) : NR(kk)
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

#### 33. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6849-L6867` → after: `L743-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L743-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/211.js#L743-L787) · [Before (L6849-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/211.js#L6849-L6867)

```diff
-       function Aj(kk) {
-         return kk
-       }
-       kk.exports = function(kk, Rk, jk) {
-         var rk, Yk = Rj(kk) || yj(kk);
-         if (Rk = JR(Rk), null == jk)
-           if (Yk || Qj(kk)) {
-             var Qk = kk.constructor;
-             jk = Yk ? Rj(kk) ? new Qk : [] : rj(Qk) && Qj(rk = YR(kk)) ? QR(rk) : {}
-           } else jk = {};
-         return (Yk ? fk : ZR)(kk, (function(kk, rk, Yk) {
-           return Rk(jk, kk, rk, Yk)
-         })), jk
-       }
-     }(Bw, Bw.exports));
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/212.js#L4-L134) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/212.js#L4)

```diff
-   10263: (kk, Rk, jk) => {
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

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L6-L182` → after: `L136-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L136-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/212.js#L136-L159) · [Before (L6-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/212.js#L6-L182)

```diff
-       BloxdMsnAccountSdk: () => Ak,
-       MsnSdkAdaptor: () => Lk
-     });
-     var rk = jk(1796),
-       Yk = jk(1516),
-       Qk = jk(6523),
-       wk = jk(776),
-       Tk = jk(2359);
-     const ck = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let yk = null;
- 
-     function Uk() {
-       return yk ??= async function() {
-         await (0, Yk.b)(ck, {}, !1);
-         for (let kk = 0; kk < 50 && !window.$msstart; kk++) await (0, wk.F)(100)
-       }(), yk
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

#### 3. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L185-L216` → after: `L165-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L165-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/212.js#L165-L251) · [Before (L185-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/212.js#L185-L216)

```diff
-           };
-           window.adStartSoPause(null, {
-             preventMovement: !0
-           }), jk()
-         } else rk(`AD: Can't play MSN ${kk} ad because sdk is not loaded`)
-       }
-     }
- 
-     function Dk(kk) {
-       let Rk, jk;
-       switch (kk.placement) {
-         case "top":
-           Rk = (window.innerWidth - kk.width) / 2, jk = Ck;
-           break;
-         case "right":
-           Rk = window.innerWidth - kk.width - Ck, jk = window.innerHeight / 2 - kk.height / 2 - 10;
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/213.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/213.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723)

#### 1. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L4-L12` → after: `L4-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L4-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/213.js#L4-L157) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/213.js#L4-L12)

```diff
-   10265: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       GameDistributionSdkAdaptor: () => Qk
-     });
-     var rk = jk(1796),
-       Yk = jk(1516);
-     class Qk extends rk.c {
-       constructor(kk) {
-         super(), this.setOnEndCb = kk, this.name = "gamedistribution"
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

#### 2. `bundles/bloxd.io/chunks/js/213.js` (Changed code · before: `L14-L65` → after: `L159-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1f2e84e04e6a3d505132fccf031a653fb778daaee989c9340db1ffc3f1e91723) · [After (L159-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/213.js#L159-L563) · [Before (L14-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/213.js#L14-L65)

```diff
-       static async setup() {
-         let kk;
-         let Rk;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: jk => {
-             const rk = () => {
-               Rk && (window.adCompleteSoResume(), Rk = !1), kk && (kk(), kk = null)
-             };
-             switch (jk.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), Rk = !1, kk ? (kk(), kk = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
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

## `bloxd.io` · `bundles/bloxd.io/chunks/js/214.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/214.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352)

#### 1. `bundles/bloxd.io/chunks/js/214.js` (Changed code · before: `L4` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fda3a6aae79d575330d1b9f251700d132a7b7da995a75b7c6f628d2832f83352) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/214.js#L4-L25) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/214.js#L4)

```diff
-   10274: (kk, Rk, jk) => {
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
