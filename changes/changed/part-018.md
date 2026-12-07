# Changed — Bundle Modifications Report (Part 018 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `18 / 84` (**277** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L304-L315` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L15-L17) · [Before (L304-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L304-L315)

```diff
-       receiveHint(FF) {
-         const cF = this.view.hint,
-           IF = OF(this.view.nextHintAt, performance.now() + FF.santaHintNextInMs, 1e3),
-           KF = IF > this.view.nextHintAt,
-           sF = !cF || cF.santaHintContract !== FF.santaHintContract || cF.santaHintDistrict !== FF.santaHintDistrict || cF.santaHintCircleX !== FF.santaHintCircleX || cF.santaHintCircleZ !== FF.santaHintCircleZ,
-           AF = "hunting" === FF.santaHintState && (KF || sF) ? this.view.pulse + 1 : this.view.pulse;
-         AF !== this.view.pulse && (this.targetFreshAt = performance.now()), this.YG({
-           ...this.view,
-           hint: FF,
-           nextHintAt: IF,
-           pulse: AF
-         }), this.restartCountdown()
+       static GetNearPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L317-L336` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L19-L21) · [Before (L317-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L317-L336)

```diff
-       receiveStatus(FF) {
-         var cF, IF;
-         const KF = performance.now(),
-           sF = OF(this.view.endsAt, KF + FF.santaStatusMsLeft),
-           AF = FF.santaStatusNaughtyMs > 0 ? OF(this.view.naughtyEndsAt, KF + FF.santaStatusNaughtyMs) : 0,
-           uF = 0 !== AF && 0 === this.view.naughtyEndsAt,
-           iF = null !== (cF = FF.santaStatusTreeLitInMs) && void 0 !== cF ? cF : null,
-           bF = null === iF ? 0 : OF(this.view.treeLitAt, KF + iF),
-           oF = !0 === FF.santaStatusRush,
-           rF = oF && 0 === this.view.rushBannerAt ? KF : this.view.rushBannerAt;
-         this.YG({
-           ...this.view,
-           status: FF,
-           endsAt: sF,
-           naughtyEndsAt: AF,
-           treeLitAt: bF,
- ... (4 more removed lines; see GitHub link above)
+       static GetFarPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L338-L341` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L23-L25) · [Before (L338-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L338-L341)

```diff
-       pressGift(FF, cF) {
-         if (!this.view.shown) return;
-         const IF = this.wrap.press(FF, cF, this.view.naughtyEndsAt > FF);
-         IF > 0 && this.startWrapRing(Math.max(1, IF - (performance.now() - FF)))
+       static GetLeftPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L343-L345` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L27-L29) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L343-L345)

```diff
-       receiveWrap(FF, cF) {
-         const IF = this.wrap.OG(performance.now(), FF, cF);
-         "start" === (null === IF || void 0 === IF ? void 0 : IF.kind) ? this.startWrapRing(IF.ms): "end" === (null === IF || void 0 === IF ? void 0 : IF.kind) && this.endWrapRing(IF.done)
+       static GetRightPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L347-L360` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L31-L33) · [Before (L347-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L347-L360)

```diff
-       snowBlink() {
-         var FF, cF, IF;
-         null === (FF = this.flashAnimation) || void 0 === FF || FF.cancel();
-         this.flashAnimation = null !== (cF = null === (IF = this.flash) || void 0 === IF ? void 0 : IF.animate([{
-           opacity: 1
-         }, {
-           opacity: 1,
-           offset: .24,
-           easing: "ease-in"
-         }, {
-           opacity: 0
-         }], {
-           duration: 500
-         })) && void 0 !== cF ? cF : null
+       static GetTopPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L362-L383` → after: `L35-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L35-L37) · [Before (L362-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L362-L383)

```diff
-       frame(FF, cF) {
-         this.wrap.expired(performance.now()) && this.endWrapRing(!1);
-         const {
-           market: IF,
-           hint: KF
-         } = this.view;
-         if (!this.view.shown || !IF || !cF || !this.arrow || !this.map) return;
-         const [sF, AF] = SF(IF, cF[0], cF[2]), uF = Math.min(100, Math.max(0, sF)), iF = Math.min(100, Math.max(0, AF)), bF = Math.min(95, Math.max(5, uF)), oF = Math.min(95, Math.max(5, iF)), rF = Math.round(180 * function(FF) {
-           return FF - zF.h
-         }(FF) / Math.PI), GF = `${bF.toFixed(1)}% ${oF.toFixed(1)}% ${rF}`;
-         GF !== this.drawnArrow && (this.drawnArrow = GF, this.arrow.style.left = `${bF.toFixed(1)}%`, this.arrow.style.top = `${oF.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${rF}deg)`), this.district.update(IF, uF, iF, tF(IF, cF[0], cF[2]), this.ma … [truncated]
-         const kF = "hunting" === (null === KF || void 0 === KF ? void 0 : KF.santaHintState) ? KF : null,
-           QF = null !== kF && function(FF, cF) {
-             let [IF, , KF] = cF;
-             const {
-               santaHintCircleX: sF,
- ... (6 more removed lines; see GitHub link above)
+       static GetBottomPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L385-L387` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L39-L40) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L385-L387)

```diff
-       dispose() {
-         var FF;
-         null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(dF), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null ===  … [truncated]
+       static GetPlanesToRef(bb, Lb) {
+         Vb.GetNearPlaneToRef(bb, Lb[0]), Vb.GetFarPlaneToRef(bb, Lb[1]), Vb.GetLeftPlaneToRef(bb, Lb[2]), Vb.GetRightPlaneToRef(bb, Lb[3]), Vb.GetTopPlaneToRef(bb, Lb[4]), Vb.GetBottomPlaneToRef(bb, Lb[5])
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L389-L643` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L42-L44) · [Before (L389-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L389-L643)

```diff
-       YG(FF) {
-         this.view = FF, document.body.classList.toggle(TF, FF.shown), document.body.classList.toggle(XF, FF.shown && 0 !== FF.naughtyEndsAt), FF.shown && (this.clearFinishEnd(), document.body.classList.add(dF)), YF.k.YG(PF, FF, !0)
-       }
-       scheduleEnd(FF) {
-         null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
-           this.endTimer = null, this.wrap.stop(), this.YG({
-             ...this.view,
-             shown: !1,
-             endsAt: 0,
-             naughtyEndsAt: 0,
-             treeLitAt: 0,
-             bells: 0,
-             rush: !1
-           }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
-             this.finishEndTimer = null, document.body.classList.remove(dF)
-           }), 13e3)
- ... (239 more removed lines; see GitHub link above)
+       static IsPointInFrustum(bb, Lb) {
+         for (let Qb = 0; Qb < 6; Qb++)
+           if (Lb[Qb].dotCoordinate(bb) < 0) return !1;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1957-L1958` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L55-L56) · [Before (L1957-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L1957-L1958)

```diff
-       constructor(FF) {
-         this.api = FF, this.wait = null
+       constructor(bb, Lb, Qb, Vb) {
+         this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L1960-L1998` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L58-L59) · [Before (L1960-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L1960-L1998)

```diff
-       OG(FF) {
-         const cF = performance.now();
-         this.wait = {
-           min: FF.santaFlyoverMin,
-           max: FF.santaFlyoverMax,
-           start: FF.santaFlyoverStart,
-           until: cF + FF.santaFlyoverWaitMs,
-           loadedAt: null,
-           settledFrames: 0,
-           lastFrameAt: cF
-         }
-       }
-       frame(FF) {
-         const cF = this.wait;
-         if (!cF) return;
-         const IF = performance.now(),
- ... (23 more removed lines; see GitHub link above)
+       hrb() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L2000-L2011` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L61-L62) · [Before (L2000-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L2000-L2011)

```diff
-     }
-     var CI = IF(41916),
-       xI = IF(1509);
-     class aI {
-       constructor(FF) {
-         this.api = FF, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
-           this.MG()
-         }), 5e3), this.resized = () => {
-           null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
-             this.timer = null, this.MG()
-           }), 400)
-         }, window.addEventListener("resize", this.resized), this.MG()
+       clone() {
+         return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L2013-L2014` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L64-L65) · [Before (L2013-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L2013-L2014)

```diff
-       resend() {
-         this.sent = null, this.MG()
+       getClassName() {
+         return "Plane"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L2016-L2017` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L67-L69) · [Before (L2016-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L2016-L2017)

```diff
-       dispose() {
-         window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
+       getHashCode() {
+         let bb = this.normal.getHashCode();
+         return bb = 397 * bb ^ this.d, bb
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L2019-L2100` → after: `L71-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L71-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L71-L141) · [Before (L2019-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L2019-L2100)

```diff
-       MG() {
-         var FF, cF, IF;
-         const KF = (0, xI.U)().gameRender(),
-           sF = null !== (FF = null === (cF = null !== (IF = null === KF || void 0 === KF ? void 0 : KF.backing) && void 0 !== IF ? IF : null === KF || void 0 === KF ? void 0 : KF.canvas) || void 0 === cF ? void 0 : cF.width) && void 0 !== FF ? FF : 0;
-         if (sF <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
-         const AF = window.innerWidth / window.innerHeight,
-           uF = (0, CI.b)(sF),
-           iF = this.sent;
-         if (iF && Math.abs(AF / iF.aspect - 1) < .02 && Math.abs(uF / iF.tagScale - 1) < .02) return;
-         this.sent = {
-           aspect: AF,
-           tagScale: uF
-         };
-         const bF = {
-           santaViewAspect: AF,
-           santaTagScale: uF
- ... (66 more removed lines; see GitHub link above)
+       normalize() {
+         const bb = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
+         let Lb = 0;
+         return 0 !== bb && (Lb = 1 / bb), this.normal.x *= Lb, this.normal.y *= Lb, this.normal.z *= Lb, this.d *= Lb, this
+       }
+       transform(bb) {
+         const Lb = Vb._TmpMatrix;
+         bb.invertToRef(Lb);
+         const Qb = Lb.m,
+           Yb = this.normal.x,
+           Hb = this.normal.y,
+           Sb = this.normal.z,
+           rb = this.d,
+           fb = Yb * Qb[0] + Hb * Qb[1] + Sb * Qb[2] + rb * Qb[3],
+           mb = Yb * Qb[4] + Hb * Qb[5] + Sb * Qb[6] + rb * Qb[7],
+           Ab = Yb * Qb[8] + Hb * Qb[9] + Sb * Qb[10] + rb * Qb[11],
+ ... (55 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L2102-L2330` → after: `L143-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L143-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L143-L171) · [Before (L2102-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L2102-L2330)

```diff
-       constructor() {
-         this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = FF => {
-           this.element = FF, this.drawn = -1, this.drawnClosable = !1
-         }
-       }
-       isFirstMatches() {
-         return this.introCount() < 3
-       }
-       receiveFlyover(FF) {
-         this.armedUntil = performance.now() + FF + 3e3
-       }
-       close() {
-         const FF = performance.now();
-         this.closable(FF) && this.fadeOut(FF, 1)
-       }
-       frame(FF) {
- ... (213 more removed lines; see GitHub link above)
+       static DeepCopy(bb, Lb, Qb, Hb) {
+         let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const rb = function(bb) {
+           const Lb = [];
+           do {
+             const Qb = Object.getOwnPropertyNames(bb);
+             for (const bb of Qb) - 1 === Lb.indexOf(bb) && Lb.push(bb)
+           } while (bb = Object.getPrototypeOf(bb));
+           return Lb
+         }(bb);
+         for (const mb of rb) {
+           if ("_" === mb[0] && (!Hb || -1 === Hb.indexOf(mb))) continue;
+           if (mb.endsWith("Observable")) continue;
+           if (Qb && -1 !== Qb.indexOf(mb)) continue;
+           const rb = bb[mb],
+             Ab = typeof rb;
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L2336` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L177-L183) · [Before (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L2336)

```diff
-   41916: (FF, cF, IF) => {
+   41507: (bb, Lb, Qb) => {
+     function Yb() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
+         const Lb = 16 * Math.random() | 0;
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
+       }))
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L2340-L2344` → after: `L192-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L192-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/305.js#L192-L243) · [Before (L2340-L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/305.js#L2340-L2344)

```diff
-     const KF = 1400,
-       sF = .45;
- 
-     function AF(FF) {
-       return FF < KF ? Math.pow(KF / FF, sF) : 1
+     class Yb {
+       static _CheckLimit(bb, Lb) {
+         let Qb = Yb._LogLimitOutputs[bb];
+         return Qb ? Qb.current++ : (Qb = {
+           limit: Lb,
+           current: 1
+         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
+       }
+       static _GenerateLimitMessage(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const Qb = Yb._LogLimitOutputs[bb];
+         if (!Qb || !Yb.MessageLimitReached) return;
+         const Vb = this._Levels[Lb];
+         Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
+       }
+       static _AddLogEntry(bb) {
+ ... (36 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/306.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/306.js#L2)

```diff
- export const ids = [306];
+ export const ids = [305, 306];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L6` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L17) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L6)

```diff
-   44282: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => AF,
+   68029: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       RegisterShaderMaterial: () => Yb.e,
+       ShaderMaterial: () => Yb.n,
+       ShaderMaterialCreateFromSnippetAsync: () => Yb.f,
+       ShaderMaterialParse: () => Yb.k,
+       ShaderMaterialParseFromFileAsync: () => Yb.h,
+       ShaderMaterialParseFromSnippetAsync: () => Yb.j
+     });
+     var Yb = Qb(44663);
+     (0, Yb.e)()
+   },
+   41345: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L9-L438` → after: `L20-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L20-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/306.js#L20-L183) · [Before (L9-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/306.js#L9-L438)

```diff
-     var KF = IF(2313);
-     let sF = !1;
- 
-     function AF() {
-       sF = !0
-     }
- 
-     function uF() {
-       sF && (sF = !1, (0, KF.b)())
-     }
-   },
-   44278: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => uF,
-       h: () => AF,
-       l: () => iF
- ... (414 more removed lines; see GitHub link above)
+     var Yb = Qb(41349);
+     class Vb {
+       static GetPlanes(bb) {
+         const Lb = [];
+         for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
+         return Vb.GetPlanesToRef(bb, Lb), Lb
+       }
+       static GetNearPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
+       }
+       static GetFarPlaneToRef(bb, Lb) {
+         const Qb = bb.m;
+         Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
+       }
+       static GetLeftPlaneToRef(bb, Lb) {
+ ... (148 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L441-L458` → after: `L186-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/306.js#L186-L195) · [Before (L441-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/306.js#L441-L458)

```diff
-       },
-       PF = {
-         localPos() {
-           const FF = (0, oF.k)();
-           if (null === FF) return CF;
-           const cF = FF.api.apiView;
-           for (let IF = 0; IF < 3; IF++) xF[IF] = iF.C.localPos(cF, 0, IF);
-           return xF
-         },
-         targetedBlockPos() {
-           const FF = (0, oF.k)();
-           if (null === FF || iF.C.targetBlockId(FF.api.apiView, 0) === iF.gd) return null;
-           for (let cF = 0; cF < 3; cF++) aF[cF] = iF.C.targetBlock(FF.api.apiView, 0, cF);
-           return aF
-         }
-       }
- ... (2 more removed lines; see GitHub link above)
+       }
+     }
+   },
+   41507: (bb, Lb, Qb) => {
+     function Yb() {
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
+         const Lb = 16 * Math.random() | 0;
+         return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
+       }))
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L461-L484` → after: `L198-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L198-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/306.js#L198-L253) · [Before (L461-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/306.js#L461-L484)

```diff
-     });
-     class KF {
-       constructor() {
-         this.members = new Map
-       }
-       apply(FF) {
-         const cF = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const KF of FF.Jc) {
-           let FF = this.members.get(KF.Sc);
-           if (FF || (FF = {
-               name: null,
-               settings: {}
- ... (8 more removed lines; see GitHub link above)
+     })
+   },
+   42366: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Yb
+     });
+     class Yb {
+       static _CheckLimit(bb, Lb) {
+         let Qb = Yb._LogLimitOutputs[bb];
+         return Qb ? Qb.current++ : (Qb = {
+           limit: Lb,
+           current: 1
+         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
+       }
+       static _GenerateLimitMessage(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L486-L518` → after: `L255-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L255-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/306.js#L255-L269) · [Before (L486-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/306.js#L486-L518)

```diff
-         }
-         for (const KF of FF.fc) {
-           const FF = this.members.get(KF);
-           var IF;
-           if (FF) this.members.delete(KF), cF.removed.push({
-             playerId: KF,
-             name: null !== (IF = FF.name) && void 0 !== IF ? IF : void 0
-           })
-         }
-         return cF
-       }
-       has(FF) {
-         return this.members.has(FF)
-       }
-       ids() {
-         return [...this.members.keys()]
- ... (17 more removed lines; see GitHub link above)
+       }
+     }
+     Yb.NoneLogLevel = 0, Yb.MessageLogLevel = 1, Yb.WarningLogLevel = 2, Yb.ErrorLogLevel = 4, Yb.AllLogLevel = 7, Yb.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb._Levels =  … [truncated]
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
+     }], Yb.errorsCount = 0, Yb.Log = Yb._LogEnabled.bind(Yb, Yb.MessageLogLevel), Yb.Warn = Yb._LogEnabled.bind(Yb, Yb.WarningLogLevel), Yb.Error = Yb._LogEnabled.bind(Yb, Yb.ErrorLogLevel)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L6)

```diff
-   42766: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       default: () => Rc
+   44956: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb,
+       h: () => Hb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L22` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L9-L14) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L22)

```diff
-     const KF = 2.5,
-       sF = 1500,
-       AF = {
-         jingle: 3,
-         scatter: 2,
-         reindeer: 0,
-         mistletoe: 0
-       };
-     var uF = IF(83),
-       iF = IF(3793),
-       bF = IF(1294),
-       oF = IF.n(bF),
-       rF = IF(39651),
-       GF = IF(1393),
-       kF = IF(1710);
+     var Yb = Qb(2737),
+       Vb = Qb(760);
+ 
+     function Hb(bb, Lb) {
+       return null !== bb.gameSource && (0, Yb.n)(Lb, bb.gameSource)
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L25-L29` → after: `L17-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L17-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L17-L75) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L25-L29)

```diff
-       (0, uF.useLayoutEffect)((() => {
-         if (!cF) return;
-         const IF = document.documentElement.classList;
-         return IF.add(FF), () => {
-           IF.remove(FF)
+       if (null === bb.gameSource || "" === bb.gameSource || null === Lb) return !0;
+       const Qb = (0, Vb.l)(Lb) ? (0, Vb.s)(Lb) : null;
+       return null !== Qb && Hb(bb, Qb)
+     }
+   },
+   44935: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => rb
+     });
+     var Yb = Qb(734),
+       Vb = Qb(44938),
+       Hb = Qb(39557);
+     async function Sb(bb) {
+       const Lb = await (0, Vb.h)({
+         Helmet: Qb(41555),
+         Chestplate: Qb(41560),
+ ... (43 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L31` → after: `L77-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L77-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L77-L145) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L31)

```diff
-       }), [FF, cF])
+         return {
+           id: this.register(fb),
+           width: Qb,
+           height: Hb
+         }
+       }
+       part(bb) {
+         const Lb = this.decoded.get(bb);
+         if (void 0 !== Lb) return Lb;
+         const Qb = this.decode(bb).catch((Lb => {
+           throw this.decoded.delete(bb), Lb instanceof Vb.d ? Lb : new Vb.d("decode", `grayscale armour ${Yb.b[bb]}`, {
+             cause: Lb
+           })
+         }));
+         return this.decoded.set(bb, Qb), Qb
+       }
+ ... (53 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L44-L70` → after: `L148-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L148-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L148-L156) · [Before (L44-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L44-L70)

```diff
-       constructor() {
-         this.round = {
-           wire: ["none"],
-           endsAt: 0
-         }, this.self = {
-           reloadEndsAt: 0,
-           reloadMs: 1,
-           frozenEndsAt: 0,
-           frozenMs: 1,
-           thawing: !1,
-           protectedEndsAt: 0,
-           frost: 0,
-           frostMax: 1
-         }, this.toasts = {
-           plate: null,
-           big: null,
- ... (11 more removed lines; see GitHub link above)
+       constructor(bb, Lb) {
+         var Qb, Sb, rb, fb;
+         let mb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.sources = bb, this.onFailure = Lb, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
+           (0, Hb.n)(this, bb)
+         }, this.fetchFile = null !== (rb = mb.fetchFile) && void 0 !== rb ? rb : bb => (0, Yb.f)(bb), this.greyscaleArmour = null !== (fb = mb.greyscaleArmour) && void 0 !== fb ? fb : Vb.e
+       }
+       get waiting() {
+         return this.ready.length
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L72-L78` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L158-L159) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L72-L78)

```diff
-       receiveRound(FF) {
-         let cF = "round" === FF[0] && "starting" !== FF[5] ? performance.now() + FF[4] : 0;
-         const IF = this.round.endsAt;
-         0 !== cF && 0 !== IF && Math.abs(cF - IF) < 1e3 && (cF = IF), this.round = {
-           wire: FF,
-           endsAt: cF
-         }, "round" === FF[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), zF.k.YG(BF, this.round, !0)
+       get inFlight() {
+         return this.loading.size
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L80-L93` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L161-L162) · [Before (L80-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L80-L93)

```diff
-       receiveSelf(FF) {
-         let [cF, IF, KF, sF, AF, uF, iF] = FF;
-         const bF = performance.now(),
-           oF = this.self.frozenEndsAt > bF;
-         this.self = {
-           reloadEndsAt: bF + cF,
-           reloadMs: Math.max(1, IF),
-           frozenEndsAt: KF > 0 ? bF + KF : 0,
-           frozenMs: KF > 0 ? oF ? this.self.frozenMs : KF : 1,
-           thawing: sF,
-           protectedEndsAt: AF > 0 ? bF + AF : 0,
-           frost: uF,
-           frostMax: Math.max(1, iF)
-         }, zF.k.YG(JF, this.self, !0)
+       glbWritten(bb, Lb) {
+         this.glbWrittenImages.set(bb, zb(Lb))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L95-L101` → after: `L164-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L164-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L164-L173) · [Before (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L95-L101)

```diff
-       receiveToast(FF) {
-         this.toasts = {
-           ...this.toasts,
-           [FF[0]]: {
-             wire: FF,
-             key: ++this.toastKey,
-             until: performance.now() + FF[4]
+       glbTaken(bb, Lb) {
+         const Qb = this.glbWrittenImages.get(bb);
+         this.glbWrittenImages.delete(bb), Lb && this.setGlbImages(bb, void 0 !== Qb && Qb.length > 0 ? Qb : void 0)
+       }
+       setGlbImages(bb, Lb) {
+         var Qb;
+         this.glbTakenCount.set(bb, (null !== (Qb = this.glbTakenCount.get(bb)) && void 0 !== Qb ? Qb : 0) + 1), void 0 === Lb ? this.glbImages.delete(bb) : this.glbImages.set(bb, Lb);
+         const Yb = [];
+         for (const {
+             key: Vb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L103` → after: `L175-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L175-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L175-L201) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L103)

```diff
-         }, zF.k.YG(SF, this.toasts, !0)
+           of this.loading.values()) Vb.kind === Ab.Glb && Vb.word === bb && Yb.push(Vb);
+         for (let Vb = this.ready.length - 1; Vb >= 0; Vb--) {
+           const {
+             key: Lb,
+             id: Qb
+           } = this.ready[Vb];
+           Lb.kind === Ab.Glb && Lb.word === bb && (this.ready.splice(Vb, 1), null !== Qb && (this.answered.delete(Qb), this.release(Qb)), Yb.push(Lb))
+         }
+         this.loadAgain(Yb)
+       }
+       onEvent(bb) {
+         if (this.lG) return;
+         const Lb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
+         for (let Qb = 0; Qb + 8 <= bb.byteLength; Qb += 8) {
+           const bb = Lb.getUint8(Qb),
+             Yb = Lb.getUint32(Qb + 4, !0);
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L105-L106` → after: `L203-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L203-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L203-L220) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L105-L106)

```diff
-       receiveMarkers(FF) {
-         this.markers = FF, this.markersAt = performance.now(), zF.k.YG(VF, this.markers, !0)
+       reload(bb, Lb) {
+         const Qb = Qb => bb.includes(Qb.kind) && (void 0 === Lb || Lb(Qb)),
+           Yb = new Map;
+         for (const Vb of this.answered.values()) Qb(Vb) && Yb.set(ib(Vb), Vb);
+         for (const [Vb, {
+             key: Hb
+           }] of this.loading) Qb(Hb) && Yb.set(Vb, Hb);
+         this.loadAgain(Yb.values())
+       }
+       loadAgain(bb) {
+         for (const Lb of bb) this.loading.delete(ib(Lb)), this.want(Lb)
+       }
+       drain(bb) {
+         if (null !== bb)
+           for (; this.ready.length > 0;) {
+             if (!bb(Sb, 0, this.ready[0].record)) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L108-L114` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L222-L225) · [Before (L108-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L108-L114)

```diff
-       receiveRoundEnd(FF) {
-         const cF = "roundEnd" === FF[0] ? performance.now() + FF[6] : 0;
-         this.roundEnd = {
-           wire: FF,
-           key: this.roundEnd.key + 1,
-           nextAt: cF
-         }, zF.k.YG(tF, this.roundEnd, !0)
+       dispose() {
+         this.lG = !0, this.loading.clear(), this.ready.length = 0;
+         for (const bb of this.answered.keys()) this.release(bb);
+         this.answered.clear()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L116-L123` → after: `L227-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L227-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L227-L251) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L116-L123)

```diff
-       receiveItem(FF) {
-         let [cF, IF, KF, sF] = FF;
-         this.item = {
-           item: cF,
-           charges: IF,
-           endsAt: performance.now() + KF,
-           ms: Math.max(1, sF)
-         }, zF.k.YG(pF, this.item, !0)
+       want(bb) {
+         const Lb = ib(bb);
+         if (this.loading.has(Lb)) return;
+         const Qb = {
+           key: bb
+         };
+         this.loading.set(Lb, Qb), this.loadKey(bb).then((Yb => {
+           this.lG || this.loading.get(Lb) !== Qb ? this.release(Yb.id) : (this.loading.delete(Lb), this.answered.set(Yb.id, bb), this.ready.push({
+             record: lb(bb, wb, Yb),
+             key: bb,
+             id: Yb.id
+           }))
+         }), (Yb => {
+           if (this.lG || this.loading.get(Lb) !== Qb) return;
+           this.loading.delete(Lb), this.onFailure({
+             key: bb,
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L125-L126` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L253-L279) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L125-L126)

```diff
-       receiveBoard(FF) {
-         this.board = FF, zF.k.YG(fF, this.board, !0)
+       async loadKey(bb) {
+         switch (bb.kind) {
+           case Ab.Glb:
+             return this.load(await this.glbImage(bb), "none");
+           case Ab.LifeformAtlas:
+             return this.load(ab(await this.sources.lifeformAtlasUrl(bb.word), bb), "none", !0);
+           case Ab.ArmourAtlas:
+             return this.load(ab(await this.sources.armourAtlasUrl(), bb), "none");
+           case Ab.Cape:
+             return this.load(ab(await this.sources.capeUrl(bb.word), bb), "none");
+           case Ab.AttachmentImage:
+             return this.load(ab(await this.sources.attachmentImageUrl(bb.word), bb), "none");
+           case Ab.GroupAtlas:
+             return this.load(ab(await this.sources.groupAtlasUrl(bb.word), bb), "none");
+           case Ab.BlockImage:
+             return this.load(ab(await this.sources.blockImageUrl(bb.word), bb), "none");
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L128-L129` → after: `L281-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L281-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L281-L300) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L128-L129)

```diff
-       receiveFrozenBy(FF) {
-         this.frozenBy = FF, zF.k.YG(RF, this.frozenBy, !0)
+       async glbImage(bb) {
+         var Lb;
+         let Qb = this.glbImages.get(bb.word);
+         if (void 0 === Qb) {
+           const Lb = this.glbTakenCount.get(bb.word),
+             Yb = ab(await this.sources.glbUrl(bb.word), bb);
+           try {
+             Qb = zb(await this.fetchFile(Yb))
+           } catch (Vb) {
+             throw new Hb.d("fetch", Yb, {
+               cause: Vb
+             })
+           }
+           this.glbTakenCount.get(bb.word) === Lb && this.glbImages.set(bb.word, Qb)
+         }
+         const Yb = null === (Lb = Qb) || void 0 === Lb ? void 0 : Lb[bb.index];
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L136` → after: `L306-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L306-L308) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L136)

```diff
-         className: cF
+         kind: Lb,
+         index: Qb,
+         word: Yb
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L138-L161` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L310) · [Before (L138-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L138-L161)

```diff
-       return (0, eF.jsx)("svg", {
-         className: cF,
-         viewBox: "-12 -12 24 24",
-         "aria-hidden": !0,
-         children: (0, eF.jsx)("g", {
-           stroke: "currentColor",
-           strokeWidth: "2.2",
-           strokeLinecap: "round",
-           fill: "none",
-           children: [0, 60, 120].map((FF => (0, eF.jsxs)("g", {
-             transform: `rotate(${FF})`,
-             children: [(0, eF.jsx)("line", {
-               x1: "0",
-               y1: "-10",
-               x2: "0",
-               y2: "10"
- ... (8 more removed lines; see GitHub link above)
+       return `${Lb}:${Qb}:${Yb}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L164-L208` → after: `L313-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L313-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L313-L317) · [Before (L164-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L164-L208)

```diff
-     function LF(FF) {
-       let {
-         className: cF
-       } = FF;
-       return (0, eF.jsxs)("svg", {
-         className: cF,
-         viewBox: "0 0 24 28",
-         "aria-hidden": !0,
-         children: [(0, eF.jsx)("circle", {
-           cx: "12",
-           cy: "19",
-           r: "7.5",
-           fill: "currentColor"
-         }), (0, eF.jsx)("circle", {
-           cx: "12",
-           cy: "8.5",
- ... (29 more removed lines; see GitHub link above)
+     function ab(bb, Lb) {
+       if (null === bb) throw new Hb.d("fetch", `no URL for image ${ib(Lb)}`, {
+         cause: null
+       });
+       return bb
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L211-L241` → after: `L320-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L320-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L320-L324) · [Before (L211-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L211-L241)

```diff
-     function CF(FF) {
-       let {
-         className: cF
-       } = FF;
-       return (0, eF.jsxs)("svg", {
-         className: cF,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: [(0, eF.jsx)("rect", {
-           x: "3",
-           y: "9",
-           width: "18",
-           height: "13",
-           fill: "#d7263d"
-         }), (0, eF.jsx)("rect", {
-           x: "2",
- ... (15 more removed lines; see GitHub link above)
+     function lb(bb, Lb, Qb) {
+       var Yb, Vb, Hb;
+       const Sb = new Uint8Array(16),
+         rb = new DataView(Sb.buffer);
+       return rb.setUint8(0, bb.kind), rb.setUint8(1, bb.index), rb.setUint8(2, Lb), rb.setUint32(4, bb.word, !0), rb.setUint32(8, null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.id) && void 0 !== Yb ? Yb : 0, !0), rb.setUint16(12, Math.min(null !== (Vb = null === Qb ||  … [truncated]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L245-L259` → after: `L331-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L331-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L331-L351) · [Before (L245-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L245-L259)

```diff
-       let {
-         className: cF
-       } = FF;
-       return (0, eF.jsx)("svg", {
-         className: cF,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, eF.jsx)("path", {
-           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
-           fill: "#ffd23f",
-           stroke: "#12202e",
-           strokeWidth: "1.4",
-           strokeLinejoin: "round"
-         })
-       })
+       var Lb;
+       const Qb = new DataView(bb.buffer, bb.byteOffset, bb.byteLength);
+       if (bb.byteLength < 20 || Qb.getUint32(0, !0) !== Nb || Qb.getUint32(16, !0) !== sb) return [];
+       let Yb, Vb = 20 + Qb.getUint32(12, !0);
+       try {
+         Yb = JSON.parse((new TextDecoder).decode(bb.subarray(20, Vb)))
+       } catch {
+         return []
+       }
+       for (; Vb + 8 <= bb.byteLength && Qb.getUint32(Vb + 4, !0) !== xb;) Vb += 8 + Qb.getUint32(Vb, !0);
+       const Hb = null !== (Lb = Yb.images) && void 0 !== Lb ? Lb : [];
+       if (0 === Hb.length || Vb + 8 > bb.byteLength) return Hb.map((() => null));
+       const Sb = bb.subarray(Vb + 8, Math.min(bb.byteLength, Vb + 8 + Qb.getUint32(Vb, !0)));
+       return Hb.map((bb => {
+         var Lb, Qb, Vb;
+         const Hb = void 0 === bb.bufferView || null === (Lb = Yb.bufferViews) || void 0 === Lb ? void 0 : Lb[bb.bufferView];
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L261-L537` → after: `L353-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L353-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L353-L417) · [Before (L261-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L261-L537)

```diff
-     const aF = {
-       gift: {
-         Icon: CF,
-         fill: "Gold"
-       },
-       crate: {
-         Icon: function(FF) {
-           let {
-             className: cF
-           } = FF;
-           return (0, eF.jsxs)("svg", {
-             className: cF,
-             viewBox: "0 0 24 24",
-             "aria-hidden": !0,
-             children: [(0, eF.jsx)("rect", {
-               x: "3",
- ... (261 more removed lines; see GitHub link above)
+   },
+   44943: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Ab,
+       f: () => Hb,
+       i: () => Fb,
+       m: () => Sb
+     });
+     var Yb = Qb(44931),
+       Vb = Qb(39543);
+     const Hb = new class {
+       constructor() {
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+       }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+ ... (49 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L541-L554` → after: `L421-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L421-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L421-L452) · [Before (L541-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L541-L554)

```diff
-     function qF(FF) {
-       let {
-         icon: cF,
-         className: IF
-       } = FF;
-       if (!cF || !(cF in aF)) return null;
-       const {
-         Icon: KF,
-         fill: sF
-       } = aF[cF];
-       return (0, eF.jsx)("div", {
-         className: `FortsBadge Fill-${sF}${IF?` ${IF}`:""}`,
-         children: (0, eF.jsx)(KF, {})
-       })
+     function Sb(bb, Lb) {
+       return {
+         ...bb,
+         armourAtlasUrl: () => {
+           var Qb, Yb;
+           return null !== (Qb = null === (Yb = Lb()) || void 0 === Yb ? void 0 : Yb.armourAtlasUrl()) && void 0 !== Qb ? Qb : bb.armourAtlasUrl()
+         },
+         lifeformAtlasUrl: Qb => fb(Lb(), (bb => bb.LIFEFORM_ATLAS_PATHS[Qb]), (() => bb.lifeformAtlasUrl(Qb))),
+         groupAtlasUrl: Qb => fb(Lb(), (bb => bb.GROUP_ATLAS_PATHS[Qb]), (() => bb.groupAtlasUrl(Qb))),
+         particleItemUrl: Yb => mb(Lb(), (async () => {
+           const bb = await Qb.e(49).then((() => Qb(58273))).catch((() => null));
+           return (null === bb || void 0 === bb ? void 0 : bb.particleItemSprite(Yb)) || null
+         }), (() => bb.particleItemUrl(Yb))),
+         blockImageUrl: Qb => mb(Lb(), (async () => {
+           var bb, Lb;
+           return null !== (bb = null === (Lb = await rb()) || void 0 === Lb ? void 0 : Lb.blockImageName(Qb)) && void 0 !== bb ? bb : null
+ ... (16 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L556` → after: `L454-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L454-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L454-L462) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L556)

```diff
-     var PF = IF(36654);
+     async function mb(bb, Lb, Qb) {
+       if (null !== bb) {
+         const Qb = await Lb(),
+           Yb = null === Qb ? null : bb.textureUrl(Qb);
+         if (null !== Yb) return Yb
+       }
+       return Qb()
+     }
+     const Ab = 0;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L559-L578` → after: `L465-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L465-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L465-L473) · [Before (L559-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L559-L578)

```diff
-       const [cF, IF] = (0, uF.useState)(null);
-       return (0, uF.useLayoutEffect)((() => {
-         if (!FF) return;
-         const cF = [PF.h, PF.l].map((FF => document.querySelector(`.${FF}`))).filter((FF => null !== FF)),
-           KF = () => {
-             const KF = FF.getBoundingClientRect();
-             let sF = null;
-             for (const FF of cF) {
-               const cF = FF.getBoundingClientRect();
-               var AF;
-               if (cF.width > 0 && KF.left < cF.right + PF.e && KF.right > cF.left - PF.e) sF = Math.max(null !== (AF = sF) && void 0 !== AF ? AF : 0, Math.ceil(cF.bottom) + PF.e / 2)
-             }
-             IF(sF)
-           };
-         KF();
-         const sF = new ResizeObserver(KF);
- ... (4 more removed lines; see GitHub link above)
+       const Lb = [Yb.i.ArmourAtlas, Yb.i.LifeformAtlas, Yb.i.GroupAtlas, Yb.i.BlockImage, Yb.i.Particle];
+       bb.reload(Lb, (bb => {
+         switch (bb.kind) {
+           case Yb.i.Particle:
+             return bb.index === Yb.j.Item;
+           case Yb.i.LifeformAtlas:
+             return bb.word !== Ab;
+           default:
+             return !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L580` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L475) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L580)

```diff
-       }), [FF]), cF
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L582-L596` → after: `L477-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L477-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L477-L485) · [Before (L582-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L582-L596)

```diff
-     const dF = {
-         victory: "snowballFortsHud:victory",
-         defeat: "snowballFortsHud:defeat",
-         draw: "snowballFortsHud:draw"
-       },
-       XF = {
-         freezer: {
-           title: "snowballFortsHud:topFreezer",
-           count: "snowballFortsHud:freezes"
-         },
-         thawer: {
-           title: "snowballFortsHud:bestFriend",
-           count: "snowballFortsHud:thaws"
-         }
-       };
+   },
+   44882: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => Yb,
+       e: () => rb,
+       h: () => Vb,
+       i: () => Hb
+     });
+     const Yb = 1e3;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L598-L653` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L487-L490) · [Before (L598-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L598-L653)

```diff
-     function yF(FF) {
-       let {
-         toast: cF,
-         team: IF
-       } = FF;
-       const {
-         t: KF
-       } = (0, GF.F)(), sF = function(FF) {
-         const [, cF] = (0, uF.useState)(0);
-         return (0, uF.useEffect)((() => {
-           const IF = FF ? FF.until - performance.now() : 0;
-           if (IF <= 0) return;
-           const KF = window.setTimeout((() => {
-             cF((FF => FF + 1))
-           }), IF);
-           return () => {
- ... (40 more removed lines; see GitHub link above)
+     function Vb() {
+       fb((() => {
+         window.location.reload()
+       }))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L656-L669` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L493-L494) · [Before (L656-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L656-L669)

```diff
-     function lF(FF) {
-       let {
-         icon: cF,
-         text: IF
-       } = FF;
-       return (0, eF.jsxs)("div", {
-         className: "FortsStep",
-         children: [(0, eF.jsx)(qF, {
-           icon: cF,
-           className: "FortsStepBadge"
-         }), (0, eF.jsx)("span", {
-           children: IF
-         })]
-       })
+     function Hb() {
+       return new Promise((() => {}))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L749-L783` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L498-L500) · [Before (L749-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L749-L783)

```diff
-       let {
-         store: cF
-       } = FF;
-       const {
-         t: IF
-       } = (0, GF.F)(), [KF, sF] = (0, kF.g)(fF, cF.board);
-       return KF || 0 !== sF.length ? (0, eF.jsxs)("div", {
-         className: "FortsStarBoard",
-         children: [KF && (0, eF.jsxs)("div", {
-           className: "FortsStarBoardNext",
-           children: [IF("snowballFortsHud:nextMapLabel"), (0, eF.jsx)("b", {
-             children: KF
-           })]
-         }), sF.length > 0 && (0, eF.jsxs)("div", {
-           className: "FortsStarBoardTitle",
-           children: [(0, eF.jsx)(xF, {
- ... (19 more removed lines; see GitHub link above)
+       fb((() => {
+         window.location.replace(bb(window.location.href))
+       }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L799-L841` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L504) · [Before (L799-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L799-L841)

```diff
-       let {
-         store: cF
-       } = FF;
-       const {
-         t: IF
-       } = (0, GF.F)(), KF = (0, kF.g)(pF, cF.item), sF = (0, YF.e)(KF.endsAt);
-       if (!KF.item || sF <= 0) return null;
-       const uF = AF[KF.item];
-       return (0, eF.jsxs)("div", {
-         className: oF()("FortsItemChip", `Item-${KF.item}`),
-         children: [(0, eF.jsx)(qF, {
-           icon: KF.item,
-           className: "FortsItemBadge"
-         }), (0, eF.jsxs)("div", {
-           className: "FortsItemBody",
-           children: [(0, eF.jsxs)("div", {
- ... (27 more removed lines; see GitHub link above)
+       Promise.resolve().then((() => Qb(116))).then((Lb => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L843` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L506) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L843)

```diff
-           item: IF
+           currentUrl: Qb
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L845-L868` → after: `L508-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L508-L512) · [Before (L845-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L845-L868)

```diff
-         const {
-           t: KF
-         } = (0, GF.F)(), {
-           Icon: sF,
-           fill: AF
-         } = aF[IF && IF in aF ? IF : "crate"];
-         return (0, eF.jsxs)("div", {
-           ref: cF,
-           className: "FortsMarker Kind-crate",
-           children: [(0, eF.jsx)("div", {
-             className: `FortsCrateBadge Fill-${AF}`,
-             children: (0, eF.jsx)(sF, {
-               className: "FortsMarkerIcon"
-             })
-           }), (0, eF.jsx)("span", {
-             children: KF(IF && IF in UF ? UF[IF] : "snowballFortsHud:grab")
- ... (8 more removed lines; see GitHub link above)
+         Sb((() => Qb.mergeSearchParamsInto(bb)))
+       }), (() => {
+         Sb((() => bb))
+       }))
+     }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L871-L915` → after: `L515-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L515-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L515-L543) · [Before (L871-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L871-L915)

```diff
-       let {
-         store: cF,
-         reticle: IF,
-         markers: KF
-       } = FF;
-       const sF = (0, kF.g)(BF, cF.round),
-         AF = (0, kF.g)(JF, cF.self),
-         uF = (0, kF.g)(SF, cF.toasts),
-         iF = (0, kF.g)(VF, cF.markers),
-         bF = (0, kF.g)(RF, cF.frozenBy),
-         oF = "roundEnd" === (0, kF.g)(tF, cF.roundEnd).wire[0],
-         GF = "round" === sF.wire[0] ? sF.wire[1] : null;
-       return (0, eF.jsxs)(eF.Fragment, {
-         children: [(0, eF.jsx)(Fc, {
-           wire: iF,
-           markers: KF
- ... (29 more removed lines; see GitHub link above)
+       null !== window.onbeforeunload ? Promise.resolve().then((() => Qb(2169))).then((Lb => {
+         let {
+           prepareForUnloadWithoutConfirmation: Qb
+         } = Lb;
+         try {
+           Qb()
+         } catch (Yb) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Yb), window.onbeforeunload = null
+         }
+         bb()
+       }), (() => {
+         window.onbeforeunload = null, bb()
+       })) : bb()
+     }
+   },
+   44862: (bb, Lb, Qb) => {
+ ... (13 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L918-L935` → after: `L546-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L546-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L546-L576) · [Before (L918-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L918-L935)

```diff
-     const wF = (0, uF.memo)((function(FF) {
-       let {
-         round: cF,
-         markers: IF
-       } = FF;
-       const {
-         t: KF
-       } = (0, GF.F)(), [sF, AF] = (0, uF.useState)(null), iF = TF(sF), bF = "round" === cF.wire[0] ? cF.wire[5] : null;
-       if ((0, uF.useLayoutEffect)((() => {
-           if (!sF) return;
-           const FF = sF.querySelector(".FortsClock"),
-             cF = () => {
-               IF.setTopBarBottom((null !== FF && void 0 !== FF ? FF : sF).getBoundingClientRect().bottom), IF.refreshRootFont()
-             };
-           cF();
-           const KF = new ResizeObserver(cF);
- ... (2 more removed lines; see GitHub link above)
+     async function mb() {
+       return await (0, Hb.g)(void 0, !0), (0, Yb.v)((0, rb.p)())
+     }
+   },
+   44892: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => xb,
+       e: () => wb,
+       f: () => lb,
+       j: () => sb,
+       m: () => Nb,
+       p: () => zb
+     });
+     var Yb = Qb(872),
+       Vb = Qb(23),
+       Hb = Qb(30),
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L937-L980` → after: `L578-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L578-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L578-L584) · [Before (L937-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L937-L980)

```diff
-         }), [sF, iF, bF, IF]), "round" !== cF.wire[0]) return null;
-       const [, rF, kF, QF, , YF] = cF.wire, zF = kF / QF * 100;
-       return (0, eF.jsxs)("div", {
-         ref: AF,
-         className: oF()("FortsTopBar", `You-${rF}`, `Phase-${YF}`),
-         style: null === iF ? void 0 : {
-           top: iF
-         },
-         children: [(0, eF.jsxs)("div", {
-           className: "FortsCrest Ice",
-           children: [(0, eF.jsx)(DF, {
-             className: "FortsCrestIcon"
-           }), (0, eF.jsx)("span", {
-             children: KF("snowballFortsHud:ice")
-           }), "Ice" === rF && (0, eF.jsx)("em", {
-             children: KF("snowballFortsHud:you")
- ... (28 more removed lines; see GitHub link above)
+         }(Vb.c.get("clientEscMenuOptions"), Lb);
+       return Qb.sampleCount > 1 && (0, fb.b)() && (Qb.sampleCount = 1), Qb.n = null !== (bb = (0, fb.o)()) && void 0 !== bb ? bb : Qb.n, Yb.f.includes((0, Ab.getSoftwareRenderer)()) && (Qb.sampleCount = 1, Qb.n = Math.max(Qb.n, (0, Sb.w)(Fb.t.pixelScale, Lb))), Qb
+     }
+     let Xb = null,
+       Gb = null;
+     const Tb = new Set;
+     let kb = null;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L982-L1006` → after: `L586-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L586-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L586-L595) · [Before (L982-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L982-L1006)

```diff
-     function EF(FF) {
-       let {
-         round: cF
-       } = FF;
-       const {
-         t: IF
-       } = (0, GF.F)(), KF = Math.max(0, Math.ceil((0, YF.e)(cF.endsAt)));
-       if ("round" !== cF.wire[0]) return null;
-       const sF = cF.wire[5],
-         AF = "starting" === sF ? Math.ceil(cF.wire[4] / 1e3) : KF;
-       return (0, eF.jsxs)("div", {
-         className: oF()("FortsClock", {
-           Urgent: "starting" !== sF && KF <= 10
-         }),
-         children: ["blizzard" === sF && (0, eF.jsx)("span", {
-           className: "FortsClockTag",
- ... (9 more removed lines; see GitHub link above)
+     function ib() {
+       for (const bb of Tb) bb()
+     }
+ 
+     function ab() {
+       if (null === Xb) {
+         const bb = document.createElement("div");
+         bb.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", bb.setAttribute("aria-hidden", "true"), document.body.append(bb), Gb = bb, Xb = new Sb.b(bb, ib)
+       }
+       return Xb
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1043-L1069` → after: `L599-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L599-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L599-L601) · [Before (L1043-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1043-L1069)

```diff
-       let {
-         self: cF
-       } = FF;
-       const {
-         frost: IF,
-         frostMax: KF,
-         frozenEndsAt: sF
-       } = cF;
-       return IF <= 0 || 0 !== sF ? null : (0, eF.jsxs)(eF.Fragment, {
-         children: [(0, eF.jsx)("div", {
-           className: "FortsChill",
-           style: {
-             opacity: IF / KF
-           }
-         }), (0, eF.jsx)("div", {
-           className: oF()("FortsFrostBar", {
- ... (11 more removed lines; see GitHub link above)
+       const Lb = (0, Sb.l)(),
+         [Qb, Yb] = ab().size(Lb);
+       return (0, Sb.h)(Qb, Yb, Lb, bb.n)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1073-L1125` → after: `L605-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L605-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L605-L610) · [Before (L1073-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1073-L1125)

```diff
-       let {
-         self: cF,
-         frozenByName: IF,
-         markers: KF
-       } = FF;
-       const {
-         t: sF
-       } = (0, GF.F)(), AF = (0, YF.e)(cF.frozenEndsAt), uF = 0 !== cF.frozenEndsAt && AF > 0, iF = (0, YF.e)(cF.protectedEndsAt) > 0 && 0 !== cF.protectedEndsAt;
-       return QF("FortsStateFrozen", uF), uF ? (0, eF.jsxs)("div", {
-         className: oF()("FortsFrozen", {
-           Thawing: cF.thawing
-         }),
-         children: [(0, eF.jsx)("div", {
-           className: "FortsFrost"
-         }), (0, eF.jsxs)("div", {
-           className: "FortsFrozenCard",
- ... (37 more removed lines; see GitHub link above)
+       var Lb, Qb, Yb, Vb;
+       const Hb = (0, Sb.l)(),
+         [fb, mb] = ab().size(Hb);
+       if (fb <= 0 || mb <= 0) return null;
+       const Ab = (0, Sb.h)(fb, mb, Hb, wb().n);
+       return (0, Sb.f)(bb, Ab), bb.style.left = `${null!==(Lb=null===(Qb=kb)||void 0===Qb?void 0:Qb.rect.left)&&void 0!==Lb?Lb:0}px`, bb.style.top = `${null!==(Yb=null===(Vb=kb)||void 0===Vb?void 0:Vb.rect.top)&&void 0!==Yb?Yb:0}px`, (0, rb.rb)(bb.style, kb), Ab
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1228-L1272` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L614) · [Before (L1228-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1228-L1272)

```diff
-       let {
-         toast: cF,
-         className: IF
-       } = FF;
-       const KF = function(FF) {
-         const [, cF] = (0, uF.useState)(0);
-         (0, uF.useEffect)((() => {
-           if (!FF) return;
-           const IF = [FF.until, FF.until + cc].map((FF => window.setTimeout((() => {
-             cF((FF => FF + 1))
-           }), Math.max(0, FF - performance.now()))));
-           return () => {
-             for (const FF of IF) window.clearTimeout(FF)
-           }
-         }), [FF]);
-         const IF = performance.now();
- ... (29 more removed lines; see GitHub link above)
+       kb = bb, ab(), (0, rb.jb)(Gb.style, bb, ""), ib()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1274-L1312` → after: `L616-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L616-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L616-L628) · [Before (L1274-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1274-L1312)

```diff
-     var Kc = IF(41517),
-       sc = IF(41560);
-     const Ac = {
-       frozenFriend: 0,
-       crate: 1,
-       present: 2,
-       streak: 3
-     };
-     class uc {
-       constructor(FF, cF, IF) {
-         this.api = FF, this.localPlayerId = cF, this.store = IF, this.markers = new Map, this.rings = new Map, this.refs = new Map, this.ringRefs = new Map, this.thaw = new Map, this.arrow = null, this.root = null, this.shownSelfFrozen = !1, this.bar = null, this.barShownPct = -1 … [truncated]
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.target = [0, 0, 0], this.shownMarkers = null, this.shownCount = 0, this.shownFlags = new Map, this.topBarBottom = 0, this.rootFontPx = ic(), this.touch = window.matchMedia("(pointer: coarse)").matches, this.bindThawBar = FF => {
-           this.bar = FF ? {
-             root: FF,
- ... (23 more removed lines; see GitHub link above)
+ 
+     function xb(bb, Lb) {
+       bb.style.imageRendering = (0, Sb.N)(Lb.pixelated)
+     }
+ 
+     function zb(bb, Lb) {
+       const Qb = (0, Hb.j)("appManagerUpdated|clientEscMenuOptions", (() => {
+           xb(bb, wb()), Lb()
+         })),
+         Yb = (0, fb.x)(Lb),
+         Vb = (0, mb.n)(Lb);
+       return ab(), Tb.add(Lb), () => {
+         Qb(), Yb(), Vb(), Tb.delete(Lb)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1314-L1321` → after: `L630-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L630-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L630-L642) · [Before (L1314-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1314-L1321)

```diff
-       bindRing(FF) {
-         let cF = this.ringRefs.get(FF);
-         return cF || (cF = cF => {
-           cF ? this.rings.set(FF, {
-             group: cF,
-             paths: [...cF.querySelectorAll("path")]
-           }) : this.rings.delete(FF)
-         }, this.ringRefs.set(FF, cF)), cF
+     }
+   },
+   44952: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Hb
+     });
+     var Yb = Qb(44956),
+       Vb = Qb(44943);
+     const Hb = new class {
+       constructor(bb) {
+         this.pack = bb, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, bb.onWanted((() => {
+           this.release()
+         }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1323-L1324` → after: `L644-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L644-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L644-L649) · [Before (L1323-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1323-L1324)

```diff
-       setTopBarBottom(FF) {
-         this.topBarBottom = FF
+       setGame(bb) {
+         if (void 0 === bb && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const Lb = this.inGame();
+         if (this.game = bb, this.update(), this.inGame() !== Lb)
+           for (const Qb of this.gameListeners) Qb()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1326-L1327` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L651-L652) · [Before (L1326-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1326-L1327)

```diff
-       refreshRootFont() {
-         this.rootFontPx = ic()
+       inGame() {
+         return void 0 !== this.game
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1329-L1373` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L654-L656) · [Before (L1329-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1329-L1373)

```diff
-       frame(FF) {
-         const cF = (50 - FF.screenBandPct.y) / 100 * this.viewport.height,
-           IF = {
-             x: 30,
-             top: Math.max(30, this.topBarBottom + 22),
-             bottom: 22 + cF
-           },
-           sF = this.api.checkValid(this.localPlayerId) ? this.api.VV(this.localPlayerId) : null,
-           AF = performance.now(),
-           uF = this.store.self.frozenEndsAt > AF;
-         this.root && uF !== this.shownSelfFrozen && (this.shownSelfFrozen = uF, this.root.classList.toggle("SelfFrozen", uF)), this.shownMarkers !== this.store.markers && (this.shownMarkers = this.store.markers, this.keepThawFor(this.store.markers.filter((FF => {
-           let [cF] = FF;
-           return "frozenFriend" === cF
-         })).length));
-         let iF = -1;
-         this.edgePlaced.length = 0, this.screenPlaced.length = 0;
- ... (29 more removed lines; see GitHub link above)
+       onGameChange(bb) {
+         return this.gameListeners.add(bb), () => {
+           this.gameListeners.delete(bb)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1380-L1397` → after: `L659-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L659-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L659-L699) · [Before (L1380-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1380-L1397)

```diff
-       runThaw(FF, cF, IF, KF, AF, uF) {
-         let iF = this.thaw.get(FF);
-         iF || (iF = {
-           shownPct: 0,
-           enteredAt: 0,
-           inRange: !1,
-           seconds: ""
-         }, this.thaw.set(FF, iF)), IF && !iF.inRange && (iF.enteredAt = uF);
-         let bF = 0;
-         var oF;
-         (AF && (bF = KF + (uF - this.store.markersAt) / sF * 100), IF && (bF = Math.max(bF, (uF - iF.enteredAt) / sF * 100)), bF = IF || AF ? Math.min(100, Math.max(bF, iF.shownPct)) : 0, IF !== iF.inRange && (iF.inRange = IF, cF.marker.classList.toggle("InRange", IF)), Math.roun … [truncated]
-         iF.shownPct = bF;
-         const rF = bc(bF);
-         return cF.seconds && rF !== iF.seconds && (iF.seconds = rF, cF.seconds.textContent = rF), bF
-       }
-       showFlags(FF, cF, IF, KF) {
- ... (2 more removed lines; see GitHub link above)
+       unwantedLeave(bb) {
+         bb && void 0 !== this.game ? this.hold = {
+           game: this.game
+         } : this.release()
+       }
+       rejoinHold() {
+         return this.hold
+       }
+       releaseHold(bb) {
+         null !== bb && bb === this.hold && this.release()
+       }
+       release() {
+         if (null === this.hold) return;
+         const bb = this.endedWhileHeld;
+         this.hold = null, this.endedWhileHeld = !1, bb && this.setGame(void 0)
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1399-L1412` → after: `L701-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L701-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L701-L713) · [Before (L1399-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1399-L1412)

```diff
-       spreadOnScreen(FF) {
-         const {
-           width: cF,
-           height: IF
-         } = this.viewport;
-         for (let KF = 0; KF < 4; KF++) {
-           const KF = this.screenPlaced.find((KF => Math.hypot((KF.x - FF.x) / 100 * cF, (KF.y - FF.y) / 100 * IF) < 52));
-           if (!KF) break;
-           const sF = FF.x >= KF.x ? 1 : -1;
-           FF.x = Math.max(2, Math.min(98, KF.x + sF * (60 / cF) * 100))
-         }
-         this.screenPlaced.push({
-           x: FF.x,
-           y: FF.y
+     }
+     async function fb(bb) {
+       let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.G,
+         Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return Ab(await mb(bb, Lb), "string" === typeof bb ? bb : null, Qb)
+     }
+     async function mb(bb, Lb) {
+       if ("string" !== typeof bb) return bb;
+       try {
+         return await Lb(bb)
+       } catch (Qb) {
+         throw new rb("fetch", bb, {
+           cause: Qb
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1415-L1426` → after: `L716-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L716-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L716-L729) · [Before (L1415-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1415-L1426)

```diff
-       spreadOnEdge(FF) {
-         const {
-           width: cF,
-           height: IF
-         } = this.viewport, KF = Math.abs(FF.x - 50) / 100 >= Math.abs(FF.y - 50) / 100 - .001 && (FF.x < 10 || FF.x > 90);
-         for (let sF = 0; sF < 6; sF++) {
-           if (!this.edgePlaced.some((KF => Math.hypot((KF.x - FF.x) / 100 * cF, (KF.y - FF.y) / 100 * IF) < 48))) break;
-           KF ? FF.y = Math.min(90, FF.y + 48 / IF * 100) : FF.x = Math.min(90, FF.x + 48 / cF * 100)
-         }
-         this.edgePlaced.push({
-           x: FF.x,
-           y: FF.y
+     }
+     async function Ab(bb, Lb, Qb) {
+       try {
+         const Lb = new Blob([bb.slice()], {
+           type: "image/png"
+         });
+         return await createImageBitmap(Lb, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: Qb
+         })
+       } catch (Yb) {
+         throw new rb("decode", null !== Lb && void 0 !== Lb ? Lb : `${bb.byteLength} bytes`, {
+           cause: Yb
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1429-L1441` → after: `L732-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L732-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L732-L746) · [Before (L1429-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1429-L1441)

```diff
-       showBar(FF) {
-         var cF;
-         if (!this.bar) return;
-         const IF = Math.round(FF);
-         if (IF === this.barShownPct) return;
-         const KF = IF >= 0;
-         if (KF !== this.barShownPct >= 0 && this.bar.root.classList.toggle("Shown", KF), this.barShownPct = IF, IF < 0) return;
-         null === (cF = this.bar.fill) || void 0 === cF || cF.style.setProperty("transform", `scaleX(${IF/100})`);
-         const sF = bc(FF);
-         this.bar.seconds && sF !== this.barSeconds && (this.barSeconds = sF, this.bar.seconds.textContent = sF)
-       }
-       keepThawFor(FF) {
-         FF !== this.shownCount && (this.shownCount = FF, this.thaw.clear())
+     }
+     let Fb = null;
+     const wb = new Map;
+     let Xb = 1;
+     const Gb = new Map,
+       Tb = new Map,
+       kb = new Map;
+     let ib = null;
+ 
+     function ab(bb) {
+       var Lb;
+       if (Fb = bb, null !== bb) {
+         null === (Lb = bb.qrb) || void 0 === Lb || Lb.call(bb, sb);
+         for (const [Lb, Qb] of wb) lb(bb, Lb, Qb);
+         wb.clear()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1443-L1456` → after: `L748-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L748-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L748-L784) · [Before (L1443-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1443-L1456)

```diff
-       drawRing(FF, cF, IF, sF, AF, uF) {
-         var iF;
-         const bF = this.rings.get(FF);
-         if (!bF) return;
-         const oF = uF <= KF;
-         bF.group.classList.contains("InRange") !== oF && bF.group.classList.toggle("InRange", oF);
-         let rF = "";
-         if (uF <= 24) {
-           let FF = !1;
-           for (let uF = 0; uF <= 40; uF++) {
-             const iF = uF / 40 * Math.PI * 2;
-             this.target[0] = IF + Math.cos(iF) * KF, this.target[1] = sF + .06, this.target[2] = AF + Math.sin(iF) * KF;
-             const bF = cF.projectWorldPosToViewport(this.target);
-             bF ? (rF += `${FF?"L":"M"}${bF.x.toFixed(2)} ${bF.y.toFixed(2)}`, FF = !0) : FF = !1
+     }
+ 
+     function lb(bb, Lb, Qb) {
+       Gb.has(Lb) && void 0 !== bb.yrb ? bb.yrb(Lb, Qb) : bb.urb(Lb, Qb)
+     }
+ 
+     function Nb(bb, Lb) {
+       Fb ? lb(Fb, bb, Lb) : wb.set(bb, Lb)
+     }
+ 
+     function sb(bb) {
+       const Lb = Gb.get(bb);
+       void 0 === Lb || Lb.decoding || (Lb.decoding = !0, Ab(Lb.bytes, Lb.url, Lb.orientation).then((Qb => {
+         Lb.decoding = !1, Gb.get(bb) === Lb ? (Lb.failures = 0, Nb(bb, Qb)) : Qb.close()
+       }), (Qb => {
+         Lb.decoding = !1, Lb.failures++, 1 === Lb.failures && console.warn(`shellImages: decoding image ${bb} again failed; trying again until it decodes`, Qb), setTimeout((() => {
+ ... (21 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1458-L1467` → after: `L786-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L786-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L786-L806) · [Before (L1458-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1458-L1467)

```diff
-         }
-         if ((null === (iF = bF.paths[0]) || void 0 === iF ? void 0 : iF.getAttribute("d")) !== rF)
-           for (const KF of bF.paths) KF.setAttribute("d", rF)
-       }
-       turnArrow(FF) {
-         const [cF, IF, KF] = this.store.frozenBy;
-         if (!this.arrow || !cF || !this.api.checkValid(this.localPlayerId)) return;
-         const sF = this.api.VV(this.localPlayerId),
-           AF = Math.round(180 * (Math.atan2(IF - sF[0], KF - sF[2]) - FF) / Math.PI);
-         AF !== this.shownArrowDeg && (this.shownArrowDeg = AF, this.arrow.style.transform = `rotate(${AF}deg)`)
+           return ib
+         }()) {
+         const Yb = function(bb, Lb, Qb, Yb) {
+           const Vb = `${Qb} ${bb}`,
+             Hb = Tb.get(Vb);
+           if (void 0 === Hb) {
+             const Hb = {
+               key: Vb,
+               holders: new Set([Yb]),
+               loaded: Pb(bb, Lb, Qb, !0)
+             };
+             return Tb.set(Vb, Hb), Hb.loaded.then((bb => {
+               kb.set(bb.id, Hb)
+             }), (() => {
+               Tb.get(Vb) === Hb && Tb.delete(Vb)
+             })), Hb.loaded
+ ... (5 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1470-L1526` → after: `L810-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L810-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L810-L828) · [Before (L1470-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1470-L1526)

```diff
-     const ic = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       bc = FF => `${Math.max(0,(100-FF)/100*1.5).toFixed(1)}s`,
-       oc = "FortsHudActive";
-     class rc {
-       constructor(FF, cF, IF) {
-         this.api = FF, this.localPlayerId = cF, this.store = IF, this.element = null, this.frostElement = null, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null, this.timers = new Map, this.bindElement = FF => {
-           this.element = FF, this.shownFill = -1, this.shownReady = null, this.shownFrozen = null
-         }, this.bindFrost = FF => {
-           this.frostElement = FF
-         }, document.body.classList.add(oc)
-       }
-       frame() {
-         const FF = this.element;
-         if (!FF) return;
-         const cF = performance.now(),
-           {
- ... (41 more removed lines; see GitHub link above)
+     async function Pb(bb, Lb, Qb, Yb) {
+       const Hb = "string" === typeof bb ? bb : null,
+         Sb = await mb(bb, Lb),
+         rb = await Ab(Sb, Hb, Qb),
+         {
+           width: fb,
+           height: Fb
+         } = rb,
+         wb = Xb++;
+       return Yb && fb * Fb * 4 >= Vb && Gb.set(wb, {
+         bytes: Sb.slice(),
+         url: Hb,
+         orientation: Qb,
+         decoding: !1,
+         failures: 0
+       }), Nb(wb, rb), {
+ ... (3 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1529-L1601` → after: `L831-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L831-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L831-L834) · [Before (L1529-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1529-L1601)

```diff
-     var Gc = IF(3339),
-       kc = IF(120);
-     const Qc = [22, 7, 22],
-       Yc = [6, 8],
-       zc = .35,
-       Bc = 1 / .6,
-       Jc = {
-         light: 30,
-         heavy: 120
-       },
-       Sc = {
-         light: 12,
-         heavy: 50
-       };
-     class Vc {
-       constructor(FF) {
- ... (57 more removed lines; see GitHub link above)
+ 
+     function gb(bb, Lb) {
+       const Qb = kb.get(Lb);
+       void 0 !== Qb && (!Qb.holders.delete(bb) || Qb.holders.size > 0) || eb(Lb)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1603-L1639` → after: `L836-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L836-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L836-L839) · [Before (L1603-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1603-L1639)

```diff
-     class tc {
-       constructor(FF) {
-         this.api = FF, this.root = document.createElement("div"), this.splats = [], this.target = [0, 0, 0], this.root.className = "FortsSplats", document.body.append(this.root)
-       }
-       add(FF, cF, IF) {
-         const KF = document.createElement("div");
-         KF.className = IF ? "FortsSplat Froze" : "FortsSplat", KF.hidden = !0;
-         for (let sF = 0; sF < 8; sF++) {
-           const FF = document.createElement("i");
-           FF.style.rotate = 45 * sF + "deg", KF.append(FF)
-         }
-         if (IF) {
-           const FF = document.createElement("b");
-           FF.textContent = "FROZEN!", KF.append(FF)
-         }
-         this.root.append(KF), this.splats.push({
- ... (21 more removed lines; see GitHub link above)
+ 
+     function Jb(bb) {
+       const Lb = kb.get(bb);
+       void 0 !== Lb && Lb.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${bb} is shared: releaseHeldImage releases it once its last holder does`) : eb(bb)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L1641-L1704` → after: `L841-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L841-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/307.js#L841-L886) · [Before (L1641-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/307.js#L1641-L1704)

```diff
-     const Rc = function(FF, cF, IF, KF) {
-       let {
-         localPlayerId: sF
-       } = KF;
-       const AF = new MF;
-       let bF = null,
-         oF = null,
-         rF = null;
-       const GF = new Vc(AF);
-       let kF = null,
-         QF = null;
-       return {
-         onCreate: FF => {
-           kF = FF, bF = new rc(FF, sF, AF), oF = new uc(FF, sF, AF), rF = new tc(FF), QF = (0, iF.Y)((0, uF.createElement)(NF, {
-             store: AF,
-             reticle: bF,
- ... (48 more removed lines; see GitHub link above)
+ 
+     function eb(bb) {
+       var Lb;
+       const Qb = kb.get(bb);
+       void 0 !== Qb && (kb.delete(bb), Tb.get(Qb.key) === Qb && Tb.delete(Qb.key)), Gb.delete(bb);
+       const Yb = wb.get(bb);
+       if (Yb) return Yb.close(), void wb.delete(bb);
+       null === (Lb = Fb) || void 0 === Lb || Lb.Wrb(bb)
+     }
+   },
+   44860: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/bloxd_wasm_models_bg.cfd43b2223bae0119a43.wasm"
+   },
+   44856: (bb, Lb, Qb) => {
+     bb.exports = Qb.p + "static/media/bloxd_wasm_workers_bg.db90bcf491add5da29dd.wasm"
+   },
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L4)

```diff
-   42973: (FF, cF, IF) => {
+   42140: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L6` → after: `L6-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L6-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L6-L105) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L6)

```diff
-       e: () => oF
+       c: () => fb,
+       f: () => Sb,
+       h: () => rb,
+       j: () => mb,
+       n: () => Fb,
+       p: () => wb,
+       r: () => Ab
+     });
+     const Yb = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       Vb = [0, 1, 2, 0, 2, 3],
+       Hb = [4, 5];
+ 
+     function Sb(bb, Lb, Qb, Yb, Vb) {
+       for (let Sb = 0; Sb < 6; Sb++) Hb.includes(Sb) === Vb && Xb(bb, Lb, Qb, Yb, Sb)
+     }
+ 
+ ... (84 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L8-L9` → after: `L107-L15475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L107-L15475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L107-L15475) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L8-L9)

```diff
-     var KF = IF(6069);
-     const sF = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
+     var Yb = Qb(73);
+     const Vb = [{
+         nameKey: "tierBurner",
+         cost: [],
+         islandRadius: 11.5,
+         machineAllowance: 16,
+         beltAllowance: 64,
+         newDeposits: [],
+         unlocks: [],
+         reward: null
+       }, {
+         nameKey: "tierCurrent",
+         cost: [{
+           item: "Iron Bar",
+           amount: 40
+         }, {
+ ... (15353 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L12-L16` → after: `L15478-L15518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR15478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L15478-L15518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L15478-L15518) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L12-L16)

```diff
-       return new Promise(((cF, IF) => {
-         FF.onsuccess = () => {
-           cF(FF.result)
-         }, FF.onerror = () => {
-           IF(FF.error)
+       return Lb => bb.isBlockInLoadedChunk(Lb[0], Lb[1], Lb[2]) && 0 === bb.getBlockId(Lb[0], Lb[1], Lb[2])
+     }
+ 
+     function sk(bb) {
+       return bb.map((bb => {
+         let {
+           free: Lb,
+           blocked: Qb,
+           gaps: Yb,
+           supports: Vb
+         } = bb;
+         return `${Lb.join(";")}|${Qb.join(";")}|${Yb.join(";")}|${Vb.join(";")}`
+       })).join("/")
+     }
+ 
+     function xk(bb, Lb, Qb) {
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L18` → after: `L15520-L15689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L15520-L15689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L15520-L15689) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L18)

```diff
-       }))
+       }
+       dispose(bb) {
+         this.clear(bb), this.shownKey = ""
+       }
+       check(bb, Lb) {
+         const Qb = Nk(bb),
+           Yb = [];
+         for (const {
+             entry: Hb
+           }
+           of this.store.colliders()) {
+           Hb.focus.every(((bb, Qb) => Math.abs(bb + .5 - Lb[Qb]) <= nQ.GHOST_REACH)) && Yb.push(xf(Hb, Qb))
+         }
+         const Vb = sk(Yb);
+         Vb !== this.shownKey && this.show(bb, Vb, Yb)
+       }
+ ... (154 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L22-L27` → after: `L15765-L15836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR15765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L15765-L15836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L15765-L15836) · [Before (L22-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L22-L27)

```diff
-       return new Promise(((cF, IF) => {
-         FF.oncomplete = () => {
-           cF()
-         }, FF.onerror = () => {
-           IF(FF.error)
-         }, FF.onabort = () => {
+       return bb.endsWith(" Ore")
+     }
+     const Ik = {
+         mode: null,
+         detail: null,
+         next: null,
+         nextState: null
+       },
+       Ek = [],
+       Ok = {
+         info: null,
+         visible: !1,
+         tool: null,
+         live: null,
+         wrench: Ik,
+         plan: null,
+ ... (56 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L29` → after: `L15838-L15906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR15838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L15838-L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L15838-L15906) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L29)

```diff
-           IF(null !== (cF = FF.error) && void 0 !== cF ? cF : new Error("IndexedDB transaction aborted"))
+           if (null === rb) return null;
+           const mb = (0, tV.d)(rb),
+             Ab = /^[AEIOU]/.test(rb) ? "An" : "";
+           if ("rock" === (null === Sb || void 0 === Sb ? void 0 : Sb.harvests) && Lb) return {
+             key: `${Bk}lookToolTooWeak${Ab}`,
+             zA: (0, tV.d)(Lb),
+             needed: mb
+           };
+           return {
+             key: rb === TY[0] ? `${Bk}lookNeedAnyPickaxe` : `${Bk}lookNeedPickaxe${Ab}`,
+             zA: null,
+             needed: mb
+           }
+         }(mb.rootName, rb) : null;
+         this.targetsLive = !0 === (null === mb || void 0 === mb ? void 0 : mb.live) && null !== Sb;
+         let ab = null;
+ ... (53 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L31` → after: `L15908-L16031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L15908-L16031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L15908-L16031) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L31)

```diff
-       }))
+       }
+       get() {
+         return this.snapshot
+       }
+       subscribe(bb) {
+         return this.listeners.add(bb), () => {
+           this.listeners.delete(bb)
+         }
+       }
+       dispose() {
+         this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Ok, this.wA = 0, this.zA = null, this.expr … [truncated]
+       }
+       readAfloat(bb, Lb, Qb) {
+         if (null === Qb || 0 === Lb || !rb() || !jk(this.resolve(bb, Lb).rootName)) return !1;
+         const Yb = `${Qb[0]},${Qb[1]},${Qb[2]},${Lb}`,
+           Vb = performance.now();
+ ... (108 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L35` → after: `L16122-L16124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16122-L16124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16122-L16124) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L35)

```diff
-       return IDBKeyRange.bound([FF], [FF, []])
+       const Lb = [bb];
+       for (let Qb = 1; Qb <= 4; Qb++) Qb > 1 && Lb.push(`${bb}|meta|rot${Qb}`), Lb.push(`${bb}|meta|rot${Qb}|Running`);
+       return Lb
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L39` → after: `L16128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16128) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L39)

```diff
-       return IDBKeyRange.bound([FF, cF], [FF, cF, []])
+       return [Math.floor(bb[0] / Lb), Math.floor(bb[1] / Lb), Math.floor(bb[2] / Lb)]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L43` → after: `L16157-L16166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16157-L16166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16157-L16166) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L43)

```diff
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+         this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
+       }
+       index(bb) {
+         this.indexed = !0;
+         for (const Lb of iL)
+           for (const Qb of Wk(Lb)) {
+             const Lb = bb.blockNameToBlockId(Qb, !0),
+               Yb = Zk(Qb);
+             null !== Lb && Yb.length > 0 && (this.offsetsList.push(Yb), this.offsetsIndexById[Lb] = this.offsetsList.length)
+           }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L45-L46` → after: `L16168-L16203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16168-L16203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16168-L16203) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L45-L46)

```diff
-       get working() {
-         return !this.failed
+       onAfterRender(bb, Lb) {
+         this.indexed || this.index(bb);
+         const Qb = performance.now();
+         if (Qb - this.lastCheckMs < 100) return;
+         this.lastCheckMs = Qb, this.checks++;
+         const Yb = qX.f.aF,
+           [Vb, Hb, Sb] = Dk(Lb, Yb);
+         let rb = !1;
+         const fb = [];
+         let mb = 0;
+         for (let Ab = Vb - 2; Ab <= Vb + 2; Ab++)
+           for (let Lb = Hb - 1; Lb <= Hb + 1; Lb++)
+             for (let Vb = Sb - 2; Vb <= Sb + 2; Vb++) {
+               const Hb = mb++,
+                 Sb = Uk(Ab, Lb, Vb),
+                 Fb = bb.getChunkVersion(Ab, Lb, Vb);
+ ... (20 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L48-L52` → after: `L16205-L16225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16205-L16225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16205-L16225) · [Before (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L48-L52)

```diff
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+       dispose(bb) {
+         this.clearMeshes(bb), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
+       }
+       scanDue(bb, Lb) {
+         const Qb = Math.max(Lb.findIndex((bb => {
+           let {
+             slot: Lb
+           } = bb;
+           return Lb >= this.scanFrom
+         })), 0);
+         let Yb = 96;
+         for (let Vb = 0; Vb < Lb.length; Vb++) {
+           const {
+             slot: Hb,
+             entry: Sb,
+             origin: rb
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L55-L58` → after: `L16229-L16254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16229-L16254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16229-L16254) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L55-L58)

```diff
-       putRecording(FF) {
-         this.write(["recordings"], (cF => {
-           cF.objectStore("recordings").put(FF)
-         }))
+       scan(bb, Lb, Qb) {
+         let [Yb, Vb, Hb] = Qb;
+         const Sb = qX.f.aF,
+           rb = this.hits;
+         rb.length = 0;
+         const fb = bb.scanBlocks(Yb, Vb, Hb, Yb + Sb, Vb + Sb, Hb + Sb, this.offsetsIndexById, rb),
+           mb = [];
+         for (let Ab = 0; Ab < rb.length; Ab += 4) mb.push({
+           pos: [rb[Ab], rb[Ab + 1], rb[Ab + 2]],
+           offsets: this.offsetsList[this.offsetsIndexById[rb[Ab + 3]] - 1]
+         });
+         return Lb.machines = mb, Lb.cellChunks = function(bb, Lb) {
+           const Qb = new Set,
+             Yb = [];
+           for (const {
+               pos: Vb,
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L60-L67` → after: `L16256-L16263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16256-L16263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16256-L16263) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L60-L67)

```diff
-       putVideoSequence(FF, cF, IF) {
-         this.write(["recordings", "videoSequences"], (KF => {
-           KF.objectStore("recordings").put(FF), KF.objectStore("videoSequences").put({
-             recordingId: FF.recordingId,
-             segmentId: cF,
-             sequence: IF
-           })
-         }))
+       watchCellChunk(bb, Lb, Qb, Yb) {
+         const Vb = Uk(Lb, Qb, Yb),
+           Hb = bb.getChunkVersion(Lb, Qb, Yb),
+           Sb = this.cellChunks.get(Vb);
+         return null === Hb ? this.cellChunks.delete(Vb) : (null === Sb || void 0 === Sb ? void 0 : Sb.version) === Hb ? (Sb.seenAt = this.checks, !1) : (this.cellChunks.set(Vb, {
+           version: Hb,
+           seenAt: this.checks
+         }), !0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L69-L74` → after: `L16265-L16284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16265-L16284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16265-L16284) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L69-L74)

```diff
-       appendVideo(FF, cF) {
-         this.write(["videoHeaders", "videoChunks"], (IF => {
-           IF.objectStore("videoHeaders").put(FF);
-           const KF = IF.objectStore("videoChunks");
-           for (const FF of cF) KF.put(FF)
-         }))
+       refresh(bb) {
+         const Lb = function(bb, Lb) {
+             const Qb = new Set,
+               Yb = [];
+             for (const {
+                 pos: Vb,
+                 offsets: Hb
+               }
+               of bb)
+               for (const [bb, Sb, rb] of Hb) {
+                 const Hb = Vb[0] + bb,
+                   fb = Vb[1] + Sb,
+                   mb = Vb[2] + rb,
+                   Ab = `${Hb},${fb},${mb}`;
+                 Qb.has(Ab) || (Qb.add(Ab), Lb(Hb, fb, mb) && Yb.push([Hb, fb, mb]))
+               }
+ ... (4 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L76-L83` → after: `L16286-L16379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16286-L16379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16286-L16379) · [Before (L76-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L76-L83)

```diff
-       putVideoProgress(FF, cF) {
-         this.write(["videoProgress", "videoChunks"], (IF => {
-           if (IF.objectStore("videoProgress").put(FF), cF > 0) {
-             const {
-               recordingId: KF,
-               segmentId: sF
-             } = FF;
-             IF.objectStore("videoChunks").delete(IDBKeyRange.bound([KF, sF, 0], [KF, sF, cF], !1, !0))
+       build(bb, Lb, Qb) {
+         const Yb = Lb[0],
+           Vb = [],
+           Hb = [];
+         for (const [Sb, rb, fb] of Lb)(0, uX.f)(Vb, Hb, [Sb - Yb[0] + .5, rb - Yb[1] + .5, fb - Yb[2] + .5], nk, Qb);
+         return bb.createGameMesh({
+           positions: Vb,
+           indices: Hb
+         }, {
+           rgb: Qb ? Rk : vk,
+           alpha: .4
+         }, Yb)
+       }
+       clearMeshes(bb) {
+         for (const Lb of this.meshes) bb.disposeGameMesh(Lb);
+         this.meshes = []
+ ... (78 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L85` → after: `L16381-L16412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16381-L16412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16381-L16412) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L85)

```diff
-         }))
+         }));
+         const kb = Math.floor(10 * fb);
+         for (let ib = 0; ib < rb; ib++) {
+           const [bb, Lb, Yb] = Qb[ib];
+           for (let Qb = 0; Qb < kb && Gb < Li; Qb++) Tb(bb, Lb, Yb, 2.5)
+         }
+         this.budget -= Gb, this.particles ??= bb.createParticles(function(bb) {
+           const [Lb, Qb] = bb.colours;
+           return {
+             texture: "square_particle",
+             capacity: 400,
+             minLifeTime: bb.life[0] / bi,
+             maxLifeTime: bb.life[1] / bi,
+             minSize: bb.size[0],
+             maxSize: bb.size[1],
+             minEmitPower: 1,
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L87-L90` → after: `L16414-L16426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16414-L16426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16414-L16426) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L87-L90)

```diff
-       removeVideoChunks(FF, cF) {
-         this.write(["videoChunks"], (IF => {
-           IF.objectStore("videoChunks").delete(bF(FF, cF))
-         }))
+     }
+     const Si = new Set(["Sky Spring"]);
+ 
+     function ri(bb, Lb, Qb) {
+       const Yb = bb.split("|")[0];
+       return "Air" !== Lb || Qb || ! function(bb) {
+         const Lb = bb.split("|")[0];
+         return void 0 !== nL[Lb] || Si.has(Lb)
+       }(Yb) ? null : bb
+     }
+     class fi {
+       constructor() {
+         this.lastTapAt = -1 / 0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L92-L95` → after: `L16428-L16430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16428-L16430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16428-L16430) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L92-L95)

```diff
-       removeVideo(FF, cF) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (IF => {
-           IF.objectStore("videoHeaders").delete([FF, cF]), IF.objectStore("videoChunks").delete(bF(FF, cF)), IF.objectStore("videoSequences").delete([FF, cF]), IF.objectStore("videoProgress").delete([FF, cF])
-         }))
+       isNewPress(bb) {
+         const Lb = bb - this.lastTapAt >= 300;
+         return this.lastTapAt = bb, Lb
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L97-L100` → after: `L16432-L16435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16432-L16435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16432-L16435) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L97-L100)

```diff
-       putTelemetry(FF) {
-         this.write(["telemetry"], (cF => {
-           cF.objectStore("telemetry").put(FF)
-         }))
+     }
+     class mi {
+       constructor() {
+         this.presses = new fi, this.predicted = null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L102-L105` → after: `L16437-L16442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16437-L16442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16437-L16442) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L102-L105)

```diff
-       removeTelemetry(FF, cF) {
-         this.write(["telemetry"], (IF => {
-           IF.objectStore("telemetry").delete([FF, cF])
-         }))
+       tap(bb, Lb) {
+         const Qb = this.presses.isNewPress(Lb);
+         return Qb && (this.predicted = {
+           station: bb,
+           at: Lb
+         }), Qb
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L107-L110` → after: `L16444-L16446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16444-L16446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16444-L16446) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L107-L110)

```diff
-       putDom(FF) {
-         this.write(["dom"], (cF => {
-           cF.objectStore("dom").put(FF)
-         }))
+       consumeServerOpen(bb, Lb) {
+         const Qb = this.predicted;
+         return !(null === Qb || Qb.station !== bb || Lb - Qb.at > 2e3) && (this.predicted = null, !0)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L112-L119` → after: `L16448-L16451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16448-L16451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16448-L16451) · [Before (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L112-L119)

```diff
-       queueDom(FF, cF, IF) {
-         this.write(["recordings", "dom", "domTail"], (KF => {
-           KF.objectStore("recordings").put(FF), KF.objectStore("dom").put(cF), KF.objectStore("domTail").delete(bF(cF.recordingId, IF))
-         }), (KF => {
-           console.warn(`Session replay couldn't journal page recording chunk ${cF.sequence}; a closing tab may lose it.`, KF), this.write(["recordings", "domTail"], (KF => {
-             KF.objectStore("recordings").put(FF), KF.objectStore("domTail").delete(bF(cF.recordingId, IF))
-           }))
-         }))
+     }
+     class Ai {
+       constructor() {
+         this.thrustAt = -1 / 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L121-L124` → after: `L16453-L16454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16453-L16454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16453-L16454) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L121-L124)

```diff
-       putDomTail(FF) {
-         this.tailRecordings.add(FF.recordingId), this.write(["domTail"], (cF => {
-           cF.objectStore("domTail").put(FF)
-         }))
+       lit(bb, Lb) {
+         return bb && (this.thrustAt = Lb), Lb - this.thrustAt < 200
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L126-L129` → after: `L16456-L16484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16456-L16484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16456-L16484) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L126-L129)

```diff
-       removeDomTail(FF, cF) {
-         this.write(["domTail"], (IF => {
-           IF.objectStore("domTail").delete(bF(FF, cF))
-         }))
+     }
+     const Fi = [.1, .05, .1],
+       wi = {
+         texture: "effect_5",
+         capacity: Math.ceil(48),
+         minLifeTime: .35,
+         maxLifeTime: .8,
+         minEmitPower: 1,
+         maxEmitPower: 2,
+         minSize: .2,
+         maxSize: .45,
+         emitRate: 0,
+         gravity: [0, -2, 0],
+         dir1: [-.15, -1, -.15],
+         dir2: [.15, -1, .15],
+         colorGradients: [{
+ ... (13 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L131-L134` → after: `L16486-L16487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16486-L16487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16486-L16487) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L131-L134)

```diff
-       removeDom(FF, cF) {
-         this.write(["dom"], (IF => {
-           IF.objectStore("dom").delete([FF, cF])
-         }))
+       ck(bb, Lb) {
+         for (const [Qb, Yb] of Lb.baf2JetFlames) bb.isLocalPlayer(Qb) || (Yb ? this.lit.add(Qb) : this.lit.delete(Qb))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L136-L138` → after: `L16489-L16494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16489-L16494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16489-L16494) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L136-L138)

```diff
-       async listRecordings() {
-         const FF = await this.open();
-         return await AF(FF.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       onAfterRender(bb, Lb) {
+         const Qb = performance.now(),
+           Yb = this.hold.lit(this.selfThrusting(bb, Lb), Qb);
+         for (const [Vb, Hb] of this.flames)(Vb === Lb ? Yb : this.lit.has(Vb)) || this.setEmitting(Hb, !1), Vb === Lb || bb.getPositionView(Vb) ? !Hb.emitting && Qb - Hb.offAt >= 1300 && (Hb.particles.stop(), this.flames.delete(Vb)) : (Hb.particles.dispose(), this.flames.delete(V … [truncated]
+         Yb && this.draw(bb, Lb, Lb);
+         for (const Vb of this.lit) this.draw(bb, Lb, Vb)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L140-L158` → after: `L16496-L16518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16496-L16518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16496-L16518) · [Before (L140-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L140-L158)

```diff
-       async read(FF) {
-         const cF = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
-           IF = iF(FF.recordingId),
-           KF = FF => AF(cF.objectStore(FF).getAll(IF)),
-           [sF, uF, bF, oF, rF, GF, kF] = await Promise.all([KF("videoHeaders"), KF("videoChunks"), KF("videoSequences"), KF("videoProgress"), KF("telemetry"), KF("dom"), KF("domTail")]);
-         return {
-           recording: FF,
-           telemetry: rF,
-           dom: GF,
-           domTails: kF,
-           video: sF.map((FF => {
-             var cF, IF, KF;
-             return {
-               header: FF,
-               sequence: null !== (cF = null === (IF = bF.find((cF => cF.segmentId === FF.segmentId))) || void 0 === IF ? void 0 : IF.sequence) && void 0 !== cF ? cF : null,
-               progress: null !== (KF = oF.find((cF => cF.segmentId === FF.segmentId))) && void 0 !== KF ? KF : null,
- ... (3 more removed lines; see GitHub link above)
+       dispose() {
+         for (const bb of this.flames.values()) bb.particles.dispose();
+         this.flames.clear(), this.lit.clear()
+       }
+       selfThrusting(bb, Lb) {
+         var Qb;
+         const Yb = bb.getLocalPlayerMovement();
+         return !!Yb && (null !== (Vb = {
+           option: null !== (Qb = bb.getClientOption(Lb, "jumpHoldThrust")) && void 0 !== Qb ? Qb : null,
+           jumping: Yb.jumpHeld,
+           onGround: Yb.onGround,
+           alive: bb.isAlive(Lb)
+         }).option && Vb.option.maxUpSpeed >= 0 && Vb.jumping && !Vb.onGround && Vb.alive);
+         var Vb
+       }
+       draw(bb, Lb, Qb) {
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L161-L165` → after: `L16525-L16526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16525-L16526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16525-L16526) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L161-L165)

```diff
-       async deleteRecording(FF) {
-         const cF = (await this.open()).transaction([...sF], "readwrite");
-         cF.objectStore("recordings").delete(FF);
-         for (const IF of sF.slice(1)) cF.objectStore(IF).delete(iF(FF));
-         await uF(cF)
+       setEmitting(bb, Lb) {
+         bb.emitting !== Lb && (bb.emitting = Lb, Lb || (bb.offAt = performance.now()), bb.particles.setEmitRate(Lb ? 60 : 0))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L167-L181` → after: `L16528-L16535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16528-L16535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16528-L16535) · [Before (L167-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L167-L181)

```diff
-       async forgetSent(FF, cF) {
-         const IF = (await this.open()).transaction([...sF], "readwrite"),
-           {
-             recordingId: KF
-           } = FF;
-         IF.objectStore("recordings").put(FF);
-         for (const sF of cF.videoSegmentIds) IF.objectStore("videoHeaders").delete([KF, sF]), IF.objectStore("videoChunks").delete(bF(KF, sF)), IF.objectStore("videoSequences").delete([KF, sF]), IF.objectStore("videoProgress").delete([KF, sF]);
-         for (const sF of cF.telemetrySequences) IF.objectStore("telemetry").delete([KF, sF]);
-         for (const sF of cF.domSequences) IF.objectStore("dom").delete([KF, sF]);
-         for (const sF of cF.domTailChunks) IF.objectStore("domTail").delete(bF(KF, sF));
-         await uF(IF)
-       }
-       write(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FF => {
-           this.fail(FF)
+       create(bb, Lb, Qb) {
+         const Yb = {
+           particles: bb.createParticles(wi, {
+             pos: Qb,
+             half: Fi
+           }),
+           emitting: !1,
+           offAt: performance.now()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L183-L190` → after: `L16537-L16580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16537-L16580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16537-L16580) · [Before (L183-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L183-L190)

```diff
-         if (this.failed) return;
-         const KF = KF => {
-           try {
-             var sF;
-             const AF = KF.transaction(FF, "readwrite");
-             cF(AF), null === (sF = AF.commit) || void 0 === sF || sF.call(AF), uF(AF).catch(IF)
-           } catch (AF) {
-             IF(AF)
+         return this.flames.set(Lb, Yb), Yb
+       }
+     }
+ 
+     function Gi(bb) {
+       return "Reactor Frame" === DQ("reactor", bb)
+     }
+ 
+     function Ti(bb) {
+       return eQ("reactor", bb) && !Gi(bb) && (bb.startsWith("Reactor Glass") || bb.startsWith("Reactor Port"))
+     }
+     const ki = "baf2Goal";
+     class ii {
+       constructor() {
+         this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [iV.i.subscribe("setDirectionArrow", (bb => {
+           let {
+ ... (28 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L192-L195` → after: `L16582-L16726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16582-L16726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16582-L16726) · [Before (L192-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L192-L195)

```diff
-         };
-         null === this.db ? this.open().then(KF, (FF => {
-           this.fail(FF)
-         })) : KF(this.db)
+           return null
+         }(Vb, ((Lb, Qb, Yb) => bb.blockIdToBlockName(bb.getBlockId(Lb, Qb, Yb)))));
+         const Hb = this.open;
+         if (!Hb) return 0;
+         const Sb = Yb(Vb);
+         if (Math.abs(Sb.x - Lb.x) > .05 || Math.abs(Sb.y - Lb.y) > .05) return 0;
+         const rb = Yb([Vb[0] + Hb[0], Vb[1], Vb[2] + Hb[2]]).x - Sb.x;
+         return Math.abs(rb) < .3 ? 0 : rb > 0 ? 1 : -1
+       }
+     }
+     class ai {
+       constructor() {
+         this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), th … [truncated]
+           this.boxStale = !0
+         }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.xJ = () => {
+           this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
+ ... (129 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L197-L198` → after: `L16728-L16738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16728-L16738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16728-L16738) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L197-L198)

```diff
-       fail(FF) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", FF), this.dropTails())
+       runLabelAside(bb, Lb) {
+         var Qb;
+         let Yb = null;
+         for (let Sb = 0; Sb < bb.children.length; Sb++) bb.children[Sb].classList.contains("DirectionArrowLabel") && (Yb = bb.children[Sb]);
+         if (!Yb) return 0;
+         const Vb = bb.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(bb) : null,
+           Hb = (Vb && this.api ? this.side.sideOf(this.api, {
+             x: Vb.x / this.innerWidth * 100,
+             y: Vb.y / this.innerHeight * 100
+           }, Lb, this.project) : 0) * this.halfWidthOf(Yb);
+         return Hb !== (null !== (Qb = this.sideLabels.get(Yb)) && void 0 !== Qb ? Qb : 0) && (Yb.style.transform = 0 === Hb ? "" : `translateX(-50%) translateX(${Hb}px)`, 0 === Hb ? this.sideLabels.delete(Yb) : this.sideLabels.set(Yb, Hb)), Hb
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L200-L210` → after: `L16740-L16750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16740-L16750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16740-L16750) · [Before (L200-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L200-L210)

```diff
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const FF = FF => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", FF)
-         };
-         try {
-           const cF = this.db.transaction(["domTail"], "readwrite");
-           for (const FF of this.tailRecordings) cF.objectStore("domTail").delete(iF(FF));
-           uF(cF).catch(FF)
-         } catch (cF) {
-           FF(cF)
+       extentOf(bb) {
+         let Lb = this.em,
+           Qb = !1;
+         for (let Yb = 0; Yb < bb.children.length; Yb++) {
+           const Vb = bb.children[Yb],
+             Hb = Vb.classList.contains("DirectionArrowLabel");
+           Qb ||= Hb, (Hb || Vb.classList.contains("DirectionArrowDistance")) && (Lb = Math.max(Lb, this.halfWidthOf(Vb)))
+         }
+         return {
+           halfWidth: Lb,
+           labelled: Qb
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L213-L247` → after: `L16753-L16773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16753-L16773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16753-L16773) · [Before (L213-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L213-L247)

```diff
-       open() {
-         return this.opening ??= new Promise(((FF, cF) => {
-           const IF = indexedDB.open(KF.p, 4);
-           IF.onupgradeneeded = FF => {
-             const cF = IF.result;
-             FF.oldVersion < 1 && (cF.createObjectStore("recordings", {
-               keyPath: "recordingId"
-             }), cF.createObjectStore("videoHeaders", {
-               keyPath: ["recordingId", "segmentId"]
-             }), cF.createObjectStore("videoChunks", {
-               keyPath: ["recordingId", "segmentId", "index"]
-             }), cF.createObjectStore("videoSequences", {
-               keyPath: ["recordingId", "segmentId"]
-             }), cF.createObjectStore("telemetry", {
-               keyPath: ["recordingId", "sequence"]
-             })), FF.oldVersion < 2 && cF.createObjectStore("videoProgress", {
- ... (19 more removed lines; see GitHub link above)
+       halfWidthOf(bb) {
+         let Lb = this.halfWidths.get(bb);
+         return void 0 === Lb && (Lb = bb.offsetWidth / 2, this.halfWidths.set(bb, Lb), this.sizes.observe(bb), this.labels.add(bb)), Lb
+       }
+       forgetGoneLabels() {
+         for (const bb of this.labels) bb.isConnected || (this.sizes.unobserve(bb), this.halfWidths.delete(bb), this.labels.delete(bb))
+       }
+       anchorOf(bb) {
+         const Lb = bb.style.translate,
+           Qb = this.anchors.get(bb);
+         if (Qb && Qb.translate === Lb && Qb.innerWidth === this.innerWidth && Qb.innerHeight === this.innerHeight) return Qb;
+         const Yb = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(Lb);
+         if (!Yb) return null;
+         const Vb = {
+           translate: Lb,
+           x: parseFloat(Yb[1]) / 100 * this.innerWidth,
+ ... (5 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L250-L258` → after: `L16776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16776) · [Before (L250-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L250-L258)

```diff
-   },
-   42943: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => bF,
-       f: () => AF,
-       i: () => iF
-     });
-     var KF = IF(42927);
-     const sF = new TextEncoder;
+     const li = "Baf2ArrowText";
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L261-L263` → after: `L16779-L16780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16779-L16780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16779-L16780) · [Before (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L261-L263)

```diff
-       return new Blob([sF.encode(`${JSON.stringify(FF)}\n`), cF], {
-         type: "text/plain"
-       })
+       const Qb = bb.rows.find((bb => bb.current));
+       return pb(bb.tutorial) && null !== Qb && void 0 !== Qb && Qb.item && KV(Qb) && gb(Qb.item).includes(Lb) ? Qb.item : null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L265-L294` → after: `L16782-L16784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16782-L16784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16782-L16784) · [Before (L265-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L265-L294)

```diff
-     class uF {
-       constructor(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = FF, this.relay = cF, this.nowMs = IF, this.refused = !1, this.skipUntilMs = 0
-       }
-       async send(FF, cF, IF, sF, uF) {
-         if (this.goesDirect(cF, IF)) return null;
-         const iF = AF({
-             token: this.token,
-             contentType: IF,
-             target: FF
-           }, cF),
-           bF = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
- ... (14 more removed lines; see GitHub link above)
+     const si = new class {
+       constructor(bb) {
+         this.select = bb, this.picks = new Map
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L296-L303` → after: `L16786-L16788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16786-L16788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16786-L16788) · [Before (L296-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L296-L303)

```diff
-       beacon(FF, cF, IF, KF) {
-         if (this.goesDirect(cF, IF)) return null;
-         const sF = AF({
-           token: this.token,
-           contentType: IF,
-           target: FF
-         }, cF);
-         return KF.sendUploadBeacon(this.relay.url, sF, sF.size)
+       open(bb, Lb, Qb) {
+         const Yb = Ni(Lb, bb);
+         null !== Yb && this.wX(bb, Yb, Qb)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L305-L306` → after: `L16790-L16798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16790-L16798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16790-L16798) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L305-L306)

```diff
-       goesDirect(FF, cF) {
-         return this.refused || this.nowMs() < this.skipUntilMs || FF.byteLength > this.relay.maxBytes || "video/mp4" === cF
+       follow(bb, Lb) {
+         if (rb())
+           for (const [Qb, {
+               item: Yb,
+               had: Vb
+             }] of this.picks) {
+             const Hb = Ni(bb, Qb);
+             Hb !== Yb && (null !== Hb && Lb(Yb) > Vb ? this.wX(Qb, Hb, Lb) : this.picks.delete(Qb))
+           } else this.picks.clear()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L308-L315` → after: `L16800-L16801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16800-L16801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16800-L16801) · [Before (L308-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L308-L315)

```diff
-     }
- 
-     function iF(FF) {
-       return void 0 === (null === FF || void 0 === FF ? void 0 : FF.relay) ? null : new uF(FF.token, FF.relay)
-     }
-     class bF {
-       constructor() {
-         this.relays = new Map
+       clear() {
+         this.picks.clear()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L317-L319` → after: `L16803-L16807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16803-L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16803-L16807) · [Before (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L317-L319)

```diff
-       for (FF) {
-         let cF = this.relays.get(FF.recordingId);
-         return void 0 === cF && (cF = iF(FF.partJoiner), this.relays.set(FF.recordingId, cF)), cF
+       wX(bb, Lb, Qb) {
+         this.picks.set(bb, {
+           item: Lb,
+           had: Qb(Lb)
+         }), this.select(bb, Lb)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L321-L332` → after: `L16809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16809) · [Before (L321-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L321-L332)

```diff
-     }
-   },
-   42952: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => YF,
-       f: () => QF,
-       j: () => bF
-     });
-     var KF = IF(42927),
-       sF = IF(1413),
-       AF = IF(42950);
-     const uF = 1024;
+     }(aV.t);
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L335-L346` → after: `L16812-L16815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16812-L16815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16812-L16815) · [Before (L335-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L335-L346)

```diff
-       return 6e4 + Math.ceil(FF / 16384 * 1e3)
-     }
- 
-     function bF(FF, cF, IF) {
-       const sF = new FormData;
-       let AF = cF.byteLength + uF;
-       for (const [uF, iF] of Object.entries(FF.fields)) sF.append(uF, iF), AF += (0, KF.h)(uF) + (0, KF.h)(iF);
-       return sF.append("file", new Blob([cF], {
-         type: IF
-       })), {
-         form: sF,
-         byteLength: AF
+       return Lb => {
+         let Qb = 0;
+         for (const Yb of bb.getInventoryItems())(null === Yb || void 0 === Yb ? void 0 : Yb.name) === Lb && (Qb += null === Yb.amount ? 1 : Math.max(Yb.amount, 0));
+         return Qb
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L350-L351` → after: `L16819-L16820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16819-L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16819-L16820) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L350-L351)

```diff
-     function oF(FF, cF, IF) {
-       return new AF.d(`Segment ${FF} failed with ${cF}${null===IF?"":` (${IF})`}`, cF, IF)
+     function zi(bb, Lb, Qb, Yb) {
+       bb.getClientOption(Lb, "canCraft") && "inventory" !== VV.c.get("openInGameMenuName") && (si.open(Qb, Yb.get(), xi(bb)), iV.i.YF("toggleMenu", `inventory|${Qb}`))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L355` → after: `L16826-L16838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16826-L16838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16826-L16838) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L355)

```diff
-       if (FF < 200 || FF > 299) throw oF("POST", FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
+       const Lb = (0, VH.c)();
+       bb === Pi && Lb === gi || (Pi = bb, gi = Lb, (0, aV.w)(function(bb, Lb) {
+         const Qb = new Map;
+         for (let Yb = bb + 1; Yb <= Vb.length; Yb++) {
+           const Vb = PH(Yb, bb, Lb);
+           if (Vb)
+             for (const Lb of ib(Yb).unlocks) Qb.set(Lb, {
+               ...Vb,
+               stepsAway: Yb - bb
+             })
+         }
+         return Qb
+       }(bb, Lb)))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L358-L359` → after: `L16841-L16844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16841-L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16841-L16844) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L358-L359)

```diff
-     function GF(FF, cF) {
-       if ((FF < 200 || FF > 299) && (!cF || 412 !== FF)) throw oF("PUT", FF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     function ei() {
+       return (0, aV.B)(zH(Object.keys(Pb), aH)), () => {
+         (0, aV.B)([])
+       }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L361` → after: `L16846-L16847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16846-L16847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16846-L16847) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L361)

```diff
-     async function kF(FF) {
+ 
+     function Ki(bb, Lb, Qb) {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L363-L370` → after: `L16849-L16858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16849-L16858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16849-L16858) · [Before (L363-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L363-L370)

```diff
-       if (FF.ok) return null;
-       let KF;
-       try {
-         KF = await FF.text()
-       } catch (sF) {
-         return console.warn("Session replay couldn't read storage's error answer", sF), null
-       }
-       return null !== (cF = null === (IF = /<Code>([^<]+)<\/Code>/.exec(KF)) || void 0 === IF ? void 0 : IF[1]) && void 0 !== cF ? cF : null
+       const Hb = bb.getTargetedBlock();
+       if (!Hb || ! function(bb, Lb, Qb) {
+           if ("Chest" !== Lb) return !1;
+           const Yb = bb.split("|")[0];
+           if (!dL(Yb) || 0 === zL[Yb].outputSlots.length) return !1;
+           const Vb = DT(bb);
+           return Qb[0] === Vb[0] && Qb[1] === Vb[1] && Qb[2] === Vb[2]
+         }(Qb, null === (Yb = bb.UHb(Lb)) || void 0 === Yb ? void 0 : Yb.name, Hb.normal)) return !1;
+       const [Sb, rb, fb] = Hb.fk, mb = bb.getBlockId(Sb, rb, fb);
+       return 0 === mb || !0 === (null === (Vb = eb.f[mb]) || void 0 === Vb ? void 0 : Vb.canBePlacedOver)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L374-L435` → after: `L16864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16864) · [Before (L374-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L374-L435)

```diff
-         var cF;
-         let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         this.segmentUploadUrl = FF, this.deadline = void 0, this.relay = void 0, this.deadline = IF.deadline, this.relay = null !== (cF = IF.relay) && void 0 !== cF ? cF : null
-       }
-       requestPutUrl(FF) {
-         return this.presign(FF)
-       }
-       requestPostTargets(FF) {
-         return this.presign(FF)
-       }
-       async presign(FF) {
-         const cF = await fetch(this.segmentUploadUrl, {
-           method: "POST",
-           headers: {
-             "Content-Type": "application/json"
-           },
- ... (46 more removed lines; see GitHub link above)
+         this.toasts = bb, this.lastAt = -1 / 0
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L437-L439` → after: `L16866-L16884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16866-L16884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16866-L16884) · [Before (L437-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L437-L439)

```diff
-       signal(FF) {
-         const cF = (0, sF.A)(FF);
-         return void 0 === this.deadline ? cF : (0, sF.r)([this.deadline, cF])
+       onAltAction(bb, Lb, Qb) {
+         const Yb = bb.getTargetedBlock();
+         if (!Yb || function(bb) {
+             const Lb = bb.split("|")[0];
+             return dL(Lb) || null !== XY(Lb) || xb(Lb) || HQ.d.includes(Lb)
+           }(Qb) && !oi.has(Qb.split("|")[0])) return;
+         const Vb = bb.UHb(Lb);
+         if (!Vb || !oi.has(Vb.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
+         const Hb = Vb.typeObj.id,
+           [Sb, rb, fb] = Yb.fk,
+           mb = bb.getBlockId(Sb, rb, fb),
+           Ab = eb.f[mb];
+         (0 === mb || null !== Ab && void 0 !== Ab && Ab.lX || null !== Ab && void 0 !== Ab && Ab.canBePlacedOver) && bb.isSolidToPlayerBlockId(Hb) && bb.canModifyBlockAt(Sb, rb, fb) && bb.GHb(Sb, rb, fb, Hb) && !bb.GHb(Sb, rb, fb, Hb, Lb) && (this.lastAt = Date.now(), this.toasts … [truncated]
+           baf2ToastText: [(0, ub._d)({
+             translationKey: "buildAFactory2Game:beltStepBack"
+           }, ub.G.whiteUiText)],
+ ... (3 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L443-L461` → after: `L16888-L16889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16888-L16889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16888-L16889) · [Before (L443-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L443-L461)

```diff
-       async requestPutUrl(FF) {
-         return {
-           uploadUrl: "",
-           ifNoneMatch: !1
-         }
-       }
-       async requestPostTargets(FF) {
-         return {
-           targets: Array.from({
-             length: FF.parts.count
-           }, (() => ({
-             url: "",
-             fields: {}
-           }))),
-           expiresInSecs: 900
-         }
- ... (3 more removed lines; see GitHub link above)
+       constructor(bb) {
+         this.show = bb, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L463-L464` → after: `L16891-L16906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16891-L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16891-L16906) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L463-L464)

```diff
-       post() {
-         return Promise.resolve()
+       onMining(bb, Lb, Qb) {
+         var Yb;
+         if (!Lb) return this.started = null, void this.gatedThisHold.clear();
+         if (!bb) return void(this.started = null);
+         const Vb = `${bb.x},${bb.y},${bb.z},${bb.zA}`;
+         if (Vb === this.started) return;
+         this.started = Vb;
+         const Hb = PY(bb.y) ? ek(bb.block, bb.zA, bb.level) : null;
+         if (null === Hb || this.gatedThisHold.has(Vb)) return;
+         this.gatedThisHold.add(Vb);
+         const Sb = bb.block.split("|")[0];
+         Qb - (null !== (Yb = this.hintedAt.get(Sb)) && void 0 !== Yb ? Yb : -1 / 0) < 5e3 || (this.hintedAt.set(Sb, Qb), this.show({
+           baf2ToastText: Kk(Hb, bb.block),
+           baf2ToastMs: 2500,
+           baf2ToastStyle: "baf2ToastWarn"
+         }))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L467-L473` → after: `L16909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16909) · [Before (L467-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L467-L473)

```diff
-   },
-   42903: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => uF
-     });
-     var KF = IF(38730),
-       sF = IF.n(KF);
+     var Ei = Qb(40);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L475-L501` → after: `L16911-L16928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16911-L16928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16911-L16928) · [Before (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L475-L501)

```diff
-     function AF() {
-       return sF()('(()=>{var FF={10:(FF,cF,IF)=>{function KF(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function sF(FF){return FF instanceof Uint8Array&&(!KF()||!Buffer.isBuffer(FF))}function AF(FF){return FF  … [truncated]
-     }
-     class uF {
-       constructor() {
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
-         this.quietMs = FF, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
-       }
-       pack(FF) {
-         return new Promise(((cF, IF) => {
-           var KF;
-           const sF = null !== (KF = this.worker) && void 0 !== KF ? KF : this.start();
-           if (null === sF) return void IF(this.failure);
-           const AF = this.nextId++;
-           this.waiting.set(AF, {
-             resolve: cF,
- ... (11 more removed lines; see GitHub link above)
+     function Oi(bb, Lb) {
+       const Qb = [...bb.baf2CoreBankPaused];
+       for (const [Vb] of bb.baf2CoreBanked) Qb.push(Vb);
+       for (const Sb of Vb) {
+         for (const {
+             item: bb
+           }
+           of Sb.cost) Qb.push(bb);
+         for (const bb of Sb.newDeposits) Qb.push(bb.block);
+         for (const bb of Sb.unlocks) Qb.push(bb, Jb(bb));
+         Sb.reward && Qb.push(Sb.reward);
+         for (const {
+             item: bb
+           }
+           of null !== (Yb = null === (Hb = Sb.charge) || void 0 === Hb ? void 0 : Hb.items) && void 0 !== Yb ? Yb : []) {
+           var Yb, Hb;
+ ... (2 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L503-L504` → after: `L16930-L16932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16930-L16932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16930-L16932) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L503-L504)

```diff
-       close() {
-         this.fail(new Error("page recording packer closed"))
+       return {
+         message: bb,
+         itemNames: Lb([...new Set(Qb)])
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L506-L511` → after: `L16934-L17080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR16934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L16934-L17080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L16934-L17080) · [Before (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L506-L511)

```diff
-       start() {
-         if (null !== this.failure) return null;
-         try {
-           this.worker = new AF
-         } catch (FF) {
-           return this.broke(`didn't start: ${String(FF)}`), null
+     }
+     const Bi = "baf2MultiblockGuide";
+     const ti = new Map;
+     const Ci = function(bb, Lb, Qb, Vb) {
+       let {
+         localPlayerId: Hb
+       } = Vb;
+       const Sb = new yS,
+         rb = new Mw,
+         mb = new hw,
+         Ab = new Ow(mb),
+         Fb = (bb, Lb) => {
+           Lb ? Ab.observe(bb) : Ab.unobserve(bb)
+         },
+         wb = new Ew,
+         Xb = new Cw(Fb),
+ ... (131 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L513-L534` → after: `L17082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17082) · [Before (L513-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L513-L534)

```diff
-         return this.worker.onmessage = FF => {
-           const {
-             id: cF,
-             bytes: IF,
-             inflatedBytes: KF
-           } = FF.data, sF = this.waiting.get(cF);
-           this.waiting.delete(cF), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === sF || void 0 === sF || sF.resolve({
-             bytes: IF,
-             inflatedBytes: KF
-           })
-         }, this.worker.onerror = FF => {
-           this.broke(FF.message || "it didn't load")
-         }, this.worker.onmessageerror = () => {
-           this.broke("a reply couldn't be read")
-         }, this.worker
-       }
- ... (6 more removed lines; see GitHub link above)
+         "quests" === (null === bb || void 0 === bb ? void 0 : bb.kind) && ab(), rb.set(bb), null === bb && Jb.release()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L536-L540` → after: `L17084-L17086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17084-L17086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17084-L17086) · [Before (L536-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L536-L540)

```diff
-       stopWatchdog() {
-         this.rearmed = !1, null !== this.watchdog && (clearTimeout(this.watchdog), this.watchdog = null)
-       }
-       broke(FF) {
-         console.warn(`Session replay: page recording worker failed, packing on the main thread: ${FF}`), this.fail(new Error(`page recording worker failed: ${FF}`))
+ 
+       function eL() {
+         (0, YV.m)(), JL(null)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L542-L546` → after: `L17088-L17099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17088-L17099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17088-L17099) · [Before (L542-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L542-L546)

```diff
-       fail(FF) {
-         var cF;
-         this.failure ??= FF, this.stopWatchdog(), null === (cF = this.worker) || void 0 === cF || cF.terminate(), this.worker = null;
-         for (const {
-             reject: IF
+       let KL = new Set,
+         pL = !1;
+       const ML = {
+         onCreate: bb => {
+           kb = bb, kb.setGroundArrowStyle({
+             width: .6,
+             alpha: .5,
+             endAtSolidFace: !0
+           });
+           for (const Lb of iL) {
+             const bb = zL[Lb].inputSlots ? Sr(Sb) : Yr(Lb, Sb, Eb, ib);
+             gL.push((0, LV.f)(Lb, bb))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L548-L550` → after: `L17101-L17515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17101-L17515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17101-L17515) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L548-L550)

```diff
-           of this.waiting.values()) IF(FF);
-         this.waiting.clear()
-       }
+           gL.push((0, YV.J)((0, Yb.createElement)(Yb.Fragment, null, (0, Yb.createElement)(yw, {
+             controller: Xb
+           }), (0, Yb.createElement)(OX, {
+             store: jb
+           }), (0, Yb.createElement)(uk, {
+             store: fL
+           }), (0, Yb.createElement)(kX, {
+             store: zb
+           }), (0, Yb.createElement)(sX, {
+             store: Pb
+           }), (0, Yb.createElement)(PX, {
+             store: Jb
+           }), (0, Yb.createElement)(KX, {
+             store: TL
+           }), (0, Yb.createElement)(tG, {
+             store: Ub
+ ... (399 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L553` → after: `L17518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17518) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L553)

```diff
-   42880: (FF, cF, IF) => {
+   42091: (bb, Lb, Qb) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L555` → after: `L17520-L17521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17520-L17521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17520-L17521) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L555)

```diff
-       d: () => sF
+       d: () => Sb,
+       g: () => rb
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L557` → after: `L17523-L17525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17523-L17525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17523-L17525) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L557)

```diff
-     var KF = IF(42886);
+     var Yb = Qb(445),
+       Vb = Qb(36829),
+       Hb = Qb(5354);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L560-L564` → after: `L17528-L17529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17528-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17528-L17529) · [Before (L560-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L560-L564)

```diff
-       const cF = (new TextEncoder).encode(FF);
-       return {
-         bytes: (0, KF.c)(cF),
-         inflatedBytes: cF.byteLength
-       }
+       const Lb = (0, Hb.c)(bb);
+       return (0, Yb.ec)(bb, void 0 === Lb ? void 0 : (0, Vb.displayNameOf)(Lb))
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L574-L577` → after: `L17532-L17533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17532-L17533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17532-L17533) · [Before (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L574-L577)

```diff
-     function AF() {
-       const FF = performance.now(),
-         cF = Date.now();
-       return Math.abs(cF - (FF + sF)) > KF && (sF = cF - FF), FF + sF
+     function rb(bb, Lb) {
+       return bb(Sb(Lb))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L580-L590` → after: `L17536-L17568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17536-L17568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17536-L17568) · [Before (L580-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L580-L590)

```diff
-   42915: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => AF
-     });
-     var KF = IF(42919),
-       sF = IF(1400);
- 
-     function AF() {
-       return {
-         segmentUploadUrl: `${sF.clientSideServerUrls.indexUrl}${KF.o}`,
-         manifestUrl: `${sF.clientSideServerUrls.indexUrl}${KF.m}`
+   42131: (bb, Lb, Qb) => {
+     function Yb(bb, Lb, Qb) {
+       const Yb = new Set,
+         Vb = new ResizeObserver(Qb),
+         Hb = () => {
+           const Lb = new Set(document.querySelectorAll(bb));
+           let Hb = !1;
+           for (const bb of Yb) Lb.has(bb) || (Vb.unobserve(bb), Yb.delete(bb), Hb = !0);
+           for (const bb of Lb) Yb.has(bb) || (Vb.observe(bb), Sb.observe(bb, {
+             attributes: !0,
+             attributeFilter: ["class", "style"]
+           }), Yb.add(bb));
+           Hb && Qb()
+         },
+         Sb = new MutationObserver((Lb => {
+           Lb.some((bb => "attributes" === bb.type)) && Qb(), Lb.some((Lb => function(bb, Lb, Qb) {
+ ... (17 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L596-L651` → after: `L17572-L17573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17572-L17573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17572-L17573) · [Before (L596-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L596-L651)

```diff
-       e: () => sF,
-       g: () => uF,
-       h: () => AF
-     });
-     var KF = IF(1930);
-     const sF = 32768;
- 
-     function AF(FF) {
-       return (new TextEncoder).encode(FF).byteLength
-     }
-     const uF = new class {
-       constructor() {
-         this.inFlightBytes = 0, this.inFlightLabels = new Map
-       }
-       async fetch(FF, cF, IF, sF) {
-         if (this.inFlightBytes + IF > 49152) return await fetch(FF, cF);
- ... (40 more removed lines; see GitHub link above)
+       e: () => Yb
+     })
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L653` → after: `L17575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17575) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L653)

```diff
-   42932: (FF, cF, IF) => {
+   42105: (bb, Lb, Qb) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L655` → after: `L17577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17577) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L655)

```diff
-       d: () => uF
+       b: () => rb
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L657-L678` → after: `L17579-L17594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17579-L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17579-L17594) · [Before (L657-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L657-L678)

```diff
-     var KF = IF(42927),
-       sF = IF(1413);
-     const AF = 6e4;
-     async function uF(FF, cF) {
-       const IF = JSON.stringify(cF);
-       try {
-         const cF = await KF.g.fetch(FF, {
-           method: "POST",
-           headers: {
-             "Content-Type": "text/plain"
-           },
-           body: IF,
-           signal: (0, sF.A)(AF)
-         }, (0, KF.h)(IF));
-         return await async function(FF) {
-           if (!FF.ok) return 413 === FF.status ? "refused" : "retryLater";
- ... (6 more removed lines; see GitHub link above)
+     var Yb = Qb(42103);
+     const Vb = 5,
+       Hb = [0, 0, 0],
+       Sb = {
+         x: 0,
+         y: 0,
+         distSq: 0
+       };
+ 
+     function rb(bb, Lb, Qb, rb, fb, mb) {
+       let [Ab, Fb, wb] = rb;
+       const Xb = (Ab + .5 - Qb[0]) ** 2 + (Fb - Qb[1]) ** 2 + (wb + .5 - Qb[2]) ** 2;
+       let Gb = null;
+       Xb <= mb ** 2 && (Hb[0] = Ab + .5, Hb[1] = Fb + fb, Hb[2] = wb + .5, Gb = Lb.projectWorldPosToViewport(Hb));
+       const Tb = null !== Gb && Gb.x > -Vb && Gb.x < 100 + Vb && Gb.y > -Vb && Gb.y < 100 + Vb;
+       return (0, Yb.h)(bb, !Tb), Tb ? (Sb.x = Gb.x, Sb.y = Gb.y, Sb.distSq = Xb, Sb) : null
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L681` → after: `L17597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17597) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L681)

```diff
-   42935: (FF, cF, IF) => {
+   42097: (bb, Lb, Qb) => {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L683` → after: `L17599-L17600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17599-L17600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17599-L17600) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L683)

```diff
-       e: () => iF,
+       c: () => Hb,
+       d: () => rb,
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L686-L689` → after: `L17603-L17604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17603-L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17603-L17604) · [Before (L686-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L686-L689)

```diff
-     var KF = IF(42927);
-     const sF = 16384,
-       AF = 100,
-       uF = (0, KF.h)(',"domSegments":[]');
+     var Yb = Qb(1243);
+     const Vb = "(max-height: 420px), (max-width: 650px)";
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L691-L724` → after: `L17606-L17607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17606-L17607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17606-L17607) · [Before (L691-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L691-L724)

```diff
-     function iF(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sF;
-       const {
-         domSegments: iF,
-         ...bF
-       } = FF.manifest, oF = () => ({
-         ...FF,
-         manifest: {
-           ...bF,
-           videoSegments: [],
-           telemetrySegments: [],
-           games: []
-         },
-         creatorGrants: []
-       }), rF = (0, KF.h)(JSON.stringify(oF())), GF = [];
-       let kF = {
- ... (18 more removed lines; see GitHub link above)
+     function Hb() {
+       return (0, Yb.c)(Vb)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L728-L752` → after: `L17611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17611) · [Before (L728-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L728-L752)

```diff
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF;
-       return iF(FF, function(FF) {
-         var cF;
-         return [...FF.creatorGrants.map((FF => ({
-           list: "creatorGrants",
-           value: FF
-         }))), ...FF.manifest.games.map((FF => ({
-           list: "games",
-           value: FF
-         }))), ...FF.manifest.videoSegments.map((FF => ({
-           list: "videoSegments",
-           value: FF
-         }))), ...FF.manifest.telemetrySegments.map((FF => ({
-           list: "telemetrySegments",
-           value: FF
-         }))), ...(null !== (cF = FF.manifest.domSegments) && void 0 !== cF ? cF : []).map((FF => ({
- ... (9 more removed lines; see GitHub link above)
+       return (0, Yb.h)(Vb, bb)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L754-L763` → after: `L17613-L17615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17613-L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17613-L17615) · [Before (L754-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L754-L763)

```diff
-   },
-   42950: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => KF
-     });
-     class KF extends Error {
-       constructor(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         super(FF), this.status = cF, this.storageCode = IF
-       }
+ 
+     function rb() {
+       return (0, Yb.g)(Vb)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L766` → after: `L17618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17618) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L766)

```diff
-   42919: (FF, cF, IF) => {
+   42103: (bb, Lb, Qb) => {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L768-L773` → after: `L17620-L17621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17620-L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17620-L17621) · [Before (L768-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L768-L773)

```diff
-       e: () => iF,
-       i: () => bF,
-       m: () => sF,
-       n: () => AF,
-       o: () => KF,
-       r: () => uF
+       d: () => Sb,
+       h: () => Hb
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L775-L777` → after: `L17623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17623) · [Before (L775-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L775-L777)

```diff
-     const KF = "/index/replay/segment-upload-url",
-       sF = "/index/replay/manifest";
-     const AF = 65536;
+     const Yb = new WeakMap;
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L780-L783` → after: `L17626-L17641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR17626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L17626-L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/308.js#L17626-L17641) · [Before (L780-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/308.js#L780-L783)

```diff
-       return {
-         count: Math.ceil(FF.segmentDurationMs / FF.partDurationMs) + 1,
-         maxBytes: Math.ceil(1.5 * FF.bitrate / 8 * (FF.partDurationMs / 1e3)) + 32768
-       }
+       let Lb = Yb.get(bb);
+       return Lb || (Lb = {
+         hidden: bb.hidden,
+         x: NaN,
+         y: NaN
+       }, Yb.set(bb, Lb)), Lb
+     }
+ 
+     function Hb(bb, Lb) {
+       const Qb = Vb(bb);
+       Qb.hidden !== Lb && (Qb.hidden = Lb, bb.hidden = Lb)
+     }
+ 
+     function Sb(bb, Lb, Qb) {
+       const Yb = Vb(bb);
+       Yb.x === Lb && Yb.y === Qb || (Yb.x = Lb, Yb.y = Qb, bb.style.translate = `${Lb}vw ${Qb}vh`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L4-L7)

```diff
-   43001: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => Vo,
-       g: () => wQ
+   56751: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       PostMatchWinners: () => Gb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L9-L600` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L17) · [Before (L9-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L9-L600)

```diff
-     const KF = "0.9.4",
-       sF = {
-         DEBUG: !1,
-         LIB_VERSION: "1.438.7",
-         LIB_NAME: "web",
-         JS_SDK_VERSION: KF
-       };
-     var AF = sF;
-     const uF = "$early_access_features",
-       iF = "$active_feature_flags",
-       bF = "$feature_flag_details",
-       oF = "$feature_flag_errors",
-       rF = "$feature_flag_evaluated_at",
-       GF = "$feature_flag_request_id",
-       kF = "$minimal_flag_called_events",
-       QF = "$enabled_feature_flags",
- ... (576 more removed lines; see GitHub link above)
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(36881),
+       rb = Qb(56758),
+       fb = Qb(56767),
+       mb = Qb(2476),
+       Ab = Qb(40178),
+       Fb = Qb(40183),
+       wb = Qb(1569);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L603-L607` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L20) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L603-L607)

```diff
-       return zs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
-         return typeof FF
-       } : function(FF) {
-         return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
-       }, zs(FF)
+       return Sb.e.openMobLineup(bb)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L611-L629` → after: `L81-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L81-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L81-L105) · [Before (L611-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L611-L629)

```diff
-       return (cF = function(FF) {
-         var cF = function(FF) {
-           if ("object" != zs(FF) || !FF) return FF;
-           var cF = FF[Symbol.toPrimitive];
-           if (void 0 !== cF) {
-             var IF = cF.call(FF, "string");
-             if ("object" != zs(IF)) return IF;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(FF)
-         }(FF);
-         return "symbol" == zs(cF) ? cF : cF + ""
-       }(cF)) in FF ? Object.defineProperty(FF, cF, {
-         value: IF,
-         enumerable: !0,
-         configurable: !0,
- ... (3 more removed lines; see GitHub link above)
+       const Hb = (0, Yb.useRef)(null),
+         {
+           width: Sb,
+           height: rb
+         } = (0, Vb.c)(bb);
+       (0, Yb.useEffect)((() => {
+         const Qb = Lb(bb.current);
+         return Hb.current = Qb, () => {
+           Qb.close(), Hb.current = null
+         }
+       }), [bb, Lb]), (0, Yb.useEffect)((() => {
+         Sb <= 0 || rb <= 0 || Hb.current.resize(Sb, rb)
+       }), [Sb, rb]), (0, Yb.useEffect)((() => {
+         Hb.current.show(Qb)
+       }), [Qb])
+     }
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L632-L681` → after: `L108-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L108-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L108-L113) · [Before (L632-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L632-L681)

```diff
-       var IF = Object.keys(FF);
-       if (Object.getOwnPropertySymbols) {
-         var KF = Object.getOwnPropertySymbols(FF);
-         cF && (KF = KF.filter((function(cF) {
-           return Object.getOwnPropertyDescriptor(FF, cF).enumerable
-         }))), IF.push.apply(IF, KF)
-       }
-       return IF
-     }
- 
-     function Vs(FF) {
-       for (var cF = 1; arguments.length > cF; cF++) {
-         var IF = null != arguments[cF] ? arguments[cF] : {};
-         cF % 2 ? Ss(Object(IF), !0).forEach((function(cF) {
-           Bs(FF, cF, IF[cF])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(IF)) : Ss(Object(IF)).forEach((function(cF) {
- ... (34 more removed lines; see GitHub link above)
+       let [Qb, Yb, Vb] = bb;
+       return [0, .5, 1].map((bb => ({
+         timeFraction: bb,
+         rotation: {
+           AV: "catmull-rom-spline",
+           point: [Qb, Yb, Vb + (.5 === bb ? Lb : 0)]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L683-L684` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L115) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L683-L684)

```diff
-       };
-       return KF && uF(AF, KF), IF && uF(sF, IF), fs
+       })))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L688-L803` → after: `L119-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L119-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L119-L128) · [Before (L688-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L688-L803)

```diff
-       return FF && IF ? cF.length === Object.keys(IF).length && cF.every((cF => FF[cF] === IF[cF])) : FF === IF
-     }
-     var Ds = class {
-       constructor(FF, cF) {
-         let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = FF, this.stackParser = cF, this.modifiers = IF
-       }
-       buildFromUnknown(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const IF = cF && cF.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           KF = this.buildCoercingContext(IF, cF, 0).apply(FF),
-           sF = this.buildParsingContext(cF),
-           AF = this.parseStacktrace(KF, sF);
- ... (100 more removed lines; see GitHub link above)
+       return {
+         HV: 3200,
+         loop: !0,
+         rV: {
+           Root: {
+             timeline: [0, .5, 1].map((bb => ({
+               timeFraction: bb,
+               position: {
+                 AV: "catmull-rom-spline",
+                 point: [0, .5 === bb ? .18 : 0, 0]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L805-L858` → after: `L130-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L130-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L130-L137) · [Before (L805-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L805-L858)

```diff
-               IF = Object.getPrototypeOf(IF)
-             }
-           }
-         } catch (FF) {}
-       }
-       buildCoercingContext(FF, cF) {
-         var IF = this;
-         let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           sF = 0,
-           AF = 0,
-           uF = !1;
-         const iF = new Set,
-           bF = [],
-           oF = {},
-           rF = function(FF, cF) {
-             let KF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
- ... (38 more removed lines; see GitHub link above)
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((bb => ({
+               timeFraction: bb,
+               rotation: {
+                 AV: "catmull-rom-spline",
+                 point: [0, .25 === bb ? .12 : .75 === bb ? -.12 : 0, 0]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L860-L864` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L139) · [Before (L860-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L860-L864)

```diff
-               KF && JF.push(KF)
-             }
-             return Vs(Vs({}, zF), {}, {
-               errors: JF
-             })
+             })))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L866-L877` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L141-L142) · [Before (L866-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L866-L877)

```diff
-           GF = function(IF) {
-             let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-             return Vs(Vs({}, cF), {}, {
-               syntheticException: 0 == IF ? cF.syntheticException : void 0,
-               mechanism: 0 == IF ? FF : {},
-               apply(FF) {
-                 const cF = rF(FF, IF, KF + 1);
-                 if (!cF) throw oF;
-                 return cF
-               },
-               next: FF => rF(FF, IF + 1)
-             })
+           ArmLeftMesh: {
+             timeline: Hb(bb, Qb)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L879-L963` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L144-L145) · [Before (L879-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L879-L963)

```diff
-           kF = GF(KF);
-         return Vs(Vs({}, kF), {}, {
-           apply: FF => {
-             var cF;
-             return null !== (cF = rF(FF, KF)) && void 0 !== cF ? cF : this.coerceFallback(kF)
-           }
-         })
-       }
-     };
-     const Ls = /^([a-z][a-z0-9.+-]+):/i,
-       Cs = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
- 
-     function xs(FF) {
-       if (!FF || "<anonymous>" === FF) return !1;
-       const cF = Ls.exec(FF);
-       return !cF || Cs.includes(cF[1].toLowerCase())
- ... (69 more removed lines; see GitHub link above)
+           ArmRightMesh: {
+             timeline: Hb(Lb, -Qb)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L970-L1122` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L165) · [Before (L970-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L970-L1122)

```diff
-       const IF = cF.start + cF.length,
-         KF = Zs(FF, cF);
-       KF && FF.splice(IF + KF === FF.length ? IF : cF.start, KF)
-     }
- 
-     function ns(FF, cF) {
-       let IF = cF.start;
-       for (; IF > 0 && Us(FF[IF - 1], FF[IF - 1 + cF.length]);) IF--;
-       return cF.start - IF
-     }
- 
-     function Zs(FF, cF) {
-       const IF = cF.start + cF.length;
-       let KF = IF;
-       for (; FF.length > KF && Us(FF[KF], FF[KF - cF.length]);) KF++;
-       return KF - IF
- ... (137 more removed lines; see GitHub link above)
+       return Yb.set(bb, Lb), bb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L1249-L1414` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/309.js#L170) · [Before (L1249-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/309.js#L1249-L1414)

```diff
-       return FF ? {
-         enabled: null !== (cF = FF.enabled) && void 0 !== cF ? cF : rA.enabled,
-         max_bytes: QA(FF.max_bytes, rA.max_bytes)
-       } : Vs({}, rA)
-     }
-     var kA = class {
-       constructor(FF) {
-         this._entries = [], this._totalBytes = 0, this._config = GA(FF)
-       }
-       setConfig(FF) {
-         this._config = GA(FF), this._trimToMaxBytes()
-       }
-       add(FF) {
-         const cF = function(FF) {
-           let cF;
-           try {
- ... (150 more removed lines; see GitHub link above)
+       return null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L6` → after: `L4-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L235) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L6)

```diff
-   43275: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       playDocsSound: () => bF
+   57234: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Hb
+     });
+     var Yb = Qb(44306),
+       Vb = Qb(57241);
+     class Hb {
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = Qb, this.pAb = [], this._maxBlockCapacity = Lb || 64, this._selectionContent = new Yb.e(1024), this._creationFunc = bb
+       }
+       update(bb, Lb, Qb) {
+         Vb.d._CreateBlocks(bb, Lb, Qb, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       Mrb(bb) {
+         for (let Lb = 0; Lb < this.blocks.length; Lb++) {
+ ... (216 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L12` → after: `L237-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L237-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/310.js#L237-L432) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/310.js#L8-L12)

```diff
-     var KF = IF(6568),
-       sF = IF(39344),
-       AF = IF(1400),
-       uF = IF(39346);
-     const iF = new Map;
+     var Yb = Qb(40630),
+       Vb = Qb(40628),
+       Hb = Qb(40638),
+       Sb = Qb(44487),
+       rb = Qb(44333),
+       fb = Qb(40647),
+       mb = Qb(44393);
+     const Ab = {
+       internalPickerForMesh: void 0
+     };
+     class Fb {
+       constructor(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yb.b;
+         this.origin = bb, this.direction = Lb, this.length = Qb, this.epsilon = Vb
+       }
+ ... (180 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L15-L32` → after: `L435-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L435-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/310.js#L435-L496) · [Before (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/310.js#L15-L32)

```diff
-       let rF, GF = 0;
-       if (cF) rF = new KF.Howl({
-         src: [`${AF.clientSideServerUrls.staticUrl}/sounds/music/${FF}.mp3`],
-         html5: !0,
-         volume: IF
-       });
-       else {
-         const cF = (0, sF.t)(FF);
-         GF = cF.ms / 1e3, rF = iF.get(FF), rF || (rF = new KF.Howl({
-           src: [...cF.src],
-           volume: 1
-         }), iF.set(FF, rF))
-       }
-       const kF = cF ? rF.play() : rF.play(uF.d);
-       rF.volume(IF, kF), bF > 0 && rF.seek(bF, kF);
-       const QF = () => {
- ... (2 more removed lines; see GitHub link above)
+       let Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const Sb = Fb.Zero();
+       return Xb(bb, Lb, Qb, Yb, Sb, Vb, Hb), Sb
+     }
+ 
+     function Xb(bb, Lb, Qb, Yb, Hb, Sb) {
+       let rb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         fb = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const mb = bb.MG();
+       if (!Sb && !(Sb = bb.activeCamera) && !(Sb = bb.cameraToUseForPointers)) return bb;
+       const Ab = Sb.viewport,
+         Fb = mb.getRenderHeight(),
+         {
+           x: wb,
+           y: Xb,
+           width: Gb,
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L34-L71` → after: `L498-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L498-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/310.js#L498-L943) · [Before (L34-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/310.js#L34-L71)

```diff
-       let YF = !1;
-       const zF = FF => {
-           YF || (YF = !0, rF.off("play", BF, kF), rF.off("end", JF, kF), rF.off("loaderror", VF), rF.off("playerror", SF, kF), cF && rF.unload(), oF.onEnd(FF))
-         },
-         BF = () => {
-           oF.onPlay(QF())
-         },
-         JF = () => {
-           zF(!1)
-         },
-         SF = (cF, IF) => {
-           console.error(`Could not play docs sound ${FF}`, IF), zF(!0)
-         },
-         VF = (IF, KF) => {
-           cF || iF.get(FF) !== rF || (iF.delete(FF), rF.unload()), SF(IF, KF)
-         };
- ... (22 more removed lines; see GitHub link above)
+       const Qb = bb.rawBoundingInfo;
+       return {
+         rawBoundingInfo: Qb,
+         intersectionThreshold: Qb ? ab(Lb, bb) : 0
+       }
+     }
+ 
+     function Nb(bb, Lb, Qb, Yb, Vb) {
+       const Hb = bb(Qb, Lb.enableDistantPicking);
+       return Hb.intersectsSphere(Yb.tAb, Vb) && Hb.intersectsBox(Yb.boundingBox, Vb) ? Hb : null
+     }
+ 
+     function sb(bb, Lb, Qb, Yb, Hb, Sb) {
+       let fb = null;
+       const mb = !!(bb.activeCameras && bb.activeCameras.length > 1 && bb.cameraToUseForPointers !== bb.activeCamera),
+         Fb = bb.cameraToUseForPointers || bb.activeCamera,
+ ... (430 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L4-L6)

```diff
-   43282: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       default: () => NF
+   45192: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb,
+       f: () => Ab,
+       j: () => mb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L249` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L10-L24) · [Before (L8-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L249)

```diff
-     IF(8258);
-     var KF = IF(83),
-       sF = IF(43286),
-       AF = IF(43543),
-       uF = IF(43655),
-       iF = IF(43705),
-       bF = IF(43718),
-       oF = IF(40175),
-       rF = IF(40068),
-       GF = IF(43860),
-       kF = IF(43912),
-       QF = (IF(43935), IF(432)),
-       YF = IF(879),
-       zF = IF(1393),
-       BF = IF(26),
-       JF = IF(4390),
- ... (226 more removed lines; see GitHub link above)
+     var Yb, Vb = Qb(40659),
+       Hb = Qb(40628);
+     ! function(bb) {
+       bb[bb.CW = 0] = "CW", bb[bb.CCW = 1] = "CCW"
+     }(Yb || (Yb = {}));
+     class Sb {
+       static Interpolate(bb, Lb, Qb, Yb, Vb) {
+         if (0 === bb) return 0;
+         const Hb = 1 - 3 * Yb + 3 * Lb,
+           Sb = 3 * Yb - 6 * Lb,
+           rb = 3 * Lb;
+         let fb = bb;
+         for (let mb = 0; mb < 5; mb++) {
+           const Lb = fb * fb;
+           fb -= (Hb * (Lb * fb) + Sb * Lb + rb * fb - bb) * (1 / (3 * Hb * Lb + 2 * Sb * fb + rb)), fb = Math.min(1, Math.max(0, fb))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L251-L255` → after: `L26-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L26-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L26-L97) · [Before (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L251-L255)

```diff
-         return rc.current = cF, cF.engine.runRenderLoop((() => {
-           const FF = cF.camera;
-           FF.fov !== cF.targetFieldOfView && (FF.fov += (cF.targetFieldOfView - FF.fov) * (FF.fov > cF.targetFieldOfView ? .3 : .2), Math.abs(cF.targetFieldOfView - FF.fov) < 5e-4 && (FF.fov = cF.targetFieldOfView), cF.needsRender = !0), cF.needsRender && (cF.bB.render(), cF.need … [truncated]
-         })), () => {
-           rc.current = null, cF.engine.dispose()
+         return 3 * Math.pow(1 - fb, 2) * fb * Qb + 3 * (1 - fb) * Math.pow(fb, 2) * Vb + Math.pow(fb, 3)
+       }
+     }
+     class rb {
+       constructor(bb) {
+         this._radians = bb, this._radians < 0 && (this._radians += 2 * Math.PI)
+       }
+       degrees() {
+         return 180 * this._radians / Math.PI
+       }
+       radians() {
+         return this._radians
+       }
+       static BetweenTwoPoints(bb, Lb) {
+         const Qb = Lb.subtract(bb),
+           Yb = Math.atan2(Qb.y, Qb.x);
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L257-L280` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L99-L110) · [Before (L257-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L257-L280)

```diff
-       }), []), (0, KF.useEffect)((() => {
-         const FF = oc.current;
-         if (!FF) return;
-         const cF = () => {
-             Sc.current = !1, zc(document.pointerLockElement === FF)
-           },
-           IF = () => {
-             Sc.current && (Sc.current = !1, Jc(!1))
-           },
-           KF = cF => {
-             const IF = !Hc.current.canLock && document.activeElement === FF && 0 !== (1 & cF.buttons);
-             if (document.pointerLockElement !== FF && !IF) return;
-             const KF = Hc.current.mouseSensitivity * DF;
-             Lc((FF => function(FF, cF, IF) {
-               const KF = 2 * Math.PI;
-               return {
- ... (8 more removed lines; see GitHub link above)
+         return this
+       }
+       addQuadraticCurveTo(bb, Lb, Qb, Yb) {
+         let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const Hb = (bb, Lb, Qb, Yb) => (1 - bb) * (1 - bb) * Lb + 2 * bb * (1 - bb) * Qb + bb * bb * Yb,
+           Sb = this._points[this._points.length - 1];
+         for (let rb = 0; rb <= Vb; rb++) {
+           const fb = rb / Vb,
+             mb = Hb(fb, Sb.x, bb, Qb),
+             Ab = Hb(fb, Sb.y, Lb, Yb);
+           this.addLineTo(mb, Ab)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L282-L326` → after: `L112-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L112-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L112-L142) · [Before (L282-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L282-L326)

```diff
-       }), []), (0, KF.useEffect)((() => {
-         const FF = rc.current;
-         null !== FF && 0 !== Gc.width && 0 !== Gc.height && (FF.engine.resize(), FF.needsRender = !0)
-       }), [Gc.width, Gc.height]), (0, KF.useEffect)((() => {
-         const FF = rc.current;
-         null !== FF && (FF.targetFieldOfView = Tc * (pc ? eF : 1))
-       }), [Tc, pc]), (0, KF.useEffect)((() => {
-         const FF = rc.current;
-         null !== FF && function(FF, cF, IF, KF) {
-           const sF = [],
-             AF = [],
-             uF = [],
-             iF = [];
-           for (let bF = 0; bF < cF.count; bF++) {
-             const FF = cF.values[bF],
-               oF = (0, tF.v)(FF, IF, KF);
- ... (29 more removed lines; see GitHub link above)
+         return this
+       }
+       addBezierCurveTo(bb, Lb, Qb, Yb, Vb, Hb) {
+         let Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
+         if (this.closed) return this;
+         const rb = (bb, Lb, Qb, Yb, Vb) => (1 - bb) * (1 - bb) * (1 - bb) * Lb + 3 * bb * (1 - bb) * (1 - bb) * Qb + 3 * bb * bb * (1 - bb) * Yb + bb * bb * bb * Vb,
+           fb = this._points[this._points.length - 1];
+         for (let mb = 0; mb <= Sb; mb++) {
+           const Ab = mb / Sb,
+             Fb = rb(Ab, fb.x, bb, Qb, Vb),
+             wb = rb(Ab, fb.y, Lb, Yb, Hb);
+           this.addLineTo(Fb, wb)
+         }
+         return this
+       }
+       isPointInside(bb) {
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L576-L590` → after: `L150-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L150-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L150-L158) · [Before (L576-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L576-L590)

```diff
-       })), BF = -sF[1], JF = [];
-       for (const oF of zF) JF.push([new rF.vY(QF[0], BF, oF), new rF.vY(QF[QF.length - 1], BF, oF)]);
-       for (const oF of QF) JF.push([new rF.vY(oF, BF, zF[0]), new rF.vY(oF, BF, zF[zF.length - 1])]);
-       const SF = (0, kF.b)("Heatmap3DChunkGrid", {
-         lines: JF
-       }, FF.bB);
-       SF.color = new oF.Color3(.45, .6, .78), SF.rB = !1, SF.isVisible = GF, FF.chunkGrid = SF, FF.chunkGridCentre = iF, FF.needsRender = !0
-     }
- 
-     function gF(FF, cF, IF, KF) {
-       FF.mIF("matrix", function(FF, cF) {
-         const IF = new Float32Array(16 * cF);
-         for (let KF = 0; KF < cF; KF++) {
-           const cF = 16 * KF;
-           IF[cF] = 1, IF[cF + 5] = 1, IF[cF + 10] = 1, IF[cF + 12] = FF[3 * KF], IF[cF + 13] = FF[3 * KF + 1], IF[cF + 14] = FF[3 * KF + 2], IF[cF + 15] = 1
+       }
+       close() {
+         return this.closed = !0, this
+       }
+       length() {
+         let bb = this._length;
+         if (this.closed) {
+           const Lb = this._points[this._points.length - 1];
+           bb += this._points[0].subtract(Lb).length()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L593-L652` → after: `L161-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L161-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L161-L183) · [Before (L593-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L593-L652)

```diff
-       }(cF, KF), 16, !0), FF.mIF("color", IF, 4, !0), FF.isVisible = KF > 0
-     }
- 
-     function WF(FF) {
-       const {
-         camera: cF,
-         translucent: IF
-       } = FF, KF = [cF.position.x, cF.position.y, cF.position.z], sF = FF.translucentSortedFrom;
-       if (null !== sF && Math.hypot(KF[0] - sF[0], KF[1] - sF[1], KF[2] - sF[2]) < PF) return;
-       FF.translucentSortedFrom = KF;
-       const AF = new Float64Array(IF.count),
-         uF = new Uint32Array(IF.count);
-       for (let oF = 0; oF < IF.count; oF++) {
-         const FF = IF.pB[3 * oF] - KF[0],
-           cF = IF.pB[3 * oF + 1] - KF[1],
-           sF = IF.pB[3 * oF + 2] - KF[2];
- ... (44 more removed lines; see GitHub link above)
+       }
+       area() {
+         const bb = this._points.length;
+         let Lb = 0;
+         for (let Qb = bb - 1, Yb = 0; Yb < bb; Qb = Yb++) Lb += this._points[Qb].x * this._points[Yb].y - this._points[Yb].x * this._points[Qb].y;
+         return .5 * Lb
+       }
+       getPoints() {
+         return this._points
+       }
+       getPointAtLengthPosition(bb) {
+         if (bb < 0 || bb > 1) return Hb.i.Zero();
+         const Lb = bb * this.length();
+         let Qb = 0;
+         for (let Yb = 0; Yb < this._points.length; Yb++) {
+           const bb = (Yb + 1) % this._points.length,
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L654-L657` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L185-L187) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L654-L657)

```diff
-       return {
-         position: uc([FF.min[0] + sF[0] / 2, FF.min[1] + sF[1] / 2, FF.min[2] + sF[2] / 2], ic(AF, -rF * OF)),
-         heading: KF.heading,
-         pitch: KF.pitch
+           Qb = rb
+         }
+         return Hb.i.Zero()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L659-L669` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L189-L190) · [Before (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L659-L669)

```diff
-     }
- 
-     function Kc(FF, cF, IF) {
-       const KF = Ac(FF),
-         sF = Ac(IF),
-         AF = uc(FF.position, ic(cF, -1)),
-         uF = [0, 1, 2].reduce(((FF, cF) => uc(FF, ic(sF[cF], bc(AF, KF[cF])))), [0, 0, 0]);
-       return {
-         position: uc(cF, uF),
-         heading: IF.heading,
-         pitch: IF.pitch
+       static StartingAt(bb, Lb) {
+         return new mb(bb, Lb)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L672-L688` → after: `L193-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L193-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L193-L293) · [Before (L672-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L672-L688)

```diff
- 
-     function sc(FF) {
-       return ic(uc(FF.min, FF.max), .5)
-     }
- 
-     function Ac(FF) {
-       const cF = Fc(FF),
-         IF = cc(FF.heading);
-       return [cF, IF, oc(cF, IF)]
-     }
- 
-     function uc(FF, cF) {
-       return [FF[0] + cF[0], FF[1] + cF[1], FF[2] + cF[2]]
-     }
- 
-     function ic(FF, cF) {
- ... (1 more removed lines; see GitHub link above)
+     class Ab {
+       static CreateQuadraticBezier(bb, Lb, Qb, Yb) {
+         Yb = Yb > 2 ? Yb : 3;
+         const Vb = [],
+           Sb = (bb, Lb, Qb, Yb) => (1 - bb) * (1 - bb) * Lb + 2 * bb * (1 - bb) * Qb + bb * bb * Yb;
+         for (let rb = 0; rb <= Yb; rb++) Vb.push(new Hb.l(Sb(rb / Yb, bb.x, Lb.x, Qb.x), Sb(rb / Yb, bb.y, Lb.y, Qb.y), Sb(rb / Yb, bb.z, Lb.z, Qb.z)));
+         return new Ab(Vb)
+       }
+       static CreateCubicBezier(bb, Lb, Qb, Yb, Vb) {
+         Vb = Vb > 3 ? Vb : 4;
+         const Sb = [],
+           rb = (bb, Lb, Qb, Yb, Vb) => (1 - bb) * (1 - bb) * (1 - bb) * Lb + 3 * bb * (1 - bb) * (1 - bb) * Qb + 3 * bb * bb * (1 - bb) * Yb + bb * bb * bb * Vb;
+         for (let fb = 0; fb <= Vb; fb++) Sb.push(new Hb.l(rb(fb / Vb, bb.x, Lb.x, Qb.x, Yb.x), rb(fb / Vb, bb.y, Lb.y, Qb.y, Yb.y), rb(fb / Vb, bb.z, Lb.z, Qb.z, Yb.z)));
+         return new Ab(Sb)
+       }
+       static CreateHermiteSpline(bb, Lb, Qb, Yb, Vb) {
+ ... (85 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L690-L692` → after: `L295-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L295-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L295-L336) · [Before (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L690-L692)

```diff
- 
-     function bc(FF, cF) {
-       return FF[0] * cF[0] + FF[1] * cF[1] + FF[2] * cF[2]
+   },
+   42357: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb
+     });
+     var Yb = Qb(42366);
+     const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
+       ...bb
+     } : null : bb.clone(Lb) : null;
+     class Hb {
+       static DeepCopy(bb, Lb, Qb, Hb) {
+         let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const rb = function(bb) {
+           const Lb = [];
+           do {
+             const Qb = Object.getOwnPropertyNames(bb);
+ ... (26 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L694-L696` → after: `L338-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L338-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/311.js#L338-L394) · [Before (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/311.js#L694-L696)

```diff
- 
-     function oc(FF, cF) {
-       return [FF[1] * cF[2] - FF[2] * cF[1], FF[2] * cF[0] - FF[0] * cF[2], FF[0] * cF[1] - FF[1] * cF[0]]
+   },
+   42366: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Yb
+     });
+     class Yb {
+       static _CheckLimit(bb, Lb) {
+         let Qb = Yb._LogLimitOutputs[bb];
+         return Qb ? Qb.current++ : (Qb = {
+           limit: Lb,
+           current: 1
+         }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
+       }
+       static _GenerateLimitMessage(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const Qb = Yb._LogLimitOutputs[bb];
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (84 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L614` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L18) · [Before (L4-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L614)

```diff
-   43672: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => BF,
-       h: () => VF
-     });
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(43571),
-       uF = IF(40097),
-       iF = IF(40071),
-       bF = IF(43675),
-       oF = IF(41720),
-       rF = IF(40111),
-       GF = IF(43351),
-       kF = IF(41073),
-       QF = IF(40754),
- ... (595 more removed lines; see GitHub link above)
+   42485: (bb, Lb, Qb) => {
+     var Yb = {
+       "./cape_cow_cream.png": 30143,
+       "./cape_cow_normal.png": 30148,
+       "./cape_creator_level1.png": 30154,
+       "./cape_creator_level2.png": 30156,
+       "./cape_creator_level3.png": 30162,
+       "./cape_gift.png": 30169,
+       "./cape_none.png": 30171,
+       "./cape_pig.png": 30180,
+       "./cape_sheep.png": 30185,
+       "./cape_super.png": 30190,
+       "./cape_super_inverted.png": 30199,
+       "./cape_youtuber.png": 30202
+     };
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L616-L632` → after: `L20-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L20-L28) · [Before (L616-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L616-L632)

```diff
-     function JF(FF, cF) {
-       const IF = FF.type,
-         KF = BF.GetConstructorFromName(IF, FF.name, cF, FF.interaxial_distance, FF.isStereoscopicSideBySide),
-         sF = zF.b.Parse(KF, FF, cF);
-       if (void 0 !== FF.parentId && (sF._waitingParentId = FF.parentId), void 0 !== FF.parentInstanceIndex && (sF._waitingParentInstanceIndex = FF.parentInstanceIndex), sF.inputs && (sF.inputs.parse(FF), sF._setupInputs()), FF.upVector && (sF.upVector = iF.o.FromArray(FF.upVector … [truncated]
-         const cF = FF.interaxial_distance ? {
-           interaxialDistance: FF.interaxial_distance
-         } : {};
-         sF.setCameraRigMode(FF.cameraRigMode, cF)
-       }
-       if (FF.animations) {
-         for (let cF = 0; cF < FF.animations.length; cF++) {
-           const IF = FF.animations[cF],
-             KF = (0, rF.e)("BABYLON.Animation");
-           KF && sF.animations.push(KF.Parse(IF))
-         }
- ... (1 more removed lines; see GitHub link above)
+     function Vb(bb) {
+       var Lb = Hb(bb);
+       return Qb(Lb)
+     }
+ 
+     function Hb(bb) {
+       if (!Qb.o(Yb, bb)) {
+         var Lb = new Error("Cannot find module '" + bb + "'");
+         throw Lb.code = "MODULE_NOT_FOUND", Lb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L634` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L30-L38) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L634)

```diff
-       return FF.autoAnimate && cF.beginAnimation(sF, FF.autoAnimateFrom, FF.autoAnimateTo, FF.autoAnimateLoop, FF.autoAnimateSpeed || 1), void 0 !== FF.isEnabled && sF.pR(FF.isEnabled), sF
+       return Yb[bb]
+     }
+     Vb.keys = function() {
+       return Object.keys(Yb)
+     }, Vb.resolve = Hb, bb.exports = Vb, Vb.id = 42485
+   },
+   42849: (bb, Lb, Qb) => {
+     function Yb(bb) {
+       return void 0 === bb ? void 0 : [bb[0], bb[1], bb[2]]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L638-L639` → after: `L41-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L41-L61) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L638-L639)

```diff
-     function VF() {
-       SF || (SF = !0, BF.Parse = JF)
+     function Vb(bb) {
+       const Lb = bb.particles;
+       return {
+         opts: {
+           texture: Lb.texture,
+           capacity: Lb.capacity,
+           minLifeTime: Lb.minLifeTime,
+           maxLifeTime: Lb.maxLifeTime,
+           minSize: Lb.minSize,
+           maxSize: Lb.maxSize,
+           minEmitPower: Lb.minEmitPower,
+           maxEmitPower: Lb.maxEmitPower,
+           emitRate: Lb.emitRate,
+           gravity: Yb(Lb.gravity),
+           dir1: Yb(Lb.dir1),
+           dir2: Yb(Lb.dir2),
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L642` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L67) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L642)

```diff
-   43686: (FF, cF, IF) => {
+   42845: (bb, Lb, Qb) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L644` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L69-L70) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L644)

```diff
-       d: () => sF
+       d: () => Vb,
+       g: () => Yb
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L646-L694` → after: `L72-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L72-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L72-L225) · [Before (L646-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L646-L694)

```diff
-     var KF = IF(40071);
-     class sF {
-       constructor(FF, cF, IF) {
-         this._cameraPosition = cF, this._behavior = IF, this.activeInput = !1, this.speed = 1, this.tFF = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const FF = this._scene.gY().getDeltaTime(),
-           cF = this._getEffectiveDeltaMs(FF);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.RIF(0), this.rotationDeltaCurrentFrame.RIF(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.gIF(this._calculateCurrentVelocity(this._p … [truncated]
-       }
-       resetRotationVelocity() {
-         this._rotationVelocity.RIF(0), this.rotationAccumulatedPixels.RIF(0)
-       }
-       resetPanVelocity() {
- ... (33 more removed lines; see GitHub link above)
+     const Yb = 130,
+       Vb = {
+         hat: {
+           hat_0_0: 141,
+           hat_0_1: 141,
+           hat_0_2: 141,
+           hat_0_3: 141,
+           hat_0_4: 141,
+           hat_0_5: 141,
+           hat_0_6: 141,
+           hat_13_0: 148,
+           hat_13_1: 148,
+           hat_13_2: 148,
+           hat_13_3: 148,
+           hat_13_4: 148,
+           hat_13_5: 148,
+ ... (138 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L698` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L228) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L698)

```diff
-   43691: (FF, cF, IF) => {
+   42837: (bb, Lb, Qb) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L700` → after: `L230-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L230-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L230-L233) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L700)

```diff
-       c: () => KF
+       c: () => rb,
+       e: () => mb,
+       h: () => fb,
+       l: () => Fb
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L703-L766` → after: `L240-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L240-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L240-L280) · [Before (L703-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L703-L766)

```diff
-       constructor(FF, cF) {
-         this.inputMap = [], this.handlers = FF, this._createDefaultEntries = cF, this.resetInputMap()
-       }
-       resolveInteraction(FF, cF) {
-         for (const IF of this.inputMap)
-           if (IF.source === FF && this._entryMatches(IF, cF)) return IF;
-         return null
-       }
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
-       }
-       getEntry(FF, cF, IF) {
-         const KF = this.inputMap;
-         for (let sF = 0; sF < KF.length; sF++) {
-           const AF = KF[sF];
-           if (AF.source === FF && AF.interaction === cF && this._entryConditionsMatch(AF, IF)) return AF
- ... (48 more removed lines; see GitHub link above)
+       constructor() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         this.random = bb, this.pose = {
+           pos: [0, 0, 0],
+           yaw: 0,
+           mode: "flying",
+           seated: !1,
+           moving: !1,
+           clip: void 0
+         }, this.Xk = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+       }
+       step(bb) {
+         var Lb;
+         const {
+           feet: Qb,
+           heading: Yb,
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L768` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L282-L284) · [Before (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L768)

```diff
-         return KF
+         const ib = Yb + Vb.yawOffset;
+         var ab;
+         return this.started ? Sb.yaw += ((ab = ib - Sb.yaw) - 2 * Math.PI * Math.round(ab / (2 * Math.PI))) * Math.min(8 * Hb, 1) : Sb.yaw = ib, this.started = !0, Sb.seated = "perched" === wb && this.perchLocked, Sb.clip = null === (Lb = Vb.clips) || void 0 === Lb ? void 0 : Lb[ … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L770-L780` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L286-L287) · [Before (L770-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L770-L780)

```diff
-       _entryMatches(FF, cF) {
-         switch (FF.source) {
-           case "pointer":
-             return (void 0 === FF.button || FF.button === cF?.button) && this._matchModifiers(FF.modifiers, cF?.modifiers);
-           case "wheel":
-             return this._matchModifiers(FF.modifiers, cF?.modifiers);
-           case "touch":
-             return void 0 === FF.touchCount || FF.touchCount === cF?.touchCount;
-           case "keyboard":
-             return (void 0 === FF.key || (Array.isArray(FF.key) ? -1 !== FF.key.indexOf(cF?.key ?? -1) : FF.key === cF?.key)) && this._matchModifiers(FF.modifiers, cF?.modifiers)
-         }
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L782-L797` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L289-L290) · [Before (L782-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L782-L797)

```diff
-       _entryConditionsMatch(FF, cF) {
-         if (!cF) return !0;
-         switch (FF.source) {
-           case "pointer":
-             return (!("button" in cF) || FF.button === cF.button) && (!("modifiers" in cF) || this._entryModifiersMatch(FF.modifiers, cF.modifiers));
-           case "wheel":
-             return !("modifiers" in cF) || this._entryModifiersMatch(FF.modifiers, cF.modifiers);
-           case "touch":
-             return !("touchCount" in cF) || FF.touchCount === cF.touchCount;
-           case "keyboard":
-             if ("key" in cF) {
-               if (void 0 === FF.key) return void 0 === cF.key;
-               if (void 0 === cF.key || (Array.isArray(FF.key) ? -1 === FF.key.indexOf(cF.key) : FF.key !== cF.key)) return !1
-             }
-             return !("modifiers" in cF) || this._entryModifiersMatch(FF.modifiers, cF.modifiers)
-         }
+       tricking(bb) {
+         return void 0 !== bb.trick && this.trickS < bb.trick.lengthS
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L799-L801` → after: `L292-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L292-L298) · [Before (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L799-L801)

```diff
-       _entrySpecificity(FF) {
-         let cF = 0;
-         return "button" in FF && void 0 !== FF.button && cF++, "key" in FF && void 0 !== FF.key && cF++, "touchCount" in FF && void 0 !== FF.touchCount && cF++, "modifiers" in FF && FF.modifiers && cF++, cF
+       stepTrick(bb, Lb, Qb) {
+         var Yb;
+         this.trickS += Qb;
+         const {
+           trick: Vb
+         } = bb;
+         Vb && void 0 !== (null === (Yb = bb.clips) || void 0 === Yb ? void 0 : Yb.trick) && Lb && (Number.isNaN(this.untilTrickS) && (this.untilTrickS = this.trickGap(Vb)), this.untilTrickS -= Qb, this.untilTrickS <= 0 && !this.tricking(bb) && (this.trickS = 0, this.untilTrickS = … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L803-L804` → after: `L300-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L300-L305) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L803-L804)

```diff
-       _matchModifiers(FF, cF) {
-         return !FF || (void 0 === FF.ctrl || FF.ctrl === (cF?.ctrl ?? !1)) && ((void 0 === FF.shift || FF.shift === (cF?.shift ?? !1)) && (void 0 === FF.alt || FF.alt === (cF?.alt ?? !1)))
+       trickGap(bb) {
+         let {
+           minGapS: Lb,
+           maxGapS: Qb
+         } = bb;
+         return Lb + (Qb - Lb) * this.random()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L806-L808` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L307-L308) · [Before (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L806-L808)

```diff
-       _entryModifiersMatch(FF, cF) {
-         if (!cF) return !FF;
-         return void 0 !== cF.ctrl || void 0 !== cF.shift || void 0 !== cF.alt ? (void 0 === cF.ctrl || FF?.ctrl === cF.ctrl) && ((void 0 === cF.shift || FF?.shift === cF.shift) && (void 0 === cF.alt || FF?.alt === cF.alt)) : !FF || void 0 === FF.ctrl && void 0 === FF.shift && voi … [truncated]
+       QV(bb, Lb) {
+         return "perched" === bb ? this.perchLocked ? "perch" : "land" : this.tricking(Lb) ? "trick" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L811-L854` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L311-L313) · [Before (L811-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L811-L854)

```diff
-   },
-   43663: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => JF,
-       e: () => zF
-     });
-     var KF = IF(43459),
-       sF = IF(43467),
-       AF = IF(43672),
-       uF = IF(40071),
-       iF = IF(40076),
-       bF = IF(43678),
-       oF = IF(43675),
-       rF = IF(43686),
-       GF = IF(43691);
-     class kF extends rF.d {
- ... (28 more removed lines; see GitHub link above)
+ 
+     function fb(bb, Lb) {
+       return bb.bobAmplitude * Math.sin(2 * Math.PI * bb.bobHz * Lb)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1070-L1071` → after: `L316-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L316-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L316-L338) · [Before (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1070-L1071)

```diff
-     function JF() {
-       BF || (BF = !0, oF.c.AddNodeConstructor("TargetCamera", ((FF, cF) => () => new zF(FF, uF.o.Zero(), cF))))
+     function mb(bb, Lb) {
+       let Qb = Hb.g;
+       for (const rb of Sb) {
+         const Sb = bb[rb];
+         if (void 0 === Sb) continue;
+         const fb = (0, Yb.b)(Hb.d[rb], Sb);
+         void 0 !== fb && fb > Qb && !Ab((0, Yb.b)(Vb.e[rb], Sb), Lb) && (Qb = fb)
+       }
+       return (Qb - Hb.g) / 64
+     }
+ 
+     function Ab(bb, Lb) {
+       var Qb;
+       const Yb = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.attachments) && void 0 !== Qb ? Qb : [];
+       return Yb.length > 0 && Yb.every((bb => {
+         var Qb, Yb;
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1074` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L341) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1074)

```diff
-   43417: (FF, cF, IF) => {
+   42545: (bb, Lb, Qb) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1076` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L343) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1076)

```diff
-       b: () => AF
+       c: () => Sb
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1078-L1079` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L345-L347) · [Before (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1078-L1079)

```diff
-     var KF = IF(43364);
-     let sF = !1;
+     var Yb = Qb(453),
+       Vb = Qb.n(Yb);
+     const Hb = [0, 0, 0];
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1081-L1096` → after: `L349-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L349-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L349-L351) · [Before (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1081-L1096)

```diff
-     function AF() {
-       sF || (sF = !0, KF.e.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, KF.e.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, KF.e.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, KF.e.prototype.getAspectRatio = function(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const IF = FF.viewport;
-         return this.getRenderWidth(cF) * IF.width / (this.getRenderHeight(cF) * IF.height)
-       }, KF.e.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, KF.e.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+     function Sb(bb, Lb, Qb, Yb, Sb, rb) {
+       const fb = Yb ? bb.cameraRotationOffset : Vb().ZERO;
+       Vb().set(Hb, Sb[0], Sb[1], 0), Vb().Qk(Hb, Hb, Vb().ZERO, bb.TF + bb.rk[2] + fb[2]), Vb().bk(Hb, Hb, Vb().ZERO, Qb + bb.rk[0] + fb[0]), Vb().Lk(Hb, Hb, Vb().ZERO, Lb + bb.rk[1] + fb[1]), Vb().add(rb, rb, Hb)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1099-L1116` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L354) · [Before (L1099-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1099-L1116)

```diff
-   43504: (FF, cF, IF) => {
-     var KF = IF(43364),
-       sF = IF(43507);
-     let AF = !1;
-     AF || (AF = !0, (0, sF.w)(), KF.e.prototype._loadFileAsync = async function(FF, cF, IF) {
-       return await new Promise(((KF, sF) => {
-         this._loadFile(FF, (FF => {
-           KF(FF)
-         }), void 0, cF, IF, ((FF, cF) => {
-           sF(cF)
-         }))
-       }))
-     })
-   },
-   43495: (FF, cF, IF) => {
-     (0, IF(43425).c)()
- ... (2 more removed lines; see GitHub link above)
+   42829: (bb, Lb, Qb) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1120-L1121` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L358-L359) · [Before (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1120-L1121)

```diff
-     var KF = IF(43364);
-     let sF = !1;
+     var Yb = Qb(40620),
+       Vb = Qb(41460);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1123-L1144` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L361-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L361-L366) · [Before (L1123-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1123-L1144)

```diff
-     function AF() {
-       sF || (sF = !0, KF.e.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, KF.e.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, KF.e.prototype.createRenderPassId = function(FF) {
-         const cF = ++KF.e._RenderPassIdCounter;
-         return this._renderPassNames[cF] = FF ?? "NONAME", cF
-       }, KF.e.prototype.releaseRenderPassId = function(FF) {
-         this._renderPassNames[FF] = void 0;
-         for (let cF = 0; cF < this.scenes.length; ++cF) {
-           const IF = this.scenes[cF];
-           for (let cF = 0; cF < IF.meshes.length; ++cF) {
-             const KF = IF.meshes[cF];
-             if (KF._releaseRenderPassId(FF), KF.dL)
-               for (let cF = 0; cF < KF.dL.length; ++cF) {
- ... (6 more removed lines; see GitHub link above)
+     function Hb(bb, Lb) {
+       var Qb;
+       bb.blendMode = Lb.blendMode, bb.minLifeTime = Lb.minLifeTime, bb.maxLifeTime = Lb.maxLifeTime, bb.minSize = Lb.minSize, bb.maxSize = Lb.maxSize, bb.minEmitPower = Lb.minEmitPower, bb.maxEmitPower = Lb.maxEmitPower;
+       const Hb = null !== (Qb = Lb.gravity) && void 0 !== Qb ? Qb : [0, 0, 0];
+       bb.gravity = new Yb.jG(Hb[0], Hb[1], Hb[2]);
+       for (const Yb of Lb.colorGradients) bb.addColorGradient(Yb.timeFraction, (0, Vb.j)(Yb.minColor), Yb.maxColor ? (0, Vb.j)(Yb.maxColor) : void 0)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1147-L1153` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L369) · [Before (L1147-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1147-L1153)

```diff
-   43534: (FF, cF, IF) => {
-     var KF = IF(43537),
-       sF = IF(43364);
-     let AF = !1;
-     AF || (AF = !0, sF.e.GetCompatibleTextureLoader = KF.e)
-   },
-   43434: (FF, cF, IF) => {
+   42404: (bb, Lb, Qb) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1155` → after: `L371-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L371-L376) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1155)

```diff
-       e: () => AF
+       d: () => Nb,
+       f: () => zb,
+       j: () => xb,
+       k: () => gb,
+       n: () => Jb,
+       o: () => lb
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1157-L1158` → after: `L378-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L378-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L378-L396) · [Before (L1157-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1157-L1158)

```diff
-     var KF = IF(43307);
-     let sF = !1;
+     var Yb = Qb(430),
+       Vb = Qb(42424),
+       Hb = Qb(4832),
+       Sb = Qb(4839),
+       rb = Qb(42411),
+       fb = Qb(42419),
+       mb = Qb(23),
+       Ab = Qb(116),
+       Fb = Qb(4991),
+       wb = Qb(111),
+       Xb = Qb(802),
+       Gb = Qb(40),
+       Tb = Qb(1005),
+       kb = Qb(5622),
+       ib = Qb(789);
+     const ab = {
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1160-L1284` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L398-L401) · [Before (L1160-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1160-L1284)

```diff
-     function AF() {
-       sF || (sF = !0, KF.ThinEngine.prototype.setAlphaMode = function(FF) {
-         let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[IF] === FF) {
-           if (!cF) {
-             const cF = 0 === FF;
-             this.depthCullingState.depthMask !== cF && (this.depthCullingState.depthMask = cF)
-           }
-           return
-         }
-         const KF = 0 === FF;
-         this._alphaState.setAlphaBlend(!KF, IF), this._alphaState.setAlphaMode(FF, IF), cF || (this.depthCullingState.depthMask = KF), this._alphaMode[IF] = FF
-       })
-     }
-   },
- ... (109 more removed lines; see GitHub link above)
+     function lb(bb) {
+       var Lb;
+       const Qb = null !== (Lb = Ab.currentUrl.getSearchParam(bb)) && void 0 !== Lb ? Lb : Gb.j.getItem(bb);
+       return null === Qb || void 0 === Qb || "" === Qb ? null : "0" !== Qb && "false" !== Qb && !1 !== Qb && 0 !== Qb
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1286-L1622` → after: `L403-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L403-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L403-L444) · [Before (L1286-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1286-L1622)

```diff
-     let oF = !1;
-     oF || (oF = !0, AF.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(FF, cF, IF) {
-       const KF = new bF(FF, cF, IF, this, this._gl);
-       return this._renderTargetWrapperCache.push(KF), KF
-     }, AF.ThinEngine.prototype.createRenderTargetTexture = function(FF, cF) {
-       const IF = this._createHardwareRenderTargetWrapper(!1, !1, FF);
-       let KF, sF, AF = !0,
-         uF = !1,
-         iF = !1,
-         bF = 1;
-       void 0 !== cF && "object" === typeof cF && (AF = cF.generateDepthBuffer ?? !0, uF = !!cF.generateStencilBuffer, iF = !!cF.noColorAttachment, KF = cF.colorAttachment, bF = cF.samples ?? 1, sF = cF.label);
-       const oF = KF || (iF ? null : this._createInternalTexture(FF, cF, !0, 5)),
-         rF = FF.width || FF,
-         GF = FF.height || FF,
-         kF = this._currentFramebuffer,
-         QF = this._gl,
- ... (321 more removed lines; see GitHub link above)
+     async function Nb(bb, Lb) {
+       (0, Hb.D)(null);
+       const Qb = (0, Sb.k)((0, Sb.g)(Lb.useWebGpu, !0));
+       (0, wb.setWebGpuRequested)("lite" === Qb.requested && (0, wb.getWebGpuSupported)());
+       const rb = (0, Sb.d)(Qb.source);
+       null !== rb && console.info(`Renderer: ${Qb.requested} from ${rb}`), null !== Qb.fallbackReason && console.warn(`Renderer: ${Qb.fallbackReason}`);
+       let Ab = Qb.fallbackReason;
+       if ("webgl2" !== Qb.choice) {
+         const rb = await async function(bb, Lb, Qb, Sb) {
+           const rb = await (0, wb.probeWebGpuAdapter)();
+           if ("usable" !== rb) return (0, wb.setWebGpuFallbackReason)(rb), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
+           if (Qb && !0 !== Gb.j.getItem(Yb.qc)) {
+             if (!0 === Gb.j.getItem(ib.S)) return (0, wb.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), ib.h;
+             if (!Lb.packForcesWebGpu && !0 === Gb.j.getItem(ib.H)) return (0, wb.setWebGpuFallbackReason)(ib.c), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), ib.d;
+             if (await (0, Tb.l)(), (0, Tb.f)()) return (0, wb.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), Tb.c
+           }
+ ... (26 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1624-L1882` → after: `L446-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L446-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L446-L453) · [Before (L1624-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1624-L1882)

```diff
-       KF.generateStencilBuffer = KF.generateDepthBuffer && KF.generateStencilBuffer, (1 !== KF.type || this._caps.textureFloatLinearFiltering) && (2 !== KF.type || this._caps.textureHalfFloatLinearFiltering) || (KF.samplingMode = 1);
-       const sF = this._gl,
-         AF = new uF.e(this, 5);
-       this._bindTextureDirectly(sF.TEXTURE_CUBE_MAP, AF, !0);
-       const bF = this._getSamplingParameters(KF.samplingMode, KF.generateMipMaps);
-       1 !== KF.type || this._caps.textureFloat || (KF.type = 0, iF.e.Warn("Float textures are not supported. Cube render target forced to TEXTURETYPE_UNESIGNED_BYTE type")), sF.texParameteri(sF.TEXTURE_CUBE_MAP, sF.TEXTURE_MAG_FILTER, bF.mag), sF.texParameteri(sF.TEXTURE_CUBE_MAP … [truncated]
-       for (let uF = 0; uF < 6; uF++) sF.texImage2D(sF.TEXTURE_CUBE_MAP_POSITIVE_X + uF, 0, this._getRGBABufferInternalSizedFormat(KF.type, KF.format), FF, FF, 0, this._getInternalFormat(KF.format), this._getWebGLTextureType(KF.type), null);
-       const oF = sF.createFramebuffer();
-       return this._bindUnboundFramebuffer(oF), IF._depthStencilBuffer = this._setupFramebufferDepthAttachments(KF.generateStencilBuffer, KF.generateDepthBuffer, FF, FF), KF.generateMipMaps && sF.generateMipmap(sF.TEXTURE_CUBE_MAP), this._bindTextureDirectly(sF.TEXTURE_CUBE_MAP, n … [truncated]
-     });
-     var zF = IF(43446),
-       BF = IF(43454);
-     let JF = !1;
-     JF || (JF = !0, sF.ThinEngine.prototype.createPrefilteredCubeTexture = function(FF, cF, KF, sF) {
-       let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         bF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
- ... (243 more removed lines; see GitHub link above)
+         Ab = (0, Sb.b)(Qb.choice, [rb]), bb.replaceWith(bb.cloneNode(!1))
+       } else "lite" === Qb.requested ? (0, wb.setWebGpuFallbackReason)("load_failed") : "default" === Qb.source && Lb.webGpuDefaultOffReason ? (0, wb.setWebGpuFallbackReason)(Lb.webGpuDefaultOffReason) : (0, wb.setWebGpuFallbackReason)("not_requested");
+       return (0, Sb.n)({
+         ...Qb,
+         choice: "webgl2",
+         fallbackReason: Ab
+       }), mb.c.followGameGpu(null), {
+         lite: null
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1885-L1911` → after: `L456-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L456-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L456-L468) · [Before (L1885-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1885-L1911)

```diff
-     class bF {
-       constructor(FF) {
-         this._samples = new Array(FF), this.reset()
-       }
-       add(FF) {
-         let cF;
-         if (this.isSaturated()) {
-           const FF = this._samples[this._pos];
-           cF = FF - this.average, this.average -= cF / (this._sampleCount - 1), this._m2 -= cF * (FF - this.average)
-         } else this._sampleCount++;
-         cF = FF - this.average, this.average += cF / this._sampleCount, this._m2 += cF * (FF - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = FF, this._pos++, this._pos %= this._samples.length
-       }
-       history(FF) {
-         if (FF >= this._sampleCount || FF >= this._samples.length) return 0;
-         const cF = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(cF - FF)]
- ... (11 more removed lines; see GitHub link above)
+ 
+     function sb() {
+       return Promise.all([Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(331), Qb.e(325), Qb.e(326), Qb.e(310), Qb.e(0)]).then((() => Qb(57184)))
+     }
+     async function xb() {
+       return (await sb()).createSceneParticleSystem
+     }
+     async function zb() {
+       Promise.all([Qb.e(322), Qb.e(664)]).then((() => Qb(57264))).then((bb => {
+         bb.installImageBitmapTextureLoader()
+       })).catch((() => {}));
+       const [bb, Lb] = await Promise.all([sb(), Promise.all([Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(331), Qb.e(325), Qb.e(326), Qb.e(310), Qb.e(0)]).then((() => Qb(57271))), Promise.all([Qb.e(322), Qb.e(3 … [truncated]
+       return (0, rb.d)(Lb.SkyMaterial), bb.default
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1920-L1977` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L472) · [Before (L1920-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1920-L1977)

```diff
-       const cF = function(FF) {
-         if (!(0, QF.d)() || !document.body) return null;
-         const cF = document.createElement("span");
-         cF.textContent = "Hg", cF.style.font = FF;
-         const IF = document.createElement("div");
-         IF.style.display = "inline-block", IF.style.width = "1px", IF.style.height = "0px", IF.style.verticalAlign = "bottom";
-         const KF = document.createElement("div");
-         let sF, AF;
-         KF.style.whiteSpace = "nowrap", KF.appendChild(cF), KF.appendChild(IF), document.body.appendChild(KF);
-         try {
-           AF = IF.getBoundingClientRect().top - cF.getBoundingClientRect().top, IF.style.verticalAlign = "baseline", sF = IF.getBoundingClientRect().top - cF.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(KF)
-         }
-         const uF = {
-           ascent: sF,
- ... (42 more removed lines; see GitHub link above)
+       return "lite" === (0, Sb.k)((0, Sb.g)(bb, !1)).choice && (0, wb.getWebGpuSupported)() && !Gb.j.getItem(ib.x)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1981` → after: `L476-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L476-L478) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1981)

```diff
-       return Number.isFinite(FF.ascent) && Number.isFinite(FF.height) && Number.isFinite(FF.descent) && FF.height > 0
+       Pb(bb) || zb().catch((bb => {
+         console.warn("Failed to prefetch noa's Babylon backend.", bb)
+       }))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L1985-L2277` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L482-L486) · [Before (L1985-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L1985-L2277)

```diff
-       if (FF.requestPointerLock) {
-         const cF = FF.requestPointerLock();
-         cF instanceof Promise ? cF.then((() => {
-           FF.focus()
-         })).catch((() => {})) : FF.focus()
-       }
-     }
-     var JF = IF(43413),
-       SF = IF(43358),
-       VF = IF(43417),
-       tF = IF(43425);
-     class RF extends AF.ThinEngine {
-       static get NpmPackage() {
-         return kF.e.NpmPackage
-       }
-       static get Version() {
- ... (277 more removed lines; see GitHub link above)
+       (0, kb.g)((() => {
+         Pb(bb) ? (0, Hb.n)().load().catch((bb => {
+           console.warn("Failed to prefetch the Lite renderer.", bb)
+         })) : gb(bb)
+       }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2281` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L489) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2281)

```diff
-   43443: (FF, cF, IF) => {
+   42419: (bb, Lb, Qb) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2285-L2494` → after: `L494-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L494-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L494-L507) · [Before (L2285-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2285-L2494)

```diff
-     var KF = IF(43410);
-     class sF {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
-       }
-       setDepthStencilTexture(FF) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = FF, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, F … [truncated]
-       }
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
-       }
-       get isCube() {
-         return this._isCube
-       }
-       get isMulti() {
-         return this._isMulti
- ... (194 more removed lines; see GitHub link above)
+     var Yb = Qb(23),
+       Vb = Qb(36726),
+       Hb = Qb(4991);
+ 
+     function Sb(bb) {
+       var Lb;
+       return null !== (Lb = bb.parentElement) && void 0 !== Lb ? Lb : bb
+     }
+ 
+     function rb(bb, Lb) {
+       if (bb.clientWidth <= 0 || bb.clientHeight <= 0 || Vb.b.isHeld()) return null;
+       const Qb = (0, Hb.l)(),
+         [Sb, rb] = Lb.size(Qb);
+       return (0, Hb.o)(Sb, rb, Qb, Yb.c.get("clientEscMenuOptions").pixelScale)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2497` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L510) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2497)

```diff
-   43889: (FF, cF, IF) => {
+   42558: (bb, Lb, Qb) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2499` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L512-L513) · [Before (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2499)

```diff
-       b: () => KF
+       d: () => Yb,
+       g: () => Vb
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2501-L2525` → after: `L515-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L515-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L515-L519) · [Before (L2501-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2501-L2525)

```diff
-     class KF {
-       static get ForceFullSceneLoadingForIncremental() {
-         return KF._ForceFullSceneLoadingForIncremental
-       }
-       static set ForceFullSceneLoadingForIncremental(FF) {
-         KF._ForceFullSceneLoadingForIncremental = FF
-       }
-       static get ShowLoadingScreen() {
-         return KF._ShowLoadingScreen
-       }
-       static set ShowLoadingScreen(FF) {
-         KF._ShowLoadingScreen = FF
-       }
-       static get loggingLevel() {
-         return KF._LoggingLevel
-       }
- ... (9 more removed lines; see GitHub link above)
+     const Yb = 2.2;
+ 
+     function Vb(bb) {
+       let Lb = 0;
+       return bb > 5 && (Lb = .12 * Math.min(bb - 5, 15), bb > 20 && (Lb += .01 * (bb - 20))), 1.4 + Lb
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2529` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L522) · [Before (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2529)

```diff
-   43537: (FF, cF, IF) => {
+   42538: (bb, Lb, Qb) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2531` → after: `L524-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L524-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L524-L532) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2531)

```diff
-       e: () => uF
+       c: () => rb,
+       d: () => fb,
+       f: () => Sb,
+       h: () => kb,
+       i: () => Gb,
+       k: () => mb,
+       l: () => Fb,
+       o: () => Ab,
+       q: () => Tb
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2533-L2534` → after: `L534-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L534-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L534-L543) · [Before (L2533-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2533-L2534)

```diff
-     var KF = IF(41720);
-     const sF = new Map;
+     var Yb = Qb(40620),
+       Vb = Qb(40893),
+       Hb = Qb(42545);
+     const Sb = 0,
+       rb = 1,
+       fb = 18;
+ 
+     function mb(bb) {
+       return !1 !== bb && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
+     }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2537-L2539` → after: `L546-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L546-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L546-L609) · [Before (L2537-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2537-L2539)

```diff
-       (function(FF) {
-         return sF.delete(FF)
-       })(FF) && KF.e.Warn(`Extension with the name '${FF}' already exists`), sF.set(FF, cF)
+       return null !== bb && void 0 !== bb ? bb : Lb
+     }
+ 
+     function Fb(bb, Lb, Qb) {
+       return Lb && !Qb ? Math.max(1, bb / fb) : 1
+     }
+     const wb = new WeakMap,
+       Xb = [0, 0, 0];
+ 
+     function Gb(bb) {
+       const Lb = bb.camera,
+         Qb = Math.min(Lb.oLb, Lb.qLb),
+         Yb = 0 !== Qb ? Lb.ULb() : bb.OE.pLb(Lb.eLb).ZLb,
+         Vb = Qb * bb.bloxd.vLb(bb.i_),
+         Sb = Lb.HQb();
+       for (let Hb = 0; Hb < 3; Hb++) Xb[Hb] = Yb[Hb] - Sb[Hb] * Vb;
+ ... (48 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2543-L2545` → after: `L613-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L613-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L613-L617) · [Before (L2543-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2543-L2545)

```diff
-       "image/ktx" !== cF && "image/ktx2" !== cF || (FF = ".ktx"), sF.has(FF) || (FF.endsWith(".ies") && AF(".ies", (async () => await IF.e(661).then((() => IF(56601))).then((FF => new FF._IESTextureLoader)))), FF.endsWith(".dds") && AF(".dds", (async () => await IF.e(659).then((( … [truncated]
-       const KF = sF.get(FF);
-       return KF ? Promise.resolve(KF(cF)) : null
+       const {
+         mesh: Qb,
+         offset: Yb
+       } = bb.OE.iHb(Lb), Hb = bb.OE.pLb(Lb).ZLb, Sb = Hb[0] + Yb[0], rb = Hb[1] + Yb[1], fb = Hb[2] + Yb[2];
+       (0, Vb.q)(Qb, Sb, rb, fb)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2548` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L620) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2548)

```diff
-   43908: (FF, cF, IF) => {
+   42478: (bb, Lb, Qb) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2550-L2551` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L622) · [Before (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2550-L2551)

```diff
-       e: () => uF,
-       f: () => oF
+       b: () => wb
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2553-L2641` → after: `L624-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L624-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L624-L628) · [Before (L2553-L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2553-L2641)

```diff
-     var KF = IF(43757),
-       sF = IF(43486),
-       AF = IF(40111);
-     class uF extends KF.c {
-       get jIF() {
-         return this._subMaterials
-       }
-       set jIF(FF) {
-         this._subMaterials = FF, this._hookArray(FF)
-       }
-       getChildren() {
-         return this.jIF
-       }
-       constructor(FF, cF) {
-         super(FF, cF, !0), this._waitingSubMaterialsUniqueIds = [], this.vN().addMultiMaterial(this), this.jIF = [], this._storeEffectOnSubMeshes = !0
-       }
- ... (73 more removed lines; see GitHub link above)
+     var Yb = Qb(40758),
+       Vb = Qb(40863),
+       Hb = Qb(40848),
+       Sb = Qb(40775),
+       rb = Qb(40765);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2643-L2759` → after: `L630-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L630-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L630-L641) · [Before (L2643-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2643-L2759)

```diff
-     function bF(FF, cF) {
-       const IF = new uF(FF.name, cF);
-       if (IF.id = FF.id, IF._loadedUniqueId = FF.uniqueId, sF.d && sF.d.AddTagsTo(IF, FF.tags), FF.materialsUniqueIds) IF._waitingSubMaterialsUniqueIds = FF.materialsUniqueIds;
-       else
-         for (const KF of FF.materials) IF.jIF.push(cF.getLastMaterialById(KF));
-       return IF
-     }
- 
-     function oF() {
-       iF || (iF = !0, uF.ParseMultiMaterial = bF, (0, AF.i)("BABYLON.MultiMaterial", uF))
-     }
-   },
-   43678: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => uF
-     });
- ... (101 more removed lines; see GitHub link above)
+     function fb(bb) {
+       return `\n\t\t\t\t${(0,rb.y)(bb,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, rb.A)(bb, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, rb.A)(bb, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, rb.p)(bb, "mat2", "c", "s", "-s", "c")
+       };\
+       n\ t\ t\ t\ t`)}\n\t\t\t`
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2773-L2777` → after: `L645-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L645-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L645-L648) · [Before (L2773-L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2773-L2777)

```diff
-       return FF - Math.floor(FF / cF) * cF
-     }
- 
-     function LF(FF, cF, IF) {
-       FF instanceof Float32Array ? AF.e.FromArrayToRef(FF, cF, IF) : IF.gIF((0, JF.d)(FF[cF]), (0, JF.d)(FF[cF + 1]), (0, JF.d)(FF[cF + 2]), (0, JF.d)(FF[cF + 3]), (0, JF.d)(FF[cF + 4]), (0, JF.d)(FF[cF + 5]), (0, JF.d)(FF[cF + 6]), (0, JF.d)(FF[cF + 7]), (0, JF.d)(FF[cF + 8]), ( … [truncated]
+       let Qb = (0, rb.ub)(bb, "skele" + (Lb - 1));
+       for (let Vb = Lb - 2; Vb >= 0; Vb--) Qb = (0, rb.nb)(bb, `boneIdx == ${Vb}`, (0, rb.ub)(bb, `skele${Vb}`), Qb);
+       const Yb = "bone.yz + rotate(bone.x) * pivot - pivot";
+       return `\n\t\t\t\t${(0,rb.A)(bb,"int","boneIdx",(0,rb.qb)(bb,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,rb.A)(bb,"vec3","bone",Qb)}\n\t\t\t\t${(0,rb.A)(bb,"vec2","pivot",(0,rb.p)(bb,"vec2","0.0",`${(0,rb.Ab)(bb,"position")}.z`))}\n\t\t\t\t${(0,rb.V)(bb)?`positi … [truncated]
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2780-L2822` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L651-L652) · [Before (L2780-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2780-L2822)

```diff
-     function CF(FF, cF, IF, KF, sF, iF, bF, oF, rF) {
-       const GF = IF.texture,
-         kF = GF?.getInternalTexture(),
-         QF = kF?._bufferView;
-       if (!(QF instanceof Float32Array) && !(QF instanceof Uint16Array)) return pF.e.Warn("Baked vertex animation bounding info requires CPU-readable Float32Array or Uint16Array texture data.", 1), !1;
-       const YF = GF.getSize(),
-         zF = function(FF, cF) {
-           const IF = FF.y - FF.x + 1,
-             KF = cF * FF.w / IF,
-             sF = KF < 1 ? 0 : 1,
-             AF = IF - sF;
-           let uF = DF(KF - Math.floor(KF), 1) * AF;
-           return uF = DF(uF + FF.z, AF), Math.floor(uF) + FF.x + sF
-         }(KF, IF.time);
-       if (!isFinite(zF) || zF < 0 || zF >= YF.height) return pF.e.Warn("Baked vertex animation bounding info could not be refreshed because the computed frame is outside the texture.", 1), !1;
-       const BF = AF.l.vY[0],
- ... (27 more removed lines; see GitHub link above)
+     function Ab(bb) {
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,rb.p)(bb,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2824-L3641` → after: `L654-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L654-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L654-L677) · [Before (L2824-L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L2824-L3641)

```diff
-     let qF = (() => {
-         var FF;
-         let cF, kF = bF.f,
-           QF = [];
-         return FF = class extends kF {
-           static get BILLBOARDMODE_NONE() {
-             return bF.f.BILLBOARDMODE_NONE
-           }
-           static get BILLBOARDMODE_X() {
-             return bF.f.BILLBOARDMODE_X
-           }
-           static get BILLBOARDMODE_Y() {
-             return bF.f.BILLBOARDMODE_Y
-           }
-           static get BILLBOARDMODE_Z() {
-             return bF.f.BILLBOARDMODE_Z
- ... (802 more removed lines; see GitHub link above)
+     const Fb = {
+         x: 0,
+         y: 0,
+         z: 0,
+         HF(bb, Lb) {
+           return this.x = bb[Lb], this.y = bb[Lb + 1], this.z = bb[Lb + 2], this
+         }
+       },
+       wb = {
+         name: "Cape",
+         className: "CapeMaterialPlugin",
+         priority: 200,
+         defines: (bb, Lb) => ({
+           ...(0, Yb.d)("CAPE"),
+           BLOXD_CAPE_BONES: `${bb}`,
+           BLOXD_CAPE_MAX_Y: (0, Vb.zb)(Lb)
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6218-L6328` → after: `L694-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L694-L695) · [Before (L6218-L6328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6218-L6328)

```diff
-       }
-       _shouldConvertRHS() {
-         return this._scene.useRightHandedSystem && this.sideOrientation === PF.c.CounterClockWiseSideOrientation
-       }
-       _getRenderingFillMode(FF) {
-         const cF = this.vN();
-         return cF.forcePointsCloud ? PF.c.PointFillMode : cF.forceWireframe ? PF.c.WireFrameFillMode : this.overrideRenderingFillMode ?? FF
-       }
-       setMaterialByID(FF) {
-         return this.setMaterialById(FF)
-       }
-       static CreateRibbon(FF, cF, IF, KF, sF, AF, uF, iF, bF) {
-         throw new Error("Import MeshBuilder to populate this function")
-       }
-       static CreateDisc(FF, cF, IF, KF, sF, AF) {
-         throw new Error("Import MeshBuilder to populate this function")
- ... (95 more removed lines; see GitHub link above)
+       };
+     (0, Sb.n)(wb)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6330` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L697) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6330)

```diff
-   43880: (FF, cF, IF) => {
+   42371: (bb, Lb, Qb) => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6332-L6801` → after: `L699-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L699-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L699-L734) · [Before (L6332-L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6332-L6801)

```diff
-       d: () => YF
-     });
-     var KF = IF(43459),
-       sF = IF(40071),
-       AF = IF(43592),
-       uF = IF(43351),
-       iF = IF(40184),
-       bF = IF(41720),
-       oF = IF(43467),
-       rF = IF(43872),
-       GF = IF(43513),
-       kF = IF(43762);
-     class QF {}
-     let YF = (() => {
-       var FF;
-       let cF, IF, YF, zF, BF = [];
- ... (454 more removed lines; see GitHub link above)
+       e: () => Ab,
+       f: () => Fb
+     });
+     var Yb = Qb(40758),
+       Vb = Qb(40848),
+       Hb = Qb(40765),
+       Sb = Qb(40775);
+     const rb = "bloxdTextLodBias",
+       fb = [{
+         name: rb,
+         type: "float"
+       }],
+       mb = "bloxdTextSample",
+       Ab = {
+         planes: -.5,
+         boards: -.5
+ ... (20 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6809-L6866` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L737-L738) · [Before (L6809-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6809-L6866)

```diff
-       }, (() => {
-         const sF = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         cF = [oF.f.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], IF = [oF.f.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], YF = [oF.f.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], zF = [oF.f.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], (0, KF.f)(FF, null, cF, {
-           kind: "method",
-           name: "_TransformVector3Coordinates",
-           static: !0,
-           private: !1,
-           access: {
- ... (42 more removed lines; see GitHub link above)
+       };
+     (0, Sb.n)(Fb)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6868-L6874` → after: `L740-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L740-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L740-L749) · [Before (L6868-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6868-L6874)

```diff
-   43935: (FF, cF, IF) => {
-     var KF = IF(40071),
-       sF = IF(41720),
-       AF = IF(43773),
-       uF = IF(43865),
-       iF = IF(43592);
-     const bF = "bakedVertexAnimationSettingsInstanced";
+   42411: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => mb,
+       d: () => rb,
+       h: () => fb
+     });
+     var Yb = Qb(40886),
+       Vb = Qb(40792);
+     const Hb = new Set;
+     let Sb = null;
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6877-L6878` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L752) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6877-L6878)

```diff
-       const cF = FF.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
-       return cF instanceof Float32Array || cF instanceof Uint16Array
+       Sb = bb
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6881-L6888` → after: `L755-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L755-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L755-L757) · [Before (L6881-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6881-L6888)

```diff
-     function rF(FF, cF, IF, KF) {
-       IF.RIF(Number.POSITIVE_INFINITY), KF.RIF(Number.NEGATIVE_INFINITY);
-       for (let sF = 0; sF < 3 * cF; sF += 3) {
-         const cF = FF[sF],
-           AF = FF[sF + 1],
-           uF = FF[sF + 2];
-         cF < IF.x && (IF.x = cF), AF < IF.y && (IF.y = AF), uF < IF.z && (IF.z = uF), cF > KF.x && (KF.x = cF), AF > KF.y && (KF.y = AF), uF > KF.z && (KF.z = uF)
-       }
+     function fb(bb) {
+       if (!Sb) throw new Error("No SkyMaterial: WebGL2's backend installs it");
+       return new Sb("sky", bb)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6892` → after: `L761-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L761-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L761-L768) · [Before (L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6892)

```diff
-       IF && (FF.x -= FF.x * IF.x + IF.y, FF.y -= FF.y * IF.x + IF.y, FF.z -= FF.z * IF.x + IF.y, cF.x += cF.x * IF.x + IF.y, cF.y += cF.y * IF.x + IF.y, cF.z += cF.z * IF.x + IF.y)
+       if (!(0, Yb.c)(bb)) return void bb.material.forceCompilation(bb, Lb);
+       const Sb = () => {
+         if (bb.nC()) return void Hb.delete(bb);
+         const Yb = (0, Vb.cb)(bb.material);
+         if (![null === Yb || void 0 === Yb ? void 0 : Yb.diffuseTexture, null === Yb || void 0 === Yb ? void 0 : Yb.opacityTexture, null === Yb || void 0 === Yb ? void 0 : Yb.emissiveTexture, null === Yb || void 0 === Yb ? void 0 : Yb.reflectionTexture].every((bb => !bb || Qb.pre … [truncated]
+         Hb.delete(bb), Lb()
+       };
+       Sb()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6895-L6900` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L817-L820) · [Before (L6895-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6895-L6900)

```diff
-     function kF(FF, cF, IF, sF, AF) {
-       const uF = KF.l.vY[7],
-         iF = KF.l.vY[8];
-       for (let bF = 0; bF < 2; ++bF)
-         for (let oF = 0; oF < 2; ++oF)
-           for (let rF = 0; rF < 2; ++rF) uF.set(bF ? cF.x : FF.x, oF ? cF.y : FF.y, rF ? cF.z : FF.z), KF.o.TransformCoordinatesToRef(uF, IF, iF), sF.minimizeInPlace(iF), AF.maximizeInPlace(iF)
+     function Eb(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb) {
+       for (const fb of [-1, 1])
+         for (const Hb of [-1, 1]) Ob(bb, Lb, Qb + rb * fb, Yb + rb * Hb, Vb, Sb);
+       Ob(bb, Lb, Qb, Yb, Vb, Hb)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6903-L6905` → after: `L823-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L823-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L823-L824) · [Before (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6903-L6905)

```diff
-     function QF(FF, cF, IF, sF, AF) {
-       const uF = KF.l.vY[7];
-       for (let iF = 0; iF < 3 * cF; iF += 3) KF.o.TransformCoordinatesFromFloatsToRef(FF[iF], FF[iF + 1], FF[iF + 2], IF, uF), sF.minimizeInPlace(uF), AF.maximizeInPlace(uF)
+     function Ob(bb, Lb, Qb, Yb, Vb, Hb) {
+       bb.save(), bb.translate(Qb, Yb), bb.scale(Vb, Vb), bb.fillStyle = Hb, bb.fill(Lb), bb.restore()
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6907-L6932` → after: `L826-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L826-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L826-L840) · [Before (L6907-L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6907-L6932)

```diff
-     let YF = !1;
-     YF || (YF = !0, uF.b.prototype.thinInstanceAdd = function(FF) {
-       let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (!this.vN().gY().getCaps().instancedArrays) return sF.e.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
-       this._thinInstanceUpdateBufferSize("matrix", Array.isArray(FF) ? FF.length : 1);
-       const IF = this._thinInstanceDataStorage.instancesCount;
-       if (Array.isArray(FF))
-         for (let KF = 0; KF < FF.length; ++KF) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, FF[KF], KF === FF.length - 1 && cF);
-       else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, FF, cF);
-       return IF
-     }, uF.b.prototype.thinInstanceAddSelf = function() {
-       let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       return this.thinInstanceAdd(KF.e.IdentityReadOnly, FF)
-     }, uF.b.prototype.thinInstanceRegisterAttribute = function(FF, cF) {
-       FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind), this.removeVerticesData(FF), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[FF] = cF, this._userThinInstanceBuffersStorage.sizes[FF] = cF * Math.max(32, this._thinInstanceDataSt … [truncated]
-     }, uF.b.prototype.thinInstanceSetMatrixAt = function(FF, cF) {
- ... (10 more removed lines; see GitHub link above)
+     var Bb = Qb(39211),
+       hb = Qb(39218);
+     const tb = Object.create(null),
+       Cb = Object.create(null),
+       qb = {
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         TEXT_PLANE_RATIO: .2 / 64,
+         LINE_SPACING: 8,
+         ICON_PADDING: 6,
+         ANIMATE_IN_DELAY: 40,
+         EFFECT_ICON_SIZE: 70
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6934-L6936` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L842-L843) · [Before (L6934-L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6934-L6936)

```diff
-       set: function(FF) {
-         const cF = this._thinInstanceDataStorage.matrixData ?? this.source?._thinInstanceDataStorage.matrixData;
-         FF <= (cF ? cF.length / 16 : 0) && (this._thinInstanceDataStorage.instancesCount = FF)
+       ub = {
+         text: bb => `bolder ${bb}px 'Jetbrains Mono'`
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6938-L6965` → after: `L845-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L845-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L845-L905) · [Before (L6938-L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6938-L6965)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), uF.b.prototype._thinInstanceCreateMatrixBuffer = function(FF, cF) {
-       let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       const KF = new iF.e(this.gY(), cF, !IF, 16, !1, !0);
-       for (let sF = 0; sF < 4; sF++) this.setVerticesBuffer(KF.createVertexBuffer(FF + sF, 4 * sF, 4));
-       return KF
-     }, uF.b.prototype.mIF = function(FF, cF) {
-       let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         KF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       if (IF = IF || 16, "matrix" === FF) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = cF ? cF.length : 32 * IF, this._thinInstanceDataStorage.matrixData = cF, this._thin … [truncated]
-       else if ("previousMatrix" === FF) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = cF, null !== cF && (this._thinInstanceDataStorage.previousMatrixBuf … [truncated]
-       else if ("splatIndex" === FF && cF) {
-         this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = cF.length / IF, this._userThinInstanceBuffersStorage.data[FF] = cF, this._userThinInstanceBuffersStorage.strides[FF] = IF, this._userThinInstanceBuffersStorage.sizes[FF] = cF.length;
-         const KF = new iF.e(this.gY(), cF, !0, 16, !1, !0);
-         this._thinInstanceDataStorage.matrixBuffer = KF;
- ... (12 more removed lines; see GitHub link above)
+       cb = 41;
+ 
+     function yb(bb, Lb) {
+       return bb.flatMap((bb => {
+         var Qb;
+         if ("object" === typeof bb && "chatTag" in bb) return [bb];
+         if (Ub(bb)) return [bb];
+         if ((0, Hb.zb)(bb)) return [{
+           str: ""
+         }];
+         if ((0, Hb.yb)(bb)) {
+           const Qb = (0, Mb.e)(bb.action);
+           if (Qb) {
+             var Sb;
+             const Yb = bb.style;
+             return [{
+ ... (45 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6967-L6972` → after: `L907-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L907-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L907-L957) · [Before (L6967-L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6967-L6972)

```diff
-     }, uF.b.prototype.thinInstanceGetWorldMatrices = function() {
-       if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return [];
-       const FF = this._thinInstanceDataStorage.matrixData;
-       if (!this._thinInstanceDataStorage.worldMatrices) {
-         this._thinInstanceDataStorage.worldMatrices = [];
-         for (let cF = 0; cF < this._thinInstanceDataStorage.instancesCount; ++cF) this._thinInstanceDataStorage.worldMatrices[cF] = KF.e.FromArray(FF, 16 * cF)
+     }
+ 
+     function Db(bb) {
+       return bb && void 0 !== bb.str
+     }
+ 
+     function Ub(bb) {
+       return bb && "object" === typeof bb && "icon" in bb && !("mainRGB" in bb)
+     }
+ 
+     function Zb(bb) {
+       return bb && "object" === typeof bb && "mainRGB" in bb
+     }
+ 
+     function nb(bb) {
+       var Lb, Qb;
+ ... (35 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6974-L7027` → after: `L959-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L959-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L959-L969) · [Before (L6974-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L6974-L7027)

```diff
-       return this._thinInstanceDataStorage.worldMatrices
-     }, uF.b.prototype.thinInstanceRefreshBoundingInfo = function() {
-       let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-         cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         sF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
-       const uF = this._thinInstanceDataStorage.boundingVectors;
-       if (FF || !this.rawBoundingInfo) {
-         if (uF.length = 0, sF && function(FF, cF, IF) {
-             const sF = FF._userThinInstanceBuffersStorage,
-               uF = sF?.data[bF],
-               YF = sF?.strides[bF];
-             if (!uF || !YF || YF < 4 || !oF(FF)) return !1;
-             const zF = FF._thinInstanceDataStorage.matrixData;
-             if (!zF) return !1;
- ... (38 more removed lines; see GitHub link above)
+       const Yb = Qb + qb.VERTICAL_PADDING,
+         Vb = [];
+       let Hb = 0;
+       Hb += YL(void 0, bb[0]);
+       for (let Sb = 0; Sb < bb.length; Sb++) {
+         const Qb = bb[Sb],
+           Yb = {
+             x: Hb,
+             width: 0
+           };
+         Hb += LL(Qb, Lb), Hb += YL(Qb, bb[Sb + 1]), Yb.width = Hb - Yb.x, Vb.push(Yb)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7029-L7036` → after: `L971-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L971-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L971-L974) · [Before (L7029-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7029-L7036)

```diff
-       const YF = this.iW(),
-         zF = this._thinInstanceDataStorage.matrixData;
-       if (0 === uF.length)
-         for (let KF = 0; KF < YF.boundingBox.vectors.length; ++KF) uF.push(YF.boundingBox.vectors[KF].clone());
-       KF.l.vY[0].RIF(Number.POSITIVE_INFINITY), KF.l.vY[1].RIF(Number.NEGATIVE_INFINITY);
-       for (let AF = 0; AF < this._thinInstanceDataStorage.instancesCount; ++AF) {
-         KF.e.FromArrayToRef(zF, 16 * AF, KF.l.Matrix[0]);
-         for (let FF = 0; FF < uF.length; ++FF) KF.o.TransformCoordinatesToRef(uF[FF], KF.l.Matrix[0], KF.l.vY[2]), KF.l.vY[0].minimizeInPlace(KF.l.vY[2]), KF.l.vY[1].maximizeInPlace(KF.l.vY[2])
+       return {
+         width: Hb,
+         height: Yb,
+         sizeCache: Vb
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7038-L7058` → after: `L976-L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L976-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L976-L1014) · [Before (L7038-L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7038-L7058)

```diff
-       YF.reConstruct(KF.l.vY[0], KF.l.vY[1]), this._updateBoundingInfo()
-     }, uF.b.prototype._thinInstanceRecreateBuffer = function(FF) {
-       let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       "matrix" === FF ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, cF)) : "previousMatrix" === FF ? this._scene.needsPreviousWorldMatr … [truncated]
-     }, uF.b.prototype._thinInstanceUpdateBufferSize = function(FF) {
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       FF === iF.o.ColorKind && (FF = iF.o.ColorInstanceKind);
-       const IF = "matrix" === FF;
-       if (!IF && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[FF])) return;
-       const KF = IF ? 16 : this._userThinInstanceBuffersStorage.strides[FF],
-         sF = IF ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[FF];
-       let AF = IF ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[FF];
-       const uF = (this._thinInstanceDataStorage.instancesCount + cF) * KF;
-       let bF = sF;
-       for (; bF < uF;) bF *= 2;
-       if (!AF || sF != bF) {
- ... (5 more removed lines; see GitHub link above)
+     }
+ 
+     function LL(bb, Lb) {
+       if (Ub(bb)) return FL(bb);
+       if (Zb(bb)) return bb.icon === Sb.m ? rb.d + qb.HORIZONTAL_PADDING : function(bb) {
+         const Lb = vb(bb);
+         if (!Lb) return cb;
+         const [Qb, Yb] = Lb.icon;
+         return cb * (Qb / Yb)
+       }(bb.icon) + qb.HORIZONTAL_PADDING;
+       const Qb = nb(bb);
+       return function(bb, Lb, Qb) {
+         return Qb.font = Lb, Qb.measureText(bb).width
+       }(db(bb), Qb, Lb)
+     }
+ 
+ ... (23 more added lines; see GitHub link above)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7060-L7084` → after: `L1016-L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1016-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1016-L1018) · [Before (L7060-L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7060-L7084)

```diff
-     }, uF.b.prototype._thinInstanceInitializeUserStorage = function() {
-       this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
-         data: {},
-         sizes: {},
-         vertexBuffers: {},
-         strides: {}
-       })
-     }, uF.b.prototype._disposeThinInstanceSpecificData = function() {
-       this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), th … [truncated]
-     })
-   },
-   43906: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => SF,
-       f: () => zF
-     });
- ... (9 more removed lines; see GitHub link above)
+     }
+ 
+     function fL(bb, Lb, Qb, Yb, Vb, fb) {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7086-L7477` → after: `L1020-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1020-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1020-L1085) · [Before (L7086-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7086-L7477)

```diff
-       let cF, IF, KF, sF, AF, uF, QF, YF, zF, BF = kF.c,
-         JF = [],
-         SF = [],
-         VF = [],
-         tF = [],
-         RF = [],
-         pF = [],
-         fF = [],
-         MF = [],
-         eF = [],
-         DF = [],
-         LF = [],
-         CF = [],
-         xF = [],
-         aF = [],
-         qF = [],
- ... (376 more removed lines; see GitHub link above)
+       let Gb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : SL;
+       if (Ub(bb)) {
+         const Yb = FL(bb);
+         return function(bb, Lb, Qb, Yb, Vb) {
+           var Sb;
+           let rb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : SL;
+           const fb = (0, wb.h)(Vb);
+           Qb += qb.VERTICAL_PADDING / 2;
+           const Xb = rb(),
+             Gb = (0, Mb.k)(bb.icon),
+             Tb = (0, Bb.e)(bb.icon);
+           if (Tb) {
+             var kb;
+             const Vb = null !== (kb = (0, Hb.fc)(bb.style)) && void 0 !== kb ? kb : "white";
+             return void
+             function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+ ... (50 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7479-L7505` → after: `L1087-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1087-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1087-L1095) · [Before (L7479-L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7479-L7505)

```diff
-             }
-           }
-           this.HG.gIF(1, 1, 1), this.position.gIF(0, 0, 0), this.rotation.gIF(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = GF.h.Identity()), this._worldMatrix = GF.e.Identity()
-         }
-         _afterComputeWorldMatrix() {}
-         registerAfterWorldMatrixUpdate(FF) {
-           return this.onAfterWorldMatrixUpdateObservable.add(FF), this
-         }
-         unregisterAfterWorldMatrixUpdate(FF) {
-           return this.onAfterWorldMatrixUpdateObservable.removeCallback(FF), this
-         }
-         getPositionInCameraSpace() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return FF || (FF = this.vN().activeCamera), GF.o.TransformCoordinates(this.getAbsolutePosition(), FF.getViewMatrix())
-         }
-         getDistanceToCamera() {
- ... (11 more removed lines; see GitHub link above)
+             }(bb.icon),
+             sb = lb.tint;
+           let xb = lb.url;
+           if ((0, jb.d)(null === (Sb = Fb.j.itemsClient[bb.icon]) || void 0 === Sb ? void 0 : Sb.type)) {
+             const Lb = bb.icon;
+             if (!Fb.j.itemsClient[Lb].itemTexture) return void(0, ob.h)(Lb, Yb).then((bb => {
+               ib(bb), (0, Nb.i)(Vb)
+             }), (() => {}));
+             xb = (0, Ib.f)(Lb)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7507-L7521` → after: `L1097-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1097-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1097-L1113) · [Before (L7507-L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7507-L7521)

```diff
-           return sF
-         }
-         serialize(FF) {
-           const cF = oF.b.Serialize(this, FF);
-           return cF.type = this.getClassName(), cF.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(cF), cF.localMatrix = this.getPivotMatrix().fuF(), cF.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (cF.mw = !0), oF.b.AppendSerializedAnimation … [truncated]
-         }
-         getChildTransformNodes(cF, IF) {
-           const KF = [];
-           return this._getDescendants(KF, cF, (cF => (!IF || IF(cF)) && cF instanceof FF)), KF
-         }
-         dispose(FF) {
-           let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this.vN().stopAnimation(this), this.vN().removeTransformNode(this), this._parentContainer) {
-             const FF = this._parentContainer.transformNodes.indexOf(this);
-             FF > -1 && this._parentContainer.transformNodes.splice(FF, 1), this._parentContainer = null
+           if (!xb) return;
+           const zb = new Image;
+           Gb && (zb.crossOrigin = "anonymous");
+           if (zb.src = xb, sb) return void(zb.onload = () => {
+             const Lb = function(bb, Lb) {
+               let [Qb, Yb, Vb] = Lb;
+               const Hb = document.createElement("canvas");
+               Hb.width = bb.naturalWidth, Hb.height = bb.naturalHeight;
+               const Sb = Hb.getContext("2d", {
+                 willReadFrequently: !0
+               });
+               return Sb.drawImage(bb, 0, 0), Sb.globalCompositeOperation = "multiply", Sb.fillStyle = `rgb(${Qb}, ${Yb}, ${Vb})`, Sb.fillRect(0, 0, Hb.width, Hb.height), Sb.globalCompositeOperation = "destination-in", Sb.drawImage(bb, 0, 0), Hb
+             }(zb, sb);
+             Cb[bb.icon] = Lb, ib(Lb), (0, Nb.i)(Vb)
+           });
+           tb[bb.icon] = zb, zb.onload = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7523-L7525` → after: `L1115-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1115-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1115-L1126) · [Before (L7523-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7523-L7525)

```diff
-           if (this.onAfterWorldMatrixUpdateObservable.clear(), FF) {
-             const FF = this.getChildTransformNodes(!0);
-             for (const cF of FF) cF.parent = null, cF.computeWorldMatrix(!0)
+         }(bb, Lb, Qb, Yb, Vb, Gb), Yb
+       }
+       const Tb = (0, wb.h)(Vb);
+       if (Zb(bb)) {
+         const Vb = null !== fb && void 0 !== fb ? fb : LL(bb, Tb);
+         return function(bb, Lb, Qb, Yb, Vb, Hb) {
+           var fb, mb;
+           if (bb.icon === Sb.m) {
+             const bb = Hb;
+             return void(0, rb.f)(bb, Lb, Qb, Yb, Vb, ((Lb, Qb, Yb, Vb, Hb, Sb) => {
+               Eb(bb, Lb, Qb, Yb, Vb, Hb, Sb, qb.TEXT_SHADOW_WIDTH)
+             }))
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7527-L7672` → after: `L1128-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1128-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1128-L1156) · [Before (L7527-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7527-L7672)

```diff
-           super.dispose(FF, cF)
-         }
-         normalizeToUnitCube() {
-           let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             IF = arguments.length > 2 ? arguments[2] : void 0,
-             KF = null,
-             sF = null;
-           cF && (this.rotationQuaternion ? (sF = this.rotationQuaternion.clone(), this.rotationQuaternion.gIF(0, 0, 0, 1)) : this.rotation && (KF = this.rotation.clone(), this.rotation.gIF(0, 0, 0)));
-           const AF = this.getHierarchyBoundingVectors(FF, IF),
-             uF = AF.max.subtract(AF.min),
-             iF = Math.max(uF.x, uF.y, uF.z);
-           if (0 === iF) return this;
-           const bF = 1 / iF;
-           return this.HG.scaleInPlace(bF), cF && (this.rotationQuaternion && sF ? this.rotationQuaternion.vy(sF) : this.rotation && KF && this.rotation.vy(KF)), this
-         }
- ... (130 more removed lines; see GitHub link above)
+           Hb.fillStyle = bb.mainRGB, Hb.fillRect(Lb, Qb, Yb, Vb);
+           const Ab = vb(bb.icon);
+           if (!Ab) return;
+           const Fb = (null === (fb = bb.nameTag) || void 0 === fb ? void 0 : fb.iconRGB) || "white",
+             wb = (null === (mb = bb.nameTag) || void 0 === mb ? void 0 : mb.iconShadowRGB) || "black",
+             [Xb, Gb, , , Tb] = Ab.icon,
+             kb = "string" === typeof Tb ? Tb : Tb.join(" "),
+             ib = cb / Gb,
+             ab = Lb + (Yb - Xb * ib) / 2,
+             lb = Qb + (Vb - cb) / 2,
+             Nb = Hb;
+           Eb(Nb, new Path2D(kb), ab, lb, ib, Fb, wb, qb.TEXT_SHADOW_WIDTH)
+         }(bb, Lb, Qb, Vb, Yb, Tb), Vb
+       }
+       const kb = db(bb);
+       if (0 === kb.length) return 0;
+ ... (13 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7674-L7682` → after: `L1158-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1158-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1158-L1167) · [Before (L7674-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7674-L7682)

```diff
-     function BF(FF, cF, IF) {
-       const KF = oF.b.Parse((() => new zF(FF.name, cF)), FF, cF, IF);
-       if (FF.localMatrix ? KF.setPreTransformMatrix(GF.e.FromArray(FF.localMatrix)) : FF.pivotMatrix && KF.setPivotMatrix(GF.e.FromArray(FF.pivotMatrix)), KF.pR(FF.isEnabled), KF._waitingParsedUniqueId = FF.uniqueId, void 0 !== FF.parentId && (KF._waitingParentId = FF.parentId),  … [truncated]
-         for (let cF = 0; cF < FF.animations.length; cF++) {
-           const IF = FF.animations[cF],
-             sF = (0, QF.e)("BABYLON.Animation");
-           sF && KF.animations.push(sF.Parse(IF))
-         }
-         kF.c.ParseAnimationRanges(KF, FF, cF)
+     function mL(bb, Lb, Qb, Yb, Vb, Hb) {
+       bb.font = Vb, bb.fillStyle = Hb, bb.fillText(Lb, Qb, Yb)
+     }
+     const AL = ["Gun"];
+ 
+     function FL(bb) {
+       if (Db(bb) || Ub(bb)) {
+         var Lb, Qb;
+         const Yb = null !== (Lb = null === (Qb = bb.style) || void 0 === Qb ? void 0 : Qb.fontSize) && void 0 !== Lb ? Lb : `${qb.DEFAULT_FONT_SIZE}px`;
+         return Number(Yb.replace("px", "")) || qb.DEFAULT_FONT_SIZE
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7684` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1169) · [Before (L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7684)

```diff
-       return FF.autoAnimate && cF.beginAnimation(KF, FF.autoAnimateFrom, FF.autoAnimateTo, FF.autoAnimateLoop, FF.autoAnimateSpeed || 1), KF
+       return qb.DEFAULT_FONT_SIZE
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7694-L7700` → after: `L1173-L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1173-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1173-L1219) · [Before (L7694-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7694-L7700)

```diff
-       try {
-         const KF = FF.next();
-         KF.done ? cF(KF) : KF.value ? KF.value.then((() => {
-           KF.value = void 0, cF(KF)
-         }), IF) : cF(KF)
-       } catch (KF) {
-         IF(KF)
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const Sb = bb.eF.N_(),
+         rb = (0, Nb.f)(bb, `${Qb}Tex`, Yb, Vb, {
+           mipped: Xb.k.nearestLinearMipLinear,
+           unmipped: Xb.k.nearestLinearMipNearest
+         }),
+         fb = (0, Gb.r)(bb.eF, Qb, (0, Tb.j)({
+           width: 1,
+           height: 1
+         }));
+       fb.metadata = new bb.eF.qT, fb.metadata[kb.y] = !0, fb.billboardMode = ib.b.BILLBOARDMODE_ALL, fb.renderingGroupId = ab.c;
+       const mb = bb.OE.add([0, 0, 0], 1, 1, fb, [0, 0, 0]);
+       let Ab;
+       bb.OE.R_(mb, bb.OE.names.lE, {
+ ... (31 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7704-L7711` → after: `L1223-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1223-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1223-L1227) · [Before (L7704-L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7704-L7711)

```diff
-     function sF() {
-       let FF, cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (IF, sF, AF) => {
-         const uF = performance.now();
-         void 0 === FF || uF - FF > cF ? (FF = uF, setTimeout((() => {
-           KF(IF, sF, AF)
-         }), 0)) : KF(IF, sF, AF)
-       }
+     function XL(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const Vb = (0, ab.k)(Lb, Qb, Yb);
+       return bb.renderingGroupId = Vb ? ab.c : ab.f, Vb
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7715-L7724` → after: `L1242-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1242-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1242-L1252) · [Before (L7715-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7715-L7724)

```diff
-       const AF = () => {
-         let uF;
-         const iF = FF => {
-           FF.done ? IF(FF.value) : void 0 === uF ? uF = !0 : AF()
-         };
-         do {
-           uF = void 0, sF && sF.aborted ? KF(new Error("Aborted")) : cF(FF, iF, KF), void 0 === uF && (uF = !1)
-         } while (uF)
-       };
-       AF()
+       const Sb = function(bb) {
+           return !bb.eF.engine.needPOTTextures
+         }(bb),
+         rb = Sb ? Hb.mipped : Hb.unmipped;
+       return (0, Yb.k)(bb.eF.N_(), Lb, {
+         width: Qb,
+         height: Vb,
+         mipmaps: Sb,
+         samplingMode: rb,
+         hasAlpha: !0
+       })
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7727-L7731` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1255-L1256) · [Before (L7727-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7727-L7731)

```diff
-     function uF(FF, cF) {
-       let IF;
-       return AF(FF, KF, (FF => IF = FF), (FF => {
-         throw FF
-       }), cF), IF
+     function rb(bb) {
+       (0, Yb.N)(bb, !0, !bb.sampler.noMipmap)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7733-L7736` → after: `L1258-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1258-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1258-L1267) · [Before (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7733-L7736)

```diff
-     async function iF(FF, cF, IF) {
-       return await new Promise(((KF, sF) => {
-         AF(FF, cF, KF, sF, IF)
-       }))
+ 
+     function fb(bb) {
+       return {
+         diffuseTexture: bb,
+         useAlphaFromDiffuseTexture: !0,
+         transparencyMode: Vb.t.alphaTestAndBlend,
+         alphaCutOff: .05,
+         alphaMode: Vb.e.premultiplied,
+         forceDepthWrite: !0
+       }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7740-L7742` → after: `L1271-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1271-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1271-L1284) · [Before (L7740-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7740-L7742)

```diff
-       return function() {
-         return uF(FF(...arguments), cF)
-       }
+       bb.diffuseTexture.sampler.noMipmap || (0, Vb.v)(bb, Hb.f, {
+         lodBias: Hb.e[Lb]
+       })
+     }
+   },
+   42424: (bb, Lb, Qb) => {
+     function Yb(bb, Lb) {
+       return "object" === typeof bb && null !== bb ? Object.assign(bb, {
+         startStep: Lb
+       }) : bb
+     }
+ 
+     function Vb(bb) {
+       return "object" === typeof bb && null !== bb && "startStep" in bb ? bb.startStep : null
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L7745-L7748` → after: `L1287-L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/312.js#L1287-L1288) · [Before (L7745-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/312.js#L7745-L7748)

```diff
-       e: () => sF,
-       h: () => bF,
-       k: () => iF,
-       l: () => uF
+       c: () => Vb,
+       d: () => Yb
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (91 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L4-L9)

```diff
-   43592: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => iF,
-       i: () => zF,
-       l: () => oF,
-       o: () => bF
+   43423: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       default: () => uQ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L11-L14` → after: `L8-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L8-L51) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L11-L14)

```diff
-     var KF = IF(43393),
-       sF = IF(41720),
-       AF = IF(43527),
-       uF = IF(43439);
+     const Yb = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
+     var Vb = Qb(73),
+       Hb = Qb(3852),
+       Sb = Qb(1385),
+       rb = Qb.n(Sb),
+       fb = Qb(23),
+       mb = Qb(1744),
+       Ab = Qb(40),
+       Fb = Qb(1477),
+       wb = Qb(39963),
+       Xb = Qb(1804),
+       Gb = Qb(30);
+     var Tb = Qb(42160),
+       kb = Qb(42156);
+     const ib = 2 * Math.PI * 17;
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L16-L36` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L53-L54) · [Before (L16-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L16-L36)

```diff
-       get Ix() {
-         return this._isDisposed
-       }
-       constructor(FF, cF, IF) {
-         let sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           AF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           iF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           bF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           oF = arguments.length > 7 ? arguments[7] : void 0,
-           rF = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, uF.b)(), FF && FF.vN ? this._engine = FF.vN().gY() : this._engine = FF, this._updatable = IF, this._instanced = iF, this._divisor = oF || 1, this._label = rF, cF instanceof KF.b ? (this._data = null, this._buffer = cF) … [truncated]
-       }
-       createVertexBuffer(FF, cF, IF, KF, sF) {
-         let AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           uF = arguments.length > 6 ? arguments[6] : void 0;
-         const iF = AF ? cF : cF * Float32Array.BYTES_PER_ELEMENT,
- ... (5 more removed lines; see GitHub link above)
+       constructor() {
+         this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L38-L39` → after: `L56-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L56-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L56-L91) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L38-L39)

```diff
-       getData() {
-         return this._data
+       reset() {
+         this.here = -1, this.bannerAt = [], this.setBanner(null)
+       }
+       unbind() {
+         this.drawnHere = -1, this.drawnCell = null
+       }
+       getBanner() {
+         return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
+       }
+       update(bb, Lb, Qb, Yb, Vb) {
+         const Hb = performance.now(),
+           Sb = 100 / bb.santaMarketSize,
+           rb = 4 + .008 * Math.min(1e3, Hb - this.lastAt),
+           fb = Math.hypot(Lb - this.lastLeft, Qb - this.lastTop) > rb * Sb;
+         this.lastLeft = Lb, this.lastTop = Qb, this.lastAt = Hb;
+         const mb = fb ? -1 : this.here,
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L41-L42` → after: `L93-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L93-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L93-L115) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L41-L42)

```diff
-       getBuffer() {
-         return this._buffer
+       dispose() {
+         this.unbind(), this.reset()
+       }
+       setBanner(bb) {
+         null === bb && null === this.banner || (this.banner = bb, Gb.i.YF(sb, bb))
+       }
+     }
+     const Pb = {
+         blend: "person-walking",
+         clues: "magnifying-glass",
+         bells: "bells",
+         tree: "tree-christmas",
+         coal: "coins",
+         caught: "eyes",
+         coaled: "user-secret",
+         give: "gift"
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L44-L45` → after: `L117-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L117-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/313.js#L117-L136) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/313.js#L44-L45)

```diff
-       getStrideSize() {
-         return this.byteStride / Float32Array.BYTES_PER_ELEMENT
+       JF(bb) {
+         this.clearTimers(), this.FQ = setTimeout((() => {
+           var Lb;
+           this.FQ = null;
+           const {
+             tip: Qb,
+             next: Yb
+           } = function(bb, Lb) {
+             if ("caught" === bb || "coaled" === bb) return {
+               tip: bb,
+               next: Lb
+             };
+             const Qb = Lb % gb.length;
+             return {
+               tip: gb[Qb],
+               next: Qb + 1
+ ... (4 more added lines; see GitHub link above)
```
