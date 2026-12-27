# Changed — Bundle Modifications Report (Part 083 / 125)

- **Updated at**: `2026-12-27T19:57 JST`
- **Part**: `83 / 125` (**411** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 082](part-082.md) · [Part 084 →](part-084.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/controller.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/controller.js` (910 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a)

#### 228. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2717` → after: `L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2733) · [Before (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2717)

```diff
-           if (Ri && (0, ai.o)(Ri, ii.root)) return this.pendingFocus = null, void this.setFocus(Ri, {
+           if (sZ && (0, YZ.r)(sZ, ZZ.root)) return this.pendingFocus = null, void this.setFocus(sZ, {
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2723-L2724` → after: `L2739-L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2739-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2739-L2740) · [Before (L2723-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2723-L2724)

```diff
-           Wi = !!Ri && (0, ai.o)(Ri, ii.root);
-         if (!(!Wi && Ri && Ri === this.lastActivated && ui - this.lastActivatedAtMs < 5e3 && ii.root.contains(Ri) && (0, ai.m)(Ri) && (0, ai.p)(Ri))) {
+           GZ = !!sZ && (0, YZ.r)(sZ, ZZ.root);
+         if (!(!GZ && sZ && sZ === this.lastActivated && fZ - this.lastActivatedAtMs < 5e3 && ZZ.root.contains(sZ) && (0, YZ.q)(sZ) && (0, YZ.u)(sZ))) {
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2729` → after: `L2745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2745) · [Before (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2729)

```diff
-                 ei = null !== Ui && void 0 !== Ui ? Ui : this.restoredFromMemory ? null : this.pickDefault(ii.root);
+                 aZ = null !== QZ && void 0 !== QZ ? QZ : this.restoredFromMemory ? null : this.pickDefault(ZZ.root);
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2741-L2743` → after: `L2757-L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2757-L2759) · [Before (L2741-L2743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2741-L2743)

```diff
-         if (ii.wasPressed((0, vi.j)("menuToggleCursor"))) return Se(this.getHandoff()), !0;
-         if (ii.wasPressed((0, vi.j)("menuBack"))) {
-           const ii = (0, Ni.k)(ui.root);
+         if (ZZ.wasPressed((0, gZ.h)("menuToggleCursor"))) return Ia(this.getHandoff()), !0;
+         if (ZZ.wasPressed((0, gZ.h)("menuBack"))) {
+           const ZZ = (0, iZ.j)(fZ.root);
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2746` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2762) · [Before (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2746)

```diff
-           }) : FU(this, ui.root) || ((0, Ni.g)(ui.root) ? this.returnToOpener(ui.root) : this.backToStrip(ui.root) || (0, ue.b)()), !0
+           }) : DQ(this, fZ.root) || ((0, iZ.f)(fZ.root) ? this.returnToOpener(fZ.root) : this.backToStrip(fZ.root) || (0, fa.e)()), !0
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2748` → after: `L2764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2764) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2748)

```diff
-         const Ui = (0, vi.j)("menuConfirm");
+         const QZ = (0, gZ.h)("menuConfirm");
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2750` → after: `L2766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2766) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2750)

```diff
-         ii.wasPressed(Ui) && (this.confirmPressedOn = null !== (ei = this.focused) && void 0 !== ei && ei.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (Ri = null === (Wi = this.focused) || void 0 === Wi ? void 0 : Wi.getAttribute("data-pad- … [truncated]
+         ZZ.wasPressed(QZ) && (this.confirmPressedOn = null !== (aZ = this.focused) && void 0 !== aZ && aZ.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (sZ = null === (GZ = this.focused) || void 0 === GZ ? void 0 : GZ.getAttribute("data-pad- … [truncated]
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2753` → after: `L2769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2769) · [Before (L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2753)

```diff
-           if (this.confirmPressedOn = null, ii && !this.confirmRepeated && ii === this.focused && ii.isConnected && !(0, ai.p)(ii)) {
+           if (this.confirmPressedOn = null, ZZ && !this.confirmRepeated && ZZ === this.focused && ZZ.isConnected && !(0, YZ.u)(ZZ)) {
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2763` → after: `L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2779) · [Before (L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2763)

```diff
-         Ui && null !== this.confirmRepeatKey && ii.isHeld(ui) && (Ui === this.focused && Ui.isConnected && !(0, ai.p)(Ui) && Ui.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Ui.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
+         QZ && null !== this.confirmRepeatKey && ZZ.isHeld(fZ) && (QZ === this.focused && QZ.isConnected && !(0, YZ.u)(QZ) && QZ.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? QZ.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2767` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2783) · [Before (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2767)

```diff
-         if (!(0, Pi.i)().menuBackToCategories) return !1;
+         if (!(0, CZ.g)().menuBackToCategories) return !1;
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2777` → after: `L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2793) · [Before (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2777)

```diff
-           return null !== (Ui = this.getEnabledCandidates(ii).find((ii => (0, Ni.E)(ii) === ui))) && void 0 !== Ui ? Ui : null
+           return null !== (QZ = this.getEnabledCandidates(ZZ).find((ZZ => (0, iZ.z)(ZZ) === fZ))) && void 0 !== QZ ? QZ : null
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2782-L2783` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2798-L2799) · [Before (L2782-L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2782-L2783)

```diff
-         if ((0, se.d)(ii) || (0, Ni.I)(ii)) return;
-         this.lastActivatedKey = null !== (ui = (0, Ni.E)(ii)) && void 0 !== ui ? ui : this.lastActivatedKey, this.lastActivated = ii, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ii);
+         if ((0, na.e)(ZZ) || (0, iZ.B)(ZZ)) return;
+         this.lastActivatedKey = null !== (fZ = (0, iZ.z)(ZZ)) && void 0 !== fZ ? fZ : this.lastActivatedKey, this.lastActivated = ZZ, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ZZ);
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2787` → after: `L2803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2803) · [Before (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2787)

```diff
-             ei = new Set(Ui.querySelectorAll(`[data-pad-initial-area], ${Ne}`)),
+             aZ = new Set(QZ.querySelectorAll(`[data-pad-initial-area], ${Ha}`)),
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2791` → after: `L2807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2807) · [Before (L2791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2791)

```diff
-             return (0, ai.o)(ii, Ui) ? null : null !== (Ri = this.pickDefault(Ui, {
+             return (0, YZ.r)(ZZ, QZ) ? null : null !== (sZ = this.pickDefault(QZ, {
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2793-L2795` → after: `L2809-L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2809-L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2809-L2811) · [Before (L2793-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2793-L2795)

```diff
-             })) && void 0 !== Ri ? Ri : this.pickNewAreaStart(Ui, ei)
-           }), 5e3, (() => ii.isConnected && (0, ai.p)(ii) && performance.now() - Ri < 6e4))
-         }(0, Ni.e)(ii), (0, Ni.j)(ii)
+             })) && void 0 !== sZ ? sZ : this.pickNewAreaStart(QZ, aZ)
+           }), 5e3, (() => ZZ.isConnected && (0, YZ.u)(ZZ) && performance.now() - sZ < 6e4))
+         }(0, iZ.b)(ZZ), (0, iZ.g)(ZZ)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2798-L2799` → after: `L2814-L2815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2814-L2815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2814-L2815) · [Before (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2798-L2799)

```diff
-         const Ri = kU(ui.layer.kind) ? (0, vi.j)("chat") : null;
-         for (const li of Zi.I) {
+         const sZ = eQ(fZ.layer.kind) ? (0, gZ.h)("chat") : null;
+         for (const yZ of vZ.C) {
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2802` → after: `L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2818) · [Before (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2802)

```diff
-         const Wi = ei ? (0, Zi.q)(ii.leftStick, (0, Pi.i)().moveDeadzone) : {
+         const GZ = aZ ? (0, vZ.j)(ZZ.leftStick, (0, CZ.g)().moveDeadzone) : {
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2806` → after: `L2822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2822) · [Before (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2806)

```diff
-           mi = this.stickRepeat.update((0, Zi.ob)(Wi), Ui);
+           pZ = this.stickRepeat.update((0, vZ.gb)(GZ), QZ);
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2827` → after: `L2843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2843) · [Before (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2827)

```diff
-           Gi = li ? (0, se.d)(mi) : null;
+           rZ = yZ ? (0, na.e)(pZ) : null;
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2848-L2851` → after: `L2864-L2867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2864-L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2864-L2867) · [Before (L2848-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2848-L2851)

```diff
-           Qi = (0, gi.i)(mi, "y", ii),
-           zi = (0, gi.m)(Qi);
-         if (!Wi && !(0, gi.r)(Si, zi)) {
-           const ii = Zi.filter(((ii, ui) => (0, gi.r)(Xi[ui], zi)));
+           qZ = (0, WZ.e)(pZ, "y", ZZ),
+           zZ = (0, WZ.i)(qZ);
+         if (!GZ && !(0, WZ.k)(IZ, zZ)) {
+           const ZZ = vZ.filter(((ZZ, fZ) => (0, WZ.k)(uZ[fZ], zZ)));
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2894` → after: `L2910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2910) · [Before (L2894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2894)

```diff
-           ti = (0, gi.i)(mi, Oi, ii);
+           cZ = (0, WZ.e)(pZ, JZ, ZZ);
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2905` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2921) · [Before (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2905)

```diff
-         if (ti && (0, gi.c)(ti, Oi, qi)) {
+         if (cZ && (0, WZ.b)(cZ, JZ, AZ)) {
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2907` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2923) · [Before (L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2907)

```diff
-           (0, gi.u)(ti, Oi, qi * ii * .5), this.retryMove = {
+           (0, WZ.m)(cZ, JZ, AZ * ZZ * .5), this.retryMove = {
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2920` → after: `L2936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2936) · [Before (L2920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2920)

```diff
-         (0, Ni.e)(ii), this.focusWhenFound((() => "true" !== ii.dataset.padSelected ? null : this.tabStripNav.pickContentStart(ui, this.getEnabledCandidates(Ui), Ui)), 3e3), this.tabOpenWait = {
+         (0, iZ.b)(ZZ), this.focusWhenFound((() => "true" !== ZZ.dataset.padSelected ? null : this.tabStripNav.pickContentStart(fZ, this.getEnabledCandidates(QZ), QZ)), 3e3), this.tabOpenWait = {
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2938` → after: `L2954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2954) · [Before (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2938)

```diff
-         const Ui = (0, Zi.q)(ii.rightStick, .2);
+         const QZ = (0, vZ.j)(ZZ.rightStick, .2);
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2948` → after: `L2964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2964) · [Before (L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2948)

```diff
-           const mi = null !== (Ri = (0, gi.i)(this.focused, Wi, ui.root)) && void 0 !== Ri ? Ri : (0, gi.e)(ui.root, Wi);
+           const pZ = null !== (sZ = (0, WZ.e)(this.focused, GZ, fZ.root)) && void 0 !== sZ ? sZ : (0, WZ.c)(fZ.root, GZ);
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2952` → after: `L2968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2968) · [Before (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2952)

```diff
-           this.scrollRemainder[Wi] = li - Gi, 0 !== Gi && ((0, gi.u)(mi, Wi, Gi), this.scrolledInLayer = !0)
+           this.scrollRemainder[GZ] = yZ - rZ, 0 !== rZ && ((0, WZ.m)(pZ, GZ, rZ), this.scrolledInLayer = !0)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2956-L2958` → after: `L2972-L2974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2972-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L2972-L2974) · [Before (L2956-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L2956-L2958)

```diff
-     var ae = Ui(12635);
-     var Ae = Ui(13197),
-       Me = Ui(13199);
+     var Oa = QZ(12845);
+     var Fa = QZ(13345),
+       Ta = QZ(13353);
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3029` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3045) · [Before (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3029)

```diff
-           return "function" === typeof(null === ui || void 0 === ui ? void 0 : ui.playEffect) ? ui : null
+           return "function" === typeof(null === fZ || void 0 === fZ ? void 0 : fZ.playEffect) ? fZ : null
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3031-L3032` → after: `L3047-L3048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3047-L3048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3047-L3048) · [Before (L3031-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3031-L3032)

```diff
-         isVibrationOn: () => (0, Pi.i)().vibration,
-         isPadInUse: Di.l
+         isVibrationOn: () => (0, CZ.g)().vibration,
+         isPadInUse: KZ.h
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3037-L3041` → after: `L3053-L3057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3053-L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3053-L3057) · [Before (L3037-L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3037-L3041)

```diff
-     var pe = Ui(12643),
-       Le = Ui(6083),
-       Ce = Ui(785),
-       iR = Ui(45),
-       uR = Ui(1198);
+     var wa = QZ(12852),
+       ja = QZ(6186),
+       Ba = QZ(774),
+       Zs = QZ(34),
+       fs = QZ(1230);
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3054-L3058` → after: `L3070-L3074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3070-L3074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3070-L3074) · [Before (L3054-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3054-L3058)

```diff
-     const eR = "controllerUsageReportedVisit";
-     var RR = Ui(1803),
-       WR = Ui(2365),
-       mR = Ui(1928),
-       lR = Ui(1521);
+     const as = "controllerUsageReportedVisit";
+     var ss = QZ(1782),
+       Gs = QZ(2333),
+       ps = QZ(1900),
+       ys = QZ(1559);
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3060` → after: `L3076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3076) · [Before (L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3060)

```diff
-         translationKey: `controller:${ii}`
+         translationKey: `controller:${ZZ}`
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3122-L3123` → after: `L3138-L3139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3138-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3138-L3139) · [Before (L3122-L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3122-L3123)

```diff
-         const ei = null !== (Ui = vR[ii][ui]) && void 0 !== Ui ? Ui : IR[ui];
-         return "string" === typeof ei ? ei : (0, Ri.C)(lR.d.get().getCurrentLanguageCode(), ei.translationKey)
+         const aZ = null !== (QZ = gs[ZZ][fZ]) && void 0 !== QZ ? QZ : Ns[fZ];
+         return "string" === typeof aZ ? aZ : (0, sZ.C)(ys.f.get().getCurrentLanguageCode(), aZ.translationKey)
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3131-L3133` → after: `L3147-L3149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3147-L3149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3147-L3149) · [Before (L3131-L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3131-L3133)

```diff
-         const Ri = (0, Di.A)(),
-           Wi = null !== Ui && void 0 !== Ui ? Ui : Ri,
-           mi = (0, pe.e)(Wi, ui);
+         const sZ = (0, KZ.u)(),
+           GZ = null !== QZ && void 0 !== QZ ? QZ : sZ,
+           pZ = (0, wa.f)(GZ, fZ);
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3139-L3140` → after: `L3155-L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3155-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3155-L3156) · [Before (L3139-L3140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3139-L3140)

```diff
-             "--pad-glyph-mask": `url(${mi})`,
-             "--pad-glyph-aspect": (0, pe.b)(Wi, ui)
+             "--pad-glyph-mask": `url(${pZ})`,
+             "--pad-glyph-aspect": (0, wa.e)(GZ, fZ)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3144` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3160) · [Before (L3144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3144)

```diff
-     var DR = Ui(2579);
+     var Ks = QZ(2593);
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3151` → after: `L3167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3167) · [Before (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3151)

```diff
-       } = (0, Ri.H)();
+       } = (0, sZ.J)();
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3160` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3176) · [Before (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3160)

```diff
-           return (0, ni.jsx)(DR.b, {
+           return (0, MZ.jsx)(Ks.c, {
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3163` → after: `L3179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3179) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3163)

```diff
-             }, ` ${ui.description}`] : [{
+             }, ` ${fZ.description}`] : [{
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3168` → after: `L3184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3184) · [Before (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3168)

```diff
-           return (0, ni.jsx)(DR.b, {
+           return (0, MZ.jsx)(Ks.c, {
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3173` → after: `L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3189) · [Before (L3173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3173)

```diff
-     var XR = Ui(13202);
+     var us = QZ(13360);
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3181` → after: `L3197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3197) · [Before (L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3181)

```diff
-           "--pad-drop-stack-hold": `${ui.holdMs}ms`
+           "--pad-drop-stack-hold": `${fZ.holdMs}ms`
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3188-L3191` → after: `L3204-L3207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3204-L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3204-L3207) · [Before (L3188-L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3188-L3191)

```diff
-     var zR = Ui(13223),
-       YR = Ui(13227),
-       dR = Ui(13235),
-       sR = Ui(13219);
+     var zs = QZ(13382),
+       hs = QZ(13384),
+       os = QZ(13392),
+       ns = QZ(13375);
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3195` → after: `L3211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3211) · [Before (L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3195)

```diff
-         } = (0, Gi.j)(["gameState"]), ui = (0, Di.x)(), [ei, Ri] = (0, ri.useState)(!1), [Wi, mi] = (0, ri.useState)(!1);
+         } = (0, rZ.p)(["gameState"]), fZ = (0, KZ.r)(), [aZ, sZ] = (0, SZ.useState)(!1), [GZ, pZ] = (0, SZ.useState)(!1);
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3202` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3218) · [Before (L3202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3202)

```diff
-           return Promise.all([Ui.e(101), Ui.e(121), Ui.e(344), Ui.e(345), Ui.e(110), Ui.e(124), Ui.e(328)]).then((() => Ui(43917))).then((ii => ii.startWasmPadGameplay)).then((Ui => {
+           return Promise.all([QZ.e(101), QZ.e(121), QZ.e(344), QZ.e(345), QZ.e(110), QZ.e(123), QZ.e(328)]).then((() => QZ(44451))).then((ZZ => ZZ.startWasmPadGameplay)).then((QZ => {
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3228` → after: `L3244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3244) · [Before (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3228)

```diff
-         } = (0, Ri.H)(), ui = (0, Di.x)(), {
+         } = (0, sZ.J)(), fZ = (0, KZ.r)(), {
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3231` → after: `L3247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3247) · [Before (L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3231)

```diff
-         } = (0, Gi.j)(["gameState", "isUiHidden"]), {
+         } = (0, rZ.p)(["gameState", "isUiHidden"]), {
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3233-L3234` → after: `L3249-L3250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3249-L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3249-L3250) · [Before (L3233-L3234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3233-L3234)

```diff
-         } = (0, Pi.r)(), mi = (0, XR.k)(), li = (0, XR.n)(), [Ii, Si] = (0, ri.useState)(dR.d);
-         return (0, mR.h)(sR.o, Si), !ui || Wi || ei || "inGame" !== Ui || !mi && !Ii ? null : (0, ni.jsxs)("div", {
+         } = (0, CZ.p)(), pZ = (0, us.i)(), yZ = (0, us.k)(), [NZ, IZ] = (0, SZ.useState)(os.e);
+         return (0, ps.i)(ns.n, IZ), !fZ || GZ || aZ || "inGame" !== QZ || !pZ && !NZ ? null : (0, MZ.jsxs)("div", {
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3239` → after: `L3255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3255) · [Before (L3239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3239)

```diff
-               glyph: (0, vi.j)("actionButton")
+               glyph: (0, gZ.h)("actionButton")
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3249` → after: `L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3265) · [Before (L3249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3249)

```diff
-               glyph: (0, vi.j)("pickBlock")
+               glyph: (0, gZ.h)("pickBlock")
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3259` → after: `L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3275) · [Before (L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3259)

```diff
-         } = (0, Ri.H)(), ui = (0, Di.x)(), {
+         } = (0, sZ.J)(), fZ = (0, KZ.r)(), {
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3262-L3263` → after: `L3278-L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3278-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3278-L3279) · [Before (L3262-L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3262-L3263)

```diff
-         } = (0, Gi.j)(["gameState", "isUiHidden"]), [Wi, mi] = (0, ri.useState)(zR.d);
-         return (0, mR.h)(sR.m, mi), ui && !ei && "inGame" === Ui && Wi ? (0, ni.jsxs)("div", {
+         } = (0, rZ.p)(["gameState", "isUiHidden"]), [GZ, pZ] = (0, SZ.useState)(zs.c);
+         return (0, ps.i)(ns.j, pZ), fZ && !aZ && "inGame" === QZ && GZ ? (0, MZ.jsxs)("div", {
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3275` → after: `L3291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3291) · [Before (L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3275)

```diff
-         } = (0, Ri.H)(), ui = (0, Di.x)(), {
+         } = (0, sZ.J)(), fZ = (0, KZ.r)(), {
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3278` → after: `L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3294) · [Before (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3278)

```diff
-         } = (0, Gi.j)(["gameState", "isUiHidden"]), {
+         } = (0, rZ.p)(["gameState", "isUiHidden"]), {
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3280-L3281` → after: `L3296-L3297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3296-L3297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3296-L3297) · [Before (L3280-L3281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3280-L3281)

```diff
-         } = (0, Pi.r)(), [mi, li] = (0, ri.useState)(YR.b);
-         return (0, mR.h)(sR.k, li), ui && !ei && "inGame" === Ui && mi ? (0, ni.jsxs)("div", {
+         } = (0, CZ.p)(), [pZ, yZ] = (0, SZ.useState)(hs.c);
+         return (0, ps.i)(ns.i, yZ), fZ && !aZ && "inGame" === QZ && pZ ? (0, MZ.jsxs)("div", {
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3284` → after: `L3300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3300) · [Before (L3284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3284)

```diff
-             glyph: (0, vi.j)("attack")
+             glyph: (0, gZ.h)("attack")
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3290-L3293` → after: `L3306-L3309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3306-L3309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3306-L3309) · [Before (L3290-L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3290-L3293)

```diff
-     var hR = Ui(13241),
-       gR = Ui(4538),
-       rR = Ui(12614);
-     const kR = ii => ii && !(0, hR.e)(RU.e.get("shopInfo")),
+     var Ss = QZ(13394),
+       Ls = QZ(4573),
+       es = QZ(12820);
+     const Ms = ZZ => ZZ && !(0, Ss.c)(sQ.c.get("shopInfo")),
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3295-L3297` → after: `L3311-L3313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3311-L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3311-L3313) · [Before (L3295-L3297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3295-L3297)

```diff
-         const ii = "inGame" === (0, Gi.j)(["gameState"]).gameState;
-         return (0, gR.k)("shopInfo", (() => {
-           (0, rR.j)(kR(ii))
+         const ZZ = "inGame" === (0, rZ.p)(["gameState"]).gameState;
+         return (0, Ls.g)("shopInfo", (() => {
+           (0, es.h)(Ms(ZZ))
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3299` → after: `L3315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3315) · [Before (L3299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3299)

```diff
-           (0, rR.j)(kR(ii))
+           (0, es.h)(Ms(ZZ))
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3305` → after: `L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3321) · [Before (L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3305)

```diff
-         } = (0, Ri.H)(), {
+         } = (0, sZ.J)(), {
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3307-L3308` → after: `L3323-L3324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3323-L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3323-L3324) · [Before (L3307-L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3307-L3308)

```diff
-         } = (0, Pi.r)();
-         (0, Di.A)();
+         } = (0, CZ.p)();
+         (0, KZ.u)();
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3311` → after: `L3327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3327) · [Before (L3311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3311)

```diff
-           const ii = Si.e.register({
+           const ZZ = IZ.c.register({
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3322-L3323` → after: `L3338-L3339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3338-L3339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3338-L3339) · [Before (L3322-L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3322-L3323)

```diff
-           const Ui = (0, xi.f)((() => {
-               "inventory" !== Si.e.getActiveConsumerName() && pu.forgetSurface()
+           const QZ = (0, DZ.j)((() => {
+               "inventory" !== IZ.c.getActiveConsumerName() && wf.forgetSurface()
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3327` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3343) · [Before (L3327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3327)

```diff
-               (0, Di.l)() && (0, ci.j)(ui) && ui.closest(Zu) && (0, xi.e)() && (0, xi.m)(ui)
+               (0, KZ.h)() && (0, UZ.i)(fZ) && fZ.closest(Cf) && (0, DZ.g)() && (0, DZ.r)(fZ)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3353` → after: `L3369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3369) · [Before (L3353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3353)

```diff
-                   glyph: (0, vi.j)(ii)
+                   glyph: (0, gZ.h)(ZZ)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3355` → after: `L3371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3371) · [Before (L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3355)

```diff
-                   children: ii(`controller:${Ri}`)
+                   children: ZZ(`controller:${sZ}`)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3440` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3456) · [Before (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3440)

```diff
-         const Ui = ((ii, ui) => [...cR[ii], ui ? NR : fR])(ii, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
+         const QZ = ((ZZ, fZ) => [...Ds[ZZ], fZ ? Us : Ps])(ZZ, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3483` → after: `L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3499) · [Before (L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3483)

```diff
-         return 1 === ei.length ? ei : ii
+         return 1 === aZ.length ? aZ : ZZ
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3485-L3486` → after: `L3501-L3502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3501-L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3501-L3502) · [Before (L3485-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3485-L3486)

```diff
-     var LR = Ui(13106),
-       CR = Ui(13258);
+     var fG = QZ(13254),
+       QG = QZ(13408);
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3502` → after: `L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3518) · [Before (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3502)

```diff
-       uW = ["eI", "nameTag"],
+       sG = ["sg", "nameTag"],
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3518` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3534) · [Before (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3518)

```diff
-         (0, hU.g)(ii) ? (0, hU.c)().close(): (xe.noteChosenStop(ii), ii.blur())
+         (0, WQ.k)(ZZ) ? (0, WQ.e)().close(): (Ya.noteChosenStop(ZZ), ZZ.blur())
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3541` → after: `L3557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3557) · [Before (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3541)

```diff
-             (0, ci.d)(ui.target);
+             (0, UZ.c)(fZ.target);
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3544` → after: `L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3560) · [Before (L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3544)

```diff
-             (0, ci.f)(ui.target, " ");
+             (0, UZ.g)(fZ.target, " ");
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3547` → after: `L3563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3563) · [Before (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3547)

```diff
-             (0, ci.f)(ui.target, "\n");
+             (0, UZ.g)(fZ.target, "\n");
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3550` → after: `L3566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3566) · [Before (L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3550)

```diff
-             (0, ci.m)(ui.target, -1);
+             (0, UZ.k)(fZ.target, -1);
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3553` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3569) · [Before (L3553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3553)

```diff
-             (0, ci.m)(ui.target, 1);
+             (0, UZ.k)(fZ.target, 1);
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3583` → after: `L3599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3599) · [Before (L3583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3583)

```diff
-             (0, hU.g)(ui.target) && (0, hU.c)().selectNextChannel()
+             (0, WQ.k)(fZ.target) && (0, WQ.e)().selectNextChannel()
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3591` → after: `L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3607) · [Before (L3591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3591)

```diff
-         this.host.hide(), (0, hU.g)(Ui) ? (0, hU.c)().submit() : (xe.noteChosenStop(Ui), null === (ii = (ui = (0, hU.e)(Ui)).submit) || void 0 === ii || ii.call(ui), document.activeElement === Ui && Ui.blur())
+         this.host.hide(), (0, WQ.k)(QZ) ? (0, WQ.e)().submit() : (Ya.noteChosenStop(QZ), null === (ZZ = (fZ = (0, WQ.g)(QZ)).submit) || void 0 === ZZ || ZZ.call(fZ), document.activeElement === QZ && QZ.blur())
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3605` → after: `L3621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3621) · [Before (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3605)

```diff
-         (0, ci.f)(ui, pR(ii, Ui, ei)), this.host.setState({
+         (0, UZ.g)(fZ, ZG(ZZ, QZ, aZ)), this.host.setState({
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3615-L3616` → after: `L3631-L3632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3631-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3631-L3632) · [Before (L3615-L3616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3615-L3616)

```diff
-           Ui && (ui.setSelectionRange(0, ui.value.length), (0, ci.f)(ui, Ui))
-         } else CR.j.claim(performance.now()) && (this.host.hide(), (0, hU.c)().sendLine(this.phraseTexts[ii]))
+           QZ && (fZ.setSelectionRange(0, fZ.value.length), (0, UZ.g)(fZ, QZ))
+         } else QG.i.claim(performance.now()) && (this.host.hide(), (0, WQ.e)().sendLine(this.phraseTexts[ZZ]))
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3619` → after: `L3635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3635) · [Before (L3619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3619)

```diff
-     var mW = Ui(13130);
+     var NG = QZ(13274);
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3630` → after: `L3646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3646) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3630)

```diff
-         this.host = ii, this.editor = ui, this.lastDirection = null, this.navRepeat = new Zi.e((0, Xi.d)(lW)), this.commandRepeats = new Map(VR.filter((ii => {
+         this.host = ZZ, this.editor = fZ, this.lastDirection = null, this.navRepeat = new vZ.b((0, uZ.e)(gG)), this.commandRepeats = new Map(Es.filter((ZZ => {
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3639` → after: `L3655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3655) · [Before (L3639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3639)

```diff
-           return [ui, (0, Xi.d)(GW)]
+           return [fZ, (0, uZ.e)(IG)]
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3653` → after: `L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3669) · [Before (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3653)

```diff
-           const Ui = (0, vi.j)(Wi),
+           const QZ = (0, gZ.h)(GZ),
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3657` → after: `L3673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3673) · [Before (L3657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3657)

```diff
-         if (ii.wasPressed((0, vi.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
+         if (ZZ.wasPressed((0, gZ.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3665-L3667` → after: `L3681-L3683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3681-L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3681-L3683) · [Before (L3665-L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3665-L3667)

```diff
-         if (ii.wasPressed((0, vi.j)("keyboardClose"))) return void RW(ui);
-         const ei = (0, vi.j)("keyboardType");
-         if (ii.wasPressed(ei)) return Si.e.consumeButton(ei), void this.host.open(ui);
+         if (ZZ.wasPressed((0, gZ.h)("keyboardClose"))) return void yG(fZ);
+         const aZ = (0, gZ.h)("keyboardType");
+         if (ZZ.wasPressed(aZ)) return IZ.c.consumeButton(aZ), void this.host.open(fZ);
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3670-L3672` → after: `L3686-L3688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3686-L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3686-L3688) · [Before (L3670-L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3670-L3672)

```diff
-         if (this.lastDirection = Ri, !Wi || (0, hU.g)(ui)) return;
-         const mi = (null === (Ui = (0, ue.d)()) || void 0 === Ui ? void 0 : Ui.root.contains(ui)) || null !== ui.closest(".EntireInventoryWrapper");
-         RW(ui), mi && Si.e.handOffHeldInput()
+         if (this.lastDirection = sZ, !GZ || (0, WQ.k)(fZ)) return;
+         const pZ = (null === (QZ = (0, fa.i)()) || void 0 === QZ ? void 0 : QZ.root.contains(fZ)) || null !== fZ.closest(".EntireInventoryWrapper");
+         yG(fZ), pZ && IZ.c.handOffHeldInput()
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3676` → after: `L3692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3692) · [Before (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3676)

```diff
-         if ("Up" === ii && 0 === ui.focus.row && "chat" === ui.kind) return (0, hU.c)().stepHistory(), void this.host.setState({
+         if ("Up" === ZZ && 0 === fZ.focus.row && "chat" === fZ.kind) return (0, WQ.e)().stepHistory(), void this.host.setState({
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3708` → after: `L3724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3724) · [Before (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3708)

```diff
-         for (const ui of Zi.I)
+         for (const fZ of vZ.C)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3710` → after: `L3726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3726) · [Before (L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3710)

```diff
-         return (0, Zi.ob)((0, Zi.q)(ii.leftStick, (0, Pi.i)().moveDeadzone))
+         return (0, vZ.gb)((0, vZ.j)(ZZ.leftStick, (0, CZ.g)().moveDeadzone))
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3726` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3742) · [Before (L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3726)

```diff
-         ui && Ii.h.dS(mW.d, ii.visible)
+         fZ && NZ.l.jI(NG.e, ZZ.visible)
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3734` → after: `L3750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3750) · [Before (L3734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3734)

```diff
-         const ii = Si.e.register({
+         const ZZ = IZ.c.register({
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3736` → after: `L3752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3752) · [Before (L3736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3736)

```diff
-             isActive: () => this.state.visible || (0, ci.j)(document.activeElement),
+             isActive: () => this.state.visible || (0, UZ.i)(document.activeElement),
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3743` → after: `L3759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3759) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3743)

```diff
-             wakePressActs: ii => vW.includes(ii) || !this.state.visible && ii === (0, vi.j)("keyboardType")
+             wakePressActs: ZZ => KG.includes(ZZ) || !this.state.visible && ZZ === (0, gZ.h)("keyboardType")
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3747` → after: `L3763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3763) · [Before (L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3747)

```diff
-             (0, ci.j)(ui) && (ui === this.pendingChatInput || (0, Di.l)() ? this.open(ui) : this.state.visible && ui !== this.state.target && (this.ownedField = null, this.hide()))
+             (0, UZ.i)(fZ) && (fZ === this.pendingChatInput || (0, KZ.h)() ? this.open(fZ) : this.state.visible && fZ !== this.state.target && (this.ownedField = null, this.hide()))
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3755` → after: `L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3771) · [Before (L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3755)

```diff
-             ii.isTrusted && this.state.visible && (ii => !ii.repeat && !SW.has(ii.key) && !(0, LR.e)(ii.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ii.key))(ii) && this.hide()
+             ZZ.isTrusted && this.state.visible && (ZZ => !ZZ.repeat && !vG.has(ZZ.key) && !(0, fG.d)(ZZ.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ZZ.key))(ZZ) && this.hide()
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3764` → after: `L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3780) · [Before (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3764)

```diff
-         const Wi = Ii.h.subscribe(sR.e, (() => {
+         const GZ = NZ.l.subscribe(ns.b, (() => {
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3767` → after: `L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3783) · [Before (L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3767)

```diff
-           mi = Ii.h.subscribe(mW.e, (ii => {
+           pZ = NZ.l.subscribe(NG.h, (ZZ => {
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3771` → after: `L3787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3787) · [Before (L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3771)

```diff
-           ii(), document.removeEventListener("focusin", ui, !0), document.removeEventListener("focusout", Ui, !0), window.removeEventListener("keydown", ei, !0), window.removeEventListener("resize", Ri), Ii.h.unsubscribe(Wi), Ii.h.unsubscribe(mi), this.clearPendingChat(), this.hi … [truncated]
+           ZZ(), document.removeEventListener("focusin", fZ, !0), document.removeEventListener("focusout", QZ, !0), window.removeEventListener("keydown", aZ, !0), window.removeEventListener("resize", sZ), NZ.l.unsubscribe(GZ), NZ.l.unsubscribe(pZ), this.clearPendingChat(), this.hi … [truncated]
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3775` → after: `L3791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3791) · [Before (L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3775)

```diff
-         const ii = (0, hU.c)();
+         const ZZ = (0, WQ.e)();
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3781` → after: `L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3797) · [Before (L3781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3781)

```diff
-         (0, ci.j)(ii) ? (document.activeElement !== ii && ii.focus(), document.activeElement === ii && this.open(ii)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ii)
+         (0, UZ.i)(ZZ) ? (document.activeElement !== ZZ && ZZ.focus(), document.activeElement === ZZ && this.open(ZZ)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ZZ)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3786` → after: `L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3802) · [Before (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3786)

```diff
-         this.restoreInputMode(), (0, ci.p)(ii), this.savedInputMode = ii.getAttribute("inputmode"), ii.setAttribute("inputmode", "none");
+         this.restoreInputMode(), (0, UZ.o)(ZZ), this.savedInputMode = ZZ.getAttribute("inputmode"), ZZ.setAttribute("inputmode", "none");
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3791-L3792` → after: `L3807-L3808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3807-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3807-L3808) · [Before (L3791-L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3791-L3792)

```diff
-           kind: (0, hU.g)(ii) ? "chat" : null !== (ui = (0, hU.e)(ii).kind) && void 0 !== ui ? ui : null,
-           accentsFirst: (ei = lR.d.get().getCurrentLanguageCode(), oR.has(ei)),
+           kind: (0, WQ.k)(ZZ) ? "chat" : null !== (fZ = (0, WQ.g)(ZZ).kind) && void 0 !== fZ ? fZ : null,
+           accentsFirst: (aZ = ys.f.get().getCurrentLanguageCode(), Ys.has(aZ)),
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3819` → after: `L3835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3835) · [Before (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3819)

```diff
-         this.state.visible ? this.padInput.onVisibleFrame(ii) : (0, ci.j)(ui) && this.padInput.onHiddenFrame(ii, ui)
+         this.state.visible ? this.padInput.onVisibleFrame(ZZ) : (0, UZ.i)(fZ) && this.padInput.onHiddenFrame(ZZ, fZ)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3835-L3837` → after: `L3851-L3853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3851-L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3851-L3853) · [Before (L3835-L3837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3835-L3837)

```diff
-     var DW = Ui(13265),
-       ZW = Ui(5928),
-       XW = Ui(1557);
+     var qG = QZ(13411),
+       zG = QZ(6049),
+       hG = QZ(1581);
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3855` → after: `L3871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3871) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3855)

```diff
-         eI: "controller:keyboardTargetBookTitle"
+         sg: "controller:keyboardTargetBookTitle"
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3887` → after: `L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3903) · [Before (L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3887)

```diff
-         } = (0, Ri.H)(), Ui = (() => {
+         } = (0, sZ.J)(), QZ = (() => {
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3892-L3893` → after: `L3908-L3909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3908-L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3908-L3909) · [Before (L3892-L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3892-L3893)

```diff
-         })(), ei = (0, Di.x)(), Wi = (0, ri.useRef)(null);
-         (0, Pi.r)(), (0, Di.A)(), (0, ri.useEffect)((() => {
+         })(), aZ = (0, KZ.r)(), GZ = (0, SZ.useRef)(null);
+         (0, CZ.p)(), (0, KZ.u)(), (0, SZ.useEffect)((() => {
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3900` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3916) · [Before (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3900)

```diff
-         const mi = (0, DW.n)(),
+         const pZ = (0, qG.r)(),
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3903-L3904` → after: `L3919-L3920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3919-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3919-L3920) · [Before (L3903-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3903-L3904)

```diff
-         const Gi = null !== (ii = null === li || void 0 === li ? void 0 : li.value) && void 0 !== ii ? ii : "",
-           Ii = (0, CR.c)(Gi, Gi.startsWith("/") ? (0, ZW.e)() : [], CR.g.length),
+         const rZ = null !== (ZZ = null === yZ || void 0 === yZ ? void 0 : yZ.value) && void 0 !== ZZ ? ZZ : "",
+           NZ = (0, QG.e)(rZ, rZ.startsWith("/") ? (0, zG.g)() : [], QG.g.length),
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3908` → after: `L3924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3924) · [Before (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3908)

```diff
-             return null !== (Ui = Ii[ui]) && void 0 !== Ui ? Ui : ""
+             return null !== (QZ = NZ[fZ]) && void 0 !== QZ ? QZ : ""
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3950` → after: `L3966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3966) · [Before (L3950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3950)

```diff
-         return (0, ni.jsxs)(XW.e, {
+         return (0, MZ.jsxs)(hG.d, {
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3953` → after: `L3969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3969) · [Before (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3953)

```diff
-           className: ji()(hU.l, "top" === Ui.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
+           className: eZ()(WQ.q, "top" === QZ.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3958` → after: `L3974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3974) · [Before (L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3958)

```diff
-             "--pad-keyboard-height": `${Ui.maxHeightPx}px`
+             "--pad-keyboard-height": `${QZ.maxHeightPx}px`
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3979` → after: `L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L3995) · [Before (L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L3979)

```diff
-                   children: (0, ni.jsxs)(XW.e, {
+                   children: (0, MZ.jsxs)(hG.d, {
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4007` → after: `L4023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4023) · [Before (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4007)

```diff
-                       glyph: (0, vi.j)(mi)
+                       glyph: (0, gZ.h)(pZ)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4034-L4035` → after: `L4050-L4051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4050-L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4050-L4051) · [Before (L4034-L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4034-L4035)

```diff
-         } = (0, ci.r)(ui), Ii = "password" === ui.type ? "\u2022".repeat(mi.length) : mi;
-         return (0, ni.jsxs)(XW.e, {
+         } = (0, UZ.s)(fZ), NZ = "password" === fZ.type ? "\u2022".repeat(pZ.length) : pZ;
+         return (0, MZ.jsxs)(hG.d, {
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4063-L4064` → after: `L4079-L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4079-L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4079-L4080) · [Before (L4063-L4064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4063-L4064)

```diff
-     var qW = Ui(1859),
-       hW = Ui(6722);
+     var LG = QZ(1845),
+       eG = QZ(6844);
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4067` → after: `L4083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4083) · [Before (L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4067)

```diff
-         return ui.map(vi.j)
+         return fZ.map(gZ.h)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4081` → after: `L4097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4097) · [Before (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4081)

```diff
-         for (const Ui of ii)(0, ai.m)(Ui) && ui.push(Ui.getBoundingClientRect());
+         for (const QZ of ZZ)(0, YZ.q)(QZ) && fZ.push(QZ.getBoundingClientRect());
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4086` → after: `L4102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4102) · [Before (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4086)

```diff
-         const ui = (0, ue.d)(),
+         const fZ = (0, fa.i)(),
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4092` → after: `L4108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4108) · [Before (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4092)

```diff
-         if (((0, hW.j)(null === ui || void 0 === ui ? void 0 : ui.layer.kind, (0, hW.m)()) || ei) && Ui.push(...VW(document.querySelectorAll(kW.join(",")))), 0 === Ui.length) return null;
+         if (((0, eG.i)(null === fZ || void 0 === fZ ? void 0 : fZ.layer.kind, (0, eG.k)()) || aZ) && QZ.push(...iG(document.querySelectorAll(dG.join(",")))), 0 === QZ.length) return null;
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4104` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4120) · [Before (L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4104)

```diff
-           Ui = ii ? `${Math.round(window.innerHeight-ii.getBoundingClientRect().top)}px` : "";
+           QZ = ZZ ? `${Math.round(window.innerHeight-ZZ.getBoundingClientRect().top)}px` : "";
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4110` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4126) · [Before (L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4110)

```diff
-         } = (0, Ri.H)(), {
+         } = (0, sZ.J)(), {
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4112-L4113` → after: `L4128-L4129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4128-L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4128-L4129) · [Before (L4112-L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4112-L4113)

```diff
-         } = (0, Pi.r)(), Ui = (0, Di.x)(), [ei, Wi] = (0, ri.useState)(!1), [mi, Ii] = (0, ri.useState)([]), [Xi, Qi] = (0, ri.useState)(null), zi = (0, ri.useRef)(null), Yi = (0, ri.useRef)(null);
-         (0, mR.h)(mW.d, (ii => {
+         } = (0, CZ.p)(), QZ = (0, KZ.r)(), [aZ, GZ] = (0, SZ.useState)(!1), [pZ, NZ] = (0, SZ.useState)([]), [uZ, qZ] = (0, SZ.useState)(null), zZ = (0, SZ.useRef)(null), hZ = (0, SZ.useRef)(null);
+         (0, ps.i)(NG.e, (ZZ => {
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4115` → after: `L4131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4131) · [Before (L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4115)

```diff
-         })), (0, mR.h)(hW.q, (() => {
+         })), (0, ps.i)(eG.o, (() => {
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4126-L4127` → after: `L4142-L4143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4142-L4143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4142-L4143) · [Before (L4126-L4127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4126-L4127)

```diff
-                 const ui = Si.e.getActiveConsumerName(),
-                   Ui = (0, hW.h)();
+                 const fZ = IZ.c.getActiveConsumerName(),
+                   QZ = (0, eG.g)();
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4129-L4130` → after: `L4145-L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4145-L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4145-L4146) · [Before (L4129-L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4129-L4130)

```diff
-                   const ii = (0, vi.j)(Ui),
-                     ui = "emoteWheel" === Ui && "wheel" === (0, Pi.i)().emoteButton || !(0, Zi.O)(Si.e.getLastFrame().values, ii) ? {
+                   const ZZ = (0, gZ.h)(QZ),
+                     fZ = "emoteWheel" === QZ && "wheel" === (0, CZ.g)().emoteButton || !(0, vZ.J)(IZ.c.getLastFrame().values, ZZ) ? {
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4138` → after: `L4154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4154) · [Before (L4138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4138)

```diff
-                     glyphs: [(0, vi.D)(ii)],
+                     glyphs: [(0, gZ.x)(ZZ)],
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4145-L4146` → after: `L4161-L4162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4161-L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4161-L4162) · [Before (L4145-L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4145-L4146)

```diff
-                 const ei = (0, ue.d)();
-                 if (!ei || "focus" !== ui && "cursor" !== ui) return (0, hW.d)(vi.j);
+                 const aZ = (0, fa.i)();
+                 if (!aZ || "focus" !== fZ && "cursor" !== fZ) return (0, eG.e)(gZ.h);
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4152-L4153` → after: `L4168-L4169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4168-L4169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4168-L4169) · [Before (L4152-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4152-L4153)

```diff
-                   mi = (0, Ni.y)(ei.root),
-                   li = mi ? !(0, ai.p)(mi) : Boolean(ei.layer.close),
+                   pZ = (0, iZ.v)(aZ.root),
+                   yZ = pZ ? !(0, YZ.u)(pZ) : Boolean(aZ.layer.close),
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4177` → after: `L4193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4193) · [Before (L4177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4177)

```diff
-                 Qi && (0, se.d)(Qi) ? Ri.push({
+                 qZ && (0, na.e)(qZ) ? sZ.push({
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4180` → after: `L4196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4196) · [Before (L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4180)

```diff
-                 }) : Qi && (0, Ni.I)(Qi) ? Ri.push({
+                 }) : qZ && (0, iZ.B)(qZ) ? sZ.push({
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4202-L4203` → after: `L4218-L4219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4218-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4218-L4219) · [Before (L4202-L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4202-L4203)

```diff
-                   }), Ri.push(...rW("pause", "general:menu")), Ri.push(...rW("leaderboard", "controller:menusNotifications"))), "inGame" === Gi.c.get("gameState") && "popup" !== ei.layer.kind && (0, uU.t)()) {
-                   const ii = (0, eU.o)(UU.h.stack()) && MU();
+                   }), sZ.push(...XG("pause", "general:menu")), sZ.push(...XG("leaderboard", "controller:menusNotifications"))), "inGame" === rZ.e.get("gameState") && "popup" !== aZ.layer.kind && (0, fQ.s)()) {
+                   const ZZ = (0, aQ.p)(QQ.f.stack()) && TQ();
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4212` → after: `L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4228) · [Before (L4212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4212)

```diff
-               ei = ((ii, ui) => `${ii.map((ii=>`${ii.glyphs.join("+")}:${ii.labelKey}`)).join("|")}@${ui}`)(ui, Ui);
+               aZ = ((ZZ, fZ) => `${ZZ.map((ZZ=>`${ZZ.glyphs.join("+")}:${ZZ.labelKey}`)).join("|")}@${fZ}`)(fZ, QZ);
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4246-L4247` → after: `L4262-L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4262-L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4262-L4263) · [Before (L4246-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4246-L4247)

```diff
-     var NW = Ui(7205);
-     const yW = [ai.e, "label", "[data-pad-slider]"].join(","),
+     var kG = QZ(7364);
+     const VG = [YZ.d, "label", "[data-pad-slider]"].join(","),
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4254` → after: `L4270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4270) · [Before (L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4254)

```diff
-           const Ui = document.documentElement.classList.contains(Di.p) ? ui[ui.length - 1] : void 0;
+           const QZ = document.documentElement.classList.contains(KZ.m) ? fZ[fZ.length - 1] : void 0;
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4273` → after: `L4289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4289) · [Before (L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4273)

```diff
-           if (Wi instanceof HTMLElement && (0, gi.o)(Wi, ui) && (0, gi.c)(Wi, ui, Ui)) return Wi;
+           if (GZ instanceof HTMLElement && (0, WZ.j)(GZ, fZ) && (0, WZ.b)(GZ, fZ, QZ)) return GZ;
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4282` → after: `L4298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4298) · [Before (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4282)

```diff
-           })) && (0, gi.c)(Ui, ii, ui) ? Ui : null
+           })) && (0, WZ.b)(QZ, ZZ, fZ) ? QZ : null
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4291` → after: `L4307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4307) · [Before (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4291)

```diff
-           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
+           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4297` → after: `L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4313) · [Before (L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4297)

```diff
-           const ii = Si.e.register({
+           const ZZ = IZ.c.register({
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4306` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4322) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4306)

```diff
-               wakePressActs: ii => (0, Si.f)(ii) || ii === (0, vi.j)("menuConfirm") && (0, Ni.J)((0, Di.d)())
+               wakePressActs: ZZ => (0, IZ.g)(ZZ) || ZZ === (0, gZ.h)("menuConfirm") && (0, iZ.D)((0, KZ.b)())
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4308` → after: `L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4324) · [Before (L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4308)

```diff
-             ui = (0, ue.g)((ii => {
+             fZ = (0, fa.m)((ZZ => {
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4312` → after: `L4328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4328) · [Before (L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4312)

```diff
-             Ui = Ii.h.subscribe("appManagerUpdated|activeInputDevice", (ii => {
+             QZ = NZ.l.subscribe("appManagerUpdated|activeInputDevice", (ZZ => {
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4316` → after: `L4332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4332) · [Before (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4316)

```diff
-             ii(), ui(), Ii.h.unsubscribe(Ui), this.deactivate()
+             ZZ(), fZ(), NZ.l.unsubscribe(QZ), this.deactivate()
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4323` → after: `L4339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4339) · [Before (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4323)

```diff
-           return this.active && !this.hidden && (0, Di.l)()
+           return this.active && !this.hidden && (0, KZ.h)()
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4332` → after: `L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4348) · [Before (L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4332)

```diff
-           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.dS()
+           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.jI()
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4353` → after: `L4369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4369) · [Before (L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4353)

```diff
-           }, this.dS())
+           }, this.jI())
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4356` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4372) · [Before (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4356)

```diff
-           const ui = (0, ue.d)();
+           const fZ = (0, fa.i)();
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4360-L4363` → after: `L4376-L4379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4376-L4379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4376-L4379) · [Before (L4360-L4363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4360-L4363)

```diff
-           const Ui = ii.wokeDevice ? (0, Di.d)() : null;
-           if (Ui && this.jumpTo(Ui), !(0, Di.l)()) return void this.hide();
-           const ei = (0, vi.j)("menuToggleCursor");
-           if (ii.wasPressed(ei)) return Si.e.consumeButton(ei), void Se(this.getHandoff(null));
+           const QZ = ZZ.wokeDevice ? (0, KZ.b)() : null;
+           if (QZ && this.jumpTo(QZ), !(0, KZ.h)()) return void this.hide();
+           const aZ = (0, gZ.h)("menuToggleCursor");
+           if (ZZ.wasPressed(aZ)) return IZ.c.consumeButton(aZ), void Ia(this.getHandoff(null));
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4365-L4368` → after: `L4381-L4384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4381-L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4381-L4384) · [Before (L4365-L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4365-L4368)

```diff
-           const Ri = (0, vi.j)("menuConfirm"),
-             Wi = (0, vi.j)("menuSecondary");
-           if (ii.wasPressed((0, vi.j)("menuBack"))) return (0, Ni.k)(ui.root) || (0, Ni.g)(ui.root) || (0, ue.b)(), void this.dS();
-           if (pU(null, ii, ui)) return ii.wasReleased(Ri) && this.press && (this.updateHit(!1), this.updateConfirm(ii, Ri)), void this.dS();
+           const sZ = (0, gZ.h)("menuConfirm"),
+             GZ = (0, gZ.h)("menuSecondary");
+           if (ZZ.wasPressed((0, gZ.h)("menuBack"))) return (0, iZ.j)(fZ.root) || (0, iZ.f)(fZ.root) || (0, fa.e)(), void this.jI();
+           if (wQ(null, ZZ, fZ)) return ZZ.wasReleased(sZ) && this.press && (this.updateHit(!1), this.updateConfirm(ZZ, sZ)), void this.jI();
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4380` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4396) · [Before (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4380)

```diff
-             li = (0, Pi.i)().moveDeadzone,
+             yZ = (0, CZ.g)().moveDeadzone,
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4382` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4398) · [Before (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4382)

```diff
-               const Ui = (0, Zi.q)(ii, si(ui));
+               const QZ = (0, vZ.j)(ZZ, nZ(fZ));
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4388` → after: `L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4404) · [Before (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4388)

```diff
-             if (!Gi && !Ti(ii.rightStick) && !ui && !Ui && !ii.wokeDevice) return void this.dS();
+             if (!rZ && !bZ(ZZ.rightStick) && !fZ && !QZ && !ZZ.wokeDevice) return void this.jI();
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4391` → after: `L4407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4407) · [Before (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4391)

```diff
-             }, ii.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.dS()
+             }, ZZ.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.jI()
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4400` → after: `L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4416) · [Before (L4400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4400)

```diff
-             cursorSpeedPercent: (0, Pi.i)().cursorSpeed,
+             cursorSpeedPercent: (0, CZ.g)().cursorSpeed,
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4409` → after: `L4425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4425) · [Before (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4409)

```diff
-           (Xi || Qi || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Xi), this.updateConfirm(ii, Ri), this.updateSecondary(ii, Wi), this.updateScroll(ii, ui), this.dS()
+           (uZ || qZ || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(uZ), this.updateConfirm(ZZ, sZ), this.updateSecondary(ZZ, GZ), this.updateScroll(ZZ, fZ), this.jI()
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4415` → after: `L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4431) · [Before (L4415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4415)

```diff
-               key: (0, ue.n)(ii.layer),
+               key: (0, fa.r)(ZZ.layer),
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4435` → after: `L4451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4451) · [Before (L4435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4435)

```diff
-           const ei = null !== Ui && void 0 !== Ui ? Ui : xe.pickInitial(ui.root, {
+           const aZ = null !== QZ && void 0 !== QZ ? QZ : Ya.pickInitial(fZ.root, {
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4440` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4456) · [Before (L4440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4440)

```diff
-           ei && (this.pendingPageStart = null, this.jumpTo((0, Ni.A)(ei)))
+           aZ && (this.pendingPageStart = null, this.jumpTo((0, iZ.w)(aZ)))
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4450` → after: `L4466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4466) · [Before (L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4450)

```diff
-             ei = Ui && ii.order <= this.layerOrder ? Ui : xe.getLayerStartPoint(ii.root);
+             aZ = QZ && ZZ.order <= this.layerOrder ? QZ : Ya.getLayerStartPoint(ZZ.root);
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4457` → after: `L4473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4473) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4457)

```diff
-             element: null !== (ui = this.interactive) && void 0 !== ui ? ui : this.findDraggedSliderNearby(),
+             element: null !== (fZ = this.interactive) && void 0 !== fZ ? fZ : this.findDraggedSliderNearby(),
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4468` → after: `L4484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4484) · [Before (L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4468)

```diff
-           return Ui >= ui.top - 40 && Ui <= ui.bottom + 40 ? ii : null
+           return QZ >= fZ.top - 40 && QZ <= fZ.bottom + 40 ? ZZ : null
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4472-L4473` → after: `L4488-L4489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4488-L4489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4488-L4489) · [Before (L4472-L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4472-L4473)

```diff
-           const ui = Zi.I.find((ui => ii.wasPressed(ui)));
-           return !!ui && (Ui = this.getHandoff(ui), le = ee(Ui), We = null, Ge.lock(), Si.e.handOffHeldInput(), !0);
+           const fZ = vZ.C.find((fZ => ZZ.wasPressed(fZ)));
+           return !!fZ && (QZ = this.getHandoff(fZ), ya = aa(QZ), Ga = null, ra.lock(), IZ.c.handOffHeldInput(), !0);
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4487` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4503) · [Before (L4487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4487)

```diff
-           const Ui = (0, Pi.i)().cursorMagnetism && !(0, NW.f)(ii) && !ii.closest("[data-pad-slider]"),
+           const QZ = (0, CZ.g)().cursorMagnetism && !(0, kG.g)(ZZ) && !ZZ.closest("[data-pad-slider]"),
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4501` → after: `L4517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4517) · [Before (L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4501)

```diff
-             ei = Ui && !(0, zi.j)(Ui) && (ii => {
+             aZ = QZ && !(0, zZ.m)(QZ) && (ZZ => {
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4503` → after: `L4519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4519) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4503)

```diff
-               const Ui = (0, ue.d)();
+               const QZ = (0, fa.i)();
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4505-L4506` → after: `L4521-L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4521-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4521-L4522) · [Before (L4505-L4506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4505-L4506)

```diff
-             })(Ui) ? Ui : null;
-           if (ei !== this.hit) return (0, Ni.p)(this.hit, ei, ui), this.hit = ei, void this.setInteractive(ei ? (ii => {
+             })(QZ) ? QZ : null;
+           if (aZ !== this.hit) return (0, iZ.o)(this.hit, aZ, fZ), this.hit = aZ, void this.setInteractive(aZ ? (ZZ => {
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4510-L4511` → after: `L4526-L4527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4526-L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4526-L4527) · [Before (L4510-L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4510-L4511)

```diff
-               const ii = null !== (Ui = null === (ei = ui.parentElement) || void 0 === ei ? void 0 : ei.closest("[data-pad-focusable]")) && void 0 !== Ui ? Ui : ui;
-               return (0, ai.p)(ii) ? {
+               const ZZ = null !== (QZ = null === (aZ = fZ.parentElement) || void 0 === aZ ? void 0 : aZ.closest("[data-pad-focusable]")) && void 0 !== QZ ? QZ : fZ;
+               return (0, YZ.u)(ZZ) ? {
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4528` → after: `L4544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4544) · [Before (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4528)

```diff
-           ii && ei && (0, Ni.p)(ei, ei, ui)
+           ZZ && aZ && (0, iZ.o)(aZ, aZ, fZ)
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4538` → after: `L4554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4554) · [Before (L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4538)

```diff
-           this.hit && (0, Ni.p)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
+           this.hit && (0, iZ.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4545` → after: `L4561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4561) · [Before (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4545)

```diff
-           if (!ii || (0, Ni.I)(ii)) return {
+           if (!ZZ || (0, iZ.B)(ZZ)) return {
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4548` → after: `L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4564) · [Before (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4548)

```diff
-           const ui = (0, se.d)(ii),
+           const fZ = (0, na.e)(ZZ),
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4583` → after: `L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4599) · [Before (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4583)

```diff
-             const ii = null !== Wi && void 0 !== Wi ? Wi : Ui.target.isConnected ? Ui.target : null;
+             const ZZ = null !== GZ && void 0 !== GZ ? GZ : QZ.target.isConnected ? QZ.target : null;
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4590` → after: `L4606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4606) · [Before (L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4590)

```diff
-             ui && (xe.noteCursorActivation(ui), (0, zi.e)(ui, new MouseEvent("click", (0, Ni.P)(Ri, 0, 0))), (0, Ni.j)(ui), (0, Ni.L)(ui) && (0, Ni.K)(ui))
+             fZ && (Ya.noteCursorActivation(fZ), (0, zZ.f)(fZ, new MouseEvent("click", (0, iZ.J)(sZ, 0, 0))), (0, iZ.g)(fZ), (0, iZ.F)(fZ) && (0, iZ.E)(fZ))
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4595-L4596` → after: `L4611-L4612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4611-L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4611-L4612) · [Before (L4595-L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4595-L4596)

```diff
-           const ei = null !== (ii = null === (ui = this.hit) || void 0 === ui ? void 0 : ui.closest("[data-pad-repeat]")) && void 0 !== ii ? ii : null;
-           this.repeatStop = ei, this.repeatKey = null !== (Ui = null === ei || void 0 === ei ? void 0 : ei.getAttribute("data-pad-repeat")) && void 0 !== Ui ? Ui : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
+           const aZ = null !== (ZZ = null === (fZ = this.hit) || void 0 === fZ ? void 0 : fZ.closest("[data-pad-repeat]")) && void 0 !== ZZ ? ZZ : null;
+           this.repeatStop = aZ, this.repeatKey = null !== (QZ = null === aZ || void 0 === aZ ? void 0 : aZ.getAttribute("data-pad-repeat")) && void 0 !== QZ ? QZ : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4602` → after: `L4618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4618) · [Before (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4602)

```diff
-           ii.isConnected && !(0, ai.p)(ii) && ii.getAttribute("data-pad-repeat") === this.repeatKey && ui && ii.contains(ui) ? ii.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, xe.noteCursorActivation(ii), (0, zi.e … [truncated]
+           ZZ.isConnected && !(0, YZ.u)(ZZ) && ZZ.getAttribute("data-pad-repeat") === this.repeatKey && fZ && ZZ.contains(fZ) ? ZZ.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ya.noteCursorActivation(ZZ), (0, zZ.f … [truncated]
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4614` → after: `L4630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4630) · [Before (L4614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4614)

```diff
-           ii.wasPressed(ui) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ii.isHeld(ui) && (this.secondaryArmed = !1, ii.wasReleased(ui) && this.hit && (0, Ni.m)(this.hit, this.getPoint(), 2))
+           ZZ.wasPressed(fZ) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ZZ.isHeld(fZ) && (this.secondaryArmed = !1, ZZ.wasReleased(fZ) && this.hit && (0, iZ.l)(this.hit, this.getPoint(), 2))
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4662` → after: `L4678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4678) · [Before (L4662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4662)

```diff
-           ui = (0, Di.x)();
+           fZ = (0, KZ.r)();
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4682` → after: `L4698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4698) · [Before (L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4682)

```diff
-                 return null !== ui && void 0 !== ui && ui.isConnected ? ui : null
+                 return null !== fZ && void 0 !== fZ && fZ.isConnected ? fZ : null
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4685` → after: `L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4701) · [Before (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4685)

```diff
-               const li = null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.closest("[data-pad-reticle-box]")) && void 0 !== ui ? ui : Ri;
+               const yZ = null !== (fZ = null === sZ || void 0 === sZ ? void 0 : sZ.closest("[data-pad-reticle-box]")) && void 0 !== fZ ? fZ : sZ;
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4693` → after: `L4709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4709) · [Before (L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4693)

```diff
-                   const ii = (0, gi.m)(mi);
+                   const ZZ = (0, WZ.i)(pZ);
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4707` → after: `L4723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4723) · [Before (L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4707)

```diff
-                   list: [(0, gi.i)(ii, "y"), (0, gi.i)(ii, "x")]
+                   list: [(0, WZ.e)(ZZ, "y"), (0, WZ.e)(ZZ, "x")]
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4720` → after: `L4736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4736) · [Before (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4720)

```diff
-         ii.style.transform = `translate3d(${ui.x}px, ${ui.y}px, 0)`, ii.classList.toggle("Visible", ui.visible), ii.classList.toggle("Pressed", ui.pressed)
+         ZZ.style.transform = `translate3d(${fZ.x}px, ${fZ.y}px, 0)`, ZZ.classList.toggle("Visible", fZ.visible), ZZ.classList.toggle("Pressed", fZ.pressed)
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4753` → after: `L4769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4769) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4753)

```diff
-             return (0, ue.k)({
+             return (0, fa.n)({
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4764` → after: `L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4780) · [Before (L4764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4764)

```diff
-                     return null !== (Ui = [...ii.querySelectorAll("button")].find((ii => !ii.matches(".fc-cta-consent")))) && void 0 !== Ui ? Ui : null
+                     return null !== (QZ = [...ZZ.querySelectorAll("button")].find((ZZ => !ZZ.matches(".fc-cta-consent")))) && void 0 !== QZ ? QZ : null
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4783` → after: `L4799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4799) · [Before (L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4783)

```diff
-             const ii = (0, Di.l)() ? (0, ue.d)() : null,
+             const ZZ = (0, KZ.h)() ? (0, fa.i)() : null,
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4792-L4793` → after: `L4808-L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4808-L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4808-L4810) · [Before (L4792-L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4792-L4793)

```diff
-       },
-       BW = "PadLargePointer",
+       };
+     var BG = QZ(1902);
+     const Zp = "PadLargePointer",
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4796` → after: `L4813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4813) · [Before (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4796)

```diff
-           const ii = (0, zi.i)(document.body),
+           const ZZ = (0, zZ.k)(document.body),
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4806` → after: `L4823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4823) · [Before (L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4806)

```diff
-         } = (0, Pi.r)(), ui = (0, qW.v)() && ii;
+         } = (0, CZ.p)(), fZ = (0, LG.w)() && ZZ;
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4813` → after: `L4830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4830) · [Before (L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4813)

```diff
-         }), document.body)
+         }), (0, BG.f)())
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4815-L4818` → after: `L4832-L4835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4832-L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4832-L4835) · [Before (L4815-L4818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4815-L4818)

```diff
-     var LW = Ui(13269),
-       CW = Ui(13304),
-       im = Ui(13285);
-     Ui(13337);
+     var Qp = QZ(13416),
+       ap = QZ(13441),
+       sp = QZ(13428);
+     QZ(13477);
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4827` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4844) · [Before (L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4827)

```diff
-           li((0, im.z)(ii, ui, mi.current))
+           yZ((0, sp.y)(ZZ, fZ, pZ.current))
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4829-L4831` → after: `L4846-L4848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4846-L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4846-L4848) · [Before (L4829-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4829-L4831)

```diff
-         return (0, ri.useLayoutEffect)((() => (ui(Ui), (0, hW.x)(ii, Ui), Ii.h.dS(hW.q), () => {
-           ui(!1), (0, hW.x)(ii, !1), Ii.h.dS(hW.q)
-         })), [Ui, ii, ui]), (0, mR.h)("appManagerUpdated|activeInputDevice", (ii => {
+         return (0, SZ.useLayoutEffect)((() => (fZ(QZ), (0, eG.y)(ZZ, QZ), NZ.l.jI(eG.o), () => {
+           fZ(!1), (0, eG.y)(ZZ, !1), NZ.l.jI(eG.o)
+         })), [QZ, ZZ, fZ]), (0, ps.i)("appManagerUpdated|activeInputDevice", (ZZ => {
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4833` → after: `L4850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4850) · [Before (L4833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4833)

```diff
-         })), (0, mR.h)("appManagerUpdated|gameState", (ii => {
+         })), (0, ps.i)("appManagerUpdated|gameState", (ZZ => {
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4835-L4836` → after: `L4852-L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4852-L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4852-L4853) · [Before (L4835-L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4835-L4836)

```diff
-         })), (0, mR.h)("appManagerUpdated|menuStack", (() => {
-           (0, uU.q)() && Gi()
+         })), (0, ps.i)("appManagerUpdated|menuStack", (() => {
+           (0, fQ.o)() && rZ()
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4864-L4865` → after: `L4881-L4882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4881-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4881-L4882) · [Before (L4864-L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4864-L4865)

```diff
-               width: 2 * im.q + "rem",
-               height: 2 * im.q + "rem"
+               width: 2 * sp.p + "rem",
+               height: 2 * sp.p + "rem"
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4869` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4886) · [Before (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4869)

```diff
-               viewBox: `0 0 ${im.m} ${im.m}`,
+               viewBox: `0 0 ${sp.n} ${sp.n}`,
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4871` → after: `L4888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4888) · [Before (L4871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4871)

```diff
-                 d: (0, im.t)(ii, Ui, im.g, im.j, im.k),
+                 d: (0, sp.s)(ZZ, QZ, sp.d, sp.h, sp.l),
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4879-L4881` → after: `L4896-L4898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4896-L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4896-L4898) · [Before (L4879-L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4879-L4881)

```diff
-                 cx: im.g,
-                 cy: im.g,
-                 r: im.k
+                 cx: sp.d,
+                 cy: sp.d,
+                 r: sp.l
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4884-L4886` → after: `L4901-L4903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4901-L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4901-L4903) · [Before (L4884-L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4884-L4886)

```diff
-                 cx: im.g,
-                 cy: im.g,
-                 r: im.j
+                 cx: sp.d,
+                 cy: sp.d,
+                 r: sp.h
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4889` → after: `L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4906) · [Before (L4889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4889)

```diff
-                 d: (0, im.t)(ei, Ui, im.g, im.j, im.k)
+                 d: (0, sp.s)(aZ, QZ, sp.d, sp.h, sp.l)
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4892` → after: `L4909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4909) · [Before (L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4892)

```diff
-               const ui = (0, im.w)(ii, Ui);
+               const fZ = (0, sp.v)(ZZ, QZ);
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4898-L4899` → after: `L4915-L4916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4915-L4916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4915-L4916) · [Before (L4898-L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4898-L4899)

```diff
-                   left: `calc(50% + ${im.d*Math.cos(ui)}rem)`,
-                   top: `calc(50% + ${im.d*Math.sin(ui)}rem)`
+                   left: `calc(50% + ${sp.b*Math.cos(fZ)}rem)`,
+                   top: `calc(50% + ${sp.b*Math.sin(fZ)}rem)`
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4916-L4919` → after: `L4933-L4936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4933-L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4933-L4936) · [Before (L4916-L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4916-L4919)

```diff
-         } = (0, Ri.H)(), ui = um("chat", rU.p), Ui = (0, DW.n)(), ei = (0, DW.m)(), Wi = ii => void 0 !== ei[CR.g[ii]];
-         return (0, mR.h)(rU.o, (() => {
-           ui.open || (0, LW.g)() || (0, CW.q)() || "inGame" !== Gi.c.get("gameState") || (0, uU.q)() || !(0, hU.c)() || ui.show()
-         })), (0, mR.h)(rU.f, (ii => {
+         } = (0, sZ.J)(), fZ = Gp("chat", LQ.r), QZ = (0, qG.r)(), aZ = (0, qG.n)(), GZ = ZZ => void 0 !== aZ[QG.g[ZZ]];
+         return (0, ps.i)(LQ.p, (() => {
+           fZ.open || (0, Qp.g)() || (0, ap.o)() || "inGame" !== rZ.e.get("gameState") || (0, fQ.o)() || !(0, WQ.e)() || fZ.show()
+         })), (0, ps.i)(LQ.h, (ZZ => {
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4921` → after: `L4938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4938) · [Before (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4921)

```diff
-         })), (0, mR.h)(rU.m, (() => {
+         })), (0, ps.i)(LQ.n, (() => {
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4925-L4926` → after: `L4942-L4943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4942-L4943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4942-L4943) · [Before (L4925-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4925-L4926)

```diff
-           null !== ei ? CR.j.claim(performance.now()) && (ui.close(), null === (ii = (0, hU.c)()) || void 0 === ii || ii.sendLine(Ui[ei])) : ui.close()
-         })), (0, mR.h)(rU.j, ui.close), ui.open ? (0, ni.jsx)(Um, {
+           null !== aZ ? QG.i.claim(performance.now()) && (fZ.close(), null === (ZZ = (0, WQ.e)()) || void 0 === ZZ || ZZ.sendLine(QZ[aZ])) : fZ.close()
+         })), (0, ps.i)(LQ.l, fZ.close), fZ.open ? (0, MZ.jsx)(pp, {
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4942-L4945` → after: `L4959-L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4959-L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4959-L4962) · [Before (L4942-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4942-L4945)

```diff
-         } = (0, Ri.H)(), ui = um("actionButton", CW.r), [Ui, ei] = (0, ri.useState)([]);
-         if ((0, mR.h)(CW.m, (ii => {
-             ui.open || (0, LW.g)() || (0, rU.c)() || "inGame" !== Gi.c.get("gameState") || (0, uU.q)() || (ei(ii), ui.show())
-           })), (0, mR.h)(CW.d, (ii => {
+         } = (0, sZ.J)(), fZ = Gp("actionButton", ap.p), [QZ, aZ] = (0, SZ.useState)([]);
+         if ((0, ps.i)(ap.h, (ZZ => {
+             fZ.open || (0, Qp.g)() || (0, LQ.d)() || "inGame" !== rZ.e.get("gameState") || (0, fQ.o)() || (aZ(ZZ), fZ.show())
+           })), (0, ps.i)(ap.b, (ZZ => {
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4947` → after: `L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4964) · [Before (L4947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4947)

```diff
-           })), (0, mR.h)(CW.k, (() => {
+           })), (0, ps.i)(ap.e, (() => {
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4950-L4951` → after: `L4967-L4968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4967-L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4967-L4968) · [Before (L4950-L4951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4950-L4951)

```diff
-             ui.close(), null !== ii && Ii.h.dS(CW.n, Ui[ii])
-           })), (0, mR.h)(CW.h, ui.close), !ui.open) return null;
+             fZ.close(), null !== ZZ && NZ.l.jI(ap.k, QZ[ZZ])
+           })), (0, ps.i)(ap.c, fZ.close), !fZ.open) return null;
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4969` → after: `L4986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4986) · [Before (L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4969)

```diff
-     var mm = Ui(121);
+     var gp = QZ(116);
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4972-L4973` → after: `L4989-L4990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4989-L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4989-L4990) · [Before (L4972-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4972-L4973)

```diff
-         const Ui = (0, zi.i)(document.getElementById("root")),
-           ei = (0, Di.g)(),
+         const QZ = (0, zZ.k)(document.getElementById("root")),
+           aZ = (0, KZ.d)(),
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4975` → after: `L4992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4992) · [Before (L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4975)

```diff
-             const ii = [Ii.h.subscribe(Me.e, (() => {
+             const ZZ = [NZ.l.subscribe(Ta.h, (() => {
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4977` → after: `L4994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4994) · [Before (L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4977)

```diff
-               })), Ii.h.subscribe("damagedByOtherPlayer", (0, Ae.f)((() => {
+               })), NZ.l.subscribe("damagedByOtherPlayer", (0, Fa.q)((() => {
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4979` → after: `L4996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L4996) · [Before (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4979)

```diff
-               }))), Ii.h.subscribe("yourAttackHit", (0, Ae.f)((ii => {
+               }))), NZ.l.subscribe("yourAttackHit", (0, Fa.q)((ZZ => {
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4989` → after: `L5006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5006) · [Before (L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4989)

```diff
-               for (const ui of ii) Ii.h.unsubscribe(ui);
+               for (const fZ of ZZ) NZ.l.unsubscribe(fZ);
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4998-L4999` → after: `L5015-L5016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5015-L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5015-L5016) · [Before (L4998-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L4998-L4999)

```diff
-                 const ii = iR.l.getItem(eR);
-                 return "string" === typeof ii ? ii : null
+                 const ZZ = Zs.m.getItem(as);
+                 return "string" === typeof ZZ ? ZZ : null
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5002` → after: `L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5019) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5002)

```diff
-                 iR.l.setItem(eR, ii)
+                 Zs.m.setItem(as, ZZ)
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5004` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5021) · [Before (L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5004)

```diff
-               isPadActive: Di.l,
+               isPadActive: KZ.h,
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5007` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5024) · [Before (L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5007)

```diff
-                 return null !== (ii = null === (ui = mi.e.getActivePad()) || void 0 === ui ? void 0 : ui.family) && void 0 !== ii ? ii : null
+                 return null !== (ZZ = null === (fZ = pZ.e.getActivePad()) || void 0 === fZ ? void 0 : fZ.family) && void 0 !== ZZ ? ZZ : null
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5010` → after: `L5027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5027) · [Before (L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5010)

```diff
-               getInputType: Ce.d,
+               getInputType: Ba.c,
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5020` → after: `L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5037) · [Before (L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5020)

```diff
-               Ri = Ii.h.subscribe("appManagerUpdated|activeInputDevice", (() => {
+               sZ = NZ.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5027` → after: `L5044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5044) · [Before (L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5027)

```diff
-               Ii.h.unsubscribe(Ri), Wi(), null !== Ui && clearTimeout(Ui)
+               NZ.l.unsubscribe(sZ), GZ(), null !== QZ && clearTimeout(QZ)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5031-L5032` → after: `L5048-L5049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5048-L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5048-L5049) · [Before (L5031-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5031-L5032)

```diff
-             const ei = (0, Di.o)(ii, Ui);
-             Si.e.dispatch(ii, ui, ei)
+             const aZ = (0, KZ.j)(ZZ, QZ);
+             IZ.c.dispatch(ZZ, fZ, aZ)
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5034` → after: `L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5051) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5034)

```diff
-         let vi = null !== (ii = null === (ui = mi.e.getActivePad()) || void 0 === ui ? void 0 : ui.family) && void 0 !== ii ? ii : null;
+         let gZ = null !== (ZZ = null === (fZ = pZ.e.getActivePad()) || void 0 === fZ ? void 0 : fZ.family) && void 0 !== ZZ ? ZZ : null;
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5037-L5038` → after: `L5054-L5055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5054-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5054-L5055) · [Before (L5037-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5037-L5038)

```diff
-             (Si.e.reset(), (0, Di.t)(), Ii.h.dS(mi.b, ii), (null !== (ui = null === ii || void 0 === ii ? void 0 : ii.family) && void 0 !== ui ? ui : null) !== vi) && (vi = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.family) && void 0 !== Ui ? Ui : null, Ii.h.dS(Pi. … [truncated]
-             !ii && (0, Di.l)() && (0, Di.w)(Gi.c.get("isTouchScreen") ? "touch" : "keyboardMouse")
+             (IZ.c.reset(), (0, KZ.o)(), NZ.l.jI(pZ.c, ZZ), (null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.family) && void 0 !== fZ ? fZ : null) !== gZ) && (gZ = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.family) && void 0 !== QZ ? QZ : null, NZ.l.jI(CZ. … [truncated]
+             !ZZ && (0, KZ.h)() && (0, KZ.p)(rZ.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5041` → after: `L5058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5058) · [Before (L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5041)

```diff
-             "visible" !== document.visibilityState && Si.e.clear()
+             "visible" !== document.visibilityState && IZ.c.clear()
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5044` → after: `L5061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5061) · [Before (L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5044)

```diff
-             Si.e.clear()
+             IZ.c.clear()
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5046` → after: `L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5063) · [Before (L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5046)

```diff
-         document.addEventListener("visibilitychange", Xi), window.addEventListener("blur", Qi), mi.e.start(), (0, pe.j)();
+         document.addEventListener("visibilitychange", uZ), window.addEventListener("blur", qZ), pZ.e.start(), (0, wa.h)();
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5056-L5059` → after: `L5073-L5076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5073-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5073-L5076) · [Before (L5056-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5056-L5059)

```diff
-     var Im = Ui(12600),
-       Sm = Ui(13343);
-     const Pm = new Set(pe.h),
-       Dm = ii => `${Sm.g}${(0,Pi.l)()}/${ii}`,
+     var Kp = QZ(12814),
+       vp = QZ(13483);
+     const qp = new Set(wa.g),
+       zp = ZZ => `${vp.m}${(0,CZ.j)()}/${ZZ}`,
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5061-L5063` → after: `L5078-L5080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5078-L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5078-L5080) · [Before (L5061-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5061-L5063)

```diff
-         if (!(0, Sm.f)(ii)) return null;
-         const [ui, Ui] = ii.slice(Sm.g.length).split("/");
-         return (0, Im.f)(ui) && Pm.has(Ui) ? (0, pe.e)(ui, Ui) : null
+         if (!(0, vp.i)(ZZ)) return null;
+         const [fZ, QZ] = ZZ.slice(vp.m.length).split("/");
+         return (0, Kp.f)(fZ) && qp.has(QZ) ? (0, wa.f)(fZ, QZ) : null
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5065` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5082) · [Before (L5065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5065)

```diff
-     var Xm = Ui(13352);
+     var op = QZ(13485);
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5069` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5086) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5069)

```diff
-         } = (0, Ri.H)(), ui = (0, Di.x)(), {
+         } = (0, sZ.J)(), fZ = (0, KZ.r)(), {
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5072` → after: `L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5089) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5072)

```diff
-         } = (0, Gi.j)(["gameState", "isUiHidden"]), {
+         } = (0, rZ.p)(["gameState", "isUiHidden"]), {
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5075-L5076` → after: `L5092-L5093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5092-L5093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5092-L5093) · [Before (L5075-L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5075-L5076)

```diff
-         } = (0, Pi.r)(), [li, Ii] = (0, ri.useState)(Xm.e);
-         return (0, mR.h)(sR.q, Ii), ui && !ei && "inGame" === Ui && li ? (0, ni.jsxs)("div", {
+         } = (0, CZ.p)(), [yZ, NZ] = (0, SZ.useState)(op.b);
+         return (0, ps.i)(ns.r, NZ), fZ && !aZ && "inGame" === QZ && yZ ? (0, MZ.jsxs)("div", {
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5079` → after: `L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5096) · [Before (L5079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5079)

```diff
-             glyph: (0, vi.j)("toggle" === mi ? "sneak" : "sneakToggle")
+             glyph: (0, gZ.h)("toggle" === pZ ? "sneak" : "sneakToggle")
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5095` → after: `L5112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5112) · [Before (L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5095)

```diff
-           const Ui = (0, gi.i)(ui, "y"),
+           const QZ = (0, WZ.e)(fZ, "y"),
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5129` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5146) · [Before (L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5129)

```diff
-               Wi.style.transform = `translate3d(${Math.round(mi)}px, ${Math.round(li)}px, 0)`, Wi.style.visibility = "visible"
+               GZ.style.transform = `translate3d(${Math.round(pZ)}px, ${Math.round(yZ)}px, 0)`, GZ.style.visibility = "visible"
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5146-L5151` → after: `L5163-L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5163-L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5163-L5168) · [Before (L5146-L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5146-L5151)

```diff
-     var dm = Ui(1845),
-       sm = Ui(13355),
-       Om = Ui(1939),
-       tm = Ui(4578),
-       Tm = Ui(13363),
-       qm = Ui(13367);
+     var bp = QZ(1829),
+       Ap = QZ(13491),
+       Wp = QZ(1909),
+       Sp = QZ(4618),
+       Lp = QZ(13498),
+       ep = QZ(13502);
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5173` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5190) · [Before (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5173)

```diff
-         } = (0, Ri.H)(), ui = (0, Di.x)(), Ui = (0, sm.b)(), ei = (0, gR.o)("_tasks"), Wi = (0, gR.o)("_availableLeaderboards");
+         } = (0, sZ.J)(), fZ = (0, KZ.r)(), QZ = (0, Ap.c)(), aZ = (0, Ls.i)("_tasks"), GZ = (0, Ls.i)("_availableLeaderboards");
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5194` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5211) · [Before (L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5194)

```diff
-             } = hm[ui], Ri = "leave" === ui ? Om.N : Om.e;
+             } = Mp[fZ], sZ = "leave" === fZ ? Wp.M : Wp.d;
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5201` → after: `L5218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5218) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5201)

```diff
-                       return Ii.h.dS(qm.m), void UU.h.openPage(iU.r.SHOP);
+                       return NZ.l.jI(ep.m), void QQ.f.openPage(ZQ.s.SHOP);
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5203` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5220) · [Before (L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5203)

```diff
-                       return void UU.h.toggleDialog("retentionFeatures");
+                       return void QQ.f.toggleDialog("retentionFeatures");
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5205` → after: `L5222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5222) · [Before (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5205)

```diff
-                       return void(0, tm.f)();
+                       return void(0, Sp.e)();
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5207` → after: `L5224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5224) · [Before (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5207)

```diff
-                       (0, Tm.b)()
+                       (0, Lp.e)()
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5213` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5230) · [Before (L5213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5213)

```diff
-                 children: [(0, ni.jsx)(dm.e, {
+                 children: [(0, MZ.jsx)(bp.d, {
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5223-L5224` → after: `L5240-L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5240-L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5240-L5241) · [Before (L5223-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5223-L5224)

```diff
-     var rm = Ui(2591);
-     const km = Zi.G,
+     var dp = QZ(2611);
+     const Ep = vZ.A,
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5229` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5246) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5229)

```diff
-         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(Zi.bb).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
+         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(vZ.U).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5254` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5271) · [Before (L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5254)

```diff
-           continues: (0, Di.j)(ii)
+           continues: (0, KZ.e)(ZZ)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5267-L5268` → after: `L5284-L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5284-L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5284-L5285) · [Before (L5267-L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5267-L5268)

```diff
-         const Ri = (0, Zi.x)(ii.values, this.previousHeld),
-           Wi = null === Ui ? -1 : (0, Zi.u)(Ui),
+         const sZ = (0, vZ.t)(ZZ.values, this.previousHeld),
+           GZ = null === QZ ? -1 : (0, vZ.n)(QZ),
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5289` → after: `L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5306) · [Before (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5289)

```diff
-     const Hm = new Set([...rm.k, ...rm.G]),
+     const Pp = new Set([...dp.j, ...dp.C]),
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5293` → after: `L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5310) · [Before (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5293)

```diff
-       })(ii, rm.x, Hm),
+       })(ZZ, dp.s, Pp),
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5301-L5302` → after: `L5318-L5319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5318-L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5318-L5319) · [Before (L5301-L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5301-L5302)

```diff
-             } = ei.onKeyDown(ii, !(0, Di.E)(ii) || (0, ae.f)() || (0, uU.q)(), Em(ii.code));
-             Ui && (ii.stopImmediatePropagation(), nm(ii) && ii.preventDefault()), Ri && ((0, Di.w)("keyboardMouse"), ui())
+             } = aZ.onKeyDown(ZZ, !(0, KZ.v)(ZZ) || (0, Oa.i)() || (0, fQ.o)(), Up(ZZ.code));
+             QZ && (ZZ.stopImmediatePropagation(), ip(ZZ) && ZZ.preventDefault()), sZ && ((0, KZ.p)("keyboardMouse"), fZ())
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5312` → after: `L5329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5329) · [Before (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5312)

```diff
-             const Ri = Si.e.getActiveConsumerName(),
+             const sZ = IZ.c.getActiveConsumerName(),
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5314` → after: `L5331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5331) · [Before (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5314)

```diff
-               mi = Wi ? (0, vi.j)("menuBack") : null,
+               pZ = GZ ? (0, gZ.h)("menuBack") : null,
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5320` → after: `L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5337) · [Before (L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5320)

```diff
-               } = ei.onPadFrame(ii, li, mi, (0, Di.n)(ii));
+               } = aZ.onPadFrame(ZZ, yZ, pZ, (0, KZ.i)(ZZ));
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5322-L5323` → after: `L5339-L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5339-L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5339-L5340) · [Before (L5322-L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5322-L5323)

```diff
-               const ii = (0, Pi.i)().swapSticks ? "right" : "left";
-               Si.e.consumeAllHeld(ei.consumeLeavesMoveStick() ? ii : null)
+               const ZZ = (0, CZ.g)().swapSticks ? "right" : "left";
+               IZ.c.consumeAllHeld(aZ.consumeLeavesMoveStick() ? ZZ : null)
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5327` → after: `L5344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5344) · [Before (L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5327)

```diff
-           Ii = (0, ae.j)(`pressToContinue:${ii}`, (() => ei.blocksGameplay()));
+           NZ = (0, Oa.l)(`pressToContinue:${ZZ}`, (() => aZ.blocksGameplay()));
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5337-L5340` → after: `L5354-L5357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5354-L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5354-L5357) · [Before (L5337-L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5337-L5340)

```diff
-     var Nm = Ui(10690),
-       ym = Ui(6728),
-       Km = Ui(5583),
-       cm = Ui(12605);
+     var Vp = QZ(10927),
+       Dp = QZ(6848),
+       Yp = QZ(5697),
+       Op = QZ(12818);
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5360` → after: `L5377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5377) · [Before (L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5360)

```diff
-         } = (0, Ri.H)();
+         } = (0, sZ.J)();
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5374` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5391) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5374)

```diff
-             }), (0, ni.jsx)(Km.e, {
+             }), (0, MZ.jsx)(Yp.c, {
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5394-L5395` → after: `L5411-L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5411-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5411-L5412) · [Before (L5394-L5395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5394-L5395)

```diff
-         const Wi = (0, Pi.r)();
-         return (0, ni.jsx)(Nm.h, {
+         const GZ = (0, CZ.p)();
+         return (0, MZ.jsx)(Vp.g, {
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5404-L5405` → after: `L5421-L5422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5421-L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5421-L5422) · [Before (L5404-L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5404-L5405)

```diff
-             (0, Pi.p)({
-               [ui]: (0, cm.z)(ii, ei)
+             (0, CZ.n)({
+               [fZ]: (0, Op.u)(ZZ, aZ)
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5410-L5412` → after: `L5427-L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5427-L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5427-L5435) · [Before (L5410-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5410-L5412)

```diff
-     var am = Ui(13374),
-       Am = Ui(13383);
-     const Mm = ii => ii instanceof DOMException && ("SecurityError" === ii.name || "NotAllowedError" === ii.name),
+     var mp = QZ(13510),
+       lp = QZ(13519);
+     const xp = {
+         waiting: "controller:settingsGyroPhoneWaiting",
+         noSensor: "controller:settingsGyroPhoneNoSensor",
+         on: "controller:settingsGyroPhoneOn",
+         denied: "controller:settingsGyroPhoneDenied"
+       },
+       wp = ZZ => ZZ instanceof DOMException && ("SecurityError" === ZZ.name || "NotAllowedError" === ZZ.name),
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5418` → after: `L5441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5441) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5418)

```diff
-         (0, am.b)().allowPhoneMotion().catch((ui => {
+         (0, mp.e)().allowPhoneMotion().catch((fZ => {
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5434` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5451) · [Before (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5434)

```diff
-         } = (0, Ri.H)(), [ei, Wi] = (0, ri.useState)(null), mi = `${ui.controllers.join(",")}|${ui.phoneMotion}`;
+         } = (0, sZ.J)(), [aZ, GZ] = (0, SZ.useState)(null), pZ = `${fZ.controllers.join(",")}|${fZ.phoneMotion}`;
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5439` → after: `L5456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5456) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5439)

```diff
-           (0, am.b)().connectController().then((ii => {
+           (0, mp.e)().connectController().then((ZZ => {
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5456` → after: `L5473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5473) · [Before (L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5456)

```diff
-               }), (0, ni.jsx)(Om.e, {
+               }), (0, MZ.jsx)(Wp.d, {
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5470` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5487) · [Before (L5470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5470)

```diff
-             }), (0, ni.jsx)(Om.e, {
+             }), (0, MZ.jsx)(Wp.d, {
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5480` → after: `L5497-L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5497-L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5497-L5498) · [Before (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5480)

```diff
-         const Gi = wm[ui.phoneMotion];
+         const rZ = "denied" === (NZ = fZ.phoneMotion) && (0, gp.isMobileApp)() ? "controller:settingsGyroPhoneDeniedApp" : xp[NZ];
+         var NZ;
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5489` → after: `L5507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5507) · [Before (L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5489)

```diff
-         } = (0, Ri.H)(), ui = (0, Pi.r)(), Ui = (0, am.c)(), ei = (0, Di.A)(), Wi = !Ui.hidSupported && Ui.phoneSupported && !Ui.padConnected, mi = (Ui.hidSupported || Ui.phoneSupported) && !Wi, li = (0, vi.j)("pause");
+         } = (0, sZ.J)(), fZ = (0, CZ.p)(), QZ = (0, mp.h)(), aZ = (0, KZ.u)(), GZ = !QZ.hidSupported && QZ.phoneSupported && !QZ.padConnected, pZ = (QZ.hidSupported || QZ.phoneSupported) && !GZ, yZ = (0, gZ.h)("pause");
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5499` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5517) · [Before (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5499)

```diff
-           }), mi && (0, ni.jsx)(Nm.d, {
+           }), pZ && (0, MZ.jsx)(Vp.b, {
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5504` → after: `L5522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5522) · [Before (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5504)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5509` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5527) · [Before (L5509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5509)

```diff
-               const Ri = (0, am.b)(),
+               const sZ = (0, mp.e)(),
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5525-L5526` → after: `L5543-L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5543-L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5543-L5544) · [Before (L5525-L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5525-L5526)

```diff
-               range: cm.N,
-               format: cm.G
+               range: Op.J,
+               format: Op.D
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5529` → after: `L5547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5547) · [Before (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5529)

```diff
-               hint: "aiming" === ui.gyroActivation && (0, ni.jsx)(ym.d, {
+               hint: "aiming" === fZ.gyroActivation && (0, MZ.jsx)(Dp.b, {
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5531` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5549) · [Before (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5531)

```diff
-                   button: ym.f
+                   button: Dp.e
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5533` → after: `L5551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5551) · [Before (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5533)

```diff
-                 glyph: (0, vi.j)("use")
+                 glyph: (0, gZ.h)("use")
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5535` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5553) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5535)

```diff
-               options: cm.M,
+               options: Op.G,
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5538` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5556) · [Before (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5538)

```diff
-                 (0, Pi.p)({
+                 (0, CZ.n)({
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5545` → after: `L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5563) · [Before (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5545)

```diff
-               options: cm.s.filter((ii => ii !== li || ii === ui.gyroButton)).map((ii => ({
+               options: Op.p.filter((ZZ => ZZ !== yZ || ZZ === fZ.gyroButton)).map((ZZ => ({
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5551` → after: `L5569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5569) · [Before (L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5551)

```diff
-                 (0, Pi.p)({
+                 (0, CZ.n)({
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5559` → after: `L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5577) · [Before (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5559)

```diff
-     var Lm = Ui(2209);
+     var Qy = QZ(2158);
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5563` → after: `L5581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5581) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5563)

```diff
-       } = (0, Ri.H)(), ui = (0, Pi.r)(), Ui = (0, Di.A)();
+       } = (0, sZ.J)(), fZ = (0, CZ.p)(), QZ = (0, KZ.u)();
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5567` → after: `L5585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5585) · [Before (L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5567)

```diff
-         }), (0, ni.jsx)(Nm.d, {
+         }), (0, MZ.jsx)(Vp.b, {
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5569` → after: `L5587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5587) · [Before (L5569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5569)

```diff
-           checked: (0, vi.K)(ui.swapConfirmBack, Ui),
+           checked: (0, gZ.C)(fZ.swapConfirmBack, QZ),
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5571-L5573` → after: `L5589-L5591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5589-L5591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5589-L5591) · [Before (L5571-L5573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5571-L5573)

```diff
-             (0, Pi.p)({
-               swapConfirmBack: ii === (0, vi.K)(null, Ui) ? null : ii
-             }), Lm.h.showMessage({
+             (0, CZ.n)({
+               swapConfirmBack: ZZ === (0, gZ.C)(null, QZ) ? null : ZZ
+             }), Qy.k.showMessage({
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5581` → after: `L5599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5599) · [Before (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5581)

```diff
-           options: cm.o,
+           options: Op.n,
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5584` → after: `L5602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5602) · [Before (L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5584)

```diff
-             (0, Pi.p)({
+             (0, CZ.n)({
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5594` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5612) · [Before (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5594)

```diff
-             (0, Pi.p)({
+             (0, CZ.n)({
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5601` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5619) · [Before (L5601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5601)

```diff
-           options: cm.C,
+           options: Op.A,
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5604` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5622) · [Before (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5604)

```diff
-             (0, Pi.p)({
+             (0, CZ.n)({
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5611` → after: `L5629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5629) · [Before (L5611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5611)

```diff
-           options: cm.m,
+           options: Op.l,
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5614` → after: `L5632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5632) · [Before (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5614)

```diff
-             (0, Pi.p)({
+             (0, CZ.n)({
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5618` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5636) · [Before (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5618)

```diff
-         }), (0, ni.jsx)(Nm.d, {
+         }), (0, MZ.jsx)(Vp.b, {
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5622` → after: `L5640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5640) · [Before (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5622)

```diff
-             (0, Pi.p)({
+             (0, CZ.n)({
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5630` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5648) · [Before (L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5630)

```diff
-     var il = Ui(13386);
+     var sy = QZ(13524);
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5650` → after: `L5668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5668) · [Before (L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5650)

```diff
-       }(Si.e),
+       }(IZ.c),
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5685-L5686` → after: `L5703-L5704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5703-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5703-L5704) · [Before (L5685-L5686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5685-L5686)

```diff
-         } = (0, Ri.H)();
-         if ("fixed" === ui.kind) return (0, ni.jsx)(XW.e, {
+         } = (0, sZ.J)();
+         if ("fixed" === fZ.kind) return (0, MZ.jsx)(hG.d, {
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5702` → after: `L5720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5720) · [Before (L5702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5702)

```diff
-                     glyph: "move" === ui.stick ? (0, vi.y)() : (0, vi.u)()
+                     glyph: "move" === fZ.stick ? (0, gZ.u)() : (0, gZ.s)()
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5711-L5712` → after: `L5729-L5730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5729-L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5729-L5730) · [Before (L5711-L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5711-L5712)

```diff
-         } = ui, Si = (0, vi.j)(Ii), Pi = (0, vi.n)(Ii), Di = Si !== Pi && (0, vi.e)(Ii, Pi);
-         return (0, ni.jsxs)(XW.e, {
+         } = fZ, IZ = (0, gZ.h)(NZ), CZ = (0, gZ.l)(NZ), KZ = IZ !== CZ && (0, gZ.b)(NZ, CZ);
+         return (0, MZ.jsxs)(hG.d, {
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5743` → after: `L5761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5761) · [Before (L5743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5743)

```diff
-                   children: (0, ni.jsx)(dm.e, {
+                   children: (0, MZ.jsx)(bp.d, {
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5767-L5769` → after: `L5785-L5787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5785-L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5785-L5787) · [Before (L5767-L5769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5767-L5769)

```diff
-                 children: (0, ni.jsx)(ym.d, {
-                   text: Gi((0, vi.e)(Ii, (0, vi.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
-                     button: ym.f
+                 children: (0, MZ.jsx)(Dp.b, {
+                   text: rZ((0, gZ.b)(NZ, (0, gZ.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
+                     button: Dp.e
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5771` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5789) · [Before (L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5771)

```diff
-                   glyph: (0, vi.j)("menuBack")
+                   glyph: (0, gZ.h)("menuBack")
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5777` → after: `L5795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5795) · [Before (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5777)

```diff
-             children: (0, ni.jsx)(ym.d, {
+             children: (0, MZ.jsx)(Dp.b, {
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5780` → after: `L5798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5798) · [Before (L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5780)

```diff
-                 button: ym.f
+                 button: Dp.e
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5782` → after: `L5800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5800) · [Before (L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5782)

```diff
-               glyph: (0, vi.j)(ii)
+               glyph: (0, gZ.h)(ZZ)
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5787` → after: `L5805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5805) · [Before (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5787)

```diff
-               animationDuration: `${cm.v}ms`
+               animationDuration: `${Op.t}ms`
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5799-L5800` → after: `L5817-L5818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5817-L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5817-L5818) · [Before (L5799-L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5799-L5800)

```diff
-         } = (0, Ri.H)(), ei = (0, Pi.r)();
-         (0, Di.A)();
+         } = (0, sZ.J)(), aZ = (0, CZ.p)();
+         (0, KZ.u)();
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5804-L5806` → after: `L5822-L5824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5822-L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5822-L5824) · [Before (L5804-L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5804-L5806)

```diff
-             const Ui = (0, Pi.i)().bindings;
-             (0, vi.F)(ii, ui);
-             const ei = (0, vi.A)(Ui, ii);
+             const QZ = (0, CZ.g)().bindings;
+             (0, gZ.z)(ZZ, fZ);
+             const aZ = (0, gZ.w)(QZ, ZZ);
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5814-L5815` → after: `L5832-L5833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5832-L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5832-L5833) · [Before (L5814-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5814-L5815)

```diff
-               const Ri = (0, vi.j)("menuBack"),
-                 Wi = new cm.c(Ri, (0, vi.j)("menuConfirm"), (ii => (0, vi.e)(Ui, ii)));
+               const sZ = (0, gZ.h)("menuBack"),
+                 GZ = new Op.d(sZ, (0, gZ.h)("menuConfirm"), (ZZ => (0, gZ.b)(QZ, ZZ)));
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5822` → after: `L5840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5840) · [Before (L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5822)

```diff
-                       isDown: ii => (0, Zi.O)(ei.frame.values, ii)
+                       isDown: ZZ => (0, vZ.J)(aZ.frame.values, ZZ)
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5824` → after: `L5842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5842) · [Before (L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5824)

```diff
-                   null === (li = ii.current) || void 0 === li || li.style.setProperty("width", 100 * Wi.getBindHoldProgress(Gi) + "%"), Ii && ("bind" === Ii.kind ? (Si.e.consumeButton(Ii.button), ui(Ui, Ii.button)) : Si.e.consumeButton(Ri), mi())
+                   null === (yZ = ZZ.current) || void 0 === yZ || yZ.style.setProperty("width", 100 * GZ.getBindHoldProgress(rZ) + "%"), NZ && ("bind" === NZ.kind ? (IZ.c.consumeButton(NZ.button), fZ(QZ, NZ.button)) : IZ.c.consumeButton(sZ), pZ())
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5829` → after: `L5847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5847) · [Before (L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5829)

```diff
-                 timeoutMs: cm.v
+                 timeoutMs: Op.t
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5841` → after: `L5859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5859) · [Before (L5841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5841)

```diff
-           }), cm.nb);
+           }), Op.lb);
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5855` → after: `L5873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5873) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5855)

```diff
-           }), (0, ni.jsx)(Om.N, {
+           }), (0, MZ.jsx)(Wp.M, {
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5859` → after: `L5877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5877) · [Before (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5859)

```diff
-               Qi(null), li(null), (0, vi.G)()
+               qZ(null), yZ(null), (0, gZ.A)()
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5862` → after: `L5880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5880) · [Before (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5862)

```diff
-           }), ui, cm.ib.map(((ii, ui) => (0, ni.jsx)(il.c, {
+           }), fZ, Op.cb.map(((ZZ, fZ) => (0, MZ.jsx)(sy.e, {
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5884` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5902) · [Before (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5884)

```diff
-         } = (0, Ri.H)();
+         } = (0, sZ.J)();
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5929` → after: `L5947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5947) · [Before (L5929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5929)

```diff
-         } = (0, Ri.H)(), ui = (() => {
+         } = (0, sZ.J)(), fZ = (() => {
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5931` → after: `L5949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5949) · [Before (L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5931)

```diff
-           return (0, mR.h)(mi.b, (() => {
+           return (0, ps.i)(pZ.c, (() => {
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5934` → after: `L5952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5952) · [Before (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5934)

```diff
-         })(), Ui = Gl((0, Pi.r)()), ei = (0, ri.useRef)(null), Wi = (0, ri.useRef)(null), li = (0, ri.useRef)([]), Gi = (0, ri.useRef)(null), Ii = (0, ri.useRef)(null), [Di, Xi] = (ii => {
+         })(), QZ = Cy((0, CZ.p)()), aZ = (0, SZ.useRef)(null), GZ = (0, SZ.useRef)(null), yZ = (0, SZ.useRef)([]), rZ = (0, SZ.useRef)(null), NZ = (0, SZ.useRef)(null), [KZ, uZ] = (ZZ => {
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5936-L5937` → after: `L5954-L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5954-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5954-L5955) · [Before (L5936-L5937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5936-L5937)

```diff
-             const ui = (0, vi.j)("menuBack"),
-               ei = new cm.f;
+             const fZ = (0, gZ.h)("menuBack"),
+               aZ = new Op.g;
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5945` → after: `L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5963) · [Before (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5945)

```diff
-                 null === (Wi = ii.current) || void 0 === Wi || Wi.style.setProperty("width", 100 * mi + "%"), mi >= 1 && (Si.e.consumeButton(ui), Ri())
+                 null === (GZ = ZZ.current) || void 0 === GZ || GZ.style.setProperty("width", 100 * pZ + "%"), pZ >= 1 && (IZ.c.consumeButton(fZ), sZ())
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5956-L5957` → after: `L5974-L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5974-L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5974-L5975) · [Before (L5956-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5956-L5957)

```diff
-             for (const Ui of Zi.fb) {
-               const ui = (0, Zi.u)(Ui),
+             for (const QZ of vZ.V) {
+               const fZ = (0, vZ.n)(QZ),
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5961` → after: `L5979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5979) · [Before (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5961)

```diff
-               ei.classList.toggle("Pressed", Ri >= Zi.G), (0, Zi.Q)(ui) && ei.style.setProperty("--trigger-fill", `${Math.round(100*Ri)}%`)
+               aZ.classList.toggle("Pressed", sZ >= vZ.A), (0, vZ.K)(fZ) && aZ.style.setProperty("--trigger-fill", `${Math.round(100*sZ)}%`)
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5963-L5964` → after: `L5981-L5982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5981-L5982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5981-L5982) · [Before (L5963-L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5963-L5964)

```diff
-             const ui = Gl((0, Pi.i)());
-             ll(Gi.current, ii.leftStick, ui.left.deadzone, ii.values[(0, Zi.u)("LS")] >= Zi.G), ll(Ii.current, ii.rightStick, ui.right.deadzone, ii.values[(0, Zi.u)("RS")] >= Zi.G)
+             const fZ = Cy((0, CZ.g)());
+             Iy(rZ.current, ZZ.leftStick, fZ.left.deadzone, ZZ.values[(0, vZ.n)("LS")] >= vZ.A), Iy(NZ.current, ZZ.rightStick, fZ.right.deadzone, ZZ.values[(0, vZ.n)("RS")] >= vZ.A)
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5966` → after: `L5984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5984) · [Before (L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5966)

```diff
-           return ui || ii((0, Zi.D)()), mi.e.onFrame(ii)
+           return fZ || ZZ((0, vZ.w)()), pZ.e.onFrame(ZZ)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5975` → after: `L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L5993) · [Before (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5975)

```diff
-         const Qi = cm.bb.find((ii => ii.value === (null === ui || void 0 === ui ? void 0 : ui.family)));
+         const qZ = Op.Y.find((ZZ => ZZ.value === (null === fZ || void 0 === fZ ? void 0 : fZ.family)));
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5995` → after: `L6013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6013) · [Before (L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L5995)

```diff
-             }), (ui || Di) && (0, ni.jsx)(Om.e, {
+             }), (fZ || KZ) && (0, MZ.jsx)(Wp.d, {
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6007` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6025) · [Before (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6007)

```diff
-             children: [(0, ni.jsx)(ym.d, {
+             children: [(0, MZ.jsx)(Dp.b, {
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6009` → after: `L6027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6027) · [Before (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6009)

```diff
-                 button: ym.f
+                 button: Dp.e
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6011` → after: `L6029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6029) · [Before (L6011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6011)

```diff
-               glyph: (0, vi.j)("menuBack")
+               glyph: (0, gZ.h)("menuBack")
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6024-L6026` → after: `L6042-L6044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6042-L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6042-L6044) · [Before (L6024-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6024-L6026)

```diff
-               children: Zi.fb.map((ii => {
-                 const Ui = (0, Zi.u)(ii);
-                 return (0, ni.jsx)(XW.e, {
+               children: vZ.V.map((ZZ => {
+                 const QZ = (0, vZ.n)(ZZ);
+                 return (0, MZ.jsx)(hG.d, {
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6031` → after: `L6049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6049) · [Before (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6031)

```diff
-                   className: (0, Zi.Q)(Ui) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
+                   className: (0, vZ.K)(QZ) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6049` → after: `L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6067) · [Before (L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6049)

```diff
-         } = (0, Ri.H)(), ui = (0, Pi.r)(), [Ui, ei] = (0, ri.useState)(!1);
+         } = (0, sZ.J)(), fZ = (0, CZ.p)(), [QZ, aZ] = (0, SZ.useState)(!1);
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6054` → after: `L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6072) · [Before (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6054)

```diff
-           }), cm.nb);
+           }), Op.lb);
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6065-L6066` → after: `L6083-L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6083-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6083-L6084) · [Before (L6065-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6065-L6066)

```diff
-             range: cm.jb,
-             format: cm.J
+             range: Op.fb,
+             format: Op.F
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6070-L6071` → after: `L6088-L6089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6088-L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6088-L6089) · [Before (L6070-L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6070-L6071)

```diff
-             range: cm.jb,
-             format: cm.J
+             range: Op.fb,
+             format: Op.F
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6075-L6076` → after: `L6093-L6094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6093-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6093-L6094) · [Before (L6075-L6076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6075-L6076)

```diff
-             range: cm.k,
-             format: cm.J
+             range: Op.i,
+             format: Op.F
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6080` → after: `L6098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6098) · [Before (L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6080)

```diff
-             options: cm.Z,
+             options: Op.T,
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6083` → after: `L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6101) · [Before (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6083)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6087` → after: `L6105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6105) · [Before (L6087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6087)

```diff
-           }), (0, ni.jsx)(Nm.d, {
+           }), (0, MZ.jsx)(Vp.b, {
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6091` → after: `L6109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6109) · [Before (L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6091)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6095` → after: `L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6113) · [Before (L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6095)

```diff
-           }), (0, ni.jsx)(Nm.d, {
+           }), (0, MZ.jsx)(Vp.b, {
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6099` → after: `L6117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6117) · [Before (L6099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6099)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6106-L6107` → after: `L6124-L6125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6124-L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6124-L6125) · [Before (L6106-L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6106-L6107)

```diff
-             range: cm.B,
-             format: cm.F
+             range: Op.y,
+             format: Op.C
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6113-L6115` → after: `L6131-L6133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6131-L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6131-L6133) · [Before (L6113-L6115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6113-L6115)

```diff
-             range: cm.B,
-             format: cm.F
-           }), (0, ni.jsx)(Nm.d, {
+             range: Op.y,
+             format: Op.C
+           }), (0, MZ.jsx)(Vp.b, {
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6119` → after: `L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6137) · [Before (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6119)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6126` → after: `L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6144) · [Before (L6126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6126)

```diff
-             options: cm.kb,
+             options: Op.hb,
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6129` → after: `L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6147) · [Before (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6129)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6137` → after: `L6155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6155) · [Before (L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6137)

```diff
-             options: cm.bb,
+             options: Op.Y,
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6140` → after: `L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6158) · [Before (L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6140)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6144` → after: `L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6162) · [Before (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6144)

```diff
-           }), (0, ni.jsx)(Nm.d, {
+           }), (0, MZ.jsx)(Vp.b, {
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6148` → after: `L6166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6166) · [Before (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6148)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6152` → after: `L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6170) · [Before (L6152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6152)

```diff
-           }), (0, ni.jsx)(Nm.d, {
+           }), (0, MZ.jsx)(Vp.b, {
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6156` → after: `L6174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6174) · [Before (L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6156)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6163-L6165` → after: `L6181-L6183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6181-L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6181-L6183) · [Before (L6163-L6165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6163-L6165)

```diff
-             range: cm.A,
-             format: cm.J
-           }), (0, ni.jsx)(Nm.d, {
+             range: Op.w,
+             format: Op.F
+           }), (0, MZ.jsx)(Vp.b, {
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6169` → after: `L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6187) · [Before (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6169)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6173` → after: `L6191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6191) · [Before (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6173)

```diff
-           }), (0, ni.jsx)(Nm.d, {
+           }), (0, MZ.jsx)(Vp.b, {
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6177` → after: `L6195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6195) · [Before (L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6177)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6183-L6185` → after: `L6201-L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6201-L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6201-L6203) · [Before (L6183-L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6183-L6185)

```diff
-               children: [vi.g.map((Ui => (0, ni.jsx)(Nm.d, {
-                 label: ii(cm.T[Ui]),
-                 checked: (0, vi.E)(Ui, ui),
+               children: [gZ.d.map((QZ => (0, MZ.jsx)(Vp.b, {
+                 label: ZZ(Op.P[QZ]),
+                 checked: (0, gZ.y)(QZ, fZ),
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6187` → after: `L6205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6205) · [Before (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6187)

```diff
-                   ei(!(0, vi.M)(Ui, ii))
+                   aZ(!(0, gZ.G)(QZ, ZZ))
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6203` → after: `L6221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6221) · [Before (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6203)

```diff
-             options: cm.ab,
+             options: Op.V,
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6206` → after: `L6224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6224) · [Before (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6206)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6213` → after: `L6231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6231) · [Before (L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6213)

```diff
-             options: cm.R,
+             options: Op.N,
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6216` → after: `L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6234) · [Before (L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6216)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6223` → after: `L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6241) · [Before (L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6223)

```diff
-             options: cm.eb,
+             options: Op.ab,
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6226` → after: `L6244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6244) · [Before (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6226)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6233` → after: `L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6251) · [Before (L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6233)

```diff
-             options: cm.V,
+             options: Op.R,
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6236` → after: `L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6254) · [Before (L6236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6236)

```diff
-               (0, Pi.p)({
+               (0, CZ.n)({
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6246` → after: `L6264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6264) · [Before (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6246)

```diff
-     for (const Xl of (0, Wi.j)()) Xl.connected ? mi.e.handleConnectionEvent(Xl) : mi.e.handleDisconnectionEvent(Xl);
+     for (const oy of (0, GZ.r)()) oy.connected ? pZ.e.handleConnectionEvent(oy) : pZ.e.handleDisconnectionEvent(oy);
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6257` → after: `L6275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6275) · [Before (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6257)

```diff
-   12571: (ii, ui, Ui) => {
+   12777: (ZZ, fZ, QZ) => {
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6262-L6263` → after: `L6280-L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6280-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6280-L6281) · [Before (L6262-L6263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6262-L6263)

```diff
-     var ei = Ui(1896),
-       Ri = Ui(1893);
+     var aZ = QZ(1876),
+       sZ = QZ(1872);
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6271` → after: `L6289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6289) · [Before (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6271)

```diff
-         const Ui = (0, ei.d)(ii);
+         const QZ = (0, aZ.b)(ZZ);
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6274-L6275` → after: `L6292-L6293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6292-L6293) · [Before (L6274-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6274-L6275)

```diff
-         if ((0, Ri.e)(ii)) return "nintendo";
-         const Gi = `${ii} ${null!==ui&&void 0!==ui?ui:""}`.toLowerCase();
+         if ((0, sZ.b)(ZZ)) return "nintendo";
+         const rZ = `${ZZ} ${null!==fZ&&void 0!==fZ?fZ:""}`.toLowerCase();
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6280` → after: `L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6298) · [Before (L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6280)

```diff
-         return (null === (ui = (0, ei.d)(ii)) || void 0 === ui ? void 0 : ui.vendor) === mi
+         return (null === (fZ = (0, aZ.b)(ZZ)) || void 0 === fZ ? void 0 : fZ.vendor) === pZ
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6283` → after: `L6301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6301) · [Before (L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6283)

```diff
-   12619: (ii, ui, Ui) => {
+   12829: (ZZ, fZ, QZ) => {
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6285-L6286` → after: `L6303-L6304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6303-L6304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6303-L6304) · [Before (L6285-L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6285-L6286)

```diff
-       e: () => Ii,
-       f: () => li
+       c: () => NZ,
+       g: () => yZ
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6288` → after: `L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6306) · [Before (L6288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6288)

```diff
-     var ei = Ui(12562);
+     var aZ = QZ(12772);
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6296` → after: `L6314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6314) · [Before (L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6296)

```diff
-         this.consumers = new Map, this.activeName = null, this.held = new Array(ei.bb).fill(!1), this.previousHeld = new Array(ei.bb).fill(!1), this.consumedButtons = new Array(ei.bb).fill(!1), this.suppressedReleases = new Array(ei.bb).fill(!1), this.wakeOwned = new Array(ei.bb) … [truncated]
+         this.consumers = new Map, this.activeName = null, this.held = new Array(aZ.U).fill(!1), this.previousHeld = new Array(aZ.U).fill(!1), this.consumedButtons = new Array(aZ.U).fill(!1), this.suppressedReleases = new Array(aZ.U).fill(!1), this.wakeOwned = new Array(aZ.U).fill … [truncated]
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6299` → after: `L6317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6317) · [Before (L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6299)

```diff
-         return this.consumers.has(ii.name) && console.warn(`Controller consumer "${ii.name}" registered twice; the newer one replaces it.`), this.consumers.set(ii.name, ii), () => {
+         return this.consumers.has(ZZ.name) && console.warn(`Controller consumer "${ZZ.name}" registered twice; the newer one replaces it.`), this.consumers.set(ZZ.name, ZZ), () => {
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6308` → after: `L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6326) · [Before (L6308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6308)

```diff
-         return this.held[(0, ei.u)(ii)]
+         return this.held[(0, aZ.n)(ZZ)]
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6317` → after: `L6335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6335) · [Before (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6317)

```diff
-         this.deactivateCurrent(), this.activeName = null, this.held = new Array(ei.bb).fill(!1), this.previousHeld = new Array(ei.bb).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickCo … [truncated]
+         this.deactivateCurrent(), this.activeName = null, this.held = new Array(aZ.U).fill(!1), this.previousHeld = new Array(aZ.U).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickCons … [truncated]
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6321-L6322` → after: `L6339-L6340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6339-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6339-L6340) · [Before (L6321-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6321-L6322)

```diff
-         this.lastFrame = ii, this.previousHeld = this.held, this.held = (0, ei.x)(ii.values, this.previousHeld);
-         for (let Wi = 0; Wi < ei.bb; Wi++) this.suppressedReleases[Wi] = !this.held[Wi] && this.consumedButtons[Wi], this.held[Wi] || (this.consumedButtons[Wi] = !1), this.wakeOwned[Wi] && (this.held[Wi] ? (this.consumedButtons[Wi] = !0, this.wakeOwned[Wi] = !1) : ii.values[Wi] < … [truncated]
+         this.lastFrame = ZZ, this.previousHeld = this.held, this.held = (0, aZ.t)(ZZ.values, this.previousHeld);
+         for (let GZ = 0; GZ < aZ.U; GZ++) this.suppressedReleases[GZ] = !this.held[GZ] && this.consumedButtons[GZ], this.held[GZ] || (this.consumedButtons[GZ] = !1), this.wakeOwned[GZ] && (this.held[GZ] ? (this.consumedButtons[GZ] = !0, this.wakeOwned[GZ] = !1) : ZZ.values[GZ] <  … [truncated]
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6332` → after: `L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6350) · [Before (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6332)

```diff
-             Ui = null !== (mi = null === Ri || void 0 === Ri || null === (li = Ri.peek) || void 0 === li ? void 0 : li.call(Ri)) && void 0 !== mi ? mi : null,
+             QZ = null !== (pZ = null === sZ || void 0 === sZ || null === (yZ = sZ.peek) || void 0 === yZ ? void 0 : yZ.call(sZ)) && void 0 !== pZ ? pZ : null,
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6334` → after: `L6352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6352) · [Before (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6334)

```diff
-             Gi = Ui && (Ui.over === ii || Wi) ? Ui : null,
+             rZ = QZ && (QZ.over === ZZ || GZ) ? QZ : null,
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6336-L6337` → after: `L6354-L6355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6354-L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6354-L6355) · [Before (L6336-L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6336-L6337)

```diff
-           this.deactivateCurrent(null !== Gi, null !== Di), this.activeName = null !== (vi = null === Ri || void 0 === Ri ? void 0 : Ri.name) && void 0 !== vi ? vi : null, null === ii || this.handOffPending || this.consumeAllHeld();
-           const Zi = null === (Si = null !== Gi && void 0 !== Gi ? Gi : Di) || void 0 === Si ? void 0 : Si.stick;
+           this.deactivateCurrent(null !== rZ, null !== KZ), this.activeName = null !== (gZ = null === sZ || void 0 === sZ ? void 0 : sZ.name) && void 0 !== gZ ? gZ : null, null === ZZ || this.handOffPending || this.consumeAllHeld();
+           const vZ = null === (IZ = null !== rZ && void 0 !== rZ ? rZ : KZ) || void 0 === IZ ? void 0 : IZ.stick;
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6343` → after: `L6361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6361) · [Before (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6343)

```diff
-           for (let Ri = 0; Ri < ei.bb; Ri++) this.previousHeld[Ri] && !this.held[Ri] && (this.suppressedReleases[Ri] = !0)
+           for (let sZ = 0; sZ < aZ.U; sZ++) this.previousHeld[sZ] && !this.held[sZ] && (this.suppressedReleases[sZ] = !0)
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6349` → after: `L6367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6367) · [Before (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6349)

```diff
-         for (let Ri = 0; Ri < ei.bb; Ri++) {
+         for (let sZ = 0; sZ < aZ.U; sZ++) {
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6351-L6352` → after: `L6369-L6370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6369-L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6369-L6370) · [Before (L6351-L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6351-L6352)

```diff
-           const Wi = ei.fb[Ri];
-           (null !== (ui = null === (Ui = ii.wakePressActs) || void 0 === Ui ? void 0 : Ui.call(ii, Wi)) && void 0 !== ui ? ui : mi.includes(Wi)) || (this.held[Ri] ? this.consumedButtons[Ri] = !0 : this.lastFrame.values[Ri] >= ei.V && (this.wakeOwned[Ri] = !0))
+           const GZ = aZ.V[sZ];
+           (null !== (fZ = null === (QZ = ZZ.wakePressActs) || void 0 === QZ ? void 0 : QZ.call(ZZ, GZ)) && void 0 !== fZ ? fZ : pZ.includes(GZ)) || (this.held[sZ] ? this.consumedButtons[sZ] = !0 : this.lastFrame.values[sZ] >= aZ.N && (this.wakeOwned[sZ] = !0))
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6373` → after: `L6391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6391) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6373)

```diff
-         for (let Ri = 0; Ri < ei.bb; Ri++) this.held[Ri] && (this.consumedButtons[Ri] = !0);
+         for (let sZ = 0; sZ < aZ.U; sZ++) this.held[sZ] && (this.consumedButtons[sZ] = !0);
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6384` → after: `L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6402) · [Before (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6384)

```diff
-         const ui = (0, ei.u)(ii);
+         const fZ = (0, aZ.n)(ZZ);
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6390-L6391` → after: `L6408-L6409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6408-L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6408-L6409) · [Before (L6390-L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6390-L6391)

```diff
-           li = Ri ? new Array(ei.bb).fill(!0) : [...this.consumedButtons],
-           Gi = Ri ? li : [...this.suppressedReleases],
+           yZ = sZ ? new Array(aZ.U).fill(!0) : [...this.consumedButtons],
+           rZ = sZ ? yZ : [...this.suppressedReleases],
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6398` → after: `L6416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6416) · [Before (L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6398)

```diff
-             const ui = (0, ei.u)(ii);
+             const fZ = (0, aZ.n)(ZZ);
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6402` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6420) · [Before (L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6402)

```diff
-             const ui = (0, ei.u)(ii);
+             const fZ = (0, aZ.n)(ZZ);
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6406` → after: `L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6424) · [Before (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6406)

```diff
-             const ui = (0, ei.u)(ii);
+             const fZ = (0, aZ.n)(ZZ);
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6410` → after: `L6428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6428) · [Before (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6410)

```diff
-             const Ui = (0, ei.u)(ui);
+             const QZ = (0, aZ.n)(fZ);
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6426` → after: `L6444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6444) · [Before (L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6426)

```diff
-   12595: (ii, ui, Ui) => {
+   12812: (ZZ, fZ, QZ) => {
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6428-L6433` → after: `L6446-L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6446-L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6446-L6451) · [Before (L6428-L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6428-L6433)

```diff
-       b: () => Pi.f,
-       f: () => Pi.j,
-       i: () => ki,
-       l: () => ji,
-       p: () => ni,
-       r: () => Vi
+       c: () => CZ.e,
+       f: () => CZ.f,
+       g: () => LZ,
+       j: () => eZ,
+       n: () => MZ,
+       p: () => XZ
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6435-L6445` → after: `L6453-L6463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6453-L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6453-L6463) · [Before (L6435-L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6435-L6445)

```diff
-     var ei = Ui(80),
-       Ri = Ui(1073),
-       Wi = Ui(31),
-       mi = Ui(1928),
-       li = Ui(45),
-       Gi = Ui(12600),
-       Ii = Ui(12562),
-       vi = Ui(12591),
-       Si = Ui(12553),
-       Pi = Ui(2612),
-       Di = Ui(12605);
+     var aZ = QZ(74),
+       sZ = QZ(1082),
+       GZ = QZ(23),
+       pZ = QZ(1900),
+       yZ = QZ(34),
+       rZ = QZ(12814),
+       NZ = QZ(12772),
+       gZ = QZ(12804),
+       IZ = QZ(12766),
+       CZ = QZ(2631),
+       KZ = QZ(12818);
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6483-L6485` → after: `L6501-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6501-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6501-L6503) · [Before (L6483-L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6483-L6485)

```diff
-       Yi = ii => ui => "number" === typeof ui && Number.isFinite(ui) ? (0, Di.z)(ui, ii) : void 0,
-       di = ii => "boolean" === typeof ii ? ii : void 0,
-       si = ii => ui => (0, Ri.j)(ii, ui) ? ui : void 0,
+       hZ = ZZ => fZ => "number" === typeof fZ && Number.isFinite(fZ) ? (0, KZ.u)(fZ, ZZ) : void 0,
+       oZ = ZZ => "boolean" === typeof ZZ ? ZZ : void 0,
+       nZ = ZZ => fZ => (0, sZ.h)(ZZ, fZ) ? fZ : void 0,
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6487-L6489` → after: `L6505-L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6505-L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6505-L6507) · [Before (L6487-L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6487-L6489)

```diff
-         lookSensitivityX: Yi(Di.jb),
-         lookSensitivityY: Yi(Di.jb),
-         aimLookSensitivity: Yi(Di.k),
+         lookSensitivityX: hZ(KZ.fb),
+         lookSensitivityY: hZ(KZ.fb),
+         aimLookSensitivity: hZ(KZ.i),
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6492-L6494` → after: `L6510-L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6510-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6510-L6512) · [Before (L6492-L6494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6492-L6494)

```diff
-         lookCurve: si(Ii.R),
-         lookDeadzone: Yi(Di.B),
-         moveDeadzone: Yi(Di.B),
+         lookCurve: nZ(NZ.L),
+         lookDeadzone: hZ(KZ.y),
+         moveDeadzone: hZ(KZ.y),
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6503` → after: `L6521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6521) · [Before (L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6503)

```diff
-         cursorSpeed: Yi(Di.A),
+         cursorSpeed: hZ(KZ.w),
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6505` → after: `L6523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6523) · [Before (L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6505)

```diff
-         buttonRepeat: si(Ii.w),
+         buttonRepeat: nZ(NZ.r),
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6514` → after: `L6532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6532) · [Before (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6514)

```diff
-         gyroSensitivity: Yi(Di.N),
+         gyroSensitivity: hZ(KZ.J),
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6516` → after: `L6534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6534) · [Before (L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6516)

```diff
-         gyroButton: si(Ii.fb),
+         gyroButton: nZ(NZ.V),
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6541` → after: `L6559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6559) · [Before (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6541)

```diff
-         for (const [Ui, ei] of Object.entries(ii)) Object.prototype.hasOwnProperty.call(vi.i, Ui) && (0, Ri.j)(Ii.fb, ei) && (ui[Ui] = ei);
+         for (const [QZ, aZ] of Object.entries(ZZ)) Object.prototype.hasOwnProperty.call(gZ.j, QZ) && (0, sZ.h)(NZ.V, aZ) && (fZ[QZ] = aZ);
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L6547` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/controller.js#L6565) · [Before (L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/controller.js#L6547)

```diff
-         0 !== Object.keys(ui).length ? li.i.setItem(Xi, ui) : li.i.removeItem(Xi)
+         0 !== Object.keys(fZ).length ? yZ.j.setItem(uZ, fZ) : yZ.j.removeItem(uZ)
```
