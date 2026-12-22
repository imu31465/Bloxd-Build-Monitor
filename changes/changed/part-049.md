# Changed — Bundle Modifications Report (Part 049 / 088)

- **Updated at**: `2026-12-23T00:39 JST`
- **Part**: `49 / 88` (**430** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 048](part-048.md) · [Part 050 →](part-050.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/controller.js` (6mv4m.1f885a5a → n07lhx.7a0e17e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/controller.js` (851 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2)

#### 218. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2911` → after: `L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2742) · [Before (L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2911)

```diff
-         const XE = (0, CE.g)("menuConfirm");
+         const Gk = (0, Zk.h)("menuConfirm");
```

#### 219. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2913` → after: `L2744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2744) · [Before (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2913)

```diff
-         EE.wasPressed(XE) && (this.confirmPressedOn = null !== (uE = this.focused) && void 0 !== uE && uE.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (OE = null === (pE = this.focused) || void 0 === pE ? void 0 : pE.getAttribute("data-pad- … [truncated]
+         kk.wasPressed(Gk) && (this.confirmPressedOn = null !== (Qk = this.focused) && void 0 !== Qk && Qk.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (hk = null === (ck = this.focused) || void 0 === ck ? void 0 : ck.getAttribute("data-pad- … [truncated]
```

#### 220. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2940` → after: `L2771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2771) · [Before (L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2940)

```diff
-           return null !== (XE = this.getEnabledCandidates(EE).find((EE => (0, nE.F)(EE) === mE))) && void 0 !== XE ? XE : null
+           return null !== (Gk = this.getEnabledCandidates(kk).find((kk => (0, Vk.z)(kk) === mk))) && void 0 !== Gk ? Gk : null
```

#### 221. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2945-L2946` → after: `L2776-L2777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2776-L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2776-L2777) · [Before (L2945-L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2945-L2946)

```diff
-         if ((0, Su.d)(EE) || (0, nE.J)(EE)) return;
-         this.lastActivatedKey = null !== (mE = (0, nE.F)(EE)) && void 0 !== mE ? mE : this.lastActivatedKey, this.lastActivated = EE, this.lastActivatedAtMs = performance.now(), this.rememberFocus(EE);
+         if ((0, vQ.b)(kk) || (0, Vk.C)(kk)) return;
+         this.lastActivatedKey = null !== (mk = (0, Vk.z)(kk)) && void 0 !== mk ? mk : this.lastActivatedKey, this.lastActivated = kk, this.lastActivatedAtMs = performance.now(), this.rememberFocus(kk);
```

#### 222. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2950` → after: `L2781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2781) · [Before (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2950)

```diff
-             uE = new Set(XE.querySelectorAll(`[data-pad-initial-area], ${nu}`)),
+             Qk = new Set(Gk.querySelectorAll(`[data-pad-initial-area], ${VQ}`)),
```

#### 223. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2954` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2785) · [Before (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2954)

```diff
-             return (0, aE.r)(EE, XE) ? null : null !== (OE = this.pickDefault(XE, {
+             return (0, sk.s)(kk, Gk) ? null : null !== (hk = this.pickDefault(Gk, {
```

#### 224. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2956` → after: `L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2787) · [Before (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2956)

```diff
-             })) && void 0 !== OE ? OE : this.pickNewAreaStart(XE, uE)
+             })) && void 0 !== hk ? hk : this.pickNewAreaStart(Gk, Qk)
```

#### 225. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2958` → after: `L2789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2789) · [Before (L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2958)

```diff
-         }(0, nE.d)(EE), (0, nE.i)(EE)
+         }(0, Vk.e)(kk), (0, Vk.i)(kk)
```

#### 226. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2961-L2962` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2792-L2793) · [Before (L2961-L2962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2961-L2962)

```diff
-         const OE = WX(mE.layer.kind) ? (0, CE.g)("chat") : null;
-         for (const UE of ME.u) {
+         const hk = OG(mk.layer.kind) ? (0, Zk.h)("chat") : null;
+         for (const Hk of ek.z) {
```

#### 227. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2965` → after: `L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2796) · [Before (L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2965)

```diff
-         const pE = uE ? (0, ME.g)(EE.leftStick, (0, cE.i)().moveDeadzone) : {
+         const ck = Qk ? (0, ek.m)(kk.leftStick, (0, Mk.i)().moveDeadzone) : {
```

#### 228. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2969` → after: `L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2800) · [Before (L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2969)

```diff
-           lE = this.stickRepeat.update((0, ME._)(pE), XE);
+           xk = this.stickRepeat.update((0, ek.fb)(ck), Gk);
```

#### 229. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L2990` → after: `L2821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2821) · [Before (L2990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L2990)

```diff
-           DE = UE ? (0, Su.d)(lE) : null;
+           Jk = Hk ? (0, vQ.b)(xk) : null;
```

#### 230. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3083` → after: `L2914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2914) · [Before (L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3083)

```diff
-         (0, nE.d)(EE), this.focusWhenFound((() => "true" !== EE.dataset.padSelected ? null : this.tabStripNav.pickContentStart(mE, this.getEnabledCandidates(XE), XE)), 3e3), this.tabOpenWait = {
+         (0, Vk.e)(kk), this.focusWhenFound((() => "true" !== kk.dataset.padSelected ? null : this.tabStripNav.pickContentStart(mk, this.getEnabledCandidates(Gk), Gk)), 3e3), this.tabOpenWait = {
```

#### 231. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3101` → after: `L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2932) · [Before (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3101)

```diff
-         const XE = (0, ME.g)(EE.rightStick, .2);
+         const Gk = (0, ek.m)(kk.rightStick, .2);
```

#### 232. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3111` → after: `L2942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2942) · [Before (L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3111)

```diff
-           const lE = null !== (OE = QE(this.focused, pE, mE.root)) && void 0 !== OE ? OE : iE(mE.root, pE);
+           const xk = null !== (hk = Tk(this.focused, ck, mk.root)) && void 0 !== hk ? hk : Sk(mk.root, ck);
```

#### 233. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3119-L3121` → after: `L2950-L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L2950-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L2950-L2952) · [Before (L3119-L3121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3119-L3121)

```diff
-     var au = XE(12044);
-     var tu = XE(12553),
-       EO = XE(12558);
+     var sQ = Gk(12256);
+     var kh = Gk(12781),
+       mh = Gk(12790);
```

#### 234. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3192-L3193` → after: `L3023-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3023-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3023-L3024) · [Before (L3192-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3192-L3193)

```diff
-           return "function" === typeof(null === mE || void 0 === mE ? void 0 : mE.playEffect) ? mE : null
-         })(lE.d.getActiveGamepad()),
+           return "function" === typeof(null === mk || void 0 === mk ? void 0 : mk.playEffect) ? mk : null
+         })(xk.e.getActiveGamepad()),
```

#### 235. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3195` → after: `L3026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3026) · [Before (L3195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3195)

```diff
-         isPadInUse: LE.m
+         isPadInUse: nk.l
```

#### 236. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3200-L3204` → after: `L3031-L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3031-L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3031-L3035) · [Before (L3200-L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3200-L3204)

```diff
-     var pO = XE(12046),
-       lO = XE(5875),
-       UO = XE(799),
-       DO = XE(51),
-       qO = XE(1246);
+     var xh = Gk(12258),
+       Hh = Gk(5800),
+       Jh = Gk(780),
+       dh = Gk(39),
+       Zh = Gk(1164);
```

#### 237. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3214` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3045) · [Before (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3214)

```diff
-         return null === XE || this.deps.readReportedVisitId() === XE ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(XE), this.deps.AI(mE, this.deps.getInputType()), "reported") : "notReady"
+         return null === Gk || this.deps.readReportedVisitId() === Gk ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(Gk), this.deps.Ej(mk, this.deps.getInputType()), "reported") : "notReady"
```

#### 238. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3218-L3221` → after: `L3049-L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3049-L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3049-L3052) · [Before (L3218-L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3218-L3221)

```diff
-     var cO = XE(1850),
-       LO = XE(2391),
-       MO = XE(1979),
-       eO = XE(1580);
+     var nh = Gk(1757),
+       eh = Gk(2300),
+       Xh = Gk(1905),
+       Uh = Gk(1480);
```

#### 239. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3223` → after: `L3054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3054) · [Before (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3223)

```diff
-         translationKey: `controller:${EE}`
+         translationKey: `controller:${kk}`
```

#### 240. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3285-L3286` → after: `L3116-L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3116-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3116-L3117) · [Before (L3285-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3285-L3286)

```diff
-         const uE = null !== (XE = oO[EE][mE]) && void 0 !== XE ? XE : PO[mE];
-         return "string" === typeof uE ? uE : (0, OE.A)(eO.c.get().getCurrentLanguageCode(), uE.translationKey)
+         const Qk = null !== (Gk = ph[kk][mk]) && void 0 !== Gk ? Gk : lh[mk];
+         return "string" === typeof Qk ? Qk : (0, hk.y)(Uh.e.get().getCurrentLanguageCode(), Qk.translationKey)
```

#### 241. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3294-L3296` → after: `L3125-L3127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3125-L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3125-L3127) · [Before (L3294-L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3294-L3296)

```diff
-         const OE = (0, LE.D)(),
-           pE = null !== XE && void 0 !== XE ? XE : OE,
-           lE = (0, pO.c)(pE, mE);
+         const hk = (0, nk.C)(),
+           ck = null !== Gk && void 0 !== Gk ? Gk : hk,
+           xk = (0, xh.f)(ck, mk);
```

#### 242. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3302` → after: `L3133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3133) · [Before (L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3302)

```diff
-             "--pad-glyph-mask": `url(${lE})`,
+             "--pad-glyph-mask": `url(${xk})`,
```

#### 243. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3307` → after: `L3138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3138) · [Before (L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3307)

```diff
-     var yO = XE(2599);
+     var oh = Gk(2548);
```

#### 244. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3323` → after: `L3154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3154) · [Before (L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3323)

```diff
-           return (0, NE.jsx)(yO.c, {
+           return (0, bk.jsx)(oh.d, {
```

#### 245. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3326` → after: `L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3157) · [Before (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3326)

```diff
-             }, ` ${mE.description}`] : [{
+             }, ` ${mk.description}`] : [{
```

#### 246. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3331` → after: `L3162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3162) · [Before (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3331)

```diff
-           return (0, NE.jsx)(yO.c, {
+           return (0, bk.jsx)(oh.d, {
```

#### 247. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3336` → after: `L3167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3167) · [Before (L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3336)

```diff
-     var HO = XE(12562);
+     var Ph = Gk(12798);
```

#### 248. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3344` → after: `L3175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3175) · [Before (L3344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3344)

```diff
-           "--pad-drop-stack-hold": `${mE.holdMs}ms`
+           "--pad-drop-stack-hold": `${mk.holdMs}ms`
```

#### 249. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3351-L3354` → after: `L3182-L3185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3182-L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3182-L3185) · [Before (L3351-L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3351-L3354)

```diff
-     var jO = XE(12583),
-       zO = XE(12592),
-       QO = XE(12597),
-       SO = XE(12580);
+     var ih = Gk(12816),
+       Ih = Gk(12822),
+       Th = Gk(12831),
+       vh = Gk(12812);
```

#### 250. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3358` → after: `L3189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3189) · [Before (L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3358)

```diff
-         } = (0, DE.m)(["gameState"]), mE = (0, LE.A)(), [uE, OE] = (0, gE.useState)(!1), [pE, lE] = (0, gE.useState)(!1);
+         } = (0, Jk.o)(["gameState"]), mk = (0, nk.z)(), [Qk, hk] = (0, Yk.useState)(!1), [ck, xk] = (0, Yk.useState)(!1);
```

#### 251. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3365` → after: `L3196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3196) · [Before (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3365)

```diff
-           return Promise.all([XE.e(100), XE.e(119), XE.e(337), XE.e(338), XE.e(109), XE.e(304), XE.e(322)]).then((() => XE(43520))).then((EE => EE.startWasmPadGameplay)).then((XE => {
+           return Promise.all([Gk.e(100), Gk.e(119), Gk.e(343), Gk.e(344), Gk.e(109), Gk.e(311), Gk.e(327)]).then((() => Gk(43965))).then((kk => kk.startWasmPadGameplay)).then((Gk => {
```

#### 252. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3391` → after: `L3222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3222) · [Before (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3391)

```diff
-         } = (0, OE.F)(), mE = (0, LE.A)(), {
+         } = (0, hk.F)(), mk = (0, nk.z)(), {
```

#### 253. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3394` → after: `L3225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3225) · [Before (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3394)

```diff
-         } = (0, DE.m)(["gameState", "isUiHidden"]), {
+         } = (0, Jk.o)(["gameState", "isUiHidden"]), {
```

#### 254. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3396-L3397` → after: `L3227-L3228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3227-L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3227-L3228) · [Before (L3396-L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3396-L3397)

```diff
-         } = (0, cE.p)(), lE = (0, HO.h)(), UE = (0, HO.j)(), [qE, IE] = (0, gE.useState)(QO.c);
-         return (0, MO.c)(SO.r, IE), !mE || pE || uE || "inGame" !== XE || !lE && !qE ? null : (0, NE.jsxs)("div", {
+         } = (0, Mk.r)(), xk = (0, Ph.g)(), Hk = (0, Ph.i)(), [dk, jk] = (0, Yk.useState)(Th.e);
+         return (0, Xh.h)(vh.n, jk), !mk || ck || Qk || "inGame" !== Gk || !xk && !dk ? null : (0, bk.jsxs)("div", {
```

#### 255. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3402` → after: `L3233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3233) · [Before (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3402)

```diff
-               glyph: (0, CE.g)("actionButton")
+               glyph: (0, Zk.h)("actionButton")
```

#### 256. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3412` → after: `L3243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3243) · [Before (L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3412)

```diff
-               glyph: (0, CE.g)("pickBlock")
+               glyph: (0, Zk.h)("pickBlock")
```

#### 257. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3422` → after: `L3253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3253) · [Before (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3422)

```diff
-         } = (0, OE.F)(), mE = (0, LE.A)(), {
+         } = (0, hk.F)(), mk = (0, nk.z)(), {
```

#### 258. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3425-L3426` → after: `L3256-L3257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3256-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3256-L3257) · [Before (L3425-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3425-L3426)

```diff
-         } = (0, DE.m)(["gameState", "isUiHidden"]), [pE, lE] = (0, gE.useState)(jO.b);
-         return (0, MO.c)(SO.n, lE), mE && !uE && "inGame" === XE && pE ? (0, NE.jsxs)("div", {
+         } = (0, Jk.o)(["gameState", "isUiHidden"]), [ck, xk] = (0, Yk.useState)(ih.c);
+         return (0, Xh.h)(vh.k, xk), mk && !Qk && "inGame" === Gk && ck ? (0, bk.jsxs)("div", {
```

#### 259. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3438` → after: `L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3269) · [Before (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3438)

```diff
-         } = (0, OE.F)(), mE = (0, LE.A)(), {
+         } = (0, hk.F)(), mk = (0, nk.z)(), {
```

#### 260. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3441` → after: `L3272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3272) · [Before (L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3441)

```diff
-         } = (0, DE.m)(["gameState", "isUiHidden"]), {
+         } = (0, Jk.o)(["gameState", "isUiHidden"]), {
```

#### 261. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3443-L3444` → after: `L3274-L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3274-L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3274-L3275) · [Before (L3443-L3444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3443-L3444)

```diff
-         } = (0, cE.p)(), [lE, UE] = (0, gE.useState)(zO.e);
-         return (0, MO.c)(SO.j, UE), mE && !uE && "inGame" === XE && lE ? (0, NE.jsxs)("div", {
+         } = (0, Mk.r)(), [xk, Hk] = (0, Yk.useState)(Ih.c);
+         return (0, Xh.h)(vh.j, Hk), mk && !Qk && "inGame" === Gk && xk ? (0, bk.jsxs)("div", {
```

#### 262. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3447` → after: `L3278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3278) · [Before (L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3447)

```diff
-             glyph: (0, CE.g)("attack")
+             glyph: (0, Zk.h)("attack")
```

#### 263. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3453-L3456` → after: `L3284-L3287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3284-L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3284-L3287) · [Before (L3453-L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3453-L3456)

```diff
-     var fO = XE(12604),
-       KO = XE(4247),
-       gO = XE(12028);
-     const WO = EE => EE && !(0, fO.e)(cX.d.get("shopInfo")),
+     var wh = Gk(12837),
+       Eh = Gk(4249),
+       Yh = Gk(12240);
+     const Oh = kk => kk && !(0, wh.b)(nG.c.get("shopInfo")),
```

#### 264. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3458-L3459` → after: `L3289-L3290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3289-L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3289-L3290) · [Before (L3458-L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3458-L3459)

```diff
-         const EE = "inGame" === (0, DE.m)(["gameState"]).gameState;
-         return (0, KO.h)("shopInfo", (() => {
+         const kk = "inGame" === (0, Jk.o)(["gameState"]).gameState;
+         return (0, Eh.k)("shopInfo", (() => {
```

#### 265. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3470-L3472` → after: `L3301-L3303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3301-L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3301-L3303) · [Before (L3470-L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3470-L3472)

```diff
-         } = (0, cE.p)();
-         (0, LE.D)();
-         const XE = (0, xm.j)();
+         } = (0, Mk.r)();
+         (0, nk.C)();
+         const Gk = (0, bm.n)();
```

#### 266. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3474` → after: `L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3305) · [Before (L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3474)

```diff
-           const EE = IE.e.register({
+           const kk = jk.d.register({
```

#### 267. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3485-L3486` → after: `L3316-L3317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3316-L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3316-L3317) · [Before (L3485-L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3485-L3486)

```diff
-           const XE = (0, dE.l)((() => {
-               "inventory" !== IE.e.getActiveConsumerName() && pX.forgetSurface()
+           const Gk = (0, rk.m)((() => {
+               "inventory" !== jk.d.getActiveConsumerName() && xG.forgetSurface()
```

#### 268. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3490` → after: `L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3321) · [Before (L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3490)

```diff
-               (0, LE.m)() && (0, kE.g)(mE) && mE.closest(ym) && (0, dE.i)() && (0, dE.q)(mE)
+               (0, nk.l)() && (0, yk.k)(mk) && mk.closest(om) && (0, rk.k)() && (0, rk.r)(mk)
```

#### 269. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3516` → after: `L3347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3347) · [Before (L3516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3516)

```diff
-                   glyph: (0, CE.g)(EE)
+                   glyph: (0, Zk.h)(kk)
```

#### 270. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3518` → after: `L3349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3349) · [Before (L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3518)

```diff
-                   children: EE(`controller:${OE}`)
+                   children: kk(`controller:${hk}`)
```

#### 271. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3603` → after: `L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3434) · [Before (L3603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3603)

```diff
-         const XE = ((EE, mE) => [...kO[EE], mE ? nO : vO])(EE, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
+         const Gk = ((kk, mk) => [...yh[kk], mk ? Vh : Wh])(kk, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
```

#### 272. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3646` → after: `L3477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3477) · [Before (L3646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3646)

```diff
-         return 1 === uE.length ? uE : EE
+         return 1 === Qk.length ? Qk : kk
```

#### 273. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3648-L3649` → after: `L3479-L3480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3479-L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3479-L3480) · [Before (L3648-L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3648-L3649)

```diff
-     var Up = XE(12463),
-       Dp = XE(12621);
+     var Hc = Gk(12696),
+       Jc = Gk(12844);
```

#### 274. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3665` → after: `L3496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3496) · [Before (L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3665)

```diff
-       Cp = ["PD", "nameTag"],
+       Zc = ["jj", "nameTag"],
```

#### 275. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3668` → after: `L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3499) · [Before (L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3668)

```diff
-         return dO(EE.page, "chat" === EE.kind ? Dp.g.length : 0, mE)
+         return rh(kk.page, "chat" === kk.kind ? Jc.f.length : 0, mk)
```

#### 276. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3681` → after: `L3512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3512) · [Before (L3681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3681)

```diff
-         (0, fX.i)(EE) ? (0, fX.c)().close(): (du.noteChosenStop(EE), EE.blur())
+         (0, wG.j)(kk) ? (0, wG.c)().close(): (rQ.noteChosenStop(kk), kk.blur())
```

#### 277. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3704` → after: `L3535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3535) · [Before (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3704)

```diff
-             (0, kE.c)(mE.target);
+             (0, yk.d)(mk.target);
```

#### 278. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3707` → after: `L3538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3538) · [Before (L3707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3707)

```diff
-             (0, kE.f)(mE.target, " ");
+             (0, yk.h)(mk.target, " ");
```

#### 279. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3710` → after: `L3541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3541) · [Before (L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3710)

```diff
-             (0, kE.f)(mE.target, "\n");
+             (0, yk.h)(mk.target, "\n");
```

#### 280. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3713` → after: `L3544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3544) · [Before (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3713)

```diff
-             (0, kE.i)(mE.target, -1);
+             (0, yk.n)(mk.target, -1);
```

#### 281. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3716` → after: `L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3547) · [Before (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3716)

```diff
-             (0, kE.i)(mE.target, 1);
+             (0, yk.n)(mk.target, 1);
```

#### 282. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3746` → after: `L3577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3577) · [Before (L3746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3746)

```diff
-             (0, fX.i)(mE.target) && (0, fX.c)().selectNextChannel()
+             (0, wG.j)(mk.target) && (0, wG.c)().selectNextChannel()
```

#### 283. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3754` → after: `L3585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3585) · [Before (L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3754)

```diff
-         this.host.hide(), (0, fX.i)(XE) ? (0, fX.c)().submit() : (du.noteChosenStop(XE), null === (EE = (mE = (0, fX.e)(XE)).submit) || void 0 === EE || EE.call(mE), document.activeElement === XE && XE.blur())
+         this.host.hide(), (0, wG.j)(Gk) ? (0, wG.c)().submit() : (rQ.noteChosenStop(Gk), null === (kk = (mk = (0, wG.g)(Gk)).submit) || void 0 === kk || kk.call(mk), document.activeElement === Gk && Gk.blur())
```

#### 284. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3768` → after: `L3599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3599) · [Before (L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3768)

```diff
-         (0, kE.f)(mE, lp(EE, XE, uE)), this.host.setState({
+         (0, yk.h)(mk, xc(kk, Gk, Qk)), this.host.setState({
```

#### 285. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3778-L3779` → after: `L3609-L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3609-L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3609-L3610) · [Before (L3778-L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3778-L3779)

```diff
-           XE && (mE.setSelectionRange(0, mE.value.length), (0, kE.f)(mE, XE))
-         } else Dp.j.claim(performance.now()) && (this.host.hide(), (0, fX.c)().sendLine(this.phraseTexts[EE]))
+           Gk && (mk.setSelectionRange(0, mk.value.length), (0, yk.h)(mk, Gk))
+         } else Jc.i.claim(performance.now()) && (this.host.hide(), (0, wG.c)().sendLine(this.phraseTexts[kk]))
```

#### 286. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3782` → after: `L3613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3613) · [Before (L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3782)

```diff
-     var ep = XE(12491);
+     var Xc = Gk(12724);
```

#### 287. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3793` → after: `L3624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3624) · [Before (L3793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3793)

```diff
-         this.host = EE, this.editor = mE, this.lastDirection = null, this.navRepeat = new ME.d((0, eE.d)(Ap)), this.commandRepeats = new Map(FO.filter((EE => {
+         this.host = kk, this.editor = mk, this.lastDirection = null, this.navRepeat = new ek.c((0, Xk.c)(Uc)), this.commandRepeats = new Map(th.filter((kk => {
```

#### 288. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3802` → after: `L3633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3633) · [Before (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3802)

```diff
-           return [mE, (0, eE.d)(Pp)]
+           return [mk, (0, Xk.c)(gc)]
```

#### 289. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3816` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3647) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3816)

```diff
-           const XE = (0, CE.g)(pE),
+           const Gk = (0, Zk.h)(ck),
```

#### 290. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3820` → after: `L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3651) · [Before (L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3820)

```diff
-         if (EE.wasPressed((0, CE.g)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
+         if (kk.wasPressed((0, Zk.h)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
```

#### 291. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3828-L3830` → after: `L3659-L3661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3659-L3661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3659-L3661) · [Before (L3828-L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3828-L3830)

```diff
-         if (EE.wasPressed((0, CE.g)("keyboardClose"))) return void Lp(mE);
-         const uE = (0, CE.g)("keyboardType");
-         if (EE.wasPressed(uE)) return IE.e.consumeButton(uE), void this.host.open(mE);
+         if (kk.wasPressed((0, Zk.h)("keyboardClose"))) return void nc(mk);
+         const Qk = (0, Zk.h)("keyboardType");
+         if (kk.wasPressed(Qk)) return jk.d.consumeButton(Qk), void this.host.open(mk);
```

#### 292. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3833` → after: `L3664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3664) · [Before (L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3833)

```diff
-         if (this.lastDirection = OE, !pE || (0, fX.i)(mE)) return;
+         if (this.lastDirection = hk, !ck || (0, wG.j)(mk)) return;
```

#### 293. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3835` → after: `L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3666) · [Before (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3835)

```diff
-         Lp(mE), lE && IE.e.handOffHeldInput()
+         nc(mk), xk && jk.d.handOffHeldInput()
```

#### 294. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3871` → after: `L3702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3702) · [Before (L3871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3871)

```diff
-         for (const mE of ME.u)
+         for (const mk of ek.z)
```

#### 295. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3873` → after: `L3704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3704) · [Before (L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3873)

```diff
-         return (0, ME._)((0, ME.g)(EE.leftStick, (0, cE.i)().moveDeadzone))
+         return (0, ek.fb)((0, ek.m)(kk.leftStick, (0, Mk.i)().moveDeadzone))
```

#### 296. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3889` → after: `L3720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3720) · [Before (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3889)

```diff
-         mE && qE.n.DI(ep.e, EE.visible)
+         mk && dk.l.Ij(Xc.d, kk.visible)
```

#### 297. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3897` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3728) · [Before (L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3897)

```diff
-         const EE = IE.e.register({
+         const kk = jk.d.register({
```

#### 298. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3899` → after: `L3730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3730) · [Before (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3899)

```diff
-             isActive: () => this.state.visible || (0, kE.g)(document.activeElement),
+             isActive: () => this.state.visible || (0, yk.k)(document.activeElement),
```

#### 299. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3906` → after: `L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3737) · [Before (L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3906)

```diff
-             wakePressActs: EE => Jp.includes(EE) || !this.state.visible && EE === (0, CE.g)("keyboardType")
+             wakePressActs: kk => pc.includes(kk) || !this.state.visible && kk === (0, Zk.h)("keyboardType")
```

#### 300. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3910` → after: `L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3741) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3910)

```diff
-             (0, kE.g)(mE) && (mE === this.pendingChatInput || (0, LE.m)() ? this.open(mE) : this.state.visible && mE !== this.state.target && (this.ownedField = null, this.hide()))
+             (0, yk.k)(mk) && (mk === this.pendingChatInput || (0, nk.l)() ? this.open(mk) : this.state.visible && mk !== this.state.target && (this.ownedField = null, this.hide()))
```

#### 301. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3918` → after: `L3749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3749) · [Before (L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3918)

```diff
-             EE.isTrusted && this.state.visible && (EE => !EE.repeat && !Tp.has(EE.key) && !(0, Up.c)(EE.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(EE.key))(EE) && this.hide()
+             kk.isTrusted && this.state.visible && (kk => !kk.repeat && !qc.has(kk.key) && !(0, Hc.b)(kk.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(kk.key))(kk) && this.hide()
```

#### 302. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3927` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3758) · [Before (L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3927)

```diff
-         const pE = qE.n.subscribe(SO.b, (() => {
+         const ck = dk.l.subscribe(vh.c, (() => {
```

#### 303. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3930` → after: `L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3761) · [Before (L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3930)

```diff
-           lE = qE.n.subscribe(ep.h, (EE => {
+           xk = dk.l.subscribe(Xc.h, (kk => {
```

#### 304. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3934` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3765) · [Before (L3934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3934)

```diff
-           EE(), document.removeEventListener("focusin", mE, !0), document.removeEventListener("focusout", XE, !0), window.removeEventListener("keydown", uE, !0), window.removeEventListener("resize", OE), qE.n.unsubscribe(pE), qE.n.unsubscribe(lE), this.clearPendingChat(), this.hi … [truncated]
+           kk(), document.removeEventListener("focusin", mk, !0), document.removeEventListener("focusout", Gk, !0), window.removeEventListener("keydown", Qk, !0), window.removeEventListener("resize", hk), dk.l.unsubscribe(ck), dk.l.unsubscribe(xk), this.clearPendingChat(), this.hi … [truncated]
```

#### 305. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3944` → after: `L3775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3775) · [Before (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3944)

```diff
-         (0, kE.g)(EE) ? (document.activeElement !== EE && EE.focus(), document.activeElement === EE && this.open(EE)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", EE)
+         (0, yk.k)(kk) ? (document.activeElement !== kk && kk.focus(), document.activeElement === kk && this.open(kk)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", kk)
```

#### 306. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3949` → after: `L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3780) · [Before (L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3949)

```diff
-         this.restoreInputMode(), (0, kE.j)(EE), this.savedInputMode = EE.getAttribute("inputmode"), EE.setAttribute("inputmode", "none");
+         this.restoreInputMode(), (0, yk.r)(kk), this.savedInputMode = kk.getAttribute("inputmode"), kk.setAttribute("inputmode", "none");
```

#### 307. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3954-L3955` → after: `L3785-L3786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3785-L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3785-L3786) · [Before (L3954-L3955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3954-L3955)

```diff
-           kind: (0, fX.i)(EE) ? "chat" : null !== (mE = (0, fX.e)(EE).kind) && void 0 !== mE ? mE : null,
-           accentsFirst: (uE = eO.c.get().getCurrentLanguageCode(), rO.has(uE)),
+           kind: (0, wG.j)(kk) ? "chat" : null !== (mk = (0, wG.g)(kk).kind) && void 0 !== mk ? mk : null,
+           accentsFirst: (Qk = Uh.e.get().getCurrentLanguageCode(), Fh.has(Qk)),
```

#### 308. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3982` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3813) · [Before (L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3982)

```diff
-         this.state.visible ? this.padInput.onVisibleFrame(EE) : (0, kE.g)(mE) && this.padInput.onHiddenFrame(EE, mE)
+         this.state.visible ? this.padInput.onVisibleFrame(kk) : (0, yk.k)(mk) && this.padInput.onHiddenFrame(kk, mk)
```

#### 309. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L3998-L4000` → after: `L3829-L3831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3829-L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3829-L3831) · [Before (L3998-L4000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L3998-L4000)

```diff
-     var bp = XE(12630),
-       Hp = XE(5582),
-       hp = XE(1607);
+     var oc = Gk(12848),
+       Rc = Gk(5647),
+       Pc = Gk(1500);
```

#### 310. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4018` → after: `L3849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3849) · [Before (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4018)

```diff
-         PD: "controller:keyboardTargetBookTitle"
+         jj: "controller:keyboardTargetBookTitle"
```

#### 311. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4055-L4056` → after: `L3886-L3887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3886-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3886-L3887) · [Before (L4055-L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4055-L4056)

```diff
-         })(), uE = (0, LE.A)(), pE = (0, gE.useRef)(null);
-         (0, cE.p)(), (0, LE.D)(), (0, gE.useEffect)((() => {
+         })(), Qk = (0, nk.z)(), ck = (0, Yk.useRef)(null);
+         (0, Mk.r)(), (0, nk.C)(), (0, Yk.useEffect)((() => {
```

#### 312. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4063` → after: `L3894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3894) · [Before (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4063)

```diff
-         const lE = (0, bp.q)(),
+         const xk = (0, oc.p)(),
```

#### 313. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4066-L4067` → after: `L3897-L3898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3897-L3898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3897-L3898) · [Before (L4066-L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4066-L4067)

```diff
-         const DE = null !== (EE = null === UE || void 0 === UE ? void 0 : UE.value) && void 0 !== EE ? EE : "",
-           qE = (0, Dp.c)(DE, DE.startsWith("/") ? (0, Hp.e)() : [], Dp.g.length),
+         const Jk = null !== (kk = null === Hk || void 0 === Hk ? void 0 : Hk.value) && void 0 !== kk ? kk : "",
+           dk = (0, Jc.e)(Jk, Jk.startsWith("/") ? (0, Rc.g)() : [], Jc.f.length),
```

#### 314. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4069` → after: `L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3900) · [Before (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4069)

```diff
-           ME = IE ? Dp.g.map(((EE, mE) => {
+           ek = jk ? Jc.f.map(((kk, mk) => {
```

#### 315. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4071` → after: `L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3902) · [Before (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4071)

```diff
-             return null !== (XE = qE[mE]) && void 0 !== XE ? XE : ""
+             return null !== (Gk = dk[mk]) && void 0 !== Gk ? Gk : ""
```

#### 316. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4113` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3944) · [Before (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4113)

```diff
-         return (0, NE.jsxs)(hp.e, {
+         return (0, bk.jsxs)(Pc.c, {
```

#### 317. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4116` → after: `L3947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3947) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4116)

```diff
-           className: xE()(fX.p, "top" === XE.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
+           className: Kk()(wG.n, "top" === Gk.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
```

#### 318. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4121` → after: `L3952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3952) · [Before (L4121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4121)

```diff
-             "--pad-keyboard-height": `${XE.maxHeightPx}px`
+             "--pad-keyboard-height": `${Gk.maxHeightPx}px`
```

#### 319. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4142` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R3973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L3973) · [Before (L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4142)

```diff
-                   children: (0, NE.jsxs)(hp.e, {
+                   children: (0, bk.jsxs)(Pc.c, {
```

#### 320. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4170` → after: `L4001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4001) · [Before (L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4170)

```diff
-                       glyph: (0, CE.g)(lE)
+                       glyph: (0, Zk.h)(xk)
```

#### 321. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4197-L4198` → after: `L4028-L4029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4028-L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4028-L4029) · [Before (L4197-L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4197-L4198)

```diff
-         } = (0, kE.k)(mE), qE = "password" === mE.type ? "\u2022".repeat(lE.length) : lE;
-         return (0, NE.jsxs)(hp.e, {
+         } = (0, yk.s)(mk), dk = "password" === mk.type ? "\u2022".repeat(xk.length) : xk;
+         return (0, bk.jsxs)(Pc.c, {
```

#### 322. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4226-L4227` → after: `L4057-L4058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4057-L4058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4057-L4058) · [Before (L4226-L4227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4226-L4227)

```diff
-     var fp = XE(1912),
-       Kp = XE(6464);
+     var ac = Gk(1830),
+       wc = Gk(6413);
```

#### 323. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4230` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4061) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4230)

```diff
-         return mE.map(CE.g)
+         return mk.map(Zk.h)
```

#### 324. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4244` → after: `L4075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4075) · [Before (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4244)

```diff
-         for (const XE of EE)(0, aE.p)(XE) && mE.push(XE.getBoundingClientRect());
+         for (const Gk of kk)(0, sk.o)(Gk) && mk.push(Gk.getBoundingClientRect());
```

#### 325. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4255` → after: `L4086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4086) · [Before (L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4255)

```diff
-         if (((0, Kp.i)(null === mE || void 0 === mE ? void 0 : mE.layer.kind, (0, Kp.m)()) || uE) && XE.push(...wp(document.querySelectorAll(xp.join(",")))), 0 === XE.length) return null;
+         if (((0, wc.i)(null === mk || void 0 === mk ? void 0 : mk.layer.kind, (0, wc.j)()) || Qk) && Gk.push(...tc(document.querySelectorAll(Oc.join(",")))), 0 === Gk.length) return null;
```

#### 326. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4259` → after: `L4090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4090) · [Before (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4259)

```diff
-         } = EE.getBoundingClientRect(), lE = window.innerHeight - 8, UE = (0, Kp.p)(lE, {
+         } = kk.getBoundingClientRect(), xk = window.innerHeight - 8, Hk = (0, wc.r)(xk, {
```

#### 327. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4267` → after: `L4098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4098) · [Before (L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4267)

```diff
-           XE = EE ? `${Math.round(window.innerHeight-EE.getBoundingClientRect().top)}px` : "";
+           Gk = kk ? `${Math.round(window.innerHeight-kk.getBoundingClientRect().top)}px` : "";
```

#### 328. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4275-L4276` → after: `L4106-L4107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4106-L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4106-L4107) · [Before (L4275-L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4275-L4276)

```diff
-         } = (0, cE.p)(), XE = (0, LE.A)(), [uE, pE] = (0, gE.useState)(!1), [lE, qE] = (0, gE.useState)([]), [eE, AE] = (0, gE.useState)(null), PE = (0, gE.useRef)(null), oE = (0, gE.useRef)(null);
-         (0, MO.c)(ep.e, (EE => {
+         } = (0, Mk.r)(), Gk = (0, nk.z)(), [Qk, ck] = (0, Yk.useState)(!1), [xk, dk] = (0, Yk.useState)([]), [Xk, Uk] = (0, Yk.useState)(null), gk = (0, Yk.useRef)(null), lk = (0, Yk.useRef)(null);
+         (0, Xh.h)(Xc.d, (kk => {
```

#### 329. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4278` → after: `L4109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4109) · [Before (L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4278)

```diff
-         })), (0, MO.c)(Kp.n, (() => {
+         })), (0, Xh.h)(wc.n, (() => {
```

#### 330. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4289` → after: `L4120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4120) · [Before (L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4289)

```diff
-                 const mE = IE.e.getActiveConsumerName(),
+                 const mk = jk.d.getActiveConsumerName(),
```

#### 331. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4292-L4293` → after: `L4123-L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4123-L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4123-L4124) · [Before (L4292-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4292-L4293)

```diff
-                   const EE = (0, CE.g)(XE),
-                     mE = "emoteWheel" === XE && "wheel" === (0, cE.i)().emoteButton || !(0, ME.D)(IE.e.getLastFrame().values, EE) ? {
+                   const kk = (0, Zk.h)(Gk),
+                     mk = "emoteWheel" === Gk && "wheel" === (0, Mk.i)().emoteButton || !(0, ek.G)(jk.d.getLastFrame().values, kk) ? {
```

#### 332. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4301` → after: `L4132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4132) · [Before (L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4301)

```diff
-                     glyphs: [(0, CE.t)(EE)],
+                     glyphs: [(0, Zk.w)(kk)],
```

#### 333. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4309` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4140) · [Before (L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4309)

```diff
-                 if (!uE || "focus" !== mE && "cursor" !== mE) return (0, Kp.e)(CE.g);
+                 if (!Qk || "focus" !== mk && "cursor" !== mk) return (0, wc.e)(Zk.h);
```

#### 334. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4315` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4146) · [Before (L4315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4315)

```diff
-                   lE = (0, nE.B)(uE.root),
+                   xk = (0, Vk.u)(Qk.root),
```

#### 335. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4340` → after: `L4171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4171) · [Before (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4340)

```diff
-                 AE && (0, Su.d)(AE) ? OE.push({
+                 Uk && (0, vQ.b)(Uk) ? hk.push({
```

#### 336. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4343` → after: `L4174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4174) · [Before (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4343)

```diff
-                 }) : AE && (0, nE.J)(AE) ? OE.push({
+                 }) : Uk && (0, Vk.C)(Uk) ? hk.push({
```

#### 337. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4365-L4366` → after: `L4196-L4197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4196-L4197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4196-L4197) · [Before (L4365-L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4365-L4366)

```diff
-                   }), OE.push(...Wp("pause", "general:menu")), OE.push(...Wp("leaderboard", "controller:menusNotifications"))), "inGame" === DE.e.get("gameState") && "popup" !== uE.layer.kind && (0, qX.y)()) {
-                   const EE = (0, IX.p)(CX.f.stack()) && Eu();
+                   }), hk.push(...Yc("pause", "general:menu")), hk.push(...Yc("leaderboard", "controller:menusNotifications"))), "inGame" === Jk.b.get("gameState") && "popup" !== Qk.layer.kind && (0, ZG.s)()) {
+                   const kk = (0, MG.l)(jG.f.stack()) && mQ();
```

#### 338. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4375` → after: `L4206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4206) · [Before (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4375)

```diff
-               uE = ((EE, mE) => `${EE.map((EE=>`${EE.glyphs.join("+")}:${EE.labelKey}`)).join("|")}@${mE}`)(mE, XE);
+               Qk = ((kk, mk) => `${kk.map((kk=>`${kk.glyphs.join("+")}:${kk.labelKey}`)).join("|")}@${mk}`)(mk, Gk);
```

#### 339. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4409` → after: `L4240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4240) · [Before (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4409)

```diff
-     var Vp = XE(2394);
+     var Vc = Gk(2308);
```

#### 340. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4417` → after: `L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4248) · [Before (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4417)

```diff
-           const XE = document.documentElement.classList.contains(LE.u) ? mE[mE.length - 1] : void 0;
+           const Gk = document.documentElement.classList.contains(nk.t) ? mk[mk.length - 1] : void 0;
```

#### 341. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4445` → after: `L4276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4276) · [Before (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4445)

```diff
-           })) && RE(XE, EE, mE) ? XE : null
+           })) && Dk(Gk, kk, mk) ? Gk : null
```

#### 342. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4454` → after: `L4285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4285) · [Before (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4454)

```diff
-           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
+           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
```

#### 343. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4460` → after: `L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4291) · [Before (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4460)

```diff
-           const EE = IE.e.register({
+           const kk = jk.d.register({
```

#### 344. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4469` → after: `L4300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4300) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4469)

```diff
-               wakePressActs: EE => (0, IE.h)(EE) || EE === (0, CE.g)("menuConfirm") && (0, nE.L)((0, LE.e)())
+               wakePressActs: kk => (0, jk.e)(kk) || kk === (0, Zk.h)("menuConfirm") && (0, Vk.D)((0, nk.c)())
```

#### 345. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4471` → after: `L4302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4302) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4471)

```diff
-             mE = (0, qu.g)((EE => {
+             mk = (0, ZQ.e)((kk => {
```

#### 346. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4475` → after: `L4306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4306) · [Before (L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4475)

```diff
-             XE = qE.n.subscribe("appManagerUpdated|activeInputDevice", (EE => {
+             Gk = dk.l.subscribe("appManagerUpdated|activeInputDevice", (kk => {
```

#### 347. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4479` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4310) · [Before (L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4479)

```diff
-             EE(), mE(), qE.n.unsubscribe(XE), this.deactivate()
+             kk(), mk(), dk.l.unsubscribe(Gk), this.deactivate()
```

#### 348. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4486` → after: `L4317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4317) · [Before (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4486)

```diff
-           return this.active && !this.hidden && (0, LE.m)()
+           return this.active && !this.hidden && (0, nk.l)()
```

#### 349. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4495` → after: `L4326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4326) · [Before (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4495)

```diff
-           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.DI()
+           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Ij()
```

#### 350. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4516` → after: `L4347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4347) · [Before (L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4516)

```diff
-           }, this.DI())
+           }, this.Ij())
```

#### 351. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4523-L4526` → after: `L4354-L4357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4354-L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4354-L4357) · [Before (L4523-L4526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4523-L4526)

```diff
-           const XE = EE.wokeDevice ? (0, LE.e)() : null;
-           if (XE && this.jumpTo(XE), !(0, LE.m)()) return void this.hide();
-           const uE = (0, CE.g)("menuToggleCursor");
-           if (EE.wasPressed(uE)) return IE.e.consumeButton(uE), void Ju(this.getHandoff(null));
+           const Gk = kk.wokeDevice ? (0, nk.c)() : null;
+           if (Gk && this.jumpTo(Gk), !(0, nk.l)()) return void this.hide();
+           const Qk = (0, Zk.h)("menuToggleCursor");
+           if (kk.wasPressed(Qk)) return jk.d.consumeButton(Qk), void qQ(this.getHandoff(null));
```

#### 352. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4528-L4531` → after: `L4359-L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4359-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4359-L4362) · [Before (L4528-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4528-L4531)

```diff
-           const OE = (0, CE.g)("menuConfirm"),
-             pE = (0, CE.g)("menuSecondary");
-           if (EE.wasPressed((0, CE.g)("menuBack"))) return (0, nE.m)(mE.root) || (0, nE.h)(mE.root) || (0, qu.c)(), void this.DI();
-           if (pu(null, EE, mE)) return EE.wasReleased(OE) && this.press && (this.updateHit(!1), this.updateConfirm(EE, OE)), void this.DI();
+           const hk = (0, Zk.h)("menuConfirm"),
+             ck = (0, Zk.h)("menuSecondary");
+           if (kk.wasPressed((0, Zk.h)("menuBack"))) return (0, Vk.k)(mk.root) || (0, Vk.f)(mk.root) || (0, ZQ.c)(), void this.Ij();
+           if (xQ(null, kk, mk)) return kk.wasReleased(hk) && this.press && (this.updateHit(!1), this.updateConfirm(kk, hk)), void this.Ij();
```

#### 353. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4545` → after: `L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4376) · [Before (L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4545)

```diff
-               const XE = (0, ME.g)(EE, TE(mE));
+               const Gk = (0, ek.m)(kk, qk(mk));
```

#### 354. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4551` → after: `L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4382) · [Before (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4551)

```diff
-             if (!DE && !HE(EE.rightStick) && !mE && !XE && !EE.wokeDevice) return void this.DI();
+             if (!Jk && !Pk(kk.rightStick) && !mk && !Gk && !kk.wokeDevice) return void this.Ij();
```

#### 355. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4554` → after: `L4385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4385) · [Before (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4554)

```diff
-             }, EE.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.DI()
+             }, kk.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Ij()
```

#### 356. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4572` → after: `L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4403) · [Before (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4572)

```diff
-           (eE || AE || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(eE), this.updateConfirm(EE, OE), this.updateSecondary(EE, pE), this.updateScroll(EE, mE), this.DI()
+           (Xk || Uk || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Xk), this.updateConfirm(kk, hk), this.updateSecondary(kk, ck), this.updateScroll(kk, mk), this.Ij()
```

#### 357. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4578` → after: `L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4409) · [Before (L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4578)

```diff
-               key: (0, qu.j)(EE.layer),
+               key: (0, ZQ.l)(kk.layer),
```

#### 358. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4598` → after: `L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4429) · [Before (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4598)

```diff
-           const uE = null !== XE && void 0 !== XE ? XE : du.pickInitial(mE.root, {
+           const Qk = null !== Gk && void 0 !== Gk ? Gk : rQ.pickInitial(mk.root, {
```

#### 359. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4603` → after: `L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4434) · [Before (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4603)

```diff
-           uE && (this.pendingPageStart = null, this.jumpTo((0, nE.D)(uE)))
+           Qk && (this.pendingPageStart = null, this.jumpTo((0, Vk.y)(Qk)))
```

#### 360. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4613` → after: `L4444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4444) · [Before (L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4613)

```diff
-             uE = XE && EE.order <= this.layerOrder ? XE : du.getLayerStartPoint(EE.root);
+             Qk = Gk && kk.order <= this.layerOrder ? Gk : rQ.getLayerStartPoint(kk.root);
```

#### 361. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4620` → after: `L4451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4451) · [Before (L4620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4620)

```diff
-             element: null !== (mE = this.interactive) && void 0 !== mE ? mE : this.findDraggedSliderNearby(),
+             element: null !== (mk = this.interactive) && void 0 !== mk ? mk : this.findDraggedSliderNearby(),
```

#### 362. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4631` → after: `L4462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4462) · [Before (L4631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4631)

```diff
-           return XE >= mE.top - 40 && XE <= mE.bottom + 40 ? EE : null
+           return Gk >= mk.top - 40 && Gk <= mk.bottom + 40 ? kk : null
```

#### 363. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4635-L4636` → after: `L4466-L4467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4466-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4466-L4467) · [Before (L4635-L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4635-L4636)

```diff
-           const mE = ME.u.find((mE => EE.wasPressed(mE)));
-           return !!mE && (XE = this.getHandoff(mE), eu = Iu(XE), Lu = null, Au.lock(), IE.e.handOffHeldInput(), !0);
+           const mk = ek.z.find((mk => kk.wasPressed(mk)));
+           return !!mk && (Gk = this.getHandoff(mk), UQ = MQ(Gk), eQ = null, gQ.lock(), jk.d.handOffHeldInput(), !0);
```

#### 364. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4664` → after: `L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4495) · [Before (L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4664)

```diff
-             uE = XE && !(0, PE.n)(XE) && (EE => {
+             Qk = Gk && !(0, gk.k)(Gk) && (kk => {
```

#### 365. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4668-L4669` → after: `L4499-L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4499-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4499-L4500) · [Before (L4668-L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4668-L4669)

```diff
-             })(XE) ? XE : null;
-           if (uE !== this.hit) return (0, nE.t)(this.hit, uE, mE), this.hit = uE, void this.setInteractive(uE ? (EE => {
+             })(Gk) ? Gk : null;
+           if (Qk !== this.hit) return (0, Vk.o)(this.hit, Qk, mk), this.hit = Qk, void this.setInteractive(Qk ? (kk => {
```

#### 366. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4673` → after: `L4504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4504) · [Before (L4673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4673)

```diff
-               const EE = null !== (XE = null === (uE = mE.parentElement) || void 0 === uE ? void 0 : uE.closest("[data-pad-focusable]")) && void 0 !== XE ? XE : mE;
+               const kk = null !== (Gk = null === (Qk = mk.parentElement) || void 0 === Qk ? void 0 : Qk.closest("[data-pad-focusable]")) && void 0 !== Gk ? Gk : mk;
```

#### 367. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4691` → after: `L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4522) · [Before (L4691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4691)

```diff
-           EE && uE && (0, nE.t)(uE, uE, mE)
+           kk && Qk && (0, Vk.o)(Qk, Qk, mk)
```

#### 368. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4701` → after: `L4532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4532) · [Before (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4701)

```diff
-           this.hit && (0, nE.t)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
+           this.hit && (0, Vk.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
```

#### 369. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4708` → after: `L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4539) · [Before (L4708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4708)

```diff
-           if (!EE || (0, nE.J)(EE)) return {
+           if (!kk || (0, Vk.C)(kk)) return {
```

#### 370. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4711` → after: `L4542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4542) · [Before (L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4711)

```diff
-           const mE = (0, Su.d)(EE),
+           const mk = (0, vQ.b)(kk),
```

#### 371. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4717` → after: `L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4548) · [Before (L4717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4717)

```diff
-           } : ((0, nE.v)(EE, this.getPoint()), {
+           } : ((0, Vk.p)(kk, this.getPoint()), {
```

#### 372. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4746-L4747` → after: `L4577-L4578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4577-L4578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4577-L4578) · [Before (L4746-L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4746-L4747)

```diff
-             const EE = null !== pE && void 0 !== pE ? pE : XE.target.isConnected ? XE.target : null;
-             EE && (0, nE.x)(EE, OE);
+             const kk = null !== ck && void 0 !== ck ? ck : Gk.target.isConnected ? Gk.target : null;
+             kk && (0, Vk.q)(kk, hk);
```

#### 373. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4753` → after: `L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4584) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4753)

```diff
-             mE && (du.noteCursorActivation(mE), (0, PE.e)(mE, new MouseEvent("click", (0, nE.V)(OE, 0, 0))), (0, nE.i)(mE), (0, nE.R)(mE) && (0, nE.P)(mE))
+             mk && (rQ.noteCursorActivation(mk), (0, gk.d)(mk, new MouseEvent("click", (0, Vk.P)(hk, 0, 0))), (0, Vk.i)(mk), (0, Vk.L)(mk) && (0, Vk.H)(mk))
```

#### 374. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4758-L4759` → after: `L4589-L4590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4589-L4590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4589-L4590) · [Before (L4758-L4759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4758-L4759)

```diff
-           const uE = null !== (EE = null === (mE = this.hit) || void 0 === mE ? void 0 : mE.closest("[data-pad-repeat]")) && void 0 !== EE ? EE : null;
-           this.repeatStop = uE, this.repeatKey = null !== (XE = null === uE || void 0 === uE ? void 0 : uE.getAttribute("data-pad-repeat")) && void 0 !== XE ? XE : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
+           const Qk = null !== (kk = null === (mk = this.hit) || void 0 === mk ? void 0 : mk.closest("[data-pad-repeat]")) && void 0 !== kk ? kk : null;
+           this.repeatStop = Qk, this.repeatKey = null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.getAttribute("data-pad-repeat")) && void 0 !== Gk ? Gk : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
```

#### 375. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4765` → after: `L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4596) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4765)

```diff
-           EE.isConnected && !(0, aE.t)(EE) && EE.getAttribute("data-pad-repeat") === this.repeatKey && mE && EE.contains(mE) ? EE.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, du.noteCursorActivation(EE), (0, PE.e … [truncated]
+           kk.isConnected && !(0, sk.t)(kk) && kk.getAttribute("data-pad-repeat") === this.repeatKey && mk && kk.contains(mk) ? kk.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, rQ.noteCursorActivation(kk), (0, gk.d … [truncated]
```

#### 376. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4771` → after: `L4602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4602) · [Before (L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4771)

```diff
-           "slider" === EE.kind && EE.adjuster.endDrag(), "pointer" === EE.kind && EE.target.isConnected && (0, nE.x)(EE.target, this.getPoint())
+           "slider" === kk.kind && kk.adjuster.endDrag(), "pointer" === kk.kind && kk.target.isConnected && (0, Vk.q)(kk.target, this.getPoint())
```

#### 377. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4777` → after: `L4608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4608) · [Before (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4777)

```diff
-           EE.wasPressed(mE) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !EE.isHeld(mE) && (this.secondaryArmed = !1, EE.wasReleased(mE) && this.hit && (0, nE.p)(this.hit, this.getPoint(), 2))
+           kk.wasPressed(mk) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !kk.isHeld(mk) && (this.secondaryArmed = !1, kk.wasReleased(mk) && this.hit && (0, Vk.l)(this.hit, this.getPoint(), 2))
```

#### 378. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4825` → after: `L4656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4656) · [Before (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4825)

```diff
-           mE = (0, LE.A)();
+           mk = (0, nk.z)();
```

#### 379. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4845` → after: `L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4676) · [Before (L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4845)

```diff
-                 return null !== mE && void 0 !== mE && mE.isConnected ? mE : null
+                 return null !== mk && void 0 !== mk && mk.isConnected ? mk : null
```

#### 380. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4848` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4679) · [Before (L4848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4848)

```diff
-               const UE = null !== (mE = null === OE || void 0 === OE ? void 0 : OE.closest("[data-pad-reticle-box]")) && void 0 !== mE ? mE : OE;
+               const Hk = null !== (mk = null === hk || void 0 === hk ? void 0 : hk.closest("[data-pad-reticle-box]")) && void 0 !== mk ? mk : hk;
```

#### 381. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4883` → after: `L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4714) · [Before (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4883)

```diff
-         EE.style.transform = `translate3d(${mE.x}px, ${mE.y}px, 0)`, EE.classList.toggle("Visible", mE.visible), EE.classList.toggle("Pressed", mE.pressed)
+         kk.style.transform = `translate3d(${mk.x}px, ${mk.y}px, 0)`, kk.classList.toggle("Visible", mk.visible), kk.classList.toggle("Pressed", mk.pressed)
```

#### 382. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4927` → after: `L4758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4758) · [Before (L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4927)

```diff
-                     return null !== (XE = [...EE.querySelectorAll("button")].find((EE => !EE.matches(".fc-cta-consent")))) && void 0 !== XE ? XE : null
+                     return null !== (Gk = [...kk.querySelectorAll("button")].find((kk => !kk.matches(".fc-cta-consent")))) && void 0 !== Gk ? Gk : null
```

#### 383. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4945-L4946` → after: `L4776-L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4776-L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4776-L4777) · [Before (L4945-L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4945-L4946)

```diff
-           XE = lE.d.onFrame((() => {
-             const EE = (0, LE.m)() ? (0, qu.d)() : null,
+           Gk = xk.e.onFrame((() => {
+             const kk = (0, nk.l)() ? (0, ZQ.d)() : null,
```

#### 384. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4959` → after: `L4790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4790) · [Before (L4959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4959)

```diff
-           const EE = (0, PE.l)(document.body),
+           const kk = (0, gk.j)(document.body),
```

#### 385. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4969` → after: `L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4800) · [Before (L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4969)

```diff
-         } = (0, cE.p)(), mE = (0, fp.w)() && EE;
+         } = (0, Mk.r)(), mk = (0, ac.s)() && kk;
```

#### 386. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4978-L4981` → after: `L4809-L4812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4809-L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4809-L4812) · [Before (L4978-L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4978-L4981)

```diff
-     var Ul = XE(12636),
-       Dl = XE(12667),
-       ql = XE(12642);
-     XE(12706);
+     var Hx = Gk(12857),
+       Jx = Gk(12884),
+       dx = Gk(12867);
+     Gk(12928);
```

#### 387. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4990` → after: `L4821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4821) · [Before (L4990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4990)

```diff
-           UE((0, ql.F)(EE, mE, lE.current))
+           Hk((0, dx.C)(kk, mk, xk.current))
```

#### 388. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4992-L4994` → after: `L4823-L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4823-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4823-L4825) · [Before (L4992-L4994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4992-L4994)

```diff
-         return (0, gE.useLayoutEffect)((() => (mE(XE), (0, Kp.u)(EE, XE), qE.n.DI(Kp.n), () => {
-           mE(!1), (0, Kp.u)(EE, !1), qE.n.DI(Kp.n)
-         })), [XE, EE, mE]), (0, MO.c)("appManagerUpdated|activeInputDevice", (EE => {
+         return (0, Yk.useLayoutEffect)((() => (mk(Gk), (0, wc.v)(kk, Gk), dk.l.Ij(wc.n), () => {
+           mk(!1), (0, wc.v)(kk, !1), dk.l.Ij(wc.n)
+         })), [Gk, kk, mk]), (0, Xh.h)("appManagerUpdated|activeInputDevice", (kk => {
```

#### 389. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4996` → after: `L4827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4827) · [Before (L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4996)

```diff
-         })), (0, MO.c)("appManagerUpdated|gameState", (EE => {
+         })), (0, Xh.h)("appManagerUpdated|gameState", (kk => {
```

#### 390. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L4998-L4999` → after: `L4829-L4830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4829-L4830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4829-L4830) · [Before (L4998-L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L4998-L4999)

```diff
-         })), (0, MO.c)("appManagerUpdated|menuStack", (() => {
-           (0, qX.v)() && DE()
+         })), (0, Xh.h)("appManagerUpdated|menuStack", (() => {
+           (0, ZG.p)() && Jk()
```

#### 391. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5027-L5028` → after: `L4858-L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4858-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4858-L4859) · [Before (L5027-L5028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5027-L5028)

```diff
-               width: 2 * ql.q + "rem",
-               height: 2 * ql.q + "rem"
+               width: 2 * dx.s + "rem",
+               height: 2 * dx.s + "rem"
```

#### 392. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5032` → after: `L4863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4863) · [Before (L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5032)

```diff
-               viewBox: `0 0 ${ql.m} ${ql.m}`,
+               viewBox: `0 0 ${dx.p} ${dx.p}`,
```

#### 393. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5034` → after: `L4865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4865) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5034)

```diff
-                 d: (0, ql.u)(EE, XE, ql.d, ql.g, ql.i),
+                 d: (0, dx.t)(kk, Gk, dx.f, dx.h, dx.l),
```

#### 394. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5042-L5044` → after: `L4873-L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4873-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4873-L4875) · [Before (L5042-L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5042-L5044)

```diff
-                 cx: ql.d,
-                 cy: ql.d,
-                 r: ql.i
+                 cx: dx.f,
+                 cy: dx.f,
+                 r: dx.l
```

#### 395. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5047-L5049` → after: `L4878-L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4878-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4878-L4880) · [Before (L5047-L5049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5047-L5049)

```diff
-                 cx: ql.d,
-                 cy: ql.d,
-                 r: ql.g
+                 cx: dx.f,
+                 cy: dx.f,
+                 r: dx.h
```

#### 396. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5052` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4883) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5052)

```diff
-                 d: (0, ql.u)(uE, XE, ql.d, ql.g, ql.i)
+                 d: (0, dx.t)(Qk, Gk, dx.f, dx.h, dx.l)
```

#### 397. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5055` → after: `L4886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4886) · [Before (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5055)

```diff
-               const mE = (0, ql.x)(EE, XE);
+               const mk = (0, dx.z)(kk, Gk);
```

#### 398. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5061-L5062` → after: `L4892-L4893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4892-L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4892-L4893) · [Before (L5061-L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5061-L5062)

```diff
-                   left: `calc(50% + ${ql.c*Math.cos(mE)}rem)`,
-                   top: `calc(50% + ${ql.c*Math.sin(mE)}rem)`
+                   left: `calc(50% + ${dx.c*Math.cos(mk)}rem)`,
+                   top: `calc(50% + ${dx.c*Math.sin(mk)}rem)`
```

#### 399. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5075` → after: `L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4906) · [Before (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5075)

```diff
-       cl = Dp.g.length,
+       Mx = Jc.f.length,
```

#### 400. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5079-L5082` → after: `L4910-L4913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4910-L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4910-L4913) · [Before (L5079-L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5079-L5082)

```diff
-         } = (0, OE.F)(), mE = Cl("chat", gX.r), XE = (0, bp.q)(), uE = (0, bp.m)(), pE = EE => void 0 !== uE[Dp.g[EE]];
-         return (0, MO.c)(gX.o, (() => {
-           mE.open || (0, Ul.e)() || (0, Dl.s)() || "inGame" !== DE.e.get("gameState") || (0, qX.v)() || !(0, fX.c)() || mE.show()
-         })), (0, MO.c)(gX.f, (EE => {
+         } = (0, hk.F)(), mk = Zx("chat", YG.r), Gk = (0, oc.p)(), Qk = (0, oc.n)(), ck = kk => void 0 !== Qk[Jc.f[kk]];
+         return (0, Xh.h)(YG.n, (() => {
+           mk.open || (0, Hx.f)() || (0, Jx.q)() || "inGame" !== Jk.b.get("gameState") || (0, ZG.p)() || !(0, wG.c)() || mk.show()
+         })), (0, Xh.h)(YG.h, (kk => {
```

#### 401. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5084` → after: `L4915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4915) · [Before (L5084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5084)

```diff
-         })), (0, MO.c)(gX.l, (() => {
+         })), (0, Xh.h)(YG.m, (() => {
```

#### 402. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5088-L5089` → after: `L4919-L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4919-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4919-L4920) · [Before (L5088-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5088-L5089)

```diff
-           null !== uE ? Dp.j.claim(performance.now()) && (mE.close(), null === (EE = (0, fX.c)()) || void 0 === EE || EE.sendLine(XE[uE])) : mE.close()
-         })), (0, MO.c)(gX.i, mE.close), mE.open ? (0, NE.jsx)(Il, {
+           null !== Qk ? Jc.i.claim(performance.now()) && (mk.close(), null === (kk = (0, wG.c)()) || void 0 === kk || kk.sendLine(Gk[Qk])) : mk.close()
+         })), (0, Xh.h)(YG.i, mk.close), mk.open ? (0, bk.jsx)(jx, {
```

#### 403. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5106-L5108` → after: `L4937-L4939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4937-L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4937-L4939) · [Before (L5106-L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5106-L5108)

```diff
-         if ((0, MO.c)(Dl.m, (EE => {
-             mE.open || (0, Ul.e)() || (0, gX.d)() || "inGame" !== DE.e.get("gameState") || (0, qX.v)() || (uE(EE), mE.show())
-           })), (0, MO.c)(Dl.e, (EE => {
+         if ((0, Xh.h)(Jx.n, (kk => {
+             mk.open || (0, Hx.f)() || (0, YG.e)() || "inGame" !== Jk.b.get("gameState") || (0, ZG.p)() || (Qk(kk), mk.show())
+           })), (0, Xh.h)(Jx.d, (kk => {
```

#### 404. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5110` → after: `L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4941) · [Before (L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5110)

```diff
-           })), (0, MO.c)(Dl.i, (() => {
+           })), (0, Xh.h)(Jx.k, (() => {
```

#### 405. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5113-L5114` → after: `L4944-L4945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4944-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4944-L4945) · [Before (L5113-L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5113-L5114)

```diff
-             mE.close(), null !== EE && qE.n.DI(Dl.p, XE[EE])
-           })), (0, MO.c)(Dl.g, mE.close), !mE.open) return null;
+             mk.close(), null !== kk && dk.l.Ij(Jx.p, Gk[kk])
+           })), (0, Xh.h)(Jx.h, mk.close), !mk.open) return null;
```

#### 406. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5132` → after: `L4963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4963) · [Before (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5132)

```diff
-     var el = XE(129);
+     var Xx = Gk(110);
```

#### 407. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5135-L5136` → after: `L4966-L4967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4966-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4966-L4967) · [Before (L5135-L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5135-L5136)

```diff
-         const XE = (0, PE.l)(document.getElementById("root")),
-           uE = (0, LE.h)(),
+         const Gk = (0, gk.j)(document.getElementById("root")),
+           Qk = (0, nk.g)(),
```

#### 408. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5138` → after: `L4969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4969) · [Before (L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5138)

```diff
-             const EE = [qE.n.subscribe(EO.d, (() => {
+             const kk = [dk.l.subscribe(mh.g, (() => {
```

#### 409. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5140` → after: `L4971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4971) · [Before (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5140)

```diff
-               })), qE.n.subscribe("damagedByOtherPlayer", (0, tu.f)((() => {
+               })), dk.l.subscribe("damagedByOtherPlayer", (0, kh.i)((() => {
```

#### 410. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5142` → after: `L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4973) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5142)

```diff
-               }))), qE.n.subscribe("yourAttackHit", (0, tu.f)((EE => {
+               }))), dk.l.subscribe("yourAttackHit", (0, kh.i)((kk => {
```

#### 411. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5148` → after: `L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4979) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5148)

```diff
-               mE = lE.d.onActivePadChanged((EE => {
+               mk = xk.e.onActivePadChanged((kk => {
```

#### 412. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5152` → after: `L4983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4983) · [Before (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5152)

```diff
-               for (const mE of EE) qE.n.unsubscribe(mE);
+               for (const mk of kk) dk.l.unsubscribe(mk);
```

#### 413. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5161-L5162` → after: `L4992-L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4992-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4992-L4993) · [Before (L5161-L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5161-L5162)

```diff
-                 const EE = DO.j.getItem(IO);
-                 return "string" === typeof EE ? EE : null
+                 const kk = dh.l.getItem(Mh);
+                 return "string" === typeof kk ? kk : null
```

#### 414. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5165` → after: `L4996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4996) · [Before (L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5165)

```diff
-                 DO.j.setItem(IO, EE)
+                 dh.l.setItem(Mh, kk)
```

#### 415. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5167` → after: `L4998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R4998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L4998) · [Before (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5167)

```diff
-               isPadActive: LE.m,
+               isPadActive: nk.l,
```

#### 416. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5170` → after: `L5001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5001) · [Before (L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5170)

```diff
-                 return null !== (EE = null === (mE = lE.d.getActivePad()) || void 0 === mE ? void 0 : mE.family) && void 0 !== EE ? EE : null
+                 return null !== (kk = null === (mk = xk.e.getActivePad()) || void 0 === mk ? void 0 : mk.family) && void 0 !== kk ? kk : null
```

#### 417. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5173-L5174` → after: `L5004-L5005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5004-L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5004-L5005) · [Before (L5173-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5173-L5174)

```diff
-               getInputType: UO.d,
-               AI: lO.logControllerUsedToGtag
+               getInputType: Jh.b,
+               Ej: Hh.logControllerUsedToGtag
```

#### 418. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5183` → after: `L5014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5014) · [Before (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5183)

```diff
-               OE = qE.n.subscribe("appManagerUpdated|activeInputDevice", (() => {
+               hk = dk.l.subscribe("appManagerUpdated|activeInputDevice", (() => {
```

#### 419. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5190` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5021) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5190)

```diff
-               qE.n.unsubscribe(OE), pE(), null !== XE && clearTimeout(XE)
+               dk.l.unsubscribe(hk), ck(), null !== Gk && clearTimeout(Gk)
```

#### 420. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5193-L5195` → after: `L5024-L5026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5024-L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5024-L5026) · [Before (L5193-L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5193-L5195)

```diff
-           UE = lE.d.onFrame(((EE, mE, XE) => {
-             const uE = (0, LE.t)(EE, XE);
-             IE.e.dispatch(EE, mE, uE)
+           Hk = xk.e.onFrame(((kk, mk, Gk) => {
+             const Qk = (0, nk.q)(kk, Gk);
+             jk.d.dispatch(kk, mk, Qk)
```

#### 421. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5197-L5198` → after: `L5028-L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5028-L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5028-L5029) · [Before (L5197-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5197-L5198)

```diff
-         let CE = null !== (EE = null === (mE = lE.d.getActivePad()) || void 0 === mE ? void 0 : mE.family) && void 0 !== EE ? EE : null;
-         const ME = lE.d.onActivePadChanged((EE => {
+         let Zk = null !== (kk = null === (mk = xk.e.getActivePad()) || void 0 === mk ? void 0 : mk.family) && void 0 !== kk ? kk : null;
+         const ek = xk.e.onActivePadChanged((kk => {
```

#### 422. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5200-L5201` → after: `L5031-L5032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5031-L5032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5031-L5032) · [Before (L5200-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5200-L5201)

```diff
-             (IE.e.reset(), (0, LE.x)(), qE.n.DI(lE.c, EE), (null !== (mE = null === EE || void 0 === EE ? void 0 : EE.family) && void 0 !== mE ? mE : null) !== CE) && (CE = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.family) && void 0 !== XE ? XE : null, qE.n.DI(cE. … [truncated]
-             !EE && (0, LE.m)() && (0, LE.z)(DE.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
+             (jk.d.reset(), (0, nk.v)(), dk.l.Ij(xk.c, kk), (null !== (mk = null === kk || void 0 === kk ? void 0 : kk.family) && void 0 !== mk ? mk : null) !== Zk) && (Zk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.family) && void 0 !== Gk ? Gk : null, dk.l.Ij(Mk. … [truncated]
+             !kk && (0, nk.l)() && (0, nk.x)(Jk.b.get("isTouchScreen") ? "touch" : "keyboardMouse")
```

#### 423. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5204` → after: `L5035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5035) · [Before (L5204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5204)

```diff
-             "visible" !== document.visibilityState && IE.e.clear()
+             "visible" !== document.visibilityState && jk.d.clear()
```

#### 424. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5207` → after: `L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5038) · [Before (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5207)

```diff
-             IE.e.clear()
+             jk.d.clear()
```

#### 425. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5209` → after: `L5040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5040) · [Before (L5209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5209)

```diff
-         document.addEventListener("visibilitychange", eE), window.addEventListener("blur", AE), lE.d.start(), (0, pO.e)();
+         document.addEventListener("visibilitychange", Xk), window.addEventListener("blur", Uk), xk.e.start(), (0, xh.k)();
```

#### 426. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5212` → after: `L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5043) · [Before (L5212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5212)

```diff
-           XE(), uE(), OE(), pE(), UE(), ME(), document.removeEventListener("visibilitychange", eE), window.removeEventListener("blur", AE), lE.d.stop(), null === oE || void 0 === oE || oE()
+           Gk(), Qk(), hk(), ck(), Hk(), ek(), document.removeEventListener("visibilitychange", Xk), window.removeEventListener("blur", Uk), xk.e.stop(), null === lk || void 0 === lk || lk()
```

#### 427. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5219-L5222` → after: `L5050-L5053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5050-L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5050-L5053) · [Before (L5219-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5219-L5222)

```diff
-     var ol = XE(12013),
-       Jl = XE(12713);
-     const Tl = new Set(pO.d),
-       yl = EE => `${Jl.i}${(0,cE.k)()}/${EE}`,
+     var lx = Gk(12234),
+       px = Gk(12936);
+     const qx = new Set(xh.g),
+       Cx = kk => `${px.k}${(0,Mk.m)()}/${kk}`,
```

#### 428. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5224-L5226` → after: `L5055-L5057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5055-L5057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5055-L5057) · [Before (L5224-L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5224-L5226)

```diff
-         if (!(0, Jl.g)(EE)) return null;
-         const [mE, XE] = EE.slice(Jl.i.length).split("/");
-         return (0, ol.e)(mE) && Tl.has(XE) ? (0, pO.c)(mE, XE) : null
+         if (!(0, px.h)(kk)) return null;
+         const [mk, Gk] = kk.slice(px.k.length).split("/");
+         return (0, lx.h)(mk) && qx.has(Gk) ? (0, xh.f)(mk, Gk) : null
```

#### 429. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5228` → after: `L5059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5059) · [Before (L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5228)

```diff
-     var Hl = XE(12720);
+     var Rx = Gk(12943);
```

#### 430. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5232` → after: `L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5063) · [Before (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5232)

```diff
-         } = (0, OE.F)(), mE = (0, LE.A)(), {
+         } = (0, hk.F)(), mk = (0, nk.z)(), {
```

#### 431. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5235` → after: `L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5066) · [Before (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5235)

```diff
-         } = (0, DE.m)(["gameState", "isUiHidden"]), {
+         } = (0, Jk.o)(["gameState", "isUiHidden"]), {
```

#### 432. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5238-L5239` → after: `L5069-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5069-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5069-L5070) · [Before (L5238-L5239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5238-L5239)

```diff
-         } = (0, cE.p)(), [UE, qE] = (0, gE.useState)(Hl.b);
-         return (0, MO.c)(SO.t, qE), mE && !uE && "inGame" === XE && UE ? (0, NE.jsxs)("div", {
+         } = (0, Mk.r)(), [Hk, dk] = (0, Yk.useState)(Rx.c);
+         return (0, Xh.h)(vh.q, dk), mk && !Qk && "inGame" === Gk && Hk ? (0, bk.jsxs)("div", {
```

#### 433. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5242` → after: `L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5073) · [Before (L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5242)

```diff
-             glyph: (0, CE.g)("toggle" === lE ? "sneak" : "sneakToggle")
+             glyph: (0, Zk.h)("toggle" === xk ? "sneak" : "sneakToggle")
```

#### 434. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5292` → after: `L5123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5123) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5292)

```diff
-               pE.style.transform = `translate3d(${Math.round(lE)}px, ${Math.round(UE)}px, 0)`, pE.style.visibility = "visible"
+               ck.style.transform = `translate3d(${Math.round(xk)}px, ${Math.round(Hk)}px, 0)`, ck.style.visibility = "visible"
```

#### 435. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5309-L5314` → after: `L5140-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5140-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5140-L5145) · [Before (L5309-L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5309-L5314)

```diff
-     var Ql = XE(1897),
-       Sl = XE(12726),
-       il = XE(1991),
-       sl = XE(4282),
-       Rl = XE(12735),
-       Bl = XE(12742);
+     var Ix = Gk(1807),
+       Tx = Gk(12952),
+       vx = Gk(1913),
+       Sx = Gk(4299),
+       ux = Gk(12959),
+       Dx = Gk(12966);
```

#### 436. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5336` → after: `L5167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5167) · [Before (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5336)

```diff
-         } = (0, OE.F)(), mE = (0, LE.A)(), XE = (0, Sl.b)(), uE = (0, KO.l)("_tasks"), pE = (0, KO.l)("_availableLeaderboards");
+         } = (0, hk.F)(), mk = (0, nk.z)(), Gk = (0, Tx.e)(), Qk = (0, Eh.n)("_tasks"), ck = (0, Eh.n)("_availableLeaderboards");
```

#### 437. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5357` → after: `L5188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5188) · [Before (L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5357)

```diff
-             } = fl[mE], OE = "leave" === mE ? il.P : il.f;
+             } = ax[mk], hk = "leave" === mk ? vx.S : vx.d;
```

#### 438. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5364` → after: `L5195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5195) · [Before (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5364)

```diff
-                       return qE.n.DI(Bl.p), void CX.f.openPage(DX.o.SHOP);
+                       return dk.l.Ij(Dx.l), void jG.f.openPage(dG.p.SHOP);
```

#### 439. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5368` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5199) · [Before (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5368)

```diff
-                       return void(0, sl.i)();
+                       return void(0, Sx.h)();
```

#### 440. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5370` → after: `L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5201) · [Before (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5370)

```diff
-                       (0, Rl.d)()
+                       (0, ux.e)()
```

#### 441. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5376` → after: `L5207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5207) · [Before (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5376)

```diff
-                 children: [(0, NE.jsx)(Ql.d, {
+                 children: [(0, bk.jsx)(Ix.c, {
```

#### 442. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5386-L5387` → after: `L5217-L5218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5217-L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5217-L5218) · [Before (L5386-L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5386-L5387)

```diff
-     var gl = XE(2605);
-     const Wl = ME.r,
+     var Ex = Gk(2560);
+     const Yx = ek.w,
```

#### 443. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5392` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5223) · [Before (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5392)

```diff
-         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(ME.P).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
+         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(ek.S).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
```

#### 444. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5417` → after: `L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5248) · [Before (L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5417)

```diff
-           continues: (0, LE.i)(EE)
+           continues: (0, nk.k)(kk)
```

#### 445. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5430-L5431` → after: `L5261-L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5261-L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5261-L5262) · [Before (L5430-L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5430-L5431)

```diff
-         const OE = (0, ME.n)(EE.values, this.previousHeld),
-           pE = null === XE ? -1 : (0, ME.k)(XE),
+         const hk = (0, ek.s)(kk.values, this.previousHeld),
+           ck = null === Gk ? -1 : (0, ek.o)(Gk),
```

#### 446. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5452` → after: `L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5283) · [Before (L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5452)

```diff
-     const wl = new Set([...gl.k, ...gl.C]),
+     const tx = new Set([...Ex.n, ...Ex.H]),
```

#### 447. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5456` → after: `L5287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5287) · [Before (L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5456)

```diff
-       })(EE, gl.v, wl),
+       })(kk, Ex.A, tx),
```

#### 448. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5464-L5465` → after: `L5295-L5296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5295-L5296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5295-L5296) · [Before (L5464-L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5464-L5465)

```diff
-             } = uE.onKeyDown(EE, !(0, LE.E)(EE) || (0, au.g)() || (0, qX.v)(), Gl(EE.code));
-             XE && (EE.stopImmediatePropagation(), Nl(EE) && EE.preventDefault()), OE && ((0, LE.z)("keyboardMouse"), mE())
+             } = Qk.onKeyDown(kk, !(0, nk.E)(kk) || (0, sQ.k)() || (0, ZG.p)(), Bx(kk.code));
+             Gk && (kk.stopImmediatePropagation(), Kx(kk) && kk.preventDefault()), hk && ((0, nk.x)("keyboardMouse"), mk())
```

#### 449. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5474-L5475` → after: `L5305-L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5305-L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5305-L5306) · [Before (L5474-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5474-L5475)

```diff
-         const DE = lE.d.onFrame((EE => {
-             const OE = IE.e.getActiveConsumerName(),
+         const Jk = xk.e.onFrame((kk => {
+             const hk = jk.d.getActiveConsumerName(),
```

#### 450. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5477` → after: `L5308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5308) · [Before (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5477)

```diff
-               lE = pE ? (0, CE.g)("menuBack") : null,
+               xk = ck ? (0, Zk.h)("menuBack") : null,
```

#### 451. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5483` → after: `L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5314) · [Before (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5483)

```diff
-               } = uE.onPadFrame(EE, UE, lE, (0, LE.p)(EE));
+               } = Qk.onPadFrame(kk, Hk, xk, (0, nk.m)(kk));
```

#### 452. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5486` → after: `L5317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5317) · [Before (L5486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5486)

```diff
-               IE.e.consumeAllHeld(uE.consumeLeavesMoveStick() ? EE : null)
+               jk.d.consumeAllHeld(Qk.consumeLeavesMoveStick() ? kk : null)
```

#### 453. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5490` → after: `L5321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5321) · [Before (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5490)

```diff
-           qE = (0, au.j)(`pressToContinue:${EE}`, (() => uE.blocksGameplay()));
+           dk = (0, sQ.l)(`pressToContinue:${kk}`, (() => Qk.blocksGameplay()));
```

#### 454. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5500-L5503` → after: `L5331-L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5331-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5331-L5334) · [Before (L5500-L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5500-L5503)

```diff
-     var nl = XE(10156),
-       Vl = XE(6466),
-       Yl = XE(5262),
-       kl = XE(12021);
+     var Wx = Gk(10414),
+       Vx = Gk(6417),
+       zx = Gk(5296),
+       Ax = Gk(12237);
```

#### 455. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5537` → after: `L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5368) · [Before (L5537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5537)

```diff
-             }), (0, NE.jsx)(Yl.e, {
+             }), (0, bk.jsx)(zx.b, {
```

#### 456. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5557-L5558` → after: `L5388-L5389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5388-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5388-L5389) · [Before (L5557-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5557-L5558)

```diff
-         const pE = (0, cE.p)();
-         return (0, NE.jsx)(nl.j, {
+         const ck = (0, Mk.r)();
+         return (0, bk.jsx)(Wx.g, {
```

#### 457. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5567-L5568` → after: `L5398-L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5398-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5398-L5399) · [Before (L5567-L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5567-L5568)

```diff
-             (0, cE.m)({
-               [mE]: (0, kl.u)(EE, uE)
+             (0, Mk.p)({
+               [mk]: (0, Ax.t)(kk, Qk)
```

#### 458. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5573-L5574` → after: `L5404-L5405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5404-L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5404-L5405) · [Before (L5573-L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5573-L5574)

```diff
-     var al = XE(12746),
-       tl = XE(12749);
+     var rx = Gk(12970),
+       sx = Gk(12974);
```

#### 459. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5577-L5578` → after: `L5408-L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5408-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5408-L5409) · [Before (L5577-L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5577-L5578)

```diff
-         const [mE] = [...EE.controllers].sort(((EE, mE) => tl.p[EE] - tl.p[mE]));
-         return tl.n[mE]
+         const [mk] = [...kk.controllers].sort(((kk, mk) => sx.s[kk] - sx.s[mk]));
+         return sx.o[mk]
```

#### 460. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5581` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5412) · [Before (L5581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5581)

```diff
-         (0, al.e)().allowPhoneMotion().catch((mE => {
+         (0, rx.c)().allowPhoneMotion().catch((mk => {
```

#### 461. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5597` → after: `L5428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5428) · [Before (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5597)

```diff
-         } = (0, OE.F)(), [uE, pE] = (0, gE.useState)(null), lE = `${mE.controllers.join(",")}|${mE.phoneMotion}`;
+         } = (0, hk.F)(), [Qk, ck] = (0, Yk.useState)(null), xk = `${mk.controllers.join(",")}|${mk.phoneMotion}`;
```

#### 462. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5602` → after: `L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5433) · [Before (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5602)

```diff
-           (0, al.e)().connectController().then((EE => {
+           (0, rx.c)().connectController().then((kk => {
```

#### 463. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5619` → after: `L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5450) · [Before (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5619)

```diff
-               }), (0, NE.jsx)(il.f, {
+               }), (0, bk.jsx)(vx.d, {
```

#### 464. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5633` → after: `L5464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5464) · [Before (L5633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5633)

```diff
-             }), (0, NE.jsx)(il.f, {
+             }), (0, bk.jsx)(vx.d, {
```

#### 465. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5652` → after: `L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5483) · [Before (L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5652)

```diff
-         } = (0, OE.F)(), mE = (0, cE.p)(), XE = (0, al.f)(), uE = (0, LE.D)(), pE = !XE.hidSupported && XE.phoneSupported && !XE.padConnected, lE = (XE.hidSupported || XE.phoneSupported) && !pE, UE = (0, CE.g)("pause");
+         } = (0, hk.F)(), mk = (0, Mk.r)(), Gk = (0, rx.d)(), Qk = (0, nk.C)(), ck = !Gk.hidSupported && Gk.phoneSupported && !Gk.padConnected, xk = (Gk.hidSupported || Gk.phoneSupported) && !ck, Hk = (0, Zk.h)("pause");
```

#### 466. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5662` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5493) · [Before (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5662)

```diff
-           }), lE && (0, NE.jsx)(nl.d, {
+           }), xk && (0, bk.jsx)(Wx.b, {
```

#### 467. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5667` → after: `L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5498) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5667)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 468. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5672` → after: `L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5503) · [Before (L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5672)

```diff
-               const OE = (0, al.e)(),
+               const hk = (0, rx.c)(),
```

#### 469. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5688-L5689` → after: `L5519-L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5519-L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5519-L5520) · [Before (L5688-L5689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5688-L5689)

```diff
-               range: kl.P,
-               format: kl.I
+               range: Ax.M,
+               format: Ax.G
```

#### 470. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5692` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5523) · [Before (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5692)

```diff
-               hint: "aiming" === mE.gyroActivation && (0, NE.jsx)(Vl.b, {
+               hint: "aiming" === mk.gyroActivation && (0, bk.jsx)(Vx.d, {
```

#### 471. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5694` → after: `L5525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5525) · [Before (L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5694)

```diff
-                   button: Vl.f
+                   button: Vx.e
```

#### 472. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5696` → after: `L5527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5527) · [Before (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5696)

```diff
-                 glyph: (0, CE.g)("use")
+                 glyph: (0, Zk.h)("use")
```

#### 473. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5698` → after: `L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5529) · [Before (L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5698)

```diff
-               options: kl.M,
+               options: Ax.L,
```

#### 474. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5701` → after: `L5532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5532) · [Before (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5701)

```diff
-                 (0, cE.m)({
+                 (0, Mk.p)({
```

#### 475. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5708` → after: `L5539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5539) · [Before (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5708)

```diff
-               options: kl.o.filter((EE => EE !== UE || EE === mE.gyroButton)).map((EE => ({
+               options: Ax.n.filter((kk => kk !== Hk || kk === mk.gyroButton)).map((kk => ({
```

#### 476. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5714` → after: `L5545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5545) · [Before (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5714)

```diff
-                 (0, cE.m)({
+                 (0, Mk.p)({
```

#### 477. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5722` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5553) · [Before (L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5722)

```diff
-     var lU = XE(2219);
+     var xH = Gk(2132);
```

#### 478. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5726` → after: `L5557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5557) · [Before (L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5726)

```diff
-       } = (0, OE.F)(), mE = (0, cE.p)(), XE = (0, LE.D)();
+       } = (0, hk.F)(), mk = (0, Mk.r)(), Gk = (0, nk.C)();
```

#### 479. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5730` → after: `L5561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5561) · [Before (L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5730)

```diff
-         }), (0, NE.jsx)(nl.d, {
+         }), (0, bk.jsx)(Wx.b, {
```

#### 480. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5732` → after: `L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5563) · [Before (L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5732)

```diff
-           checked: (0, CE.z)(mE.swapConfirmBack, XE),
+           checked: (0, Zk.H)(mk.swapConfirmBack, Gk),
```

#### 481. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5734-L5736` → after: `L5565-L5567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5565-L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5565-L5567) · [Before (L5734-L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5734-L5736)

```diff
-             (0, cE.m)({
-               swapConfirmBack: EE === (0, CE.z)(null, XE) ? null : EE
-             }), lU.g.showMessage({
+             (0, Mk.p)({
+               swapConfirmBack: kk === (0, Zk.H)(null, Gk) ? null : kk
+             }), xH.i.showMessage({
```

#### 482. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5744` → after: `L5575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5575) · [Before (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5744)

```diff
-           options: kl.n,
+           options: Ax.l,
```

#### 483. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5747` → after: `L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5578) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5747)

```diff
-             (0, cE.m)({
+             (0, Mk.p)({
```

#### 484. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5754` → after: `L5585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5585) · [Before (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5754)

```diff
-           options: kl.nb,
+           options: Ax.ib,
```

#### 485. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5757` → after: `L5588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5588) · [Before (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5757)

```diff
-             (0, cE.m)({
+             (0, Mk.p)({
```

#### 486. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5764` → after: `L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5595) · [Before (L5764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5764)

```diff
-           options: kl.D,
+           options: Ax.z,
```

#### 487. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5767` → after: `L5598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5598) · [Before (L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5767)

```diff
-             (0, cE.m)({
+             (0, Mk.p)({
```

#### 488. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5774` → after: `L5605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5605) · [Before (L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5774)

```diff
-           options: kl.l,
+           options: Ax.k,
```

#### 489. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5777` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5608) · [Before (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5777)

```diff
-             (0, cE.m)({
+             (0, Mk.p)({
```

#### 490. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5781` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5612) · [Before (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5781)

```diff
-         }), (0, NE.jsx)(nl.d, {
+         }), (0, bk.jsx)(Wx.b, {
```

#### 491. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5785` → after: `L5616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5616) · [Before (L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5785)

```diff
-             (0, cE.m)({
+             (0, Mk.p)({
```

#### 492. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5793` → after: `L5624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5624) · [Before (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5793)

```diff
-     var DU = XE(12752);
+     var JH = Gk(12980);
```

#### 493. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5813` → after: `L5644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5644) · [Before (L5813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5813)

```diff
-       }(IE.e),
+       }(jk.d),
```

#### 494. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5849` → after: `L5680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5680) · [Before (L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5849)

```diff
-         if ("fixed" === mE.kind) return (0, NE.jsx)(hp.e, {
+         if ("fixed" === mk.kind) return (0, bk.jsx)(Pc.c, {
```

#### 495. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5865` → after: `L5696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5696) · [Before (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5865)

```diff
-                     glyph: "move" === mE.stick ? (0, CE.o)() : (0, CE.m)()
+                     glyph: "move" === mk.stick ? (0, Zk.t)() : (0, Zk.r)()
```

#### 496. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5874-L5875` → after: `L5705-L5706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5705-L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5705-L5706) · [Before (L5874-L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5874-L5875)

```diff
-         } = mE, IE = (0, CE.g)(qE), cE = (0, CE.h)(qE), LE = IE !== cE && (0, CE.d)(qE, cE);
-         return (0, NE.jsxs)(hp.e, {
+         } = mk, jk = (0, Zk.h)(dk), Mk = (0, Zk.j)(dk), nk = jk !== Mk && (0, Zk.b)(dk, Mk);
+         return (0, bk.jsxs)(Pc.c, {
```

#### 497. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5885` → after: `L5716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5716) · [Before (L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5885)

```diff
-               children: DE(kl.i[qE])
+               children: Jk(Ax.e[dk])
```

#### 498. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5906` → after: `L5737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5737) · [Before (L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5906)

```diff
-                   children: (0, NE.jsx)(Ql.d, {
+                   children: (0, bk.jsx)(Ix.c, {
```

#### 499. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5930-L5932` → after: `L5761-L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5761-L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5761-L5763) · [Before (L5930-L5932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5930-L5932)

```diff
-                 children: (0, NE.jsx)(Vl.b, {
-                   text: DE((0, CE.d)(qE, (0, CE.g)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
-                     button: Vl.f
+                 children: (0, bk.jsx)(Vx.d, {
+                   text: Jk((0, Zk.b)(dk, (0, Zk.h)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
+                     button: Vx.e
```

#### 500. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5934` → after: `L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5765) · [Before (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5934)

```diff
-                   glyph: (0, CE.g)("menuBack")
+                   glyph: (0, Zk.h)("menuBack")
```

#### 501. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5940` → after: `L5771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5771) · [Before (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5940)

```diff
-             children: (0, NE.jsx)(Vl.b, {
+             children: (0, bk.jsx)(Vx.d, {
```

#### 502. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5942-L5943` → after: `L5773-L5774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5773-L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5773-L5774) · [Before (L5942-L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5942-L5943)

```diff
-                 action: DE(kl.i[EE]),
-                 button: Vl.f
+                 action: Jk(Ax.e[kk]),
+                 button: Vx.e
```

#### 503. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5945` → after: `L5776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5776) · [Before (L5945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5945)

```diff
-               glyph: (0, CE.g)(EE)
+               glyph: (0, Zk.h)(kk)
```

#### 504. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5950` → after: `L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5781) · [Before (L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5950)

```diff
-               animationDuration: `${kl.s}ms`
+               animationDuration: `${Ax.p}ms`
```

#### 505. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5962-L5963` → after: `L5793-L5794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5793-L5794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5793-L5794) · [Before (L5962-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5962-L5963)

```diff
-         } = (0, OE.F)(), uE = (0, cE.p)();
-         (0, LE.D)();
+         } = (0, hk.F)(), Qk = (0, Mk.r)();
+         (0, nk.C)();
```

#### 506. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5968-L5969` → after: `L5799-L5800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5799-L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5799-L5800) · [Before (L5968-L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5968-L5969)

```diff
-             (0, CE.w)(EE, mE);
-             const uE = (0, CE.p)(XE, EE);
+             (0, Zk.B)(kk, mk);
+             const Qk = (0, Zk.u)(Gk, kk);
```

#### 507. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5977-L5978` → after: `L5808-L5809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5808-L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5808-L5809) · [Before (L5977-L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5977-L5978)

```diff
-               const OE = (0, CE.g)("menuBack"),
-                 pE = new kl.b(OE, (0, CE.g)("menuConfirm"), (EE => (0, CE.d)(XE, EE)));
+               const hk = (0, Zk.h)("menuBack"),
+                 ck = new Ax.b(hk, (0, Zk.h)("menuConfirm"), (kk => (0, Zk.b)(Gk, kk)));
```

#### 508. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5985` → after: `L5816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5816) · [Before (L5985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5985)

```diff
-                       isDown: EE => (0, ME.D)(uE.frame.values, EE)
+                       isDown: kk => (0, ek.G)(Qk.frame.values, kk)
```

#### 509. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5987` → after: `L5818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5818) · [Before (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5987)

```diff
-                   null === (UE = EE.current) || void 0 === UE || UE.style.setProperty("width", 100 * pE.getBindHoldProgress(DE) + "%"), qE && ("bind" === qE.kind ? (IE.e.consumeButton(qE.button), mE(XE, qE.button)) : IE.e.consumeButton(OE), lE())
+                   null === (Hk = kk.current) || void 0 === Hk || Hk.style.setProperty("width", 100 * ck.getBindHoldProgress(Jk) + "%"), dk && ("bind" === dk.kind ? (jk.d.consumeButton(dk.button), mk(Gk, dk.button)) : jk.d.consumeButton(hk), xk())
```

#### 510. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L5992` → after: `L5823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5823) · [Before (L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L5992)

```diff
-                 timeoutMs: kl.s
+                 timeoutMs: Ax.p
```

#### 511. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6004` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5835) · [Before (L6004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6004)

```diff
-           }), kl.mb);
+           }), Ax.hb);
```

#### 512. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6018` → after: `L5849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5849) · [Before (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6018)

```diff
-           }), (0, NE.jsx)(il.P, {
+           }), (0, bk.jsx)(vx.S, {
```

#### 513. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6022` → after: `L5853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5853) · [Before (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6022)

```diff
-               AE(null), UE(null), (0, CE.y)()
+               Uk(null), Hk(null), (0, Zk.D)()
```

#### 514. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6025` → after: `L5856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5856) · [Before (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6025)

```diff
-           }), mE, kl.fb.map(((EE, mE) => (0, NE.jsx)(DU.e, {
+           }), mk, Ax._.map(((kk, mk) => (0, bk.jsx)(JH.d, {
```

#### 515. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6093-L6095` → after: `L5924-L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5924-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5924-L5926) · [Before (L6093-L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6093-L6095)

```diff
-           const [EE, mE] = (0, gE.useState)((() => lE.d.getActivePad()));
-           return (0, MO.c)(lE.c, (() => {
-             mE(lE.d.getActivePad())
+           const [kk, mk] = (0, Yk.useState)((() => xk.e.getActivePad()));
+           return (0, Xh.h)(xk.c, (() => {
+             mk(xk.e.getActivePad())
```

#### 516. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6097` → after: `L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5928) · [Before (L6097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6097)

```diff
-         })(), XE = AU((0, cE.p)()), uE = (0, gE.useRef)(null), pE = (0, gE.useRef)(null), UE = (0, gE.useRef)([]), DE = (0, gE.useRef)(null), qE = (0, gE.useRef)(null), [LE, eE] = (EE => {
+         })(), Gk = UH((0, Mk.r)()), Qk = (0, Yk.useRef)(null), ck = (0, Yk.useRef)(null), Hk = (0, Yk.useRef)([]), Jk = (0, Yk.useRef)(null), dk = (0, Yk.useRef)(null), [nk, Xk] = (kk => {
```

#### 517. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6099-L6100` → after: `L5930-L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5930-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5930-L5931) · [Before (L6099-L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6099-L6100)

```diff
-             const mE = (0, CE.g)("menuBack"),
-               uE = new kl.f;
+             const mk = (0, Zk.h)("menuBack"),
+               Qk = new Ax.d;
```

#### 518. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6108` → after: `L5939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5939) · [Before (L6108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6108)

```diff
-                 null === (pE = EE.current) || void 0 === pE || pE.style.setProperty("width", 100 * lE + "%"), lE >= 1 && (IE.e.consumeButton(mE), OE())
+                 null === (ck = kk.current) || void 0 === ck || ck.style.setProperty("width", 100 * xk + "%"), xk >= 1 && (jk.d.consumeButton(mk), hk())
```

#### 519. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6119-L6120` → after: `L5950-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5950-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5950-L5951) · [Before (L6119-L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6119-L6120)

```diff
-             for (const XE of ME.T) {
-               const mE = (0, ME.k)(XE),
+             for (const Gk of ek.U) {
+               const mk = (0, ek.o)(Gk),
```

#### 520. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6124` → after: `L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5955) · [Before (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6124)

```diff
-               uE.classList.toggle("Pressed", OE >= ME.r), (0, ME.F)(mE) && uE.style.setProperty("--trigger-fill", `${Math.round(100*OE)}%`)
+               Qk.classList.toggle("Pressed", hk >= ek.w), (0, ek.J)(mk) && Qk.style.setProperty("--trigger-fill", `${Math.round(100*hk)}%`)
```

#### 521. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6127` → after: `L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5958) · [Before (L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6127)

```diff
-             eU(DE.current, EE.leftStick, mE.left.deadzone, EE.values[(0, ME.k)("LS")] >= ME.r), eU(qE.current, EE.rightStick, mE.right.deadzone, EE.values[(0, ME.k)("RS")] >= ME.r)
+             XH(Jk.current, kk.leftStick, mk.left.deadzone, kk.values[(0, ek.o)("LS")] >= ek.w), XH(dk.current, kk.rightStick, mk.right.deadzone, kk.values[(0, ek.o)("RS")] >= ek.w)
```

#### 522. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6129` → after: `L5960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5960) · [Before (L6129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6129)

```diff
-           return mE || EE((0, ME.p)()), lE.d.onFrame(EE)
+           return mk || kk((0, ek.u)()), xk.e.onFrame(kk)
```

#### 523. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6138` → after: `L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5969) · [Before (L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6138)

```diff
-         const AE = kl.cb.find((EE => EE.value === (null === mE || void 0 === mE ? void 0 : mE.family)));
+         const Uk = Ax.X.find((kk => kk.value === (null === mk || void 0 === mk ? void 0 : mk.family)));
```

#### 524. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6158` → after: `L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R5989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L5989) · [Before (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6158)

```diff
-             }), (mE || LE) && (0, NE.jsx)(il.f, {
+             }), (mk || nk) && (0, bk.jsx)(vx.d, {
```

#### 525. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6170` → after: `L6001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6001) · [Before (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6170)

```diff
-             children: [(0, NE.jsx)(Vl.b, {
+             children: [(0, bk.jsx)(Vx.d, {
```

#### 526. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6172` → after: `L6003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6003) · [Before (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6172)

```diff
-                 button: Vl.f
+                 button: Vx.e
```

#### 527. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6174` → after: `L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6005) · [Before (L6174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6174)

```diff
-               glyph: (0, CE.g)("menuBack")
+               glyph: (0, Zk.h)("menuBack")
```

#### 528. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6187-L6189` → after: `L6018-L6020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6018-L6020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6018-L6020) · [Before (L6187-L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6187-L6189)

```diff
-               children: ME.T.map((EE => {
-                 const XE = (0, ME.k)(EE);
-                 return (0, NE.jsx)(hp.e, {
+               children: ek.U.map((kk => {
+                 const Gk = (0, ek.o)(kk);
+                 return (0, bk.jsx)(Pc.c, {
```

#### 529. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6194` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6025) · [Before (L6194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6194)

```diff
-                   className: (0, ME.F)(XE) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
+                   className: (0, ek.J)(Gk) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
```

#### 530. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6212` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6043) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6212)

```diff
-         } = (0, OE.F)(), mE = (0, cE.p)(), [XE, uE] = (0, gE.useState)(!1);
+         } = (0, hk.F)(), mk = (0, Mk.r)(), [Gk, Qk] = (0, Yk.useState)(!1);
```

#### 531. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6217` → after: `L6048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6048) · [Before (L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6217)

```diff
-           }), kl.mb);
+           }), Ax.hb);
```

#### 532. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6228-L6229` → after: `L6059-L6060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6059-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6059-L6060) · [Before (L6228-L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6228-L6229)

```diff
-             range: kl.gb,
-             format: kl.L
+             range: Ax.ab,
+             format: Ax.J
```

#### 533. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6233-L6234` → after: `L6064-L6065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6064-L6065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6064-L6065) · [Before (L6233-L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6233-L6234)

```diff
-             range: kl.gb,
-             format: kl.L
+             range: Ax.ab,
+             format: Ax.J
```

#### 534. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6238-L6239` → after: `L6069-L6070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6069-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6069-L6070) · [Before (L6238-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6238-L6239)

```diff
-             range: kl.k,
-             format: kl.L
+             range: Ax.h,
+             format: Ax.J
```

#### 535. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6243` → after: `L6074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6074) · [Before (L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6243)

```diff
-             options: kl.Z,
+             options: Ax.U,
```

#### 536. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6246` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6077) · [Before (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6246)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 537. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6250` → after: `L6081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6081) · [Before (L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6250)

```diff
-           }), (0, NE.jsx)(nl.d, {
+           }), (0, bk.jsx)(Wx.b, {
```

#### 538. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6254` → after: `L6085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6085) · [Before (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6254)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 539. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6258` → after: `L6089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6089) · [Before (L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6258)

```diff
-           }), (0, NE.jsx)(nl.d, {
+           }), (0, bk.jsx)(Wx.b, {
```

#### 540. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6262` → after: `L6093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6093) · [Before (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6262)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 541. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6269-L6270` → after: `L6100-L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6100-L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6100-L6101) · [Before (L6269-L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6269-L6270)

```diff
-             range: kl.B,
-             format: kl.G
+             range: Ax.w,
+             format: Ax.C
```

#### 542. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6276-L6278` → after: `L6107-L6109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6107-L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6107-L6109) · [Before (L6276-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6276-L6278)

```diff
-             range: kl.B,
-             format: kl.G
-           }), (0, NE.jsx)(nl.d, {
+             range: Ax.w,
+             format: Ax.C
+           }), (0, bk.jsx)(Wx.b, {
```

#### 543. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6282` → after: `L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6113) · [Before (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6282)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 544. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6289` → after: `L6120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6120) · [Before (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6289)

```diff
-             options: kl.jb,
+             options: Ax.db,
```

#### 545. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6292` → after: `L6123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6123) · [Before (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6292)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 546. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6300` → after: `L6131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6131) · [Before (L6300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6300)

```diff
-             options: kl.cb,
+             options: Ax.X,
```

#### 547. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6303` → after: `L6134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6134) · [Before (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6303)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 548. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6307` → after: `L6138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6138) · [Before (L6307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6307)

```diff
-           }), (0, NE.jsx)(nl.d, {
+           }), (0, bk.jsx)(Wx.b, {
```

#### 549. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6311` → after: `L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6142) · [Before (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6311)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 550. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6315` → after: `L6146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6146) · [Before (L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6315)

```diff
-           }), (0, NE.jsx)(nl.d, {
+           }), (0, bk.jsx)(Wx.b, {
```

#### 551. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6319` → after: `L6150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6150) · [Before (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6319)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 552. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6326-L6328` → after: `L6157-L6159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6157-L6159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6157-L6159) · [Before (L6326-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6326-L6328)

```diff
-             range: kl.y,
-             format: kl.L
-           }), (0, NE.jsx)(nl.d, {
+             range: Ax.u,
+             format: Ax.J
+           }), (0, bk.jsx)(Wx.b, {
```

#### 553. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6332` → after: `L6163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6163) · [Before (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6332)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 554. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6336` → after: `L6167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6167) · [Before (L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6336)

```diff
-           }), (0, NE.jsx)(nl.d, {
+           }), (0, bk.jsx)(Wx.b, {
```

#### 555. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6340` → after: `L6171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6171) · [Before (L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6340)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 556. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6346-L6348` → after: `L6177-L6179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6177-L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6177-L6179) · [Before (L6346-L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6346-L6348)

```diff
-               children: [CE.f.map((XE => (0, NE.jsx)(nl.d, {
-                 label: EE(kl.T[XE]),
-                 checked: (0, CE.u)(XE, mE),
+               children: [Zk.f.map((Gk => (0, bk.jsx)(Wx.b, {
+                 label: kk(Ax.O[Gk]),
+                 checked: (0, Zk.z)(Gk, mk),
```

#### 557. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6350` → after: `L6181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6181) · [Before (L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6350)

```diff
-                   uE(!(0, CE.B)(XE, EE))
+                   Qk(!(0, Zk.J)(Gk, kk))
```

#### 558. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6366` → after: `L6197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6197) · [Before (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6366)

```diff
-             options: kl.$,
+             options: Ax.V,
```

#### 559. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6369` → after: `L6200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6200) · [Before (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6369)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 560. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6376` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6207) · [Before (L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6376)

```diff
-             options: kl.S,
+             options: Ax.N,
```

#### 561. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6379` → after: `L6210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6210) · [Before (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6379)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 562. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6386` → after: `L6217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6217) · [Before (L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6386)

```diff
-             options: kl.eb,
+             options: Ax.Y,
```

#### 563. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6389` → after: `L6220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6220) · [Before (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6389)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 564. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6396` → after: `L6227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6227) · [Before (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6396)

```diff
-             options: kl.X,
+             options: Ax.R,
```

#### 565. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6399` → after: `L6230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6230) · [Before (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6399)

```diff
-               (0, cE.m)({
+               (0, Mk.p)({
```

#### 566. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6409-L6410` → after: `L6240-L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6240-L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6240-L6241) · [Before (L6409-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6409-L6410)

```diff
-     for (const HU of (0, pE.o)()) HU.connected ? lE.d.handleConnectionEvent(HU) : lE.d.handleDisconnectionEvent(HU);
-     const JU = () => null !== lE.d.getActivePad(),
+     for (const RH of (0, ck.v)()) RH.connected ? xk.e.handleConnectionEvent(RH) : xk.e.handleDisconnectionEvent(RH);
+     const pH = () => null !== xk.e.getActivePad(),
```

#### 567. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6420` → after: `L6251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6251) · [Before (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6420)

```diff
-   11974: (EE, mE, XE) => {
+   12195: (kk, mk, Gk) => {
```

#### 568. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6422-L6423` → after: `L6253-L6254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6253-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6253-L6254) · [Before (L6422-L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6422-L6423)

```diff
-       e: () => DE,
-       i: () => qE
+       c: () => Jk,
+       f: () => dk
```

#### 569. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6425-L6426` → after: `L6256-L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6256-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6256-L6257) · [Before (L6425-L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6425-L6426)

```diff
-     var uE = XE(1955),
-       OE = XE(1947);
+     var Qk = Gk(1868),
+       hk = Gk(1865);
```

#### 570. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6434` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6265) · [Before (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6434)

```diff
-         const XE = (0, uE.b)(EE);
+         const Gk = (0, Qk.d)(kk);
```

#### 571. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6437-L6438` → after: `L6268-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6268-L6269) · [Before (L6437-L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6437-L6438)

```diff
-         if ((0, OE.d)(EE)) return "nintendo";
-         const DE = `${EE} ${null!==mE&&void 0!==mE?mE:""}`.toLowerCase();
+         if ((0, hk.e)(kk)) return "nintendo";
+         const Jk = `${kk} ${null!==mk&&void 0!==mk?mk:""}`.toLowerCase();
```

#### 572. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6443` → after: `L6274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6274) · [Before (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6443)

```diff
-         return (null === (mE = (0, uE.b)(EE)) || void 0 === mE ? void 0 : mE.vendor) === lE
+         return (null === (mk = (0, Qk.d)(kk)) || void 0 === mk ? void 0 : mk.vendor) === xk
```

#### 573. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6446` → after: `L6277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6277) · [Before (L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6446)

```diff
-   12033: (EE, mE, XE) => {
+   12247: (kk, mk, Gk) => {
```

#### 574. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6448-L6449` → after: `L6279-L6280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6279-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6279-L6280) · [Before (L6448-L6449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6448-L6449)

```diff
-       e: () => qE,
-       h: () => UE
+       d: () => dk,
+       e: () => Hk
```

#### 575. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6451` → after: `L6282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6282) · [Before (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6451)

```diff
-     var uE = XE(11971);
+     var Qk = Gk(12190);
```

#### 576. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6459` → after: `L6290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6290) · [Before (L6459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6459)

```diff
-         this.consumers = new Map, this.activeName = null, this.held = new Array(uE.P).fill(!1), this.previousHeld = new Array(uE.P).fill(!1), this.consumedButtons = new Array(uE.P).fill(!1), this.suppressedReleases = new Array(uE.P).fill(!1), this.wakeOwned = new Array(uE.P).fill … [truncated]
+         this.consumers = new Map, this.activeName = null, this.held = new Array(Qk.S).fill(!1), this.previousHeld = new Array(Qk.S).fill(!1), this.consumedButtons = new Array(Qk.S).fill(!1), this.suppressedReleases = new Array(Qk.S).fill(!1), this.wakeOwned = new Array(Qk.S).fill … [truncated]
```

#### 577. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6462` → after: `L6293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6293) · [Before (L6462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6462)

```diff
-         return this.consumers.has(EE.name) && console.warn(`Controller consumer "${EE.name}" registered twice; the newer one replaces it.`), this.consumers.set(EE.name, EE), () => {
+         return this.consumers.has(kk.name) && console.warn(`Controller consumer "${kk.name}" registered twice; the newer one replaces it.`), this.consumers.set(kk.name, kk), () => {
```

#### 578. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6471` → after: `L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6302) · [Before (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6471)

```diff
-         return this.held[(0, uE.k)(EE)]
+         return this.held[(0, Qk.o)(kk)]
```

#### 579. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6480` → after: `L6311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6311) · [Before (L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6480)

```diff
-         this.deactivateCurrent(), this.activeName = null, this.held = new Array(uE.P).fill(!1), this.previousHeld = new Array(uE.P).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickCons … [truncated]
+         this.deactivateCurrent(), this.activeName = null, this.held = new Array(Qk.S).fill(!1), this.previousHeld = new Array(Qk.S).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickCons … [truncated]
```

#### 580. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6484-L6485` → after: `L6315-L6316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6315-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6315-L6316) · [Before (L6484-L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6484-L6485)

```diff
-         this.lastFrame = EE, this.previousHeld = this.held, this.held = (0, uE.n)(EE.values, this.previousHeld);
-         for (let pE = 0; pE < uE.P; pE++) this.suppressedReleases[pE] = !this.held[pE] && this.consumedButtons[pE], this.held[pE] || (this.consumedButtons[pE] = !1), this.wakeOwned[pE] && (this.held[pE] ? (this.consumedButtons[pE] = !0, this.wakeOwned[pE] = !1) : EE.values[pE] <  … [truncated]
+         this.lastFrame = kk, this.previousHeld = this.held, this.held = (0, Qk.s)(kk.values, this.previousHeld);
+         for (let ck = 0; ck < Qk.S; ck++) this.suppressedReleases[ck] = !this.held[ck] && this.consumedButtons[ck], this.held[ck] || (this.consumedButtons[ck] = !1), this.wakeOwned[ck] && (this.held[ck] ? (this.consumedButtons[ck] = !0, this.wakeOwned[ck] = !1) : kk.values[ck] <  … [truncated]
```

#### 581. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6495` → after: `L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6326) · [Before (L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6495)

```diff
-             XE = null !== (lE = null === OE || void 0 === OE || null === (UE = OE.peek) || void 0 === UE ? void 0 : UE.call(OE)) && void 0 !== lE ? lE : null,
+             Gk = null !== (xk = null === hk || void 0 === hk || null === (Hk = hk.peek) || void 0 === Hk ? void 0 : Hk.call(hk)) && void 0 !== xk ? xk : null,
```

#### 582. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6497` → after: `L6328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6328) · [Before (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6497)

```diff
-             DE = XE && (XE.over === EE || pE) ? XE : null,
+             Jk = Gk && (Gk.over === kk || ck) ? Gk : null,
```

#### 583. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6499-L6500` → after: `L6330-L6331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6330-L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6330-L6331) · [Before (L6499-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6499-L6500)

```diff
-           this.deactivateCurrent(null !== DE, null !== LE), this.activeName = null !== (CE = null === OE || void 0 === OE ? void 0 : OE.name) && void 0 !== CE ? CE : null, null === EE || this.handOffPending || this.consumeAllHeld();
-           const ME = null === (IE = null !== DE && void 0 !== DE ? DE : LE) || void 0 === IE ? void 0 : IE.stick;
+           this.deactivateCurrent(null !== Jk, null !== nk), this.activeName = null !== (Zk = null === hk || void 0 === hk ? void 0 : hk.name) && void 0 !== Zk ? Zk : null, null === kk || this.handOffPending || this.consumeAllHeld();
+           const ek = null === (jk = null !== Jk && void 0 !== Jk ? Jk : nk) || void 0 === jk ? void 0 : jk.stick;
```

#### 584. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6506` → after: `L6337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6337) · [Before (L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6506)

```diff
-           for (let OE = 0; OE < uE.P; OE++) this.previousHeld[OE] && !this.held[OE] && (this.suppressedReleases[OE] = !0)
+           for (let hk = 0; hk < Qk.S; hk++) this.previousHeld[hk] && !this.held[hk] && (this.suppressedReleases[hk] = !0)
```

#### 585. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6512` → after: `L6343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6343) · [Before (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6512)

```diff
-         for (let OE = 0; OE < uE.P; OE++) {
+         for (let hk = 0; hk < Qk.S; hk++) {
```

#### 586. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6514-L6515` → after: `L6345-L6346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6345-L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6345-L6346) · [Before (L6514-L6515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6514-L6515)

```diff
-           const pE = uE.T[OE];
-           (null !== (mE = null === (XE = EE.wakePressActs) || void 0 === XE ? void 0 : XE.call(EE, pE)) && void 0 !== mE ? mE : lE.includes(pE)) || (this.held[OE] ? this.consumedButtons[OE] = !0 : this.lastFrame.values[OE] >= uE.K && (this.wakeOwned[OE] = !0))
+           const ck = Qk.U[hk];
+           (null !== (mk = null === (Gk = kk.wakePressActs) || void 0 === Gk ? void 0 : Gk.call(kk, ck)) && void 0 !== mk ? mk : xk.includes(ck)) || (this.held[hk] ? this.consumedButtons[hk] = !0 : this.lastFrame.values[hk] >= Qk.N && (this.wakeOwned[hk] = !0))
```

#### 587. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6536` → after: `L6367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6367) · [Before (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6536)

```diff
-         for (let OE = 0; OE < uE.P; OE++) this.held[OE] && (this.consumedButtons[OE] = !0);
+         for (let hk = 0; hk < Qk.S; hk++) this.held[hk] && (this.consumedButtons[hk] = !0);
```

#### 588. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6547` → after: `L6378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6378) · [Before (L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6547)

```diff
-         const mE = (0, uE.k)(EE);
+         const mk = (0, Qk.o)(kk);
```

#### 589. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6553-L6554` → after: `L6384-L6385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6384-L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6384-L6385) · [Before (L6553-L6554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6553-L6554)

```diff
-           UE = OE ? new Array(uE.P).fill(!0) : [...this.consumedButtons],
-           DE = OE ? UE : [...this.suppressedReleases],
+           Hk = hk ? new Array(Qk.S).fill(!0) : [...this.consumedButtons],
+           Jk = hk ? Hk : [...this.suppressedReleases],
```

#### 590. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6561` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6392) · [Before (L6561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6561)

```diff
-             const mE = (0, uE.k)(EE);
+             const mk = (0, Qk.o)(kk);
```

#### 591. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6565` → after: `L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6396) · [Before (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6565)

```diff
-             const mE = (0, uE.k)(EE);
+             const mk = (0, Qk.o)(kk);
```

#### 592. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6569` → after: `L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6400) · [Before (L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6569)

```diff
-             const mE = (0, uE.k)(EE);
+             const mk = (0, Qk.o)(kk);
```

#### 593. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6573` → after: `L6404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6404) · [Before (L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6573)

```diff
-             const XE = (0, uE.k)(mE);
+             const Gk = (0, Qk.o)(mk);
```

#### 594. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6589` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6420) · [Before (L6589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6589)

```diff
-   12011: (EE, mE, XE) => {
+   12231: (kk, mk, Gk) => {
```

#### 595. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6591-L6592` → after: `L6422-L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6422-L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6422-L6423) · [Before (L6591-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6591-L6592)

```diff
-       e: () => cE.d,
-       f: () => cE.e,
+       d: () => Mk.i,
+       e: () => Mk.k,
```

#### 596. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6596` → after: `L6426-L6427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6426-L6427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6426-L6427) · [Before (L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6596)

```diff
-       p: () => sE
+       p: () => Sk,
+       r: () => uk
```

#### 597. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6598-L6608` → after: `L6429-L6439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6429-L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6429-L6439) · [Before (L6598-L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6598-L6608)

```diff
-     var uE = XE(86),
-       OE = XE(1109),
-       pE = XE(33),
-       lE = XE(1979),
-       UE = XE(51),
-       DE = XE(12013),
-       qE = XE(11971),
-       CE = XE(12004),
-       IE = XE(11968),
-       cE = XE(2628),
-       LE = XE(12021);
+     var Qk = Gk(68),
+       hk = Gk(1055),
+       ck = Gk(27),
+       xk = Gk(1905),
+       Hk = Gk(39),
+       Jk = Gk(12234),
+       dk = Gk(12190),
+       Zk = Gk(12224),
+       jk = Gk(12186),
+       Mk = Gk(2573),
+       nk = Gk(12237);
```

#### 598. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6646-L6648` → after: `L6477-L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6477-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6477-L6479) · [Before (L6646-L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6646-L6648)

```diff
-       oE = EE => mE => "number" === typeof mE && Number.isFinite(mE) ? (0, LE.u)(mE, EE) : void 0,
-       JE = EE => "boolean" === typeof EE ? EE : void 0,
-       TE = EE => mE => (0, OE.i)(EE, mE) ? mE : void 0,
+       lk = kk => mk => "number" === typeof mk && Number.isFinite(mk) ? (0, nk.t)(mk, kk) : void 0,
+       pk = kk => "boolean" === typeof kk ? kk : void 0,
+       qk = kk => mk => (0, hk.k)(kk, mk) ? mk : void 0,
```

#### 599. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6650-L6652` → after: `L6481-L6483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6481-L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6481-L6483) · [Before (L6650-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6650-L6652)

```diff
-         lookSensitivityX: oE(LE.gb),
-         lookSensitivityY: oE(LE.gb),
-         aimLookSensitivity: oE(LE.k),
+         lookSensitivityX: lk(nk.ab),
+         lookSensitivityY: lk(nk.ab),
+         aimLookSensitivity: lk(nk.h),
```

#### 600. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6655-L6657` → after: `L6486-L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6486-L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6486-L6488) · [Before (L6655-L6657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6655-L6657)

```diff
-         lookCurve: TE(qE.G),
-         lookDeadzone: oE(LE.B),
-         moveDeadzone: oE(LE.B),
+         lookCurve: qk(dk.K),
+         lookDeadzone: lk(nk.w),
+         moveDeadzone: lk(nk.w),
```

#### 601. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6666` → after: `L6497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6497) · [Before (L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6666)

```diff
-         cursorSpeed: oE(LE.y),
+         cursorSpeed: lk(nk.u),
```

#### 602. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6668` → after: `L6499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6499) · [Before (L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6668)

```diff
-         buttonRepeat: TE(qE.l),
+         buttonRepeat: qk(dk.q),
```

#### 603. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6677` → after: `L6508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6508) · [Before (L6677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6677)

```diff
-         gyroSensitivity: oE(LE.P),
+         gyroSensitivity: lk(nk.M),
```

#### 604. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6679` → after: `L6510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6510) · [Before (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6679)

```diff
-         gyroButton: TE(qE.T),
+         gyroButton: qk(dk.U),
```

#### 605. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6704` → after: `L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6535) · [Before (L6704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6704)

```diff
-         for (const [XE, uE] of Object.entries(EE)) Object.prototype.hasOwnProperty.call(CE.g, XE) && (0, OE.i)(qE.T, uE) && (mE[XE] = uE);
+         for (const [Gk, Qk] of Object.entries(kk)) Object.prototype.hasOwnProperty.call(Zk.j, Gk) && (0, hk.k)(dk.U, Qk) && (mk[Gk] = Qk);
```

#### 606. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6710` → after: `L6541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6541) · [Before (L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6710)

```diff
-         0 !== Object.keys(mE).length ? UE.f.setItem(eE, mE) : UE.f.removeItem(eE)
+         0 !== Object.keys(mk).length ? Hk.j.setItem(Xk, mk) : Hk.j.removeItem(Xk)
```

#### 607. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6713` → after: `L6544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6544) · [Before (L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6713)

```diff
-         const EE = UE.f.getItem(eE),
+         const kk = Hk.j.getItem(Xk),
```

#### 608. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6715` → after: `L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6546) · [Before (L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6715)

```diff
-             const mE = "object" === typeof EE && null !== EE ? EE : {},
+             const mk = "object" === typeof kk && null !== kk ? kk : {},
```

#### 609. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6725` → after: `L6556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6556) · [Before (L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6725)

```diff
-             return uE.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${uE.join(", ")}`), XE
+             return Qk.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${Qk.join(", ")}`), Gk
```

#### 610. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6750` → after: `L6581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6581) · [Before (L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6750)

```diff
-         return "auto" !== XE ? XE : null !== (EE = null === (mE = IE.d.getActivePad()) || void 0 === mE ? void 0 : mE.family) && void 0 !== EE ? EE : "xbox"
+         return "auto" !== Gk ? Gk : null !== (kk = null === (mk = jk.e.getActivePad()) || void 0 === mk ? void 0 : mk.family) && void 0 !== kk ? kk : "xbox"
```

#### 611. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6761` → after: `L6592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6592) · [Before (L6761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6761)

```diff
-           pE.n.DI(cE.e, zE), AE.some((mE => EE[mE] !== zE[mE])) && pE.n.DI(cE.d, zE)
+           ck.l.Ij(Mk.k, Ik), Uk.some((mk => kk[mk] !== Ik[mk])) && ck.l.Ij(Mk.i, Ik)
```

#### 612. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6766` → after: `L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6597) · [Before (L6766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6766)

```diff
-         return (0, lE.c)(cE.e, mE), EE
+         return (0, xk.h)(Mk.k, mk), kk
```

#### 613. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6769` → after: `L6600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6600) · [Before (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6769)

```diff
-   12463: (EE, mE, XE) => {
+   12696: (kk, mk, Gk) => {
```

#### 614. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6771` → after: `L6602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6602) · [Before (L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6771)

```diff
-       c: () => OE
+       b: () => hk
```

#### 615. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6776` → after: `L6607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6607) · [Before (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6776)

```diff
-   11968: (EE, mE, XE) => {
+   12186: (kk, mk, Gk) => {
```

#### 616. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6778-L6779` → after: `L6609-L6610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6609-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6609-L6610) · [Before (L6778-L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6778-L6779)

```diff
-       c: () => IE.b,
-       d: () => eE
+       c: () => jk.e,
+       e: () => Xk
```

#### 617. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6781-L6790` → after: `L6612-L6621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6612-L6621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6612-L6621) · [Before (L6781-L6790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6781-L6790)

```diff
-     var uE = XE(11971),
-       OE = XE(11974),
-       pE = XE(11977),
-       lE = XE(11983),
-       UE = XE(1937),
-       DE = XE(1962),
-       qE = XE(1947),
-       CE = XE(11988),
-       IE = XE(2628);
-     const cE = pE.h.max,
+     var Qk = Gk(12190),
+       hk = Gk(12195),
+       ck = Gk(12203),
+       xk = Gk(12206),
+       Hk = Gk(1852),
+       Jk = Gk(1883),
+       dk = Gk(1865),
+       Zk = Gk(12208),
+       jk = Gk(2573);
+     const Mk = ck.e.max,
```

#### 618. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6792-L6793` → after: `L6623-L6624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6623-L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6623-L6624) · [Before (L6792-L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6792-L6793)

```diff
-         const mE = new Array(uE.P).fill(0);
-         for (let XE = 0; XE < uE.P && XE < EE.buttons.length; XE++) {
+         const mk = new Array(Qk.S).fill(0);
+         for (let Gk = 0; Gk < Qk.S && Gk < kk.buttons.length; Gk++) {
```

#### 619. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6795` → after: `L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6626) · [Before (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6795)

```diff
-           mE[XE] = OE.pressed && !(0, uE.F)(XE) ? Math.max(OE.value, uE.r) : OE.value
+           mk[Gk] = hk.pressed && !(0, Qk.J)(Gk) ? Math.max(hk.value, Qk.w) : hk.value
```

#### 620. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6802-L6803` → after: `L6633-L6634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6633-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6633-L6634) · [Before (L6802-L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6802-L6803)

```diff
-           x: null !== (XE = EE.axes[mE]) && void 0 !== XE ? XE : 0,
-           y: null !== (uE = EE.axes[mE + 1]) && void 0 !== uE ? uE : 0
+           x: null !== (Gk = kk.axes[mk]) && void 0 !== Gk ? Gk : 0,
+           y: null !== (Qk = kk.axes[mk + 1]) && void 0 !== Qk ? Qk : 0
```

#### 621. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6809` → after: `L6640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6640) · [Before (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6809)

```diff
-         this.readGamepads = EE, this.requireTrustedPads = mE, this.nativeReader = XE, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, thi … [truncated]
+         this.readGamepads = kk, this.requireTrustedPads = mk, this.nativeReader = Gk, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, thi … [truncated]
```

#### 622. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6813` → after: `L6644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6644) · [Before (L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6813)

```diff
-         }, this.KI = EE => {
+         }, this.kM = kk => {
```

#### 623. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6820` → after: `L6651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6651) · [Before (L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6820)

```diff
-             this.anyPadConnected && (this.rafId = requestAnimationFrame(this.KI))
+             this.anyPadConnected && (this.rafId = requestAnimationFrame(this.kM))
```

#### 624. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6858` → after: `L6689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6689) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6858)

```diff
-         return mE && mE.id === this.activeInfo.id ? EE : null
+         return mk && mk.id === this.activeInfo.id ? kk : null
```

#### 625. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6889-L6891` → after: `L6720-L6722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6720-L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6720-L6722) · [Before (L6889-L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6889-L6891)

```diff
-             AE = "standard" === XE.mapping ? 0 : pE.n,
-             PE = null === OE.lastPollMs ? 0 : Math.min(Math.max(0, EE - OE.lastPollMs), pE.l);
-           OE.lastPollMs = EE, OE.leftInBandMs = Math.hypot(CE.x, CE.y) < cE ? null === OE.leftInBandMs ? 0 : OE.leftInBandMs + PE : null, OE.rightInBandMs = Math.hypot(eE.x, eE.y) < cE ? null === OE.rightInBandMs ? 0 : OE.rightInBandMs + PE : null, !OE.leftSettled && null !== OE. … [truncated]
+             Uk = "standard" === Gk.mapping ? 0 : ck.j,
+             gk = null === hk.lastPollMs ? 0 : Math.min(Math.max(0, kk - hk.lastPollMs), ck.h);
+           hk.lastPollMs = kk, hk.leftInBandMs = Math.hypot(Zk.x, Zk.y) < Mk ? null === hk.leftInBandMs ? 0 : hk.leftInBandMs + gk : null, hk.rightInBandMs = Math.hypot(Xk.x, Xk.y) < Mk ? null === hk.rightInBandMs ? 0 : hk.rightInBandMs + gk : null, !hk.leftSettled && null !== hk. … [truncated]
```

#### 626. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6893` → after: `L6724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6724) · [Before (L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6893)

```diff
-             TE = (0, uE.n)(oE, OE.held),
+             qk = (0, Qk.s)(lk, hk.held),
```

#### 627. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6912` → after: `L6743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6743) · [Before (L6912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6912)

```diff
-         const AE = null !== (XE = null === (OE = UE) || void 0 === OE ? void 0 : OE.slot.held) && void 0 !== XE ? XE : [],
+         const Uk = null !== (Gk = null === (hk = Hk) || void 0 === hk ? void 0 : hk.slot.held) && void 0 !== Gk ? Gk : [],
```

#### 628. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6926` → after: `L6757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6757) · [Before (L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6926)

```diff
-           const lE = (0, uE.p)(mE);
+           const xk = (0, Qk.u)(mk);
```

#### 629. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6933` → after: `L6764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6764) · [Before (L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6933)

```diff
-         return mE && (0, qE.g)(mE) ? (0, CE.d)(mE) : mE
+         return mk && (0, dk.g)(mk) ? (0, Zk.b)(mk) : mk
```

#### 630. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6941` → after: `L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6772) · [Before (L6941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6941)

```diff
-         return this.requireTrustedPads ? null : (0, lE.i)(EE)
+         return this.requireTrustedPads ? null : (0, xk.e)(kk)
```

#### 631. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6944` → after: `L6775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6775) · [Before (L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6944)

```diff
-         if ((0, UE.j)(EE.id)) return !1;
+         if ((0, Hk.h)(kk.id)) return !1;
```

#### 632. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6946` → after: `L6777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6777) · [Before (L6946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6946)

```diff
-         return (0, UE.d)(EE, this.androidChromium) ? mE : (this.warnedNonStandardIds.has(EE.id) || (this.warnedNonStandardIds.add(EE.id), console.warn(`Controller "${EE.id}" has no standard button mapping, so it is ignored.`)), mE && (0, DE.d)(EE), !1)
+         return (0, Hk.c)(kk, this.androidChromium) ? mk : (this.warnedNonStandardIds.has(kk.id) || (this.warnedNonStandardIds.add(kk.id), console.warn(`Controller "${kk.id}" has no standard button mapping, so it is ignored.`)), mk && (0, Jk.d)(kk), !1)
```

#### 633. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6952` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6783) · [Before (L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6952)

```diff
-           family: (0, OE.e)(EE.id, EE.vendorName)
+           family: (0, hk.c)(kk.id, kk.vendorName)
```

#### 634. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6964` → after: `L6795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6795) · [Before (L6964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6964)

```diff
-         this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.KI))
+         this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.kM))
```

#### 635. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6966` → after: `L6797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6797) · [Before (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6966)

```diff
-     }(lE.g, !0);
+     }(xk.d, !0);
```

#### 636. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6969` → after: `L6800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6800) · [Before (L6969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6969)

```diff
-   12477: (EE, mE, XE) => {
+   12708: (kk, mk, Gk) => {
```

#### 637. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6971` → after: `L6802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6802) · [Before (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6971)

```diff
-       b: () => uE
+       c: () => Qk
```

#### 638. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6988` → after: `L6819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6819) · [Before (L6988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6988)

```diff
-   12592: (EE, mE, XE) => {
+   12822: (kk, mk, Gk) => {
```

#### 639. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6990-L6991` → after: `L6821-L6822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6821-L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6821-L6822) · [Before (L6990-L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6990-L6991)

```diff
-       e: () => lE,
-       h: () => UE
+       c: () => xk,
+       d: () => Hk
```

#### 640. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6993-L6994` → after: `L6824-L6825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6824-L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6824-L6825) · [Before (L6993-L6994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6993-L6994)

```diff
-     var uE = XE(33),
-       OE = XE(12580);
+     var Qk = Gk(27),
+       hk = Gk(12812);
```

#### 641. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6998` → after: `L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6829) · [Before (L6998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L6998)

```diff
-         EE !== pE && (pE = EE, uE.n.DI(OE.j, pE))
+         kk !== ck && (ck = kk, Qk.l.Ij(hk.j, ck))
```

#### 642. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7001` → after: `L6832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6832) · [Before (L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L7001)

```diff
-   12583: (EE, mE, XE) => {
+   12816: (kk, mk, Gk) => {
```

#### 643. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7003-L7004` → after: `L6834-L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6834-L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6834-L6835) · [Before (L7003-L7004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L7003-L7004)

```diff
-       b: () => UE,
-       c: () => DE
+       c: () => Hk,
+       d: () => Jk
```

#### 644. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7006-L7007` → after: `L6837-L6838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6837-L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6837-L6838) · [Before (L7006-L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L7006-L7007)

```diff
-     var uE = XE(33),
-       OE = XE(12580);
+     var Qk = Gk(27),
+       hk = Gk(12812);
```

#### 645. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7015` → after: `L6846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6846) · [Before (L7015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L7015)

```diff
-         }, uE.n.DI(OE.n, pE))
+         }, Qk.l.Ij(hk.k, ck))
```

#### 646. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7018` → after: `L6849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6849) · [Before (L7018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L7018)

```diff
-   12597: (EE, mE, XE) => {
+   12831: (kk, mk, Gk) => {
```

#### 647. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7020-L7021` → after: `L6851-L6852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba291012b4bf1e0d7a61de24a16eff80151a4ba6...build/bloxd.io/n07lhx.7a0e17e6#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6851-L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/n07lhx.7a0e17e6/bundles/bloxd.io/chunks/js/controller.js#L6851-L6852) · [Before (L7020-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba291012b4bf1e0d7a61de24a16eff80151a4ba6/bundles/bloxd.io/chunks/js/controller.js#L7020-L7021)

```diff
-       c: () => lE,
-       e: () => UE
+       e: () => xk,
+       h: () => Hk
```
