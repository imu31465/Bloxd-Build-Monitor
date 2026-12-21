# Changed — Bundle Modifications Report (Part 009 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `9 / 73` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 8. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L386-L427` → after: `L150-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L150-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L150-L172) · [Before (L386-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L386-L427)

```diff
-     function Ck(kk, Rk) {
-       var jk;
-       const rk = null !== (jk = kk.settledGames) && void 0 !== jk ? jk : null;
-       if (null === rk) return null;
-       if (!Rk) return kk.gamesOnly ??= {
-         games: rk,
-         plans: []
-       }, kk.gamesOnly;
-       const Yk = kk.settledPlans;
-       return void 0 === Yk ? null : (kk.withPlans ??= {
-         games: rk,
-         plans: Yk
-       }, kk.withPlans)
-     }
-     const Ek = new class {
-       constructor(kk, Rk) {
- ... (26 more removed lines; see GitHub link above)
+     function qE(EE, mE, XE, uE, OE) {
+       let pE, lE;
+       try {
+         const qE = BE(EE, wE.Q1JQ),
+           CE = GE,
+           IE = RE(mE, wE.Q1JQ),
+           cE = GE,
+           LE = BE(XE, wE.Q1JQ),
+           ME = GE,
+           eE = RE(uE, wE.Q1JQ),
+           AE = GE,
+           PE = function(EE, mE) {
+             const XE = mE(1 * EE.length, 1) >>> 0;
+             return QE().set(EE, XE / 1), GE = EE.length, XE
+           }(OE, wE.Q1JQ),
+           oE = GE,
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L429-L432` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L174) · [Before (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L429-L432)

```diff
-     }((async () => await yk.d.makeSocialApiRequest("/social/membercore-games", await Uk.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, Tk.f)(await (0, ck.g)(Yk.r))));
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L435-L441` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L177-L183) · [Before (L435-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L435-L441)

```diff
-       if (!(0, Qk.memberCorePlansSold)()) return;
-       Ek.load(!0);
-       const {
-         data: kk,
-         failed: Rk
-       } = wk.e.getState();
-       null !== kk || Rk || wk.e.refreshUnlessFetching()
+       let EE, mE;
+       try {
+         const XE = wE.GK7v();
+         return EE = XE[0], mE = XE[1], HE(XE[0], XE[1])
+       } finally {
+         wE.wuAF(EE, mE, 1)
+       }
```

#### 11. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L444-L454` → after: `L186-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L186-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L186-L196) · [Before (L444-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L444-L454)

```diff
-     function Lk(kk, Rk) {
-       const [jk, Yk] = (0, rk.useState)((() => kk ? Ek.peek(Rk) : null));
-       return (0, rk.useEffect)((() => {
-         if (!kk) return;
-         let jk = !1;
-         return Ek.load(Rk).then((kk => {
-           jk || Yk(kk)
-         })), () => {
-           jk = !0
-         }
-       }), [kk, Rk]), kk ? jk : null
+     function IE(EE) {
+       let mE, XE;
+       try {
+         const pE = wE.t8pp(EE);
+         var uE = pE[0],
+           OE = pE[1];
+         if (pE[3]) throw uE = 0, OE = 0, fE(pE[2]);
+         return mE = uE, XE = OE, HE(uE, OE)
+       } finally {
+         wE.wuAF(mE, XE, 1)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L458-L467` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L200) · [Before (L458-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L458-L467)

```diff
-       let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const Rk = (0, Qk.useMemberCorePlansSold)(),
-         jk = Lk(kk && Rk, !0);
-       return (0, rk.useMemo)((() => null === jk ? null : function(kk, Rk) {
-         const [jk] = Rk;
-         return 0 === kk.length || void 0 === jk ? null : {
-           games: kk,
-           smallestPlan: jk.pkg
-         }
-       }(jk.games, jk.plans)), [jk])
+       return wE.Yfbg() >>> 0
```

#### 13. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L471-L502` → after: `L204-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L204-L209) · [Before (L471-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L471-L502)

```diff
-       var kk, Rk;
-       return null !== (kk = null === (Rk = Lk(!0, !1)) || void 0 === Rk ? void 0 : Rk.games) && void 0 !== kk ? kk : null
-     }
-   },
-   9938: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Uk,
-       h: () => Ck,
-       i: () => Ak
-     });
-     var rk = jk(76),
-       Yk = jk(4660),
-       Qk = jk(2015),
-       wk = jk(2205),
-       Tk = jk(1454),
-       ck = jk(1463);
- ... (16 more removed lines; see GitHub link above)
+       let EE, mE;
+       try {
+         const XE = wE.GXTY();
+         return EE = XE[0], mE = XE[1], HE(XE[0], XE[1])
+       } finally {
+         wE.wuAF(EE, mE, 1)
```

#### 14. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L504-L508` → after: `L211-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L211-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L211-L226) · [Before (L504-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L504-L508)

```diff
-       async endLockNow(kk) {
-         const Rk = {
-           delegationId: kk
-         };
-         await this.send("/social/membercores/end-lock-now", Rk), this.refresh()
+     }
+ 
+     function ME(EE, mE) {
+       let XE, uE;
+       try {
+         const lE = BE(EE, wE.Q1JQ),
+           UE = GE,
+           DE = RE(mE, wE.Q1JQ),
+           qE = GE,
+           CE = wE.FGAR(lE, UE, DE, qE);
+         var OE = CE[0],
+           pE = CE[1];
+         if (CE[3]) throw OE = 0, pE = 0, fE(CE[2]);
+         return XE = OE, uE = pE, HE(OE, pE)
+       } finally {
+         wE.wuAF(XE, uE, 1)
```

#### 15. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L510-L514` → after: `L228-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L228-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L228-L239) · [Before (L510-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L510-L514)

```diff
-       async send(kk, Rk) {
-         return await Qk.d.makeSocialApiRequest(kk, await ck.userContextManager.getCurrentUserContext(), Rk, {
-           retries: 0,
-           minTimeout: 3e3
-         })
+     }
+ 
+     function eE(EE) {
+       let mE, XE;
+       try {
+         const pE = wE.gu86(oE(EE));
+         var uE = pE[0],
+           OE = pE[1];
+         if (pE[3]) throw uE = 0, OE = 0, fE(pE[2]);
+         return mE = uE, XE = OE, HE(uE, OE)
+       } finally {
+         wE.wuAF(mE, XE, 1)
```

#### 16. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L520-L527` → after: `L244-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L244-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L244-L303) · [Before (L520-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L520-L527)

```diff
-       const {
-         userContext: kk
-       } = (0, Tk.d)();
-       (0, rk.useEffect)((() => Uk.refetchWhileShown()), []);
-       const Rk = (0, Yk.m)(Uk, !0);
-       return Rk.accountId === kk.whamm ? Rk : {
-         ...Rk,
-         data: null
+       return {
+         __proto__: null,
+         rI4u: {
+           __proto__: null,
+           BOOQ: function(EE, mE) {
+             return oE(Error(HE(EE, mE)))
+           },
+           jOrv: function(EE) {
+             return null === SE(EE)
+           },
+           UofN: function(EE) {
+             return "string" === typeof SE(EE)
+           },
+           DvhI: function(EE, mE) {
+             const XE = SE(mE),
+               uE = "string" === typeof XE ? XE : void 0;
+ ... (44 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L532` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L319-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L319-L323) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L532)

```diff
-       return null !== kk && 0 === kk.ownedCores && Rk.loaded && null === Rk.subscription
+       EE >>>= 0;
+       const XE = bE(),
+         uE = [];
+       for (let OE = EE; OE < EE + 4 * mE; OE += 4) uE.push(fE(XE.getUint32(OE, !0)));
+       return uE
```

#### 18. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L546-L547` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L327) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L546-L547)

```diff
-       var jk;
-       return null !== (jk = kk.find((kk => kk.cores >= Rk))) && void 0 !== jk ? jk : null
+       return EE >>>= 0, QE().subarray(EE / 1, EE / 1 + mE)
```

#### 19. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L550-L557` → after: `L331-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L331-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L331-L349) · [Before (L550-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L550-L557)

```diff
-     function Qk(kk) {
-       return kk.flatMap((kk => {
-         const Rk = (0, rk.n)(kk.productId);
-         return null === Rk ? (console.warn(`Billing: the MemberCores placement sells ${kk.productId}, which is no MemberCore plan`), []) : [{
-           cores: Rk,
-           pkg: kk
-         }]
-       })).sort(((kk, Rk) => kk.cores - Rk.cores))
+     function bE() {
+       return null !== yE && yE.buffer === wE.memory.buffer || (yE = new DataView(wE.memory.buffer)), yE
+     }
+ 
+     function HE(EE, mE) {
+       return function(EE, mE) {
+         WE += mE, WE >= gE && (KE = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), KE.decode(), WE = mE);
+         return KE.decode(QE().subarray(EE, EE + mE))
+       }(EE >>> 0, mE)
+     }
+     let hE = null;
+     let jE = null;
+     let zE = null;
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L565-L568` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L353) · [Before (L565-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L565-L568)

```diff
-       return kk.flatMap((kk => {
-         const Rk = (0, rk.n)(kk);
-         return null === Rk ? (console.warn(`Billing: a MemberCore subscription can change to ${kk}, which is no MemberCore plan`), []) : [Rk]
-       }))
+       return iE[EE]
```

#### 21. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L572` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L360-L361) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L572)

```diff
-       return kk.filter((kk => Rk.includes(kk.cores)))
+       const XE = mE(4 * EE.length, 4) >>> 0;
+       return (null !== jE && 0 !== jE.byteLength || (jE = new Uint32Array(wE.memory.buffer)), jE).set(EE, XE / 4), GE = EE.length, XE
```

#### 22. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L574-L580` → after: `L363-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L363-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L363-L379) · [Before (L574-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L574-L580)

```diff
-   },
-   9961: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Ak,
-       d: () => Uk,
-       f: () => yk,
-       j: () => Tk
+ 
+     function BE(EE, mE) {
+       const XE = mE(4 * EE.length, 4) >>> 0,
+         uE = bE();
+       for (let OE = 0; OE < EE.length; OE++) uE.setUint32(XE + 4 * OE, oE(EE[OE]), !0);
+       return GE = EE.length, XE
+     }
+ 
+     function fE(EE) {
+       const mE = SE(EE);
+       return function(EE) {
+         EE < 1028 || (iE[EE] = sE, sE = EE)
+       }(EE), mE
+     }
+     let KE = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L582-L590` → after: `L381-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L381-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L381-L392) · [Before (L582-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L582-L590)

```diff
-     var rk = jk(4756),
-       Yk = jk(2708),
-       Qk = jk(1163),
-       wk = jk(4742);
-     const Tk = {
-       appStore: "App Store",
-       googlePlay: "Google Play",
-       discord: "Discord"
-     };
+     KE.decode();
+     const gE = 2146435072;
+     let WE = 0;
+     const xE = new TextEncoder;
+     "encodeInto" in xE || (xE.encodeInto = function(EE, mE) {
+       const XE = xE.encode(EE);
+       return mE.set(XE), {
+         read: EE.length,
+         written: XE.length
+       }
+     });
+     let NE, FE, wE, GE = 0;
```

#### 24. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L593` → after: `L395-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L395-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L395-L492) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L593)

```diff
-       return null !== Rk && void 0 !== Rk ? Rk : rk.l[kk]
+       return FE = EE, wE = EE.exports, NE = mE, yE = null, hE = null, jE = null, zE = null, wE.Z2xe(), wE
+     }
+ 
+     function nE(EE) {
+       if (void 0 !== wE) return wE;
+       void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
+         module: EE
+       } = EE) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const mE = AE();
+       EE instanceof WebAssembly.Module || (EE = new WebAssembly.Module(EE));
+       return vE(new WebAssembly.Instance(EE, mE), EE)
+     }
+     async function VE(EE) {
+       if (void 0 !== wE) return wE;
+       void 0 !== EE && (Object.getPrototypeOf(EE) === Object.prototype ? ({
+         module_or_path: EE
+ ... (82 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L597-L598` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L496-L497) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L597-L598)

```diff
-       const jk = Object.values(kk.subscriptions).find((kk => kk.store === Rk && !(0, rk.i)(kk.status)));
-       return void 0 === jk ? null : ck(Rk, jk.managementUrl)
+       if (!Number.isInteger(EE) || EE < 0 || EE > 4294967295) throw new Error(`${mE} ${EE} is not a whole number from 0 to 4294967295`);
+       return EE
```

#### 26. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L602-L609` → after: `L508-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L508-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L508-L512) · [Before (L602-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L602-L609)

```diff
-       let {
-         store: jk,
-         managementUrl: Qk
-       } = kk;
-       if (!(0, rk.h)(jk)) return null;
-       return {
-         store: jk,
-         url: jk === Rk || !(0, Yk.b)(Rk) ? ck(jk, Qk) : null
+       if (lm.has(EE)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return mE()
+       } catch (XE) {
+         throw XE instanceof WebAssembly.RuntimeError && lm.add(EE), XE
```

#### 27. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L612-L627` → after: `L515-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L515-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L515-L545) · [Before (L612-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L612-L627)

```diff
-     async function Ak() {
-       try {
-         return function(kk) {
-           const Rk = new Map;
-           for (const {
-               store: jk,
-               status: Yk,
-               autoRenewStatus: Qk,
-               managementUrl: wk
-             }
-             of Object.values(kk.subscriptions)) !(0, rk.h)(jk) || (0, rk.i)(Yk) || "willNotRenew" === Qk || Rk.has(jk) || Rk.set(jk, ck(jk, wk));
-           return Array.from(Rk, (kk => {
-             let [Rk, jk] = kk;
-             return {
-               store: Rk,
-               managementUrl: jk
+ 
+     function Dm(EE) {
+       let mE = pm.get(EE);
+       if (!mE) {
+         let XE, uE;
+         mE = {
+           WG: (mE, XE) => Um(EE, (() => function(EE, mE, XE) {
+             const uE = EE.WG(mE.map((EE => EE.path)), mE.map((EE => EE.source)), ...um(XE), XE.aliases.map((EE => EE.name)), XE.aliases.map((EE => EE.texture)), XE.aliases.map((EE => EE.kind)));
+             let OE = !1;
+             try {
+               const EE = uE.validationModuleCodes,
+                 mE = Array.from(uE.validationModuleKeys, ((mE, XE) => ({
+                   key: (0, tE.i)(mE),
+                   code: EE[XE]
+                 }))),
+                 XE = {
+ ... (15 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L629-L632` → after: `L547-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L547-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L547-L577) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L629-L632)

```diff
-           }))
-         }(await (0, Qk.g)((0, wk.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
-       } catch (kk) {
-         return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", kk), null
+           }(EE, mE, XE))),
+           mapValidationMessage: (mE, XE) => {
+             const uE = Om.get(mE);
+             if (!uE) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return Em(JSON.parse(Um(EE, (() => uE.pack.mapValidationMessage(uE.index, XE.lineNum, XE.linePos, XE.message, XE.type)))))
+           },
+           xG: mE => Um(EE, (() => function(EE, mE) {
+             const XE = new Int32Array(mE.length),
+               uE = [];
+             return mE.forEach(((EE, mE) => {
+               XE[mE] = EE.variants ? EE.variants.length : -1;
+               for (const XE of EE.variants ?? []) uE.push((0, tE.h)(XE))
+             })), mm(EE.xG(mE.map((EE => EE.file)), Uint32Array.from(mE, (EE => Xm(EE.line, "Diagnostic line"))), mE.map((EE => EE.message)), XE, Uint8Array.from(uE)))
+           }(EE, mE))),
+           wG: mE => Um(EE, (() => EE.wG(...um(mE)))),
+           get SHADER_PACK_HEADER_VERSION() {
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L636` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L609-L612) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L636)

```diff
-   9967: (kk, Rk, jk) => {
+   10107: (EE, mE, XE) => {
+     EE.exports = XE.p + "static/media/bloxd_wasm_shader_pack_bg.a55c90baf4ee547ae254.wasm"
+   },
+   10102: (EE, mE, XE) => {
```

#### 30. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L638` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L614) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L638)

```diff
-       e: () => Qk
+       d: () => lE
```

#### 31. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L640-L651` → after: `L616-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L616-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L616-L644) · [Before (L640-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L640-L651)

```diff
-     var rk = jk(4756),
-       Yk = jk(163);
- 
-     function Qk(kk, Rk, jk) {
-       const Qk = (0, Yk.b)(kk.entitlements, Rk);
-       return void 0 === Qk || null === Qk.expiresAt || (0, rk.g)(Qk) <= jk ? null : Qk.willRenew && null === Qk.billingIssueDetectedAt ? {
-         renews: !0,
-         at: Math.max(Qk.expiresAt, jk)
-       } : {
-         renews: !1,
-         at: (0, rk.g)(Qk)
-       }
+     var uE = XE(3375);
+     const OE = {
+       bloxd_wasm: () => "8ab64c79998e3c98525adb952881b85b2701bfc7f5c347deadb1582a50be12e6",
+       bloxd_wasm_client: () => "d0e1a3f2deeb3e3a92ac65d732d60a44357b361b54f97432c34aebbb13d1e54d",
+       bloxd_wasm_workers: () => "ceb9bf04698174a2db7197ca1e70e01cc1a68e9102e02c9f0cb4182520883e5d",
+       bloxd_wasm_models: () => "aa8ab38b7c41ed6278286976c851973bc1dad638d226ce0974319dc3c300b7a8",
+       bloxd_wasm_webgpu: () => "c401bbddc6d462cc7836c0b54266651d5459a8040bfe3b375302019fd3e05464",
+       bloxd_wasm_webgl: () => "8c7563d3717fa670490405d516eb56be4598f88dfdbb5010e2e76fd7d64148c7",
+       bloxd_wasm_webgl1: () => "fdac81676394e1b2fbda5194c6ad97794481ea284e9aff2b7b923ca2e0376109",
+       bloxd_wasm_replay: () => "a4b908ffd7f1b175046743967b33057d83fc068f2c4a7ad69349ddb7ef11e98f",
+       bloxd_wasm_recorder: () => "ef589f967cfe224f0543b8baf22105b794c9e0c9010606369dc45268639e75bb",
+       bloxd_wasm_anim: () => "eff941fa1e173d5055e6175b186cbac286759246731d719628e38f7503a2439e",
+       bloxd_wasm_textures: () => "220e7859d45dad1ee377644a1525b9aad22de7d4e670d08194b2a9943ddefdfb",
+       bloxd_wasm_shader_pack: () => "1747e0f7ea1510751652815afa1f59d663b9db6d7fa521d1b0e14c9097b8dfee"
+     };
+     var pE = XE(7630);
+ ... (13 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L654` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L647) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L654)

```diff
-   9954: (kk, Rk, jk) => {
+   10112: (EE, mE, XE) => {
```

#### 33. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L656` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L649-L652) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L656)

```diff
-       b: () => Sk
+       c: () => QE,
+       d: () => SE,
+       h: () => hE,
+       i: () => HE
```

#### 34. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L658-L682` → after: `L654-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L654-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L654-L671) · [Before (L658-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L658-L682)

```diff
-     var rk = jk(76),
-       Yk = jk(4759),
-       Qk = jk(4756),
-       wk = jk(163),
-       Tk = jk(2956),
-       ck = jk(1454),
-       yk = jk(2205),
-       Uk = jk(835),
-       Ak = jk(1583),
-       Ck = jk(4230),
-       Ek = jk(2691),
-       Gk = jk(4783),
-       Lk = jk(4795),
-       Dk = jk(9961),
-       bk = jk(9967),
-       Bk = jk(4738),
- ... (9 more removed lines; see GitHub link above)
+     var uE = XE(5755);
+     const OE = 8,
+       pE = 3,
+       lE = 1,
+       UE = 2,
+       DE = 4,
+       qE = 8,
+       CE = 16,
+       IE = 32,
+       cE = 64,
+       LE = 128,
+       ME = 256,
+       eE = 512,
+       AE = 1024,
+       PE = 2048,
+       oE = 16384,
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L684-L687` → after: `L673-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L673-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L673-L677) · [Before (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L684-L687)

```diff
-     function lk() {
-       (0, Tk.e)({
-         titleKey: "payments:logInToManageSubscription"
-       })
+     function yE(EE) {
+       if (!EE) return 0;
+       const mE = TE.indexOf(EE);
+       if (mE <= 0) throw new Error(`"${EE}" is not a shader pack hook function`);
+       return mE
```

#### 36. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L690-L738` → after: `L680-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L680-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L680-L685) · [Before (L690-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L690-L738)

```diff
-     function Sk(kk, Rk) {
-       var jk;
-       const {
-         userContext: Tk
-       } = (0, ck.d)(), Sk = (0, Ek.usePurchasesAllowed)(), qk = Rk && Sk, nk = null !== (jk = null === kk || void 0 === kk ? void 0 : kk.placementId) && void 0 !== jk ? jk : null, [Kk, ak] = (0, rk.useState)(null), [pk, zk] = (0, rk.useState)(!1), [Fk, Hk] = (0, rk.useState)(!1), … [truncated]
-       (0, rk.useEffect)((() => {
-         if (!qk) return;
-         let kk = !1;
-         const Rk = () => {
-           Promise.all([(0, Ik.getBillingClient)().getSubscriptions(), null === nk ? [] : (0, Bk.g)(nk)]).then((Rk => {
-             let [jk, rk] = Rk;
-             kk || (ak({
-               for: Tk,
-               answer: jk,
-               packages: rk
-             }), zk(!1))
- ... (33 more removed lines; see GitHub link above)
+     function bE(EE) {
+       if (0 === EE) return null;
+       const mE = TE[EE];
+       if (void 0 === mE) throw new Error(`${EE} is not a shader pack hook function id`);
+       return mE
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L740-L741` → after: `L687-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L687-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L687-L691) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L740-L741)

```diff
-       function vk() {
-         return !(0, Ek.sessionActsForAccount)(Tk) && (lk(), !0)
+     function HE(EE) {
+       const mE = uE.b.length;
+       return {
+         strict: EE >= mE,
+         program: uE.b[EE % mE]
```

#### 38. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L744-L757` → after: `L695-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L695-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L695-L720) · [Before (L744-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L744-L757)

```diff
-       function fk(kk) {
-         kk instanceof Yk.c && "loginRequired" === kk.code ? lk() : tk(function(kk) {
-           if (!(kk instanceof Yk.c)) return console.error("Billing: changing a subscription failed:", kk), "store:subscriptionChangeFailed";
-           switch (kk.code) {
-             case "storeUnavailable":
-               return console.warn("Billing: the store didn't take a subscription change:", kk), "store:subscriptionStoreUnavailable";
-             case "subscriptionActionUnavailable":
-               return console.warn("Billing: a subscription action billing no longer offers:", kk), "store:subscriptionActionUnavailable";
-             default: {
-               const Rk = (0, Gk.n)(kk);
-               return null === Rk && console.error("Billing: changing a subscription failed:", kk), null !== Rk && void 0 !== Rk ? Rk : "store:subscriptionChangeFailed"
-             }
-           }
-         }(kk))
+     function hE(EE) {
+       return Number(EE.strict) * uE.b.length + uE.b.indexOf(EE.program)
+     }
+ 
+     function jE(EE) {
+       return "" === EE ? [] : EE.split(" ")
+     }
+ 
+     function zE(EE) {
+       if (null === EE) return 0;
+       if (EE === uE.e) return ME;
+       if (EE === uE.d) return eE;
+       throw new Error(`"${EE}" is not what bloxdSky calls`)
+     }
+ 
+     function QE(EE) {
+ ... (10 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L759-L810` → after: `L722-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/186.js#L722-L725) · [Before (L759-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/186.js#L759-L810)

```diff
-       const ik = qk && null !== kk && pk;
-       return {
-         subscription: Nk,
-         loaded: Jk,
-         loading: qk && null !== kk && !Jk && !ik,
-         loadFailed: ik,
-         busy: Fk,
-         errorKey: Zk,
-         change: async function(kk, Rk) {
-           if (null === Nk || Fk || vk()) return !1;
-           if (void 0 !== Rk && !await Rk()) return !1;
-           Hk(!0), tk(null);
-           try {
-             const Rk = await
-             function(kk, Rk) {
-               const jk = (0, Ik.getBillingClient)();
- ... (36 more removed lines; see GitHub link above)
+       if (EE.some((EE => void 0 !== EE.retryModuleCode))) {
+         const XE = Array(OE).fill("");
+         for (const mE of EE) XE[hE(mE.key)] = mE.retryModuleCode ?? "";
+         mE.moduleCodes.push(...XE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L2)

```diff
- export const ids = [187];
+ export const ids = [187, 274];
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L4)

```diff
-   38570: (kk, Rk, jk) => {
+   38517: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L6)

```diff
-       prefetchStoreOffers: () => wk
+       CAPPED_COUNTS_VISIT_CAP: () => pE,
+       reportCappedWasmFailure: () => DE,
+       reportUncappedWasmFailure: () => UE,
+       reportWasmCrash: () => OE,
+       reportWasmFailure: () => lE
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L8-L10` → after: `L12-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L12-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L12-L44) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L8-L10)

```diff
-     var rk = jk(21),
-       Yk = jk(4738),
-       Qk = jk(9987);
+     var uE = XE(2433);
+ 
+     function OE(EE) {
+       (0, uE.reportClientError)("wasm_load", EE.message, EE.code)
+     }
+     const pE = uE.MAX_ERRORS_PER_VISIT - 4;
+ 
+     function lE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, uE.MAX_ERRORS_PER_VISIT, {
+         context: OE
+       })
+     }
+ 
+     function UE(EE, mE, XE, OE) {
+       (0, uE.reportClientError)(EE, mE, XE, !1, 1 / 0, {
+         context: OE
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L13-L31` → after: `L47-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L47-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L47-L82) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L13-L31)

```diff
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "landingPage" === rk.c.get("gameState");
-       (0, Yk.k)(), kk && (0, Qk.d)()
-     }
-   },
-   9987: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Gk,
-       h: () => bk,
-       i: () => Dk
-     });
-     var rk = jk(76),
-       Yk = jk(2725),
-       Qk = jk(2691),
-       wk = jk(9938),
-       Tk = jk(9945),
-       ck = jk(4738),
- ... (3 more removed lines; see GitHub link above)
+       return lE()('(()=>{var EE={d:(mE,XE)=>{for(var uE in XE)EE.o(XE,uE)&&!EE.o(mE,uE)&&Object.defineProperty(mE,uE,{enumerable:!0,get:XE[uE]})},o:(EE,mE)=>Object.prototype.hasOwnProperty.call(EE,mE),r:EE=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(E … [truncated]
+     }
+     var DE = XE(3375),
+       qE = XE(41100),
+       CE = XE(10102);
+     let IE = null;
+ 
+     function cE() {
+       return IE ??= (async () => (0, qE.e)((() => (0, DE.B)(new URL(new URL(new XE.U(XE(41102)).href, globalThis.location?.href).href), (0, CE.d)("bloxd_wasm_textures", "optional")))))().catch((EE => {
+         throw function(EE, mE) {
+           return new Error(`${EE}: ${mE instanceof Error?`${mE.name}: ${mE.message}`:String(mE)}`, {
+             cause: mE
+           })
+         }((0, DE.J)(EE), EE)
+       })), IE
+     }
+ ... (20 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L34-L56` → after: `L85-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L85-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L85-L290) · [Before (L34-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L34-L56)

```diff
-       var jk;
-       const rk = null !== (jk = kk.settledGames) && void 0 !== jk ? jk : null;
-       if (null === rk) return null;
-       if (!Rk) return kk.gamesOnly ??= {
-         games: rk,
-         plans: []
-       }, kk.gamesOnly;
-       const Yk = kk.settledPlans;
-       return void 0 === Yk ? null : (kk.withPlans ??= {
-         games: rk,
-         plans: Yk
-       }, kk.withPlans)
-     }
-     const Ek = new class {
-       constructor(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
- ... (7 more removed lines; see GitHub link above)
+       return async function(EE, mE) {
+         const XE = Object.keys(EE),
+           uE = [],
+           OE = new Map,
+           pE = new Uint32Array(XE.length);
+         for (const [lE, UE] of XE.entries()) {
+           const {
+             url: mE
+           } = EE[UE];
+           OE.has(mE) || (OE.set(mE, uE.length), uE.push(mE)), pE[lE] = OE.get(mE)
+         }
+         return {
+           sources: await mE(uE),
+           names: XE.join("\0"),
+           sourceOfName: pE
+         }
+ ... (190 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L58-L67` → after: `L292-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L292-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L292-L306) · [Before (L58-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L58-L67)

```diff
-         const jk = null !== (Rk = this.fresh()) && void 0 !== Rk ? Rk : this.start();
-         return kk && (jk.plans ??= this.fetchPlans().then((kk => (jk.settledPlans = kk, kk)))), await Promise.all([jk.games, kk ? jk.plans : null]), Ck(jk, kk)
-       }
-       fresh() {
-         return null !== this.current && this.now() < this.current.staleAt ? this.current : null
-       }
-       start() {
-         const kk = {
-           staleAt: this.now() + Ak.c,
-           games: this.fetchGames().then((Rk => {
+         this.worker.terminate(), null === (EE = this.abandonStep) || void 0 === EE || EE.call(this)
+       }
+       request(EE, mE, XE) {
+         return new Promise(((uE, OE) => {
+           if (void 0 !== this.failure) return void OE(this.failure);
+           let pE = AE.n.None,
+             lE = 0,
+             UE = null;
+           const DE = () => {
+             var EE;
+             null === (EE = UE) || void 0 === EE || EE.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
+           };
+           this.abandonStep = () => {
+             DE(), OE(new Error("the texture worker was terminated"))
+           }, this.worker.onmessage = mE => {
```

#### 8. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L69` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L308) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L69)

```diff
-               games: jk
+               data: qE
```

#### 9. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L71-L88` → after: `L310-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L310-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L310-L336) · [Before (L71-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L71-L88)

```diff
-             return kk.settledGames = jk, jk
-           }), (Rk => (console.error("MemberCores: loading the games to spend MemberCores in failed:", Rk), kk.settledGames = null, kk.staleAt = this.now() + 6e4, null)))
-         };
-         return this.current = kk, kk
-       }
-     }((async () => await yk.d.makeSocialApiRequest("/social/membercore-games", await Uk.userContextManager.getCurrentUserContext(), {}, {
-       retries: 1,
-       minTimeout: 3e3
-     })), (async () => (0, Tk.f)(await (0, ck.g)(Yk.r))));
- 
-     function Gk() {
-       if (!(0, Qk.memberCorePlansSold)()) return;
-       Ek.load(!0);
-       const {
-         data: kk,
-         failed: Rk
- ... (2 more removed lines; see GitHub link above)
+             var CE;
+             if ("progress" === qE.type) return pE = qE.stage, lE = qE.wasmBytes, void(null === (CE = UE) || void 0 === CE || CE.restart(pE === AE.n.Generating ? AE.d : AE.g));
+             "sheet" === qE.type && XE ? XE(qE.sheet, qE.pixels) : (DE(), "failed" === qE.type ? OE(qE.moduleLoad ? new AE.m(AE.j.Load, qE.reason) : function(EE, mE) {
+               let {
+                 reason: XE,
+                 stack: uE
+               } = EE;
+               const OE = new Error(jE(XE, mE));
+               void 0 !== uE && (OE.stack = uE);
+               return OE
+             }(qE, lE)) : qE.type !== EE.type ? OE(new Error(`the texture worker answered ${qE.type} to ${EE.type}`)) : uE(qE))
+           }, this.worker.onerror = EE => {
+             DE(), OE(HE(EE))
+           }, this.worker.onmessageerror = () => {
+             DE(), OE(new Error("the texture worker's answer couldn't be read"))
+           };
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L92-L122` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L340-L343) · [Before (L92-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L92-L122)

```diff
-       const [jk, Yk] = (0, rk.useState)((() => kk ? Ek.peek(Rk) : null));
-       return (0, rk.useEffect)((() => {
-         if (!kk) return;
-         let jk = !1;
-         return Ek.load(Rk).then((kk => {
-           jk || Yk(kk)
-         })), () => {
-           jk = !0
-         }
-       }), [kk, Rk]), kk ? jk : null
-     }
- 
-     function Dk() {
-       let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       const Rk = (0, Qk.useMemberCorePlansSold)(),
-         jk = Lk(kk && Rk, !0);
- ... (15 more removed lines; see GitHub link above)
+       return mE > 0 ? `${EE}, its module's memory ${Math.round(mE/2**20)} MiB` : EE
+     }
+   },
+   41090: (EE, mE, XE) => {
```

#### 11. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L125-L126` → after: `L346-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L346-L347) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L125-L126)

```diff
-       h: () => Ck,
-       i: () => Ak
+       f: () => OE,
+       h: () => pE
```

#### 12. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L128-L153` → after: `L349-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L349-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L349-L451) · [Before (L128-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L128-L153)

```diff
-     var rk = jk(76),
-       Yk = jk(4660),
-       Qk = jk(2015),
-       wk = jk(2205),
-       Tk = jk(1454),
-       ck = jk(1463);
-     class yk extends Yk.e {
-       constructor() {
-         super("MemberCore delegations", ((kk, Rk) => Qk.d.makeSocialApiRequest("/social/membercores/mine", kk, {}, {
-           retries: Rk ? 0 : 1,
-           minTimeout: 3e3
-         })))
-       }
-       refetchWhileShown() {
-         return this.watchAccount(), this.refreshOnPush(wk.d, "memberships")
-       }
- ... (10 more removed lines; see GitHub link above)
+     const uE = 1024,
+       OE = 1024 * uE;
+ 
+     function pE(EE) {
+       return (EE / OE).toFixed(1)
+     }
+   },
+   41095: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => UE,
+       g: () => pE,
+       k: () => qE
+     });
+     var uE = XE(8);
+     const OE = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+ ... (87 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L155-L164` → after: `L453-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L453-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L453-L500) · [Before (L155-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L155-L164)

```diff
-         await this.send("/social/membercores/end-lock-now", Rk), this.refresh()
-       }
-       async send(kk, Rk) {
-         return await Qk.d.makeSocialApiRequest(kk, await ck.userContextManager.getCurrentUserContext(), Rk, {
-           retries: 0,
-           minTimeout: 3e3
-         })
-       }
-     }
-     const Uk = new yk;
+         (0, uE.p)(EE, XE, XE)
+       }))
+     }
+ 
+     function UE(EE, mE) {
+       return (0, uE.i)(((XE, OE) => {
+         const pE = () => {
+           let EE;
+           try {
+             EE = mE()
+           } catch (pE) {
+             return void OE(pE)
+           }(0, uE.p)(EE, XE, OE)
+         };
+         (0, uE.p)(EE, pE, pE)
+       }))
+ ... (32 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L167-L176` → after: `L503-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L503-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L503-L525) · [Before (L167-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L167-L176)

```diff
-       const {
-         userContext: kk
-       } = (0, Tk.d)();
-       (0, rk.useEffect)((() => Uk.refetchWhileShown()), []);
-       const Rk = (0, Yk.m)(Uk, !0);
-       return Rk.accountId === kk.whamm ? Rk : {
-         ...Rk,
-         data: null
-       }
-     }
+       return null !== OE
+     }
+   },
+   10102: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(3375);
+     const OE = {
+       bloxd_wasm: () => "8ab64c79998e3c98525adb952881b85b2701bfc7f5c347deadb1582a50be12e6",
+       bloxd_wasm_client: () => "d0e1a3f2deeb3e3a92ac65d732d60a44357b361b54f97432c34aebbb13d1e54d",
+       bloxd_wasm_workers: () => "ceb9bf04698174a2db7197ca1e70e01cc1a68e9102e02c9f0cb4182520883e5d",
+       bloxd_wasm_models: () => "aa8ab38b7c41ed6278286976c851973bc1dad638d226ce0974319dc3c300b7a8",
+       bloxd_wasm_webgpu: () => "c401bbddc6d462cc7836c0b54266651d5459a8040bfe3b375302019fd3e05464",
+       bloxd_wasm_webgl: () => "8c7563d3717fa670490405d516eb56be4598f88dfdbb5010e2e76fd7d64148c7",
+       bloxd_wasm_webgl1: () => "fdac81676394e1b2fbda5194c6ad97794481ea284e9aff2b7b923ca2e0376109",
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L179-L219` → after: `L528-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L528-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/187.js#L528-L538) · [Before (L179-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/187.js#L179-L219)

```diff
-       return null !== kk && 0 === kk.ownedCores && Rk.loaded && null === Rk.subscription
-     }
-   },
-   9945: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Tk,
-       e: () => ck,
-       f: () => Qk,
-       i: () => wk,
-       m: () => Yk
-     });
-     var rk = jk(2725);
- 
-     function Yk(kk, Rk) {
-       var jk;
-       return null !== (jk = kk.find((kk => kk.cores >= Rk))) && void 0 !== jk ? jk : null
- ... (25 more removed lines; see GitHub link above)
+       const XE = Object.prototype.hasOwnProperty.call(OE, EE) ? OE[EE]() : void 0;
+       if (void 0 !== XE) return {
+         sha256: XE,
+         onMismatch: () => {
+           (0, pE.m)(EE, mE)
+         },
+         onReloaded: () => {
+           (0, pE.m)(EE, "reload")
+         }
+       };
+       throw new uE.i(`${EE} has no release digest, so this build refuses it`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L4-L7)

```diff
-   43796: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       FriendsFeedList: () => xk,
-       default: () => tk
+   43639: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => UE,
+       g: () => DE
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L9-L24` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L9-L11) · [Before (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L9-L24)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk),
-       wk = jk(472),
-       Tk = jk(787),
-       ck = jk(4494),
-       yk = jk(2069),
-       Uk = jk(1528),
-       Ak = jk(5110),
-       Ck = jk(1606),
-       Ek = jk(4260),
-       Gk = jk(2978),
-       Lk = jk(2034),
-       Dk = jk(1867),
-       bk = jk(1445),
-       Bk = jk(10007),
+     var uE = XE(41100),
+       OE = XE(43647),
+       pE = XE(5969),
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L26-L336` → after: `L13-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L13-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L13-L19) · [Before (L26-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L26-L336)

```diff
-     var dk = jk(7595),
-       lk = jk(1413);
-     const Sk = 5,
-       qk = 10,
-       nk = (0, ck.b)() ? () => Promise.all([jk.e(275), jk.e(274)]).then((() => jk(56284))) : null;
- 
-     function Kk(kk, Rk) {
-       return "achievements" === kk.ffKind && Rk ? kk.ffKeys.filter((kk => null !== Rk.getFriendsFeedAchievementTitle(kk))) : []
-     }
- 
-     function ak(kk) {
-       let {
-         entry: Rk,
-         achievements: jk,
-         listed: rk
-       } = kk;
- ... (295 more removed lines; see GitHub link above)
+ 
+     function UE() {
+       (0, lE.g)() && (0, uE.l)()
+     }
+ 
+     function DE() {
+       (0, pE.g)() && (0, OE.l)()
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L339` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L22) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L339)

```diff
-   10007: (kk, Rk, jk) => {
+   43664: (EE, mE, XE) => {
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L344-L346` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L390) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L344-L346)

```diff
-       k: () => Ek,
-       o: () => Ck,
-       q: () => ck
+       k: () => DE
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L348-L371` → after: `L392-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L392-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L392-L659) · [Before (L348-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L348-L371)

```diff
-     var rk = jk(10013),
-       Yk = jk(472);
-     const Qk = {
-       published: "hammer",
-       achievements: "trophy",
-       played: "gamepad",
-       streakMilestone: "fire",
-       streakLost: "heart-crack"
-     };
- 
-     function wk(kk, Rk, jk, rk) {
-       switch (Rk.ffKind) {
-         case "published": {
-           const kk = rk.customGamePath({
-             schematicId: Rk.ffSchematicId,
-             urlId: Rk.ffGameUrlId,
- ... (8 more removed lines; see GitHub link above)
+     var uE = XE(3381),
+       OE = XE(3375),
+       pE = XE(43655);
+     const lE = new Map;
+     let UE = null;
+ 
+     function DE(EE) {
+       const mE = EE.url();
+       lE.set(mE.href, {
+         url: mE,
+         replace: !0 === lE.get(mE.href)?.replace
+       })
+     }
+ 
+     function qE(EE) {
+       const mE = EE.url();
+ ... (252 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L374-L391` → after: `L662-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L662-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L662-L699) · [Before (L374-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L374-L391)

```diff
-         }
-         case "achievements": {
-           const kk = Rk.ffKeys.map(rk.achievementTitle).find((kk => null !== kk));
-           if (kk) {
-             const jk = Rk.ffCount - 1;
-             return jk > 0 ? {
-               key: "friendsFeed:achievementAndMore",
-               values: {
-                 achievement: kk,
-                 count: jk
-               },
-               game: null
-             } : {
-               key: "friendsFeed:achievement",
-               values: {
-                 achievement: kk
- ... (2 more removed lines; see GitHub link above)
+         }, {
+           __proto__: null
+         });
+         return EE
+       }(),
+       QE = function() {
+         try {
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== zE && (0, DE.d)(hE, "Response", !0) && (0, DE.d)(jE, "ReadableStream", !0) && (0, DE.d)(zE.enqueue, "enqueue") && (0, DE.d)(zE.close, "close") && (0, DE.d)(zE.e … [truncated]
+         } catch {
+           return !1
+         }
+       }();
+     async function SE(EE, mE, XE, lE, UE, DE, qE) {
+       const CE = new HE(mE),
+         {
+           controller: IE,
+ ... (22 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L394-L403` → after: `L704-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L704-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L704-L764) · [Before (L394-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L394-L403)

```diff
-           return 1 === Rk.ffCount ? {
-             key: "friendsFeed:achievementsOne",
-             values: {},
-             game: null
-           } : {
-             key: "friendsFeed:achievementsMany",
-             values: {
-               count: Rk.ffCount
-             },
-             game: null
+         }(EE),
+         {
+           enqueue: LE,
+           close: ME,
+           error: eE
+         } = zE,
+         AE = EE => {
+           try {
+             bE(eE, IE, [EE])
+           } catch {}
+         };
+       let PE = 0;
+       const oE = (XE, uE) => {
+         if (PE + uE > mE) throw new Error(`${EE} decoded past its module's ${mE} bytes`);
+         bE(OE.Y, new OE.m(CE), [new OE.m(XE), PE]);
+         try {
+ ... (45 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L405-L407` → after: `L766-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L766-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L766-L774) · [Before (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L405-L407)

```diff
-         }
-         case "played": {
-           const jk = Rk.ffPlayed;
+         }(EE, DE);
+         if (!qE) throw new Error(`Fetching ${EE} failed: HTTP ${CE}`);
+         lE();
+         const cE = bE(OE.N, IE, []);
+         yE = cE;
+         const LE = () => {
+           iE(cE)
+         };
+         for ((0, pE.p)(JE.decoded, LE, LE);;) {
```

#### 10. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L409-L412` → after: `L776-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L776-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L776-L858) · [Before (L409-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L409-L412)

```diff
-           var Yk;
-           if ("ffGame" in jk) Qk = null !== (Yk = rk.bloxdGame(jk.ffGame)) && void 0 !== Yk ? Yk : {
-             name: kk("friendsFeed:aGame"),
-             path: null
+           try {
+             mE = await bE(OE.T, cE, [])
+           } catch (RE) {
+             throw new Error(`Downloading ${EE} failed: ${(0,uE.f)(RE)}`)
+           }
+           if (mE.done) break;
+           lE(), JE.push(mE.value)
+         }
+         if (SE = !0, JE.end(), await JE.decoded, UE(), PE !== mE) throw new Error(`${EE} ended before its module did`)
+       } catch (RE) {
+         throw AE(RE), QE(RE), RE
+       }
+       JE.terminate();
+       try {
+         bE(ME, IE, [])
+       } catch {}
+ ... (67 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L414-L434` → after: `L860-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L860-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L860-L876) · [Before (L414-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L414-L434)

```diff
-           else Qk = null === jk.ffGameName || null === jk.ffSchematicId ? {
-             name: kk("friendsFeed:aWorld"),
-             path: null
-           } : {
-             name: jk.ffGameName,
-             path: rk.customGamePath({
-               schematicId: jk.ffSchematicId,
-               urlId: jk.ffGameUrlId,
-               name: jk.ffGameName
-             })
-           };
-           return null === Rk.ffMinutes ? {
-             key: "friendsFeed:played",
-             values: {},
-             game: Qk
-           } : {
- ... (5 more removed lines; see GitHub link above)
+           try {
+             return FE(await wE(EE, UE, {
+               ...OE,
+               reloadOnMismatch: !1
+             }), "warm")
+           } catch (DE) {
+             const UE = await GE(EE, mE, XE, null);
+             if (null === UE) {
+               if (!pE) throw DE;
+               console.warn(`${(0,uE.f)(DE)}: downloading it again past the HTTP cache`);
+               const mE = await wE(EE, XE, {
+                 ...OE,
+                 reload: !0
+               });
+               return XE?.onReloaded?.(), FE(mE, "warm-reloaded")
+             }
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L436-L451` → after: `L878-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L878-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L878-L896) · [Before (L436-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L436-L451)

```diff
-         }
-         case "streakMilestone":
-           return {
-             key: "friendsFeed:streakMilestone", values: {
-               count: Rk.ffDays
-             }, game: null
-           };
-         case "streakLost":
-           return {
-             key: jk ? "friendsFeed:streakLostYou" : "friendsFeed:streakLost", values: {
-               count: Rk.ffDays
-             }, game: null
-           }
-       }
-     }
-     const Tk = "\0";
+         }(EE, DE, mE, XE);
+         CE = await GE(EE, DE, mE, qE)
+       } finally {
+         qE?.stop()
+       }
+       return null !== CE ? ((0, lE.k)(EE), FE(CE, "cold-worker")) : FE(await wE(EE, mE, XE), "cold-wasm")
+     }
+     async function xE(EE) {
+       const mE = EE.url(),
+         XE = void 0 !== gE(EE.name);
+       XE && (0, UE.b)(mE) || await (0, OE.F)((XE ? NE(EE) : null) ?? mE, {
+         priority: "low",
+         keep: !1
+       })
+     }
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L454-L541` → after: `L899-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L899-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L899-L915) · [Before (L454-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L454-L541)

```diff
-       return kk(Rk.key, {
-         ...Rk.values,
-         player: `${Tk}player${Tk}`,
-         game: `${Tk}game${Tk}`,
-         more: `${Tk}more${Tk}`
-       }).split(Tk).map(((kk, Rk) => Rk % 2 === 1 ? {
-         ffSlot: kk
-       } : {
-         ffText: kk
-       })).filter((kk => !("ffText" in kk) || "" !== kk.ffText))
-     }
- 
-     function yk(kk) {
-       const Rk = new Date(kk);
-       return Rk.setHours(0, 0, 0, 0), Rk.getTime()
-     }
- ... (72 more removed lines; see GitHub link above)
+       return {
+         __proto__: null,
+         module: EE,
+         path: mE
+       }
+     }
+ 
+     function wE(EE, mE, XE) {
+       return void 0 === gE(EE.name) ? (0, OE.B)(EE.url(), mE, XE) : (0, OE.B)(EE.url(), mE, {
+         ...XE,
+         hideThen: !0,
+         onDownloaded: () => {
+           (0, UE.g)(EE.url()), XE.onDownloaded?.()
+         }
+       })
+     }
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L543-L549` → after: `L917-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L917-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/188.js#L917-L922) · [Before (L543-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/188.js#L543-L549)

```diff
-       if (jk >= Yk) return kk("friendsFeed:today");
-       const Qk = new Date(Yk);
-       return Qk.setDate(Qk.getDate() - 1), jk >= Qk.getTime() ? kk("friendsFeed:yesterday") : new Date(jk).toLocaleDateString(Rk, {
-         weekday: "short",
-         month: "short",
-         day: "numeric"
-       })
+       if (null === lE) return null;
+       try {
+         return await (0, OE.ab)(lE, ((EE, uE, OE) => SE(lE, mE, EE, uE, OE, XE, pE)))
+       } catch (UE) {
+         return console.warn(`${(0,uE.f)(UE)}: loading ${EE.url().href} instead`), null
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L2)

```diff
- export const ids = [189, 190];
+ export const ids = [189];
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L4)

```diff
-   10040: (kk, Rk, jk) => {
+   38522: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L6)

```diff
-       e: () => Yk
+       b: () => lE,
+       c: () => pE
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L8` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L9-L10) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L8)

```diff
-     var rk = jk(1413);
+     var uE = XE(981),
+       OE = XE(38527);
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L10-L24` → after: `L12-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L12-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L12-L19) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L10-L24)

```diff
-     function Yk(kk) {
-       let {
-         href: Rk,
-         children: jk
-       } = kk;
-       return (0, rk.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Rk,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [jk, " ", (0, rk.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+     function pE() {
+       var EE;
+       return null !== (EE = (0, uE.z)()) && void 0 !== EE ? EE : "unknown"
+     }
+ 
+     function lE(EE, mE, XE, uE, pE) {
+       const lE = null === mE ? "untimed" : `${Math.round(mE)} ms`;
+       return `frames stalled, ${XE}, gpu ${(0,OE.d)(pE)}, blocking ${lE}, drawn ${Math.round(EE)} ms apart, timers ${uE.timers}, timer gap ${Math.round(uE.longestGapMs)} ms`
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L27` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L22) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L27)

```diff
-   10037: (kk, Rk, jk) => {
+   12858: (EE, mE, XE) => {
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L29-L31` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L24) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L29-L31)

```diff
-       WorldCodeAiChatGptNotice: () => Ek,
-       WorldCodeAiDeepSeekNotice: () => Ck,
-       WorldCodeAiMistralNotice: () => Ak,
+       b: () => pE,
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L33` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L26) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L33)

```diff
-       g: () => Uk,
+       h: () => lE,
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L36` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L29-L30) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L36)

```diff
-       o: () => Tk
+       o: () => LE,
+       p: () => cE
```

#### 10. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L38-L45` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L32-L33) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L38-L45)

```diff
-     var rk = jk(1528),
-       Yk = jk(10040),
-       Qk = jk(1413);
-     const wk = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Tk = "https://openai.com/policies/terms-of-use/",
-       ck = "https://openai.com/policies/privacy-policy/",
-       yk = "https://openai.com/enterprise-privacy/",
-       Uk = "https://legal.mistral.ai/terms/privacy-policy";
+     var uE = XE(939),
+       OE = XE(7094);
```

#### 11. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L47-L59` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L35-L36) · [Before (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L47-L59)

```diff
-     function Ak() {
-       const {
-         t: kk
-       } = (0, rk.D)();
-       return (0, Qk.jsxs)(Qk.Fragment, {
-         children: [kk("aiHelperSafetyCheck:notice"), " ", (0, Qk.jsx)(Yk.e, {
-           href: yk,
-           children: kk("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Qk.jsx)(Yk.e, {
-           href: Uk,
-           children: kk("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+     function pE(EE) {
+       return lE(EE) === uE.e.gameOrPluginOnPlayerAuthRejected.code
```

#### 12. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L62-L71` → after: `L39-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L39-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L39-L45) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L62-L71)

```diff
-     function Ck() {
-       const {
-         t: kk
-       } = (0, rk.D)();
-       return (0, Qk.jsxs)(Qk.Fragment, {
-         children: [kk("superBotXd:deepSeekNotice"), " ", (0, Qk.jsx)(Yk.e, {
-           href: wk,
-           children: kk("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function lE(EE) {
+       return "object" === typeof EE && null !== EE ? EE.code : void 0
+     }
+     const UE = new Set([uE.e.failedConnectionArgs.code, uE.e.failedConnectionArgs2.code, uE.e.failedConnectionArgs4.code, uE.e.failedConnectionArgs5.code]);
+ 
+     function DE(EE) {
+       return "refused" === (null === EE || void 0 === EE ? void 0 : EE.at) && UE.has(EE.code)
```

#### 13. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L75-L86` → after: `L50-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L50-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L50-L65) · [Before (L75-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L75-L86)

```diff
-       const {
-         t: kk
-       } = (0, rk.D)();
-       return (0, Qk.jsxs)(Qk.Fragment, {
-         children: [kk("aiHelperChatGpt:notice"), " ", (0, Qk.jsx)(Yk.e, {
-           href: Tk,
-           children: kk("aiHelperChatGpt:terms")
-         }), " ", (0, Qk.jsx)(Yk.e, {
-           href: ck,
-           children: kk("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+       return qE++, 1 === qE ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     }
+ 
+     function IE(EE) {
+       var mE;
+       return null !== (mE = Object.keys(OE.c).find((mE => OE.c[mE] === EE))) && void 0 !== mE ? mE : null
+     }
+ 
+     function cE(EE) {
+       return "notWhitelisted" === EE ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const LE = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
```

#### 14. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L89-L91` → after: `L68-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L68-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L68-L164) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L89-L91)

```diff
-   10028: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => xk
+   38527: (EE, mE, XE) => {
+     function uE(EE) {
+       return String(EE).replace(/\d/g, (EE => String.fromCharCode(97 + Number(EE))))
+     }
+     XE.d(mE, {
+       d: () => uE
+     })
+   },
+   41424: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => pE,
+       c: () => lE
+     });
+     var uE = XE(41411);
+     const OE = ["boot", "core_ready", "joined"];
+     class pE {
+ ... (81 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L93-L105` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L166-L167) · [Before (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L93-L105)

```diff
-     const rk = 36;
-     var Yk = jk(76),
-       Qk = jk(1528),
-       wk = jk(835),
-       Tk = jk(938),
-       ck = jk(1970),
-       yk = jk(1787),
-       Uk = jk(21),
-       Ak = jk(2324),
-       Ck = jk(5639),
-       Ek = jk(5648),
-       Gk = jk(6103),
-       Lk = jk(1413);
+     var uE = XE(939),
+       OE = XE(3431);
```

#### 16. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L108-L223` → after: `L170-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L170-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L170-L174) · [Before (L108-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L108-L223)

```diff
-       let {
-         allowsPersonalizedAds: Rk
-       } = kk;
-       return (0, Lk.jsxs)(Lk.Fragment, {
-         children: [(0, Lk.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, Lk.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, Lk.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, Lk.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, Lk.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, Lk.jsxs)("table", {
-           children: [(0, Lk.jsxs)("tr", {
- ... (100 more removed lines; see GitHub link above)
+       const mE = EE.endsWith(uE.k);
+       return {
+         text: (mE ? EE.slice(0, -uE.k.length) : EE) || null,
+         dropsCache: mE
+       }
```

#### 17. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L227-L585` → after: `L185-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L185-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L185-L222) · [Before (L227-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L227-L585)

```diff
-       let {
-         allowsPersonalizedAds: Rk
-       } = kk;
-       return (0, Lk.jsxs)(Lk.Fragment, {
-         children: [(0, Lk.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, Lk.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, Lk.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, Lk.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, Lk.jsxs)("table", {
-           children: [(0, Lk.jsxs)("tr", {
-             children: [(0, Lk.jsx)("td", {
-               children: (0, Lk.jsx)("p", {
- ... (343 more removed lines; see GitHub link above)
+       var mE;
+       let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const pE = null !== (mE = Object.keys(uE.e).find((mE => uE.e[mE].code === EE))) && void 0 !== mE ? mE : null;
+       if (null === pE) return {
+         code: EE,
+         name: pE,
+         reason: null !== XE && void 0 !== XE ? XE : `${lE}\nCode: ${EE}`,
+         canReconnect: !1,
+         automaticallyReconnect: !1,
+         requiresRefresh: !1
+       };
+       const {
+         text: UE,
+         canReconnect: qE = !1
+       } = uE.e[pE], CE = EE === uE.e.outdatedVersion.code || EE === uE.e.loadRecaptchaError.code;
+       return {
+ ... (22 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L590-L1091` → after: `L226-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L226-L232) · [Before (L590-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L590-L1091)

```diff
-       let {
-         allowsPersonalizedAds: Rk
-       } = kk;
-       const jk = Rk ? ", personalized with your consent" : "";
-       return (0, Lk.jsxs)(Lk.Fragment, {
-         children: [(0, Lk.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, Lk.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, Lk.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, Lk.jsxs)("table", {
-           children: [(0, Lk.jsxs)("tr", {
-             children: [(0, Lk.jsx)("td", {
-               children: (0, Lk.jsx)("p", {
-                 children: "Service Provider"
- ... (486 more removed lines; see GitHub link above)
+       return EE instanceof RangeError && /call stack/i.test(EE.message) || EE instanceof Error && "InternalError" === EE.name && /recursion/i.test(EE.message)
+     }
+     const pE = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function lE(EE) {
+       var mE;
+       return EE instanceof WebAssembly.RuntimeError || EE instanceof uE || OE(EE) && pE.test(null !== (mE = EE.stack) && void 0 !== mE ? mE : "")
```

#### 19. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1532` → after: `L236-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L236-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L236-L249) · [Before (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L1532)

```diff
-       return kk.replace(/^the /, "").localeCompare(Rk.replace(/^the /, ""))
+       if (lE(EE)) throw EE;
+       console.error(mE, EE)
+     }
+ 
+     function DE(EE, mE, XE, OE, pE) {
+       if (mE % OE !== 0 || mE + XE > EE.byteLength) throw new uE(`${pE}: ${XE} bytes at ${mE}, ${OE}-aligned, outside ${EE.byteLength} bytes of memory`)
+     }
+ 
+     function qE(EE, mE, XE, uE, OE) {
+       return 0 === XE ? null : (DE(mE, XE, uE * EE.BYTES_PER_ELEMENT, EE.BYTES_PER_ELEMENT, OE), new EE(mE, XE, uE))
+     }
+ 
+     function CE(EE, mE, XE, uE, OE) {
+       return 0 === mE ? null : (DE(EE, mE, XE, uE, OE), new DataView(EE, mE, XE))
```

#### 20. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1534-L1535` → after: `L251-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L251-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L251-L274) · [Before (L1534-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L1534-L1535)

```diff
-     const qk = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
+   },
+   41495: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => uE
+     });
+     const uE = {
+       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
+       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
+       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
+       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
+       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
+       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
+       destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
+       destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
+       destroy_stage_8: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUUlEQVQYlV2PwQ3AMAwCoepazvDJXr1+apWEl40BYQHWh6pCAcACDLiq6DlFtySNMZ4kt6RcOiW5LdI2eZxzXmpBurPLVqjda60/Ob84uwB+AVXlTrnZ3+XVAAAAAElFTkSuQmCC",
+       destroy_stage_9: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUElEQVQYlW2OyQ3AMAgEhyhtQfF2X9m8IKvIvBDMHkgKSQGQmcJGUtBAZsr3hm6Aqnr4zUBOt4vfJh8gIuTPtdZFK1ztXUbtcXvvz/nU3F1eyBpW2eqlL9QAAAAASUVORK5CYII="
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1539-L1584` → after: `L284-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L284-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L284-L292) · [Before (L1539-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L1539-L1584)

```diff
-       const {
-         countries: kk,
-         subdivisions: Rk
-       } = function(kk) {
-         const Rk = [],
-           jk = [];
-         for (const [rk, Yk] of Object.entries(dk))
-           if ("bySubdivision" === Yk.status) {
-             const Rk = Object.entries(lk).filter((Rk => {
-               let [jk, Yk] = Rk;
-               return jk.startsWith(`${rk}-`) && kk(Yk)
-             })).map((kk => {
-               let [, Rk] = kk;
-               return Rk.name
-             }));
-             Rk.length > 0 && jk.push({
- ... (30 more removed lines; see GitHub link above)
+       let EE = () => {};
+       return {
+         promise: new Promise((mE => {
+           EE = () => {
+             mE(null)
+           }
+         })),
+         resolve: EE
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1588-L1621` → after: `L296-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L296-L304) · [Before (L1588-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L1588-L1621)

```diff
-       return (0, Lk.jsxs)(Lk.Fragment, {
-         children: [(0, Lk.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, Lk.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, Lk.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, Lk.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, Lk.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, Lk.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, Lk.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
- ... (18 more removed lines; see GitHub link above)
+       if (null === lE) {
+         const EE = pE();
+         lE = EE, EE.then((mE => {
+           lE === EE && (UE = mE)
+         }), (() => {
+           lE === EE && (lE = null)
+         }))
+       }
+       return lE
```

#### 23. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1625-L1633` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L308) · [Before (L1625-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L1625-L1633)

```diff
-       return (0, Lk.jsxs)(Lk.Fragment, {
-         children: [(0, Lk.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, Lk.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, Lk.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+       CE().catch((() => {}))
```

#### 24. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1639-L1718` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L312) · [Before (L1639-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L1639-L1718)

```diff
-       return (0, Lk.jsxs)(Lk.Fragment, {
-         children: [(0, Lk.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, Lk.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, Lk.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, Lk.jsxs)("ul", {
-           children: [(0, Lk.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, Lk.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, Lk.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, Lk.jsx)("li", {
-             children: "Limit Data Collection: Request that we limit the collection or use of your data."
- ... (64 more removed lines; see GitHub link above)
+       DE.resolve()
```

#### 25. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1721` → after: `L315-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L315-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L315-L520) · [Before (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L1721)

```diff
-     function Hk(kk) {
+     function LE(EE, mE, XE, uE) {
+       if (null === EE) return {
+         errorKind: mE,
+         fingerprint: OE,
+         dedupe: `${mE}|${uE}`
+       };
+       const {
+         fingerprint: pE
+       } = EE.clientErrorKey(mE, XE, uE);
+       return {
+         errorKind: mE,
+         fingerprint: pE,
+         dedupe: pE
+       }
+     }
+ 
+ ... (190 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1723` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L522-L524) · [Before (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L1723)

```diff
-         section: Rk
+         backend: OE,
+         adPreload: pE,
+         coreRecycles: lE
```

#### 27. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1725-L1761` → after: `L526-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L526-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L526-L546) · [Before (L1725-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L1725-L1761)

```diff
-       return (0, Lk.jsxs)(Lk.Fragment, {
-         children: [(0, Lk.jsxs)("h3", {
-           children: [Rk, " The AI Helper in the Code Editor"]
-         }), (0, Lk.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, Lk.jsxs)("ul", {
-           children: [(0, Lk.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: Bk.k,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, Lk.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
-           }), (0, Lk.jsxs)("li", {
-             children: ["ChatGPT: on our website, when Bot.xd or Super Bot.xd can\u2019t answer you (it is busy or isn\u2019t working, you have no usage left or you can\u2019t use it yet), or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab tha … [truncated]
-               href: Bk.o,
- ... (21 more removed lines; see GitHub link above)
+       const {
+         kind: UE,
+         code: qE,
+         site: CE,
+         fatal: IE,
+         details: LE
+       } = EE;
+       if (!IE)
+         if (null === uE || (0, cE.e)(uE.errorKind) || em.has(uE.dedupe)) {
+           if (Mm >= Lm) return;
+           Mm++
+         } else em.add(uE.dedupe);
+       const ME = {
+         ...LE,
+         kind: UE,
+         code: qE,
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1765-L1853` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L551-L552) · [Before (L1765-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L1765-L1853)

```diff
-       let {
-         section: Rk
-       } = kk;
-       return (0, Lk.jsxs)(Lk.Fragment, {
-         children: [(0, Lk.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, Lk.jsxs)("table", {
-           children: [(0, Lk.jsxs)("tr", {
-             children: [(0, Lk.jsx)("td", {
-               children: (0, Lk.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, Lk.jsx)("td", {
-               children: (0, Lk.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       const mE = om;
+       return om = EE, mE
```

#### 29. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L1856-L2025` → after: `L556-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L556-L558) · [Before (L1856-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L1856-L2025)

```diff
-     function tk() {
-       const {
-         t: kk
-       } = (0, Qk.D)(), Rk = !(0, Tk.shouldUseUkPrivacyPolicy)(), jk = Ek.e ? "2.7" : "2.5";
-       return (0, Lk.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Lk.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: kk("homePage:privacyPolicy")
-         }), (0, Lk.jsx)("p", {
-           children: (0, Lk.jsxs)("em", {
-             children: ["Last updated: ", Ck.k.toLocaleDateString()]
-           })
-         }), (0, Lk.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, Lk.jsx)("h2", {
- ... (154 more removed lines; see GitHub link above)
+     function ym(EE) {
+       const mE = Tm;
+       return Tm = EE, mE
```

#### 30. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L2028-L2045` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L564-L565) · [Before (L2028-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L2028-L2045)

```diff
-     function Xk() {
-       const {
-         adMobPrivacyOptionsRequired: kk
-       } = (0, Uk.p)(["adMobPrivacyOptionsRequired"]);
-       if (!kk) return null;
-       return (0, Lk.jsx)(ck.d, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await Ak.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (kk) {
-               console.error("Failed to open AdMob privacy options:", kk)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function jm(EE) {
+       bm = EE
```

#### 31. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L2048-L2065` → after: `L568-L4294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L568-L4294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/189.js#L568-L4294) · [Before (L2048-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/189.js#L2048-L2065)

```diff
-     function xk() {
-       return (0, Yk.useEffect)((() => {
-         const kk = window.location.hash.slice(1);
-         var Rk;
-         "" !== kk && (null === (Rk = document.getElementById(kk)) || void 0 === Rk || Rk.scrollIntoView())
-       }), []), (0, Lk.jsxs)(Lk.Fragment, {
-         children: [(0, wk.isDiscordClient)() && (0, Lk.jsx)(Lk.Fragment, {
-           children: (0, Lk.jsx)(ck.d, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, yk.q)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, Lk.jsx)(Xk, {}), (0, Lk.jsx)(Gk.d, {
-           className: "PrivacyPolicyLinks"
- ... (2 more removed lines; see GitHub link above)
+     function zm(EE) {
+       Hm = EE
+     }
+ 
+     function Qm(EE) {
+       hm = EE
+     }
+     const Sm = {
+         crash: "wasm_load",
+         unsupported: "wasm_load",
+         model: "wasm_load",
+         join: "matchmake_failed",
+         pageJoin: null,
+         coreError: null,
+         meshHeap: null,
+         recovered: null,
+ ... (3711 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/190.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/190.js#L4)

```diff
-   10037: (kk, Rk, jk) => {
+   10112: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L6-L8` → after: `L6-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L6-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/190.js#L6-L132) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/190.js#L6-L8)

```diff
-       WorldCodeAiChatGptNotice: () => Ek,
-       WorldCodeAiDeepSeekNotice: () => Ck,
-       WorldCodeAiMistralNotice: () => Ak,
+       c: () => QE,
+       d: () => SE,
+       h: () => hE,
+       i: () => HE
+     });
+     var uE = XE(5755);
+     const OE = 8,
+       pE = 3,
+       lE = 1,
+       UE = 2,
+       DE = 4,
+       qE = 8,
+       CE = 16,
+       IE = 32,
+       cE = 64,
+       LE = 128,
+ ... (111 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L11-L13` → after: `L135-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L135-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/190.js#L135-L143) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/190.js#L11-L13)

```diff
-       k: () => yk,
-       m: () => ck,
-       o: () => Tk
+       i: () => LE,
+       l: () => TE,
+       p: () => CE,
+       q: () => IE,
+       t: () => pE,
+       u: () => qE,
+       v: () => UE,
+       y: () => DE,
+       z: () => lE
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L15-L22` → after: `L145-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L145-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/190.js#L145-L198) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/190.js#L15-L22)

```diff
-     var rk = jk(1528),
-       Yk = jk(10040),
-       Qk = jk(1413);
-     const wk = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       Tk = "https://openai.com/policies/terms-of-use/",
-       ck = "https://openai.com/policies/privacy-policy/",
-       yk = "https://openai.com/enterprise-privacy/",
-       Uk = "https://legal.mistral.ai/terms/privacy-policy";
+     const uE = 3,
+       OE = 0,
+       pE = 1,
+       lE = 2,
+       UE = {
+         uniform: 3,
+         dc: 4,
+         special: 5,
+         volume: 6,
+         sampler: 7,
+         entities: 8,
+         entityGrids: 9
+       },
+       DE = 10,
+       qE = {
+         uniform: 11,
+ ... (38 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L25-L36` → after: `L201-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L201-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/190.js#L201-L210) · [Before (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/190.js#L25-L36)

```diff
-       const {
-         t: kk
-       } = (0, rk.D)();
-       return (0, Qk.jsxs)(Qk.Fragment, {
-         children: [kk("aiHelperSafetyCheck:notice"), " ", (0, Qk.jsx)(Yk.e, {
-           href: yk,
-           children: kk("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Qk.jsx)(Yk.e, {
-           href: Uk,
-           children: kk("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+       const EE = ME.map((EE => {
+           let {
+             name: mE,
+             type: XE
+           } = EE;
+           return `    ${mE}: ${XE},\n`
+         })).join(""),
+         mE = `@group(${uE})`,
+         XE = CE;
+       return `struct ${cE} {\n${EE}}\n${mE} @binding(${OE}) var<uniform> ${LE}: ${cE};\n${mE} @binding(${XE.texture}) var bloxdNoiseTexture: texture_2d<f32>;\n${mE} @binding(${XE.sampler}) var bloxdNoiseSampler: sampler;\n`
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L40-L64` → after: `L214-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L214-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/190.js#L214-L283) · [Before (L40-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/190.js#L40-L64)

```diff
-       const {
-         t: kk
-       } = (0, rk.D)();
-       return (0, Qk.jsxs)(Qk.Fragment, {
-         children: [kk("superBotXd:deepSeekNotice"), " ", (0, Qk.jsx)(Yk.e, {
-           href: wk,
-           children: kk("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
-     }
- 
-     function Ek() {
-       const {
-         t: kk
-       } = (0, rk.D)();
-       return (0, Qk.jsxs)(Qk.Fragment, {
- ... (9 more removed lines; see GitHub link above)
+       const EE = new Uint8Array(IE * IE * 4);
+       for (let mE = 0; mE < EE.length; mE++) {
+         let XE = mE ^ mE >>> 16;
+         XE = Math.imul(XE, 2146121005), XE ^= XE >>> 15, XE = Math.imul(XE, 2221713035), EE[mE] = (XE ^ XE >>> 16) >>> 24
+       }
+       return EE
+     }
+ 
+     function oE(EE, mE) {
+       const XE = new DataView(EE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, eE),
+         [uE, OE, pE, lE, UE, DE] = ME;
+       XE.setFloat32(uE.offset, mE.seconds, !0), XE.setUint32(OE.offset, mE.lit ? 1 : 0, !0);
+       for (let qE = 0; qE < 3; qE++) XE.setInt32(pE.offset + 4 * qE, mE.renderOffset[qE], !0), XE.setFloat32(lE.offset + 4 * qE, mE.sunDirection[qE], !0), XE.setFloat32(UE.offset + 4 * qE, mE.eyePosition[qE], !0), XE.setFloat32(DE.offset + 4 * qE, mE.shadowDirection[qE], !0)
+     }
+ 
+     function JE(EE) {
+ ... (54 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/191.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/191.js#L2)

```diff
- export const ids = [190, 191, 728];
+ export const ids = [191];
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/191.js#L4-L64) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/191.js#L4)

```diff
-   10040: (kk, Rk, jk) => {
+   38471: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       compilePagePack: () => CE,
+       prefetchCompiler: () => DE,
+       reconcileHint: () => qE
+     });
+     var uE = XE(10098),
+       OE = XE(10127),
+       pE = XE(5810),
+       lE = XE(10115),
+       UE = XE(10120);
+ 
+     function DE() {
+       (0, uE.loadPageShaderPackCompiler)()
+     }
+     async function qE() {
+ ... (45 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L6` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/191.js#L66-L68) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/191.js#L6)

```diff
-       e: () => Yk
+       e: () => CE,
+       i: () => LE,
+       m: () => IE
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L8` → after: `L70-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L70-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/191.js#L70-L76) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/191.js#L8)

```diff
-     var rk = jk(1413);
+     var uE = XE(5741),
+       OE = XE(10120),
+       pE = XE(10127),
+       lE = XE(5810),
+       UE = XE(803);
+     const DE = 100,
+       qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L11-L59` → after: `L79-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L79-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/191.js#L79-L90) · [Before (L11-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/191.js#L11-L59)

```diff
-       let {
-         href: Rk,
-         children: jk
-       } = kk;
-       return (0, rk.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Rk,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [jk, " ", (0, rk.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
-     }
-   },
- ... (33 more removed lines; see GitHub link above)
+       var mE;
+       const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
+         uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
+       return uE ? {
+         forWarnings: uE,
+         errors: XE,
+         warnings: []
+       } : {
+         forWarnings: uE,
+         errors: EE.errors,
+         warnings: XE
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L62-L71` → after: `L93-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L93-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/191.js#L93-L158) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/191.js#L62-L71)

```diff
-     function Ck() {
-       const {
-         t: kk
-       } = (0, rk.D)();
-       return (0, Qk.jsxs)(Qk.Fragment, {
-         children: [kk("superBotXd:deepSeekNotice"), " ", (0, Qk.jsx)(Yk.e, {
-           href: wk,
-           children: kk("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function IE(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, UE.w)();
+       return cE(EE, EE.WG(mE, (0, lE.shaderPackTextures)()), XE, uE)
+     }
+     async function cE(EE, mE, XE, OE) {
+       if (mE.errors.length > 0) return ME(EE, mE.errors, mE);
+       const pE = await
+       function(EE) {
+         return (0, UE.e)(EE, "validate the shader pack")
+       }(OE);
+       if (!pE) return null;
+       if (void 0 !== XE && (0, uE.t)(XE)) return ME(EE, [], mE);
+       const lE = await async function(EE) {
+         try {
+           return await EE.requestDevice()
+         } catch (mE) {
+ ... (50 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L74-L86` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/191.js#L161-L169) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/191.js#L74-L86)

```diff
-     function Ek() {
-       const {
-         t: kk
-       } = (0, rk.D)();
-       return (0, Qk.jsxs)(Qk.Fragment, {
-         children: [kk("aiHelperChatGpt:notice"), " ", (0, Qk.jsx)(Yk.e, {
-           href: Tk,
-           children: kk("aiHelperChatGpt:terms")
-         }), " ", (0, Qk.jsx)(Yk.e, {
-           href: ck,
-           children: kk("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function ME(EE, mE, XE) {
+       return {
+         headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
+         ok: 0 === mE.length,
+         errors: mE.slice(0, DE),
+         moreErrors: Math.max(0, mE.length - DE),
+         offInStrict: XE.offInStrict,
+         warnings: XE.warnings
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/192.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/192.js#L4-L6)

```diff
-   10049: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => Qk
+   43482: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => LE,
+       installListedShaderPack: () => cE
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L8-L9` → after: `L9-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L9-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/192.js#L9-L99) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/192.js#L8-L9)

```diff
-     var rk = jk(1528),
-       Yk = jk(1413);
+     var uE = XE(7934),
+       OE = XE(5769),
+       pE = XE(1547),
+       lE = XE(10098),
+       UE = XE(5766),
+       DE = XE(5758),
+       qE = XE(5801),
+       CE = XE(10127),
+       IE = XE(10115);
+     async function cE(EE) {
+       const mE = await (0, lE.loadPageShaderPackCompiler)();
+       if (null === mE) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const XE = await LE(EE, mE);
+ ... (75 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L11-L244` → after: `L101-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L101-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/192.js#L101-L192) · [Before (L11-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/192.js#L11-L244)

```diff
-     function Qk() {
-       const {
-         t: kk
-       } = (0, rk.D)();
-       return (0, Yk.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Yk.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: kk("homePage:termsOfService")
-         }), (0, Yk.jsx)("p", {
-           children: (0, Yk.jsx)("em", {
-             children: "Last updated: December 14, 2026"
-           })
-         }), (0, Yk.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, Yk.jsx)("h3", {
- ... (218 more removed lines; see GitHub link above)
+     function CE(EE) {
+       var mE;
+       const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
+         uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
+       return uE ? {
+         forWarnings: uE,
+         errors: XE,
+         warnings: []
+       } : {
+         forWarnings: uE,
+         errors: EE.errors,
+         warnings: XE
+       }
+     }
+ 
+     function IE(EE, mE, XE) {
+ ... (76 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   10057: (kk, Rk, jk) => {
+   10127: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L6` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/193.js#L6-L22) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/193.js#L6)

```diff
-       default: () => Ck
+       forgetOwnShaderPack: () => yE,
+       forgetShaderPackActiveHint: () => fE,
+       isOtherApiVersion: () => iE,
+       isShaderPackActive: () => QE,
+       loadOwnShaderPack: () => TE,
+       pageShaderPackValidationVersion: () => sE,
+       reconcileStoredShaderPackHint: () => BE,
+       removeShaderPack: () => jE,
+       removeShaderPackIf: () => zE,
+       replaceShaderPack: () => bE,
+       restoreOwnShaderPack: () => JE,
+       saveShaderPack: () => PE,
+       shaderPackNeedsCheck: () => RE,
+       storedPackOutcome: () => SE,
+       storedShaderPackFiles: () => ME,
+       switchShaderPack: () => oE,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L8-L16` → after: `L24-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L24-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/193.js#L24-L83) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/193.js#L8-L16)

```diff
-     var rk = jk(1982),
-       Yk = jk(76),
-       Qk = jk(132),
-       wk = jk(2044),
-       Tk = jk(454),
-       ck = jk(460),
-       yk = jk(2471);
-     const Uk = new URL(Tk.l[ck.c.PRODUCTION]).origin;
-     var Ak = jk(1413);
+     var uE = XE(5769),
+       OE = XE(5766),
+       pE = XE(51),
+       lE = XE(5741),
+       UE = XE(1120),
+       DE = XE(5782),
+       qE = XE(5777),
+       CE = XE(5810);
+     const IE = "shaderPackOwn";
+     let cE = null;
+ 
+     function LE(EE, mE, XE) {
+       return {
+         manifest: EE.manifest,
+         files: (0, uE.w)(EE.files),
+         validation: mE,
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L19-L41` → after: `L86-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L86-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/193.js#L86-L177) · [Before (L19-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/193.js#L19-L41)

```diff
-       const kk = (0, wk.E)();
-       return (0, Yk.useEffect)((() => {
-         const Rk = Qk.currentUrl.getSearchParam("code");
-         Qk.currentUrl.removeSearchParam("code"), null === Rk && (console.error("No authorization code found in the URL"), window.close());
-         const jk = {
-           type: `oauth_authentication_${kk.providerName}`,
-           code: Rk
-         };
-         for (const kk of (Yk = window.location.origin) === Uk ? [Yk, `https://${yk.d}`] : [Yk]) {
-           var rk;
-           null === (rk = window.opener) || void 0 === rk || rk.postMessage(jk, kk)
-         }
-         var Yk;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
- ... (7 more removed lines; see GitHub link above)
+       return AE((async () => {
+         await pE.e.removeItem(IE)
+       }))
+     }
+ 
+     function bE(EE, mE, XE) {
+       return AE((async () => JSON.stringify(await (0, qE.e)()) === JSON.stringify(EE) && (null === mE ? (await hE(), !0) : HE(mE, XE))))
+     }
+     async function HE(EE, mE) {
+       const XE = await pE.e.setItem(qE.d, EE);
+       return XE && KE(EE, mE), XE
+     }
+     async function hE() {
+       await pE.e.removeItem(qE.d), (0, UE.j)(null)
+     }
+ 
+ ... (76 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L6` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L4-L38) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L4-L6)

```diff
-   10059: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       default: () => vk
+   12764: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => UE
+     });
+     var uE = XE(25),
+       OE = XE(1530),
+       pE = XE(10156),
+       lE = XE(1412);
+ 
+     function UE(EE) {
+       let {
+         note: mE
+       } = EE;
+       const {
+         t: XE
+       } = (0, OE.F)(), {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L8-L10` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L40-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L40-L44) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L8-L10)

```diff
-     var rk = jk(76),
-       Yk = jk(2044),
-       Qk = jk(1383),
+     var uE = XE(1530),
+       OE = XE(86),
+       pE = XE(2605),
+       lE = XE(2614),
+       UE = XE(1392),
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L13-L34` → after: `L370-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L370-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L370-L672) · [Before (L13-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L13-L34)

```diff
-       ck = jk(7891),
-       yk = jk(1867),
-       Uk = jk(2034),
-       Ak = jk(7029),
-       Ck = jk(1970),
-       Ek = jk(6591),
-       Gk = jk(5237),
-       Lk = jk(7035),
-       Dk = jk(2307),
-       bk = jk(7022),
-       Bk = jk(1454),
-       Ik = jk(1386),
-       dk = jk(2015),
-       lk = jk(1543),
-       Sk = jk(117),
-       qk = jk(1528),
- ... (6 more removed lines; see GitHub link above)
+       qm = XE(2001),
+       Cm = XE(12797),
+       Im = XE(4292);
+     const cm = EE => ({
+       [WE.g]: EE
+     });
+ 
+     function Lm(EE) {
+       let {
+         id: mE,
+         slot: XE,
+         icon: uE,
+         label: pE,
+         hidden: lE,
+         className: UE,
+         face: qE
+ ... (287 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L38-L41` → after: `L676-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L676-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L676-L684) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L38-L41)

```diff
-         pack: Rk,
-         view: jk,
-         favourite: rk,
-         notice: Yk
+         presence: mE,
+         portraitPhone: XE,
+         hidden: OE,
+         actionButtons: pE,
+         joystickFixed: lE,
+         keysAbove: UE,
+         auraBar: CE,
+         moved: IE,
+         newHud: LE = !1
```

#### 5. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L44-L48` → after: `L687-L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L687-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L687-L2761) · [Before (L44-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L44-L48)

```diff
-         width: Qk,
-         height: Tk
-       } = ck.y.thumb, {
-         live: Ak
-       } = Rk;
+         t: ME
+       } = (0, uE.F)(), {
+         faces: eE,
+         items: AE
+       } = mE, PE = EE => ({
+         HudPreviewGhost: (0, WE.O)(EE, LE).some((EE => OE.has(EE)))
+       }), oE = (0, yE.jsxs)("div", {
+         className: "InGameHeader",
+         children: [(0, yE.jsx)("div", {
+           className: "InGameHeaderLogo",
+           children: "bloxd.io"
+         }), (0, yE.jsx)("div", {
+           className: "InGameHeaderSpacer"
+         }), (0, yE.jsx)("div", {
+           className: "InGameHeaderGameName",
+           children: ME("hudLayout:previewGameName")
+ ... (2059 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L50-L102` → after: `L2763-L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2763-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L2763-L2775) · [Before (L50-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L50-L102)

```diff
-         className: "ShaderPackCard",
-         children: (0, Fk.jsx)(zk.b, {
-           level: 3,
-           size: "medium",
-           interactive: !0,
-           surface: "raised",
-           className: "ShaderPackCardTile",
-           children: (0, Fk.jsxs)("div", {
-             className: "ShaderPackCardClip",
-             children: [(0, Fk.jsxs)(Uk.LinkPreserveSearch, {
-               to: (0, ak.$)(Rk.packId),
-               className: "ShaderPackCardLink",
-               children: [Ak && (0, Fk.jsx)("img", {
-                 className: "ShaderPackCardImage",
-                 src: (0, ck.C)(lk.clientSideServerUrls.s3Url, Ak, jk, "thumb"),
-                 width: Qk,
- ... (37 more removed lines; see GitHub link above)
+         className: "ControlsContainer QuickChatPhrasesSection",
+         children: (0, yE.jsxs)(qu, {
+           title: EE("quickChat:settingsTitle"),
+           defaultOpen: !1,
+           children: [uu.g.map(((EE, XE) => (0, yE.jsx)(lu, {
+             phraseKey: EE,
+             number: XE + 1,
+             custom: mE[EE]
+           }, EE))), XE > 1 && (0, yE.jsx)(CE.P, {
+             className: "QuickChatPhrasesResetAll",
+             onClick: Xu.d,
+             children: EE("quickChat:resetAll")
+           })]
```

#### 7. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L110-L115` → after: `L2782-L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2782-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L2782-L2784) · [Before (L110-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L110-L115)

```diff
-         results: Rk,
-         loading: jk,
-         failed: rk,
-         onRetry: Yk,
-         view: Qk,
-         previewView: Tk
+         phraseKey: mE,
+         number: XE,
+         custom: pE
```

#### 8. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L119` → after: `L2788-L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2788-L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L2788-L2841) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L119)

```diff
-       } = (0, qk.D)(), yk = (0, Zk.n)(), Uk = Date.now(), Ak = null === Rk ? 0 : "owned" === Rk.kind ? Rk.packs.length : Rk.page.results.length;
+       } = (0, uE.F)(), UE = lE(mE), DE = null !== pE && void 0 !== pE ? pE : UE, IE = (0, OE.useRef)(null);
+       return (0, OE.useEffect)((() => {
+         const EE = IE.current;
+         return () => {
+           var XE;
+           EE && (null !== (XE = (0, Xu.b)()[mE]) && void 0 !== XE ? XE : UE) === DE && (0, Xu.i)(mE, EE.value, UE)
+         }
+       }), [mE, UE, DE]), (0, yE.jsxs)(qE.e, {
+         level: 3,
+         surface: "panel",
+         className: "ControlRow QuickChatPhraseRow",
+         "data-replay-mask-input": !0,
+         children: [(0, yE.jsx)(Ou.e, {
+           domRef: IE,
+           className: "QuickChatPhraseInput",
+           defaultValue: DE,
+ ... (38 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L121-L131` → after: `L2843-L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2843-L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L2843-L2854) · [Before (L121-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L121-L131)

```diff
-         className: wk()("ShaderPackBrowseResults", {
-           Loading: jk && null !== Rk
-         }),
-         children: [jk && null === Rk && (0, Fk.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, Fk.jsx)(nk.c, {})
-         }), rk && (0, Fk.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [ck("shaderPackListing:loadFailed"), (0, Fk.jsx)(Ck.d, {
-             onClick: Yk,
-             children: ck("general:tryAgain")
+         className: "SettingsMenuRightInner",
+         children: [JE && (0, yE.jsxs)("div", {
+           className: "SettingBox SettingBoxWithButton",
+           children: [(0, yE.jsx)("div", {
+             children: EE("controller:settingsControlsNote")
+           }), (0, yE.jsx)(CE.V, {
+             onClick: () => {
+               IE.e.set({
+                 openSettingsCategory: "controller"
+               })
+             },
+             children: EE("controller:settingsOpenController")
```

#### 10. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L133-L139` → after: `L2856-L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2856-L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L2856-L2892) · [Before (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L133-L139)

```diff
-         }), "listing" === (null === Rk || void 0 === Rk ? void 0 : Rk.kind) && Ak > 0 && (0, Fk.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: Rk.page.results.map((kk => (0, Fk.jsx)(Hk, {
-             pack: {
-               packId: kk.packId,
-               name: kk.name,
-               live: kk
+         }), (0, cE.isTouchscreen)() && !(0, cE.isMobile)() && (0, yE.jsx)(ME.d, {
+           label: EE("settingsMenu:useTouchControls"),
+           checked: TE,
+           onClick: EE => {
+             (0, Uu.c)(EE), bE(EE)
+           }
+         }), mE && (0, yE.jsx)(mu, {}), "mouseOnly" !== (0, LE.d)() && (0, yE.jsx)(ME.j, {
+           name: EE("settingsMenu:touchscreenSensitivity"),
+           min: 1,
+           max: 900,
+           step: 1,
+           initValue: XE.touchscreenSensitivity,
+           onChange: EE => {
+             IE.e.setClientEscMenuOptions({
+               touchscreenSensitivity: EE
+             })
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L141-L146` → after: `L2894-L2910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2894-L2910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L2894-L2910) · [Before (L141-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L141-L146)

```diff
-             view: Tk,
-             favourite: {
-               isFavourite: yk.isFavourite(kk.packId),
-               onToggle: () => {
-                 yk.toggle(kk.packId)
-               }
+             circleInfoText: EE("settingsMenu:ezBridgingInfo")
+           }), AE && (0, yE.jsx)(ME.d, {
+             label: EE("settingsMenu:ezTowering"),
+             checked: XE.ezTowering,
+             onClick: EE => {
+               IE.e.setClientEscMenuOptions({
+                 ezTowering: EE
+               })
+             },
+             circleInfoText: EE("settingsMenu:ezToweringInfo")
+           }), (0, yE.jsx)(ME.d, {
+             label: EE("settingsMenu:disableBunnyHopping"),
+             checked: XE.disableBunnyHopping,
+             onClick: EE => {
+               IE.e.setClientEscMenuOptions({
+                 disableBunnyHopping: EE
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L148-L161` → after: `L2912-L2951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2912-L2951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L2912-L2951) · [Before (L148-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L148-L161)

```diff
-           }, kk.packId)))
-         }), "owned" === (null === Rk || void 0 === Rk ? void 0 : Rk.kind) && Ak > 0 && (0, Fk.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: Rk.packs.map((kk => {
-             var Rk;
-             return (0, Fk.jsx)(Hk, {
-               pack: kk,
-               view: Tk,
-               notice: kk.owner ? (0, ak._)(kk.owner, !(null === (Rk = kk.live) || void 0 === Rk || !Rk.renderId), Uk, ck)[0] : void 0
-             }, kk.packId)
-           }))
-         }), null !== Rk && 0 === Ak && (0, Fk.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: ck(Xk(Qk))
+           }), (0, yE.jsx)(ME.d, {
+             label: EE("settingsMenu:crouchToggle"),
+             checked: XE.crouchIsToggle,
+             onClick: EE => {
+               IE.e.setClientEscMenuOptions({
+                 crouchIsToggle: EE
+               })
+             },
+             circleInfoText: EE("settingsMenu:crouchToggleInfo")
+           }), (0, yE.jsx)(ME.d, {
+             label: EE("settingsMenu:hideUiToggle"),
+             checked: XE.hideUiIsToggle,
+             onClick: EE => {
+               IE.e.setClientEscMenuOptions({
+                 hideUiIsToggle: EE
+               })
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L167` → after: `L2957-L2984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2957-L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L2957-L2984) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L167)

```diff
-       return "mine" === kk.section ? "shaderPackListing:noOwnPacks" : (0, ak.C)(kk) ? "general:noResults" : "favourites" === kk.section ? "shaderPackListing:noFavourites" : "general:noResults"
+       let {
+         title: mE,
+         defaultOpen: XE,
+         children: uE
+       } = EE;
+       const [pE, lE] = (0, OE.useState)(XE);
+       return (0, yE.jsxs)("div", {
+         className: DE()("ControlsSection", {
+           Collapsed: !pE
+         }),
+         children: [(0, yE.jsxs)("div", {
+           className: "ControlsSectionHeader",
+           "data-pad-focusable": !0,
+           onClick: () => {
+             lE(!pE)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L176-L177` → after: `L2987-L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2987-L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L2987-L2993) · [Before (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L176-L177)

```diff
-     function vk() {
-       var kk, Rk, jk, Qk;
+     function Cu(EE) {
+       let {
+         noaAction: mE,
+         forceUpdate: XE,
+         clashesWith: UE,
+         showPadGlyph: IE
+       } = EE;
```

#### 15. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L180-L185` → after: `L2996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L2996) · [Before (L180-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L180-L185)

```diff
-       } = (0, qk.D)(), Kk = (0, Uk.useNavigatePreserveSearch)(), pk = (0, Yk.v)(), {
-         userContext: zk,
-         isUserContextUpdating: Hk
-       } = (0, Bk.d)(), [Xk, vk] = (0, Zk.k)(), [fk, ik] = (0, Zk.i)(), Vk = (0, rk.useRef)(!1), [sk, uk] = (0, Ak.n)(), Pk = (0, ak.H)(sk), [mk, hk] = (0, rk.useState)(null !== (kk = Pk.searchQuery) && void 0 !== kk ? kk : ""), gk = (0, rk.useRef)(null), {
-         searchQuery: ek
-       } = Pk;
+       } = (0, uE.F)(), LE = (0, PE.b)(mE), [ME, eE] = (0, OE.useState)(!1), [oE, JE] = (0, OE.useState)("controls:clickToEnterNewBinding"), [TE, bE] = (0, OE.useState)(null), [HE, hE] = (0, OE.useState)(null), jE = (0, OE.useRef)(null);
```

#### 16. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L187` → after: `L2998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R2998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L2998) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L187)

```diff
-         hk(null !== ek && void 0 !== ek ? ek : ""), gk.current && (gk.current.value = null !== ek && void 0 !== ek ? ek : "")
+         ME && jE.current && jE.current.focus()
```

#### 17. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L189-L204` → after: `L3000-L3010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3000-L3010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3000-L3010) · [Before (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L189-L204)

```diff
-       const [Wk, Ok] = (0, rk.useState)(null), [Mk, kR] = (0, rk.useState)(!1), [RR, jR] = (0, rk.useState)(!1), [rR, YR] = (0, rk.useState)(0), QR = (0, rk.useRef)(0), wR = JSON.stringify(Pk), TR = (0, ak.t)();
- 
-       function cR() {
-         null !== TR ? (Kk(TR), Ik.g.openPage(Tk.r.SETTINGS, {
-           openSettingsCategory: "ZC"
-         })) : Kk("/")
-       }
- 
-       function yR(kk) {
-         uk((Rk => {
-           (0, ak.jb)(Rk, {
-             ...Pk,
-             pageNumber: 1,
-             ...kk
-           })
-         }))
+       const zE = pE.v[mE].filter((EE => lE.h[EE]));
+       let QE = null;
+       const SE = [],
+         iE = UE.flatMap((EE => {
+           var mE, XE;
+           return null !== (mE = null === (XE = pE.f.find((mE => mE.id === EE))) || void 0 === XE ? void 0 : XE.actions) && void 0 !== mE ? mE : []
+         }));
+       for (const uE of iE) {
+         if (uE === mE) continue;
+         const EE = pE.v[uE];
+         for (const mE of EE) zE.includes(mE) && SE.push(cE(pE.y[uE].translationKey, pE.y[uE].params))
```

#### 18. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L206-L266` → after: `L3012-L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3012-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3012-L3024) · [Before (L206-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L206-L266)

```diff
- 
-       function UR() {
-         const kk = mk.trim() || null;
-         yR({
-           searchQuery: kk,
-           ...null !== kk && !Vk.current && (0, ak.x)(Pk) && {
-             withFeatures: [],
-             withoutFeatures: []
-           }
-         })
-       }(0, bk.e)(cR), (0, Zk.e)(), (0, rk.useEffect)((() => {
-         if (Hk) return;
-         const kk = ++QR.current,
-           Rk = JSON.parse(wR);
-         kR(!0), jR(!1), async function(kk) {
-           if ("mine" === kk.section) return {
- ... (45 more removed lines; see GitHub link above)
+       SE.length > 0 && (QE = cE("controls:sharedBindingsWarning") + " ", QE += SE.join(", "));
+       const sE = () => {
+           eE(!1), bE(null), JE("controls:clickToEnterNewBinding"), hE(null)
+         },
+         RE = () => "BindingInput_" + mE;
+       return (0, yE.jsxs)(qE.e, {
+         level: 3,
+         surface: "panel",
+         className: DE()("ControlRow", {
+           WarningBorder: null !== QE
+         }),
+         children: [(0, yE.jsxs)("div", {
+           className: "ControlRowInner",
```

#### 19. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L268-L342` → after: `L3026-L3029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3026-L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3026-L3029) · [Before (L268-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L268-L342)

```diff
-             className: "ShaderPackBrowseHeaderRow",
-             children: [(0, Fk.jsx)("h1", {
-               className: "VisuallyHidden",
-               children: nk("shaderPackListing:title")
-             }), (0, Fk.jsxs)("div", {
-               className: "ShaderPackBrowseTabs",
-               children: [(0, Fk.jsx)("div", {
-                 className: wk()("ShaderPackBrowseSort", {
-                   Active: "explore" === Pk.section
-                 }),
-                 onMouseDownCapture: DR,
-                 onTouchEndCapture: DR,
-                 children: (0, Fk.jsx)(Gk.c, {
-                   options: ck.E.map((kk => ({
-                     value: kk,
-                     label: nk(ak.cb[kk])
- ... (59 more removed lines; see GitHub link above)
+             className: "ControlName",
+             children: [cE(pE.y[mE].translationKey, pE.y[mE].params), IE && LE && (0, yE.jsx)(AE.e, {
+               glyph: LE,
+               className: "ControlPadGlyph"
```

#### 20. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L344-L354` → after: `L3031-L3049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3031-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3031-L3049) · [Before (L344-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L344-L354)

```diff
-           }), !GR && fk && (0, Fk.jsxs)("div", {
-             className: "ShaderPackBrowseFeatures",
-             children: [ak.E.map((kk => {
-               const Rk = (0, ak.m)(Pk, kk),
-                 jk = nk(ak.R[kk]);
-               return (0, Fk.jsx)(Ck._, {
-                 className: wk()("ShaderPackBrowseFeature", {
-                   Without: "without" === Rk
-                 }),
-                 active: "with" === Rk,
-                 pressed: null !== Rk,
+           }), (0, yE.jsxs)("div", {
+             className: "ControlBindingsContainer",
+             children: [(0, yE.jsxs)("div", {
+               className: "ControlBindingsList",
+               children: [zE.map((EE => (0, yE.jsxs)("div", {
+                 className: "ControlBinding",
+                 children: [(0, yE.jsx)("div", {
+                   children: (0, pE.l)(EE)
+                 }), (0, yE.jsx)("div", {
+                   className: "ControlBindingRemoveIcon",
+                   "data-pad-focusable": !0,
+                   onClick: () => {
+                     const uE = (0, pE.z)(mE, EE);
+                     uE.isError() ? hE(uE.asError().message) : hE(null), XE()
+                   },
+                   children: "\xd7"
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L356` → after: `L3051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3051) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L356)

```diff
-                   Vk.current = !0, yR((0, ak.fb)(Pk, kk))
+                   eE(!0), hE(null)
```

#### 22. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L358-L369` → after: `L3053-L3055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3053-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3053-L3055) · [Before (L358-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L358-L369)

```diff
-                 children: (0, Fk.jsxs)("span", {
-                   className: "ShaderPackBrowseFeatureLabel",
-                   children: [(0, Fk.jsxs)("span", {
-                     className: "ShaderPackBrowseFeatureReserve",
-                     children: [(0, Fk.jsx)(yk.e, {
-                       name: "check"
-                     }), " ", jk]
-                   }), (0, Fk.jsxs)("span", {
-                     children: [null !== Rk && (0, Fk.jsx)(yk.e, {
-                       name: "with" === Rk ? "check" : "xmark"
-                     }), " ", jk]
-                   })]
+                 children: (0, yE.jsx)("div", {
+                   className: "ControlBindingAddIcon",
+                   children: "+"
```

#### 23. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L371-L384` → after: `L3057-L3083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3057-L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3057-L3083) · [Before (L371-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L371-L384)

```diff
-               }, kk)
-             })), LR && (0, Fk.jsx)(Ck._, {
-               className: wk()("ShaderPackBrowseFeature", {
-                 Without: "without" === Pk.banned
-               }),
-               active: "with" === Pk.banned,
-               pressed: null !== Pk.banned,
-               onClick: () => {
-                 const kk = "without" === Pk.banned && !Vk.current && (0, ak.x)(Pk);
-                 yR({
-                   banned: (0, ak.F)(Pk.banned),
-                   ...kk && {
-                     withFeatures: [],
-                     withoutFeatures: []
+               })]
+             }), ME && (0, yE.jsxs)("div", {
+               className: "ControlBindingAddInput",
+               children: [(0, yE.jsxs)("div", {
+                 className: "InputContainer",
+                 children: [(0, yE.jsx)("div", {
+                   className: "InputOverlay",
+                   children: TE ? (0, pE.l)(TE) : (0, yE.jsx)("div", {
+                     className: "InputOverlayPlaceholder",
+                     children: cE(oE)
+                   })
+                 }), (0, yE.jsx)("input", {
+                   ref: jE,
+                   id: RE(),
+                   "data-pad-no-osk": !0,
+                   defaultValue: "",
+ ... (11 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L400` → after: `L3086-L3105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3086-L3105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3086-L3105) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L400)

```diff
-               })
+               }), (0, yE.jsx)(CE.f, {
+                 onPointerDown: EE => {
+                   EE.preventDefault()
+                 },
+                 onClick: () => {
+                   (0, pE.b)(mE, TE), XE(), sE()
+                 },
+                 className: "ControlBindingAddButton",
+                 disabled: null === TE,
+                 children: cE("general:add")
+               }), (0, yE.jsx)("div", {
+                 className: "ControlBindingAddCancel",
+                 onClick: () => {
+                   sE()
+                 },
+                 children: "\xd7"
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L403-L433` → after: `L3108-L3110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3108-L3110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3108-L3110) · [Before (L403-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L403-L433)

```diff
-         }), (!GR || null !== AR) && (0, Fk.jsx)("div", {
-           className: "ShaderPackBrowseScenes",
-           children: (0, Fk.jsx)(xk.c, {
-             selected: Xk,
-             onSelect: vk,
-             imageUrl: kk => null === AR ? null : (0, ck.t)(lk.clientSideServerUrls.s3Url, AR, kk, "thumb")
-           })
-         }), (0, Fk.jsx)(tk, {
-           results: Wk,
-           loading: Mk,
-           failed: RR,
-           onRetry: () => {
-             YR((kk => kk + 1))
-           },
-           view: Pk,
-           previewView: Xk
- ... (15 more removed lines; see GitHub link above)
+         }), QE && (0, yE.jsx)("div", {
+           className: "ControlRowWarning",
+           children: QE
```

#### 26. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L438` → after: `L3115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3115) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L438)

```diff
-   10064: (kk, Rk, jk) => {
+   12777: (EE, mE, XE) => {
```

#### 27. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L440` → after: `L3117-L3157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3117-L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3117-L3157) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L440)

```diff
-       d: () => Tk
+       c: () => lE
+     });
+     var uE = XE(86),
+       OE = XE(1897),
+       pE = XE(1412);
+     const lE = (0, uE.forwardRef)((function(EE, mE) {
+       let {
+         icon: XE,
+         title: uE,
+         sub: lE,
+         expanded: UE,
+         onClick: DE
+       } = EE;
+       return (0, pE.jsxs)("button", {
+         ref: mE,
+         type: "button",
+ ... (25 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L442` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3159) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L442)

```diff
-     var rk = jk(1383),
+     var uE = XE(1392),
```

#### 29. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L444-L445` → after: `L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3161) · [Before (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L444-L445)

```diff
-       Qk = jk(1528),
-       wk = jk(1413);
+       pE = XE(1412);
```

#### 30. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L449-L450` → after: `L3165-L3169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3165-L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3165-L3169) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L449-L450)

```diff
-         item: Rk,
-         className: jk
+         label: mE,
+         value: XE,
+         swatches: uE,
+         customLabel: lE,
+         onChange: UE
```

#### 31. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L452-L460` → after: `L3171-L3215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3171-L3215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3171-L3215) · [Before (L452-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L452-L460)

```diff
-       const {
-         t: rk
-       } = (0, Qk.D)();
-       return null === Rk.renderId || Rk.previewsOutdated ? (0, wk.jsx)("div", {
-         className: Yk()("ShaderPackPreviewsNotice", jk),
-         children: (0, wk.jsx)("span", {
-           children: rk(null === Rk.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       const DE = !uE.some((EE => EE.colour === XE));
+       return (0, pE.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, pE.jsx)("div", {
+           className: "SliderText",
+           children: mE
+         }), (0, pE.jsxs)("div", {
+           className: "SettingsSwatches",
+           role: "radiogroup",
+           "aria-label": mE,
+           children: [uE.map((EE => (0, pE.jsx)("button", {
+             type: "button",
+             role: "radio",
+             "aria-checked": EE.colour === XE,
+             "aria-label": EE.label,
+             "data-pad-focusable": !0,
+ ... (29 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L463` → after: `L3218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3218) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L463)

```diff
-   10078: (kk, Rk, jk) => {
+   10156: (EE, mE, XE) => {
```

#### 33. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L465` → after: `L3220-L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3220-L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3220-L3223) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L465)

```diff
-       c: () => yk
+       d: () => PE,
+       f: () => HE,
+       j: () => oE,
+       m: () => bE
```

#### 34. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L467` → after: `L3225-L3230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3225-L3230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3225-L3230) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L467)

```diff
-     var rk = jk(1383),
+     var uE = XE(86),
+       OE = XE(10162),
+       pE = XE(6828),
+       lE = XE(1865),
+       UE = XE(5044),
+       DE = XE(1392),
```

#### 35. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L469-L472` → after: `L3232-L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3232-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3232-L3238) · [Before (L469-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L469-L472)

```diff
-       Qk = jk(7891),
-       wk = jk(1528),
-       Tk = jk(7887),
-       ck = jk(1413);
+       CE = XE(25),
+       IE = XE(2200),
+       cE = XE(1850),
+       LE = XE(2391),
+       ME = XE(10151),
+       eE = XE(10185),
+       AE = XE(1412);
```

#### 36. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L476-L478` → after: `L3242-L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3242-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3242-L3248) · [Before (L476-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L476-L478)

```diff
-         selected: Rk,
-         onSelect: jk,
-         imageUrl: rk
+         label: mE,
+         onClick: XE,
+         checked: uE,
+         circleInfoText: OE,
+         className: UE,
+         disabled: DE,
+         note: CE
```

#### 37. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L480-L503` → after: `L3250-L3277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3250-L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3250-L3277) · [Before (L480-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L480-L503)

```diff
-       const {
-         t: yk
-       } = (0, wk.D)();
-       return (0, ck.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: Qk.L.map((kk => {
-           const Qk = rk(kk);
-           return (0, ck.jsxs)("button", {
-             type: "button",
-             "aria-pressed": kk === Rk,
-             className: Yk()("ShaderPackViewOption", {
-               Selected: kk === Rk
-             }),
-             onClick: () => {
-               jk(kk)
-             },
- ... (8 more removed lines; see GitHub link above)
+       return (0, AE.jsxs)("div", {
+         "aria-disabled": DE || void 0,
+         "data-pad-focusable": !0,
+         className: qE()("SettingBox CheckboxContainer", {
+           [UE]: UE,
+           SettingBoxDisabled: DE
+         }),
+         onClick: () => {
+           DE || XE(!uE)
+         },
+         children: [(0, AE.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, AE.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, AE.jsx)(pE.c, {
+               className: "SettingsCheckbox",
+ ... (12 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L505-L506` → after: `L3279-L3358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R3279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L3279-L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/194.js#L3279-L3358) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/194.js#L505-L506)

```diff
-           }, kk)
-         }))
+           })]
+         }), CE && (0, AE.jsx)("div", {
+           className: "SettingNote",
+           children: CE
+         })]
+       })
+     }
+ 
+     function oE(EE) {
+       let {
+         name: mE,
+         onChange: XE,
+         min: OE,
+         max: pE,
+         step: UE,
+         initValue: DE,
+ ... (64 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L2)

```diff
- export const ids = [195];
+ export const ids = [195, 287];
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L4)

```diff
-   10170: (kk, Rk, jk) => {
+   41531: (EE, mE, XE) => {
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L6)

```diff
-       d: () => bk,
+       b: () => AE,
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L8-L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L8-L9)

```diff
-       g: () => Bk,
-       k: () => Sk
+       i: () => eE
```

#### 5. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L11-L16` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L10) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L11-L16)

```diff
-     var rk = jk(76),
-       Yk = jk(10174),
-       Qk = jk(6816),
-       wk = jk(1842),
-       Tk = jk(5055),
-       ck = jk(1383),
+     var uE = XE(1392),
```

#### 6. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L18-L24` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L12-L18) · [Before (L18-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L18-L24)

```diff
-       Uk = jk(21),
-       Ak = jk(2194),
-       Ck = jk(1828),
-       Ek = jk(2375),
-       Gk = jk(10164),
-       Lk = jk(10195),
-       Dk = jk(1413);
+       pE = XE(4435),
+       lE = XE(41542),
+       UE = XE(41570),
+       DE = XE(1530),
+       qE = XE(41536),
+       CE = XE(41565),
+       IE = XE(1412);
```

#### 7. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L28-L34` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L22-L23) · [Before (L28-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L28-L34)

```diff
-         label: Rk,
-         onClick: jk,
-         checked: rk,
-         circleInfoText: Yk,
-         className: Tk,
-         disabled: ck,
-         note: Uk
+         achievementKey: mE,
+         unlockedAt: XE
```

#### 8. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L36-L69` → after: `L25-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L25-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L25-L38) · [Before (L36-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L36-L69)

```diff
-       return (0, Dk.jsxs)("div", {
-         "aria-disabled": ck || void 0,
-         "data-pad-focusable": !0,
-         className: yk()("SettingBox CheckboxContainer", {
-           [Tk]: Tk,
-           SettingBoxDisabled: ck
-         }),
-         onClick: () => {
-           ck || jk(!rk)
-         },
-         children: [(0, Dk.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, Dk.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, Dk.jsx)(Qk.c, {
-               className: "SettingsCheckbox",
- ... (18 more removed lines; see GitHub link above)
+       const {
+         t: uE,
+         selectedLanguage: OE
+       } = (0, DE.F)(), UE = (0, pE.f)(mE), cE = lE.h.getDefinition(mE);
+       if (!UE || !cE) return null;
+       const LE = null === XE ? cE.title : `${cE.title}\n${uE("achievements:unlockedOn",{date:(0,CE.c)(OE.code,XE)})}`;
+       return (0, IE.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: LE,
+         children: (0, IE.jsx)(qE.d, {
+           scope: UE.scope,
+           id: UE.name,
+           locked: !1
+         })
```

#### 9. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L75-L92` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L45-L46) · [Before (L75-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L75-L92)

```diff
-         name: Rk,
-         onChange: jk,
-         min: Yk,
-         max: Qk,
-         step: Tk,
-         initValue: ck,
-         circleInfoText: Uk,
-         format: Ak,
-         formatLabel: Ck = Ak,
-         className: Ek,
-         padStep: Gk,
-         disabled: Lk = !1,
-         selectableMax: bk,
-         cappedNote: Bk,
-         cappedNoteOnPush: Ik = !1,
-         note: dk,
- ... (2 more removed lines; see GitHub link above)
+         unlock: XE,
+         onPick: uE
```

#### 10. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L94-L151` → after: `L48-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L48-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L48-L68) · [Before (L94-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L94-L151)

```diff
-       const [nk, Kk] = (0, rk.useState)(ck), ak = (0, rk.useRef)(ck), [pk, zk] = (0, rk.useState)(!1);
-       (0, rk.useEffect)((() => {
-         ck !== ak.current && zk(!1), ak.current = ck, Kk(ck)
-       }), [ck]), (0, rk.useEffect)((() => {
-         zk(!1)
-       }), [bk]);
-       const Fk = void 0 !== bk && bk < Qk,
-         Hk = Fk ? {
-           "--slider-selectable": (bk - Yk) / (Qk - Yk)
-         } : void 0,
-         Zk = Fk && Bk && (!Ik || pk) ? Bk : dk,
-         tk = (0, Dk.jsxs)("div", {
-           className: "SliderText",
-           children: [`${Rk}: ${Ck?Ck(nk):nk}`, Uk && (0, Dk.jsx)(wk.b, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: Uk
- ... (42 more removed lines; see GitHub link above)
+       const {
+         t: OE
+       } = (0, DE.F)(), pE = null === XE.achKey ? null : lE.h.getDefinition(XE.achKey);
+       if (null !== XE.achKey && !pE) return null;
+       const UE = null !== XE.achKey ? (0, IE.jsx)(cE, {
+         achievementKey: XE.achKey,
+         unlockedAt: XE.achUnlockedAt
+       }) : (0, IE.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: OE("achievements:secretTitle"),
+         children: (0, IE.jsx)(ME, {
+           scope: XE.achScope
+         })
+       });
+       return uE ? (0, IE.jsx)("button", {
+         type: "button",
+ ... (5 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L156-L171` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L73) · [Before (L156-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L156-L171)

```diff
-         value: Rk,
-         min: jk,
-         max: Qk,
-         step: wk,
-         onChange: Tk,
-         orientation: ck,
-         reverse: yk,
-         setIsChanging: Uk,
-         tooltip: Ak,
-         labels: Ck,
-         handleLabel: Ek,
-         format: bk,
-         onChangeStart: Bk,
-         onChangeComplete: lk,
-         padStep: Sk,
-         disabled: qk = !1
+         scope: mE
```

#### 12. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L173-L273` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L75-L79) · [Before (L173-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L173-L273)

```diff
-       const nk = (0, rk.useRef)(null),
-         Kk = (0, rk.useRef)(null);
-       (0, rk.useLayoutEffect)((() => {
-         var kk, Rk, jk;
-         const rk = null !== (kk = null === (Rk = nk.current) || void 0 === Rk ? void 0 : Rk.querySelector(".rangeslider")) && void 0 !== kk ? kk : null;
-         null === rk || void 0 === rk || rk.setAttribute("data-pad-slider", ""), null === rk || void 0 === rk || rk.setAttribute("data-pad-focusable", ""), null === rk || void 0 === rk || null === (jk = rk.querySelector(".rangeslider__handle")) || void 0 === jk || jk.setAttribute( … [truncated]
-       }), []), (0, rk.useLayoutEffect)((() => {
-         var kk, Rk;
-         qk ? null === (kk = Kk.current) || void 0 === kk || kk.setAttribute("aria-disabled", "true") : null === (Rk = Kk.current) || void 0 === Rk || Rk.removeAttribute("aria-disabled")
-       }), [qk]);
-       const ak = Math.max(dk(wk), dk(jk)),
-         pk = kk => {
-           if (kk >= Qk) return Qk;
-           if (kk <= jk) return jk;
-           const Rk = Number((Math.round((kk - jk) / wk) * wk + jk).toFixed(ak));
-           return Math.min(Qk, Math.max(jk, Rk))
- ... (85 more removed lines; see GitHub link above)
+       return (0, IE.jsx)(qE.d, {
+         scope: mE,
+         id: "",
+         locked: !1,
+         hidden: !0
```

#### 13. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L276-L287` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L82-L84) · [Before (L276-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L276-L287)

```diff
-     async function Sk() {
-       const kk = Ck.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== Uk.c.get("gameState") || (0, Ak.w)() ? "confirm" : "cancel"
-       });
-       !0 === await kk.getResult() && (0, Ek.reloadBloxd)()
+ 
+     function eE(EE) {
+       return lE.h.getKnownKeys(EE)
```

#### 14. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L292-L296` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L89-L92) · [Before (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L292-L296)

```diff
-         label: Rk,
-         options: jk,
-         value: rk,
-         onChange: Yk,
-         circleInfoText: Qk
+         showcase: mE,
+         compact: XE = !1,
+         showsEmptySlots: uE = !1,
+         onPick: pE
```

#### 15. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L298-L311` → after: `L94-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L94-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L94-L127) · [Before (L298-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L298-L311)

```diff
-       return (0, Dk.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, Dk.jsxs)("div", {
-           className: "SliderText",
-           children: [Rk, Qk && (0, Dk.jsx)(wk.b, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: Qk
-           })]
-         }), (0, Dk.jsx)(Tk.c, {
-           ariaLabel: Rk,
-           options: jk,
-           value: rk,
-           onChange: Yk
-         })]
+       const DE = eE(mE);
+       return (0, IE.jsx)("div", {
+         className: OE()("AchievementShowcaseBanner", {
+           Compact: XE
+         }),
+         children: Array.from({
+           length: uE ? UE.c : DE.length
+         }, ((EE, mE) => {
+           const uE = mE < DE.length ? DE[mE] : null,
+             UE = null === uE ? null : lE.h.getDefinition(uE),
+             qE = (0, IE.jsxs)(IE.Fragment, {
+               children: [null !== uE && (0, IE.jsx)(cE, {
+                 achievementKey: uE,
+                 unlockedAt: null
+               }), !XE && UE && (0, IE.jsx)("span", {
+                 className: "AchievementShowcaseSlotTitle",
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L315` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L131) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L315)

```diff
-   10154: (kk, Rk, jk) => {
+   44036: (EE, mE, XE) => {
```

#### 17. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L319-L347` → after: `L136-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L136-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L136-L148) · [Before (L319-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L319-L347)

```diff
-     var rk = jk(76),
-       Yk = jk(2044),
-       Qk = jk(7891),
-       wk = jk(446),
-       Tk = jk(472),
-       ck = jk(2069),
-       yk = jk(1982),
-       Uk = jk(2034),
-       Ak = jk(1970),
-       Ck = jk(6591),
-       Ek = jk(1842),
-       Gk = jk(2152),
-       Lk = jk(4940),
-       Dk = jk(5524),
-       bk = jk(7022),
-       Bk = jk(1454),
- ... (13 more removed lines; see GitHub link above)
+     XE(41524);
+     var uE = XE(86),
+       OE = XE(41164),
+       pE = XE(1530),
+       lE = XE(44045),
+       UE = XE(44047),
+       DE = XE(44052),
+       qE = XE(1850),
+       CE = XE(43976),
+       IE = XE(44070),
+       cE = XE(1640),
+       LE = XE(41578),
+       ME = XE(1412);
```

#### 18. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L351-L353` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L152-L154) · [Before (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L351-L353)

```diff
-         details: Rk,
-         owner: jk,
-         onChanged: Yk
+         player: mE,
+         own: XE,
+         openOnKey: uE
```

#### 19. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L355-L360` → after: `L156-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L156-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L156-L169) · [Before (L355-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L355-L360)

```diff
-       const {
-         t: wk
-       } = (0, lk.D)(), Tk = (0, Uk.useNavigatePreserveSearch)(), {
-         userContext: ck
-       } = (0, Bk.d)(), [Ck, Ek] = (0, rk.useState)(!1), [Gk, Lk] = (0, rk.useState)(null), [Dk, bk] = (0, rk.useState)(!1), {
-         packId: dk,
+       const OE = (0, LE.usePlayerAchievements)({
+         ...(0, LE.getPlayerAchievementsRequest)(mE),
+         achAll: !0
+       });
+       return (0, ME.jsx)(AE, {
+         name: mE.name,
+         state: OE,
+         own: XE,
+         openOnKey: uE
+       })
+     }
+ 
+     function AE(EE) {
+       let {
```

#### 20. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L362-L363` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L171-L173) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L362-L363)

```diff
-         description: qk,
-         live: Hk
+         state: XE,
+         own: uE = null,
+         openOnKey: OE = null
```

#### 21. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L365-L400` → after: `L175-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L175-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L175-L190) · [Before (L365-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L365-L400)

```diff
-       async function Zk(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yk;
-         Ek(!0), Lk(null);
-         try {
-           await kk(), Rk()
-         } catch (jk) {
-           console.error("Failed to change a shader pack", jk), Lk((0, pk.D)(jk, wk, "shaderPackListing:ownerActionFailed"))
-         } finally {
-           Ek(!1)
-         }
-       }
-       const tk = (0, pk.A)(ck);
-       return (0, zk.jsxs)("section", {
-         className: "ShaderPackOwnerPanel",
-         children: [(0, zk.jsx)("h2", {
-           className: "ShaderPackSectionTitle",
- ... (20 more removed lines; see GitHub link above)
+       const {
+         t: UE
+       } = (0, pE.F)(), qE = (0, CE.d)(), LE = "loaded" === XE.status ? XE.response : null, eE = (0, DE.g)(LE, uE), {
+         snapshot: AE
+       } = eE, PE = {
+         claims: eE.claims,
+         saveShowcase: eE.saveShowcase,
+         rarities: qE,
+         friends: null
+       };
+       return (0, ME.jsxs)("div", {
+         className: "PlayerAchievementsCabinet",
+         children: [(0, ME.jsx)(cE.b, {
+           children: UE("achievements:playerAchievements", {
+             name: mE
+           })
```

#### 22. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L402-L507` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L192-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L192-L194) · [Before (L402-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L402-L507)

```diff
-           className: "ShaderPackOwnerError",
-           children: Gk
-         }), (0, zk.jsxs)("div", {
-           className: "ShaderPackOwnerActions",
-           children: [(0, zk.jsxs)(Ak._, {
-             disabled: Ck,
-             onClick: () => {
-               !async function() {
-                 const kk = await ak.NotificationProvider.showInputPopup({
-                   title: "shaderPackListing:renameTitle",
-                   initialValue: Sk,
-                   maxLength: Qk.F,
-                   submitText: "general:save",
-                   validate: kk => kk.trim().length < Qk.I ? wk("shaderPackListing:nameTooShort", {
-                     min: String(Qk.I)
-                   }) : null
- ... (90 more removed lines; see GitHub link above)
+           className: "PlayerAchievementsCabinetLevel",
+           children: (0, ME.jsx)(lE.b, {
+             level: AE.level
```

#### 23. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L512-L520` → after: `L209-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L209-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L209-L215) · [Before (L512-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L512-L520)

```diff
-     var Zk = jk(94),
-       tk = jk(2567),
-       Xk = jk(1618),
-       xk = jk(10164),
-       Jk = jk(1543),
-       Nk = jk(10068),
-       vk = jk(10064),
-       fk = jk(10078),
-       ik = jk(1606);
+     var PE = XE(44002),
+       oE = XE(41531),
+       JE = XE(41565),
+       TE = XE(44062),
+       yE = XE(41582),
+       bE = XE(1991),
+       HE = XE(44075);
```

#### 24. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L524` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L219-L220) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L524)

```diff
-         item: Rk
+         claim: mE,
+         onClaim: XE
```

#### 25. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L527-L535` → after: `L223-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L223-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L223-L235) · [Before (L527-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L527-L535)

```diff
-         t: jk
-       } = (0, lk.D)(), [Yk] = (0, Nk.k)(), [wk, Tk] = (0, rk.useState)(Yk), [ck, yk] = (0, rk.useState)(!1), [Uk, Ak] = (0, rk.useState)(!1), {
-         s3Url: Ck
-       } = Jk.clientSideServerUrls, {
-         width: Ek,
-         height: Gk
-       } = Qk.y.large, Lk = (0, Qk.C)(Ck, Rk, wk, "large"), {
-         renderVersion: Dk
-       } = Rk;
+         t: uE,
+         selectedLanguage: OE
+       } = (0, pE.F)(), lE = OE.code, UE = (0, HE.g)(mE.keys.join()), DE = mE.keys.length, qE = DE > 0, CE = (0, JE.S)(uE, lE, mE.xp);
+       let IE = null;
+       if (mE.inGames > 0) {
+         const EE = {
+           count: mE.inGames.toLocaleString(lE)
+         };
+         IE = null === mE.inGameScope ? uE(qE ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", EE) : uE(qE ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
+           ...EE,
+           game: (0, JE.w)(uE, mE.inGameScope)
+         })
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L537-L541` → after: `L237-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L237-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L237-L242) · [Before (L537-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L537-L541)

```diff
-         className: "ShaderPackPreviews",
-         children: [(0, zk.jsx)(fk.c, {
-           selected: wk,
-           onSelect: kk => {
-             Tk(kk), yk(!1)
+         className: "PlayerProfileAchievementsClaim",
+         children: [DE > 0 && (0, ME.jsx)(bE.o, {
+           className: "PlayerProfileAchievementsClaimButton",
+           disabled: UE.claiming,
+           onClick: () => {
+             UE.send((() => XE(mE.keys)))
```

#### 27. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L543-L597` → after: `L244-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L244-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L244-L252) · [Before (L543-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L543-L597)

```diff
-           imageUrl: kk => (0, Qk.C)(Ck, Rk, kk, "thumb")
-         }), (0, zk.jsxs)("div", {
-           className: "ShaderPackPreviewStage",
-           children: [!ck && (0, zk.jsxs)(ik.b, {
-             as: "button",
-             level: 3,
-             surface: "raised",
-             type: "button",
-             className: "ShaderPackPreviewMain",
-             title: null === Dk ? void 0 : jk("shaderPackListing:fullSize"),
-             disabled: null === Dk,
-             onClick: () => {
-               Ak(!0)
-             },
-             children: [(0, zk.jsx)("img", {
-               src: Lk,
- ... (39 more removed lines; see GitHub link above)
+           children: [1 === DE ? uE("achievements:profileClaimOne") : uE("achievements:profileClaimMany", {
+             count: DE.toLocaleString(lE)
+           }), ...null === CE ? [] : [CE]].join(" \xb7 ")
+         }), UE.failed && (0, ME.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+           children: uE("achievements:claimFailed")
+         }), null !== IE && (0, ME.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+           children: IE
```

#### 28. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L604-L607` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L259-L260) · [Before (L604-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L604-L607)

```diff
-         fullUrl: Rk,
-         largeUrl: jk,
-         alt: Yk,
-         onClose: Qk
+         player: mE,
+         isOwnProfile: XE
```

#### 29. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L609-L615` → after: `L262-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L262-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L262-L278) · [Before (L609-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L609-L615)

```diff
-       const wk = (0, rk.useRef)(null);
-       return (0, Xk.y)("popup", wk, Qk), (0, rk.useEffect)((() => {
-         function kk(kk) {
-           "Escape" === kk.key && (kk.stopPropagation(), Qk())
-         }
-         return window.addEventListener("keydown", kk, !0), () => {
-           window.removeEventListener("keydown", kk, !0)
+       const uE = (0, LE.usePlayerAchievements)((0, LE.getPlayerAchievementsRequest)(mE));
+       return (0, ME.jsx)(zE, {
+         state: uE,
+         isOwnProfile: XE,
+         onClaim: UE.b,
+         onSeeAll: EE => {
+           ! function(EE, mE) {
+             let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+             qE.NotificationProvider.showCustomPopup({
+               body: (0, ME.jsx)(eE, {
+                 player: EE,
+                 own: mE,
+                 openOnKey: XE
+               }),
+               middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
+             })
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L617-L633` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L280) · [Before (L617-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L617-L633)

```diff
-       }), [Qk]), (0, Zk.createPortal)((0, zk.jsxs)("div", {
-         ref: wk,
-         className: "ShaderPackFullSize",
-         onClick: Qk,
-         children: [(0, zk.jsx)("img", {
-           className: "ShaderPackFullSizeImage",
-           src: Rk,
-           alt: Yk,
-           draggable: !1,
-           style: {
-             backgroundImage: `url(${jk})`
-           }
-         }), (0, zk.jsx)(Ak.f, {
-           className: "ShaderPackFullSizeClose",
-           onClick: Qk
-         })]
- ... (1 more removed lines; see GitHub link above)
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L639-L641` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L286-L289) · [Before (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L639-L641)

```diff
-         item: Rk,
-         packUrl: jk,
-         baselineUrl: Yk
+         state: XE,
+         isOwnProfile: uE,
+         onClaim: OE,
+         onSeeAll: lE
```

#### 32. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L645-L720` → after: `L293-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L293-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L293-L315) · [Before (L645-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L645-L720)

```diff
-       } = (0, lk.D)(), [Tk, ck] = (0, rk.useState)(50), yk = (0, rk.useRef)(!1), Uk = (0, rk.useRef)(null), {
-         width: Ak,
-         height: Ck
-       } = Qk.y.large;
- 
-       function Ek(kk) {
-         ck((Rk => (0, tk.e)(Rk + kk, 0, 100)))
-       }
- 
-       function Gk(kk) {
-         const Rk = kk.currentTarget.getBoundingClientRect();
-         ck((0, tk.e)((kk.clientX - Rk.left) / Rk.width * 100, 0, 100))
-       }
-       return (0, xk.c)(Uk, {
-         adjust: kk => {
-           Ek(kk * uk)
- ... (60 more removed lines; see GitHub link above)
+       } = (0, pE.F)(), DE = (0, TE.c)(), qE = "loaded" === XE.status ? XE.response.achView : void 0;
+       if (null === qE || qE && !(0, yE.r)(qE, uE)) return null;
+       const CE = "loaded" === XE.status && uE ? XE.response.achOwnClaimable : null;
+       return (0, ME.jsxs)("section", {
+         className: "PlayerProfileAchievements",
+         children: [(0, ME.jsx)("h2", {
+           className: "PlayerProfileAchievementsTitle SmallTextBold",
+           children: UE("achievements:tab")
+         }), "loading" === XE.status && (0, ME.jsx)("div", {
+           className: "PlayerProfileAchievementsLoading"
+         }), "failed" === XE.status && (0, ME.jsx)("div", {
+           className: "PlayerProfileAchievementsNote",
+           children: UE("achievements:loadFailed")
+         }), qE && ((null !== (mE = qE.achXp) && void 0 !== mE ? mE : 0) > 0 || (0, yE.n)(qE) ? (0, ME.jsx)(QE, {
+           view: qE,
+           isOwnProfile: uE,
+ ... (7 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L726-L728` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L322-L326) · [Before (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L726-L728)

```diff
-         side: Rk,
-         onClick: jk,
-         children: rk
+         view: XE,
+         isOwnProfile: UE,
+         claim: DE,
+         onClaim: qE,
+         onSeeAll: CE
```

#### 34. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L730-L737` → after: `L328-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L328-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L328-L394) · [Before (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L730-L737)

```diff
-       return (0, zk.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${Rk}`,
-         onClick: jk,
-         children: (0, zk.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: rk
-         })
+       const {
+         t: IE,
+         selectedLanguage: cE
+       } = (0, pE.F)(), [LE, eE] = (0, uE.useState)(!1), AE = (0, oE.i)(XE.achShowcase), TE = (0, yE.l)(XE), bE = (0, yE.k)(TE.length), HE = (0, yE.d)(XE);
+       return (0, ME.jsxs)("div", {
+         className: "PlayerProfileAchievementsBody",
+         children: [OE.e && (0, ME.jsx)(lE.b, {
+           level: (0, OE.p)(null !== (mE = XE.achXp) && void 0 !== mE ? mE : 0),
+           totalXp: UE ? XE.achXp : void 0
+         }), DE && (0, ME.jsx)(hE, {
+           claim: DE,
+           onClaim: qE
+         }), (AE.length > 0 || UE) && (0, ME.jsxs)("div", {
+           className: "PlayerProfileAchievementsPennant",
+           children: [(0, ME.jsx)(oE.b, {
+             showcase: AE,
+ ... (51 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L740-L751` → after: `L397-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L397-L409) · [Before (L740-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L740-L751)

```diff
-     var hk = jk(10170),
-       gk = jk(1032),
-       ek = jk(1096),
-       Wk = jk(5775);
-     const Ok = {
-       compiler: "shaderPack:compilerUnavailable",
-       download: "shaderPackListing:useDownloadFailed",
-       apiVersion: "shaderPackListing:useOtherApiVersion",
-       invalid: "shaderPackListing:useInvalid",
-       errors: "shaderPackListing:useFailsHere",
-       save: "shaderPack:saveFailed"
-     };
+   },
+   41582: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => cE,
+       h: () => DE,
+       k: () => IE,
+       l: () => qE,
+       n: () => lE,
+       r: () => UE
+     });
+     var uE = XE(41542),
+       OE = XE(4444),
+       pE = XE(4435);
```

#### 36. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L754-L797` → after: `L412-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L412-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L412-L435) · [Before (L754-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L754-L797)

```diff
-       const {
-         userContext: Rk
-       } = (0, Bk.d)(), [Yk, Qk] = (0, rk.useState)(null), [wk, Tk] = (0, rk.useState)(!1), [ck, yk] = (0, rk.useState)(!1), [Uk, Ak] = (0, rk.useState)(null), Ck = null === kk || void 0 === kk ? void 0 : kk.packId, Ek = null === kk || void 0 === kk ? void 0 : kk.sourceHash;
-       return (0, rk.useEffect)((() => {
-         if (Tk(!1), Ak(null), void 0 === Ck) return;
-         let kk = !1;
-         return Promise.all([(0, dk.hasUsableWebGpuAdapter)(), (0, Wk.h)()]).then((Rk => {
-           let [jk, rk] = Rk;
-           var Yk;
-           kk || (Qk(jk), Tk((null === rk || void 0 === rk || null === (Yk = rk.listing) || void 0 === Yk ? void 0 : Yk.packId) === Ck && rk.listing.sourceHash === Ek))
-         })).catch((Rk => {
-           console.error("Failed to check whether this shader pack can be used", Rk), kk || Qk(!1)
-         })), () => {
-           kk = !0
-         }
-       }), [Ck, Ek]), {
- ... (28 more removed lines; see GitHub link above)
+       return EE.achRecent.length > 0 || EE.achSets.some((EE => EE.achUnlocked > 0))
+     }
+ 
+     function UE(EE, mE) {
+       var XE;
+       return mE || (null !== (XE = EE.achXp) && void 0 !== XE ? XE : 0) > 0 || lE(EE)
+     }
+ 
+     function DE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE.h;
+       const lE = [],
+         UE = [];
+       let DE = 0;
+       for (const uE of EE) {
+         const EE = XE.getDefinition(uE);
+         EE && XE.givesClaimAt(uE, mE) && (XE.isClaimableIn(uE, []) ? (lE.push(uE), DE += (0, OE.$)(EE)) : UE.push((0, pE.f)(uE).scope))
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L802-L833` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L440) · [Before (L802-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L802-L833)

```diff
-       let {
-         packUse: Rk
-       } = kk;
-       const {
-         t: jk
-       } = (0, lk.D)(), {
-         webGpuUsable: rk,
-         inUse: Yk,
-         busy: Qk,
-         errorKey: wk,
-         use: Tk
-       } = Rk, ck = (0, ek.b)(), yk = Yk && !ck;
-       return (0, zk.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, zk.jsxs)(Ak.j, {
-           disabled: !0 !== rk || Yk || ck,
- ... (16 more removed lines; see GitHub link above)
+       return EE.achSets.filter((EE => EE.achScope !== OE.bb && EE.achUnlocked > 0)).sort(((EE, mE) => mE.achUnlocked - EE.achUnlocked || mE.achUnlocked / mE.achTotal - EE.achUnlocked / EE.achTotal))
```

#### 38. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L836-L909` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L444-L445) · [Before (L836-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L836-L909)

```diff
-     function RR() {
-       var kk;
-       const {
-         t: Rk
-       } = (0, lk.D)(), jk = (0, Uk.useNavigatePreserveSearch)(), {
-         packId: Qk
-       } = (0, Yk.E)(), {
-         userContext: wk,
-         isUserContextUpdating: Tk
-       } = (0, Bk.d)(), [Ek, Lk] = (0, rk.useState)(null), [Dk, dk] = (0, rk.useState)(null), [Sk, qk] = (0, rk.useState)(0), nk = (0, rk.useRef)(0);
- 
-       function Kk() {
-         var kk;
-         null !== (kk = (0, Uk.getPreviousLocation)()) && void 0 !== kk && kk.startsWith(pk.X) ? jk(-1) : jk(pk.X)
-       }(0, bk.e)(Kk), (0, Nk.e)(), (0, rk.useEffect)((() => {
-         if (Tk || void 0 === Qk) return;
- ... (58 more removed lines; see GitHub link above)
+     function IE(EE) {
+       return EE > CE + 1 ? CE : EE
```

#### 39. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L913-L931` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L449) · [Before (L913-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L913-L931)

```diff
-       let {
-         item: Rk,
-         favourites: jk,
-         packUse: rk
-       } = kk;
-       const Yk = jk.isFavourite(Rk.packId);
-       return (0, zk.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [dk.featureFlags.settings.canUseShaderPacks && (0, zk.jsx)(kR, {
-           packUse: rk
-         }), (0, zk.jsx)(Ak.x, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             jk.toggle(Rk.packId)
-           },
-           isLiked: !0 === Yk,
- ... (3 more removed lines; see GitHub link above)
+       return EE.achRecent.filter((mE => null === mE.achKey || !EE.achShowcase.includes(mE.achKey)))
```

#### 40. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L936-L939` → after: `L473-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L473-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L473-L480) · [Before (L936-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L936-L939)

```diff
-         item: Rk,
-         ownerPreview: jk,
-         bloxdhubSlug: rk,
-         actions: Yk
+         tabs: mE,
+         value: XE,
+         onChange: uE,
+         ariaLabel: PE,
+         reselectable: oE,
+         rowRef: JE,
+         swipeable: TE = !1,
+         dropdown: yE = !1
```

#### 41. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L941-L976` → after: `L482-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L482-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L482-L511) · [Before (L941-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L941-L976)

```diff
-       const {
-         t: Tk
-       } = (0, lk.D)(), ck = (0, Dk.n)(), yk = null === rk ? null : (0, Qk.g)(rk);
-       return (0, zk.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [Rk.description && (0, zk.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: Rk.description
-         }), (0, zk.jsxs)("div", {
-           className: "ShaderPackFeatureList",
-           children: [(null !== jk || null !== yk) && (0, zk.jsx)("div", {
-             className: "ShaderPackAuthor",
-             children: null !== jk ? (0, zk.jsxs)(zk.Fragment, {
-               children: [(0, zk.jsx)(Lk.e, {
-                 playerSocialPreview: jk,
-                 showLocation: !1,
- ... (20 more removed lines; see GitHub link above)
+       const bE = (0, pE.useRef)(null),
+         HE = null !== JE && void 0 !== JE ? JE : bE,
+         {
+           tabs: hE,
+           body: jE,
+           pageTabs: zE
+         } = (0, pE.useContext)(DE.f);
+       (0, qE.f)(jE, TE && null !== hE, (EE => {
+         const OE = mE.findIndex((EE => EE.value === XE)),
+           pE = mE[OE + EE];
+         void 0 !== pE && uE(pE.value)
+       }));
+       const QE = (0, ME.q)(cE.r) || yE || zE,
+         SE = zE && mE.length < 2;
+       if ((0, LE.d)(HE, {
+           attached: null !== hE && !SE
+ ... (14 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L978-L1020` → after: `L513-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L513-L515) · [Before (L978-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L978-L1020)

```diff
-           }), pk.E.filter((kk => Rk.features.includes(kk))).map((kk => (0, zk.jsx)(Uk.LinkPreserveSearch, {
-             className: "ShaderPackFeature",
-             to: (0, pk.N)(kk),
-             children: Tk(pk.R[kk])
-           }, kk)))]
-         }), Yk, (0, zk.jsxs)("dl", {
-           className: "ShaderPackFactList",
-           children: [(0, zk.jsxs)("div", {
-             children: [(0, zk.jsx)("dt", {
-               children: Tk("shaderPackListing:downloads")
-             }), (0, zk.jsx)("dd", {
-               children: (0, wk.N)(Rk.downloads)
-             })]
-           }), (0, zk.jsx)(YR, {
-             label: Tk("shaderPackListing:updated"),
-             time: Rk.listedUpdatedAt,
- ... (27 more removed lines; see GitHub link above)
+           }), (0, AE.jsx)("span", {
+             className: "MenuBarTabLabel",
+             children: EE.label
```

#### 43. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1023` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L542) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1023)

```diff
-       })
+       }), hE)
```

#### 44. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1028-L1052` → after: `L553-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L553-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L553-L570) · [Before (L1028-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1028-L1052)

```diff
-         label: Rk,
-         time: jk,
-         now: rk
-       } = kk;
-       const {
-         t: Yk,
-         selectedLanguage: Qk
-       } = (0, lk.D)(), wk = new Date(jk);
-       let ck = wk.toLocaleDateString();
-       if (rk - jk <= 30 * Tk.m) {
-         const kk = (0, lk.n)(Qk.code, "shaderPackListing:timeAgo");
-         ck = Yk("shaderPackListing:timeAgo", {
-           time: (0, Tk.ab)(kk, jk, rk)
-         })
-       }
-       return (0, zk.jsx)(Ek.c, {
- ... (9 more removed lines; see GitHub link above)
+         attached: mE = !0,
+         onWheel: XE
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const OE = (0, uE.useRef)(XE);
+       OE.current = XE, (0, uE.useEffect)((() => {
+         if (!mE) return;
+         const XE = EE.current;
+ 
+         function uE(EE) {
+           var mE;
+           null === (mE = OE.current) || void 0 === mE || mE.call(OE), Math.abs(EE.deltaY) <= Math.abs(EE.deltaX) || XE.scrollWidth <= XE.clientWidth || (EE.preventDefault(), XE.scrollLeft += EE.deltaY)
+         }
+         return XE.addEventListener("wheel", uE, {
+           passive: !1
+         }), () => {
+           XE.removeEventListener("wheel", uE)
+ ... (2 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1055` → after: `L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L573) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1055)

```diff
-   10064: (kk, Rk, jk) => {
+   38587: (EE, mE, XE) => {
```

#### 46. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1057` → after: `L575-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L575-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L575-L578) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1057)

```diff
-       d: () => Tk
+       b: () => lE,
+       c: () => UE,
+       f: () => pE,
+       j: () => DE
```

#### 47. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1059-L1062` → after: `L580-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L580-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L580-L592) · [Before (L1059-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1059-L1062)

```diff
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(1528),
-       wk = jk(1413);
+     var uE = XE(86),
+       OE = XE(105);
+     const pE = (0, uE.createContext)({
+         page: null,
+         tabs: null,
+         body: {
+           current: null
+         },
+         pageTabs: !1
+       }),
+       lE = (0, uE.createContext)((() => {
+         console.warn("useMenuBarHidden outside EverythingMenu")
+       }));
```

#### 48. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1066-L1067` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L596) · [Before (L1066-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1066-L1067)

```diff
-         item: Rk,
-         className: jk
+         children: mE
```

#### 49. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1069-L1077` → after: `L598-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L598-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L598-L608) · [Before (L1069-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1069-L1077)

```diff
-       const {
-         t: rk
-       } = (0, Qk.D)();
-       return null === Rk.renderId || Rk.previewsOutdated ? (0, wk.jsx)("div", {
-         className: Yk()("ShaderPackPreviewsNotice", jk),
-         children: (0, wk.jsx)("span", {
-           children: rk(null === Rk.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       const XE = (0, uE.useContext)(pE).page;
+       return null === XE ? null : (0, OE.createPortal)(mE, XE)
+     }
+ 
+     function DE(EE) {
+       const mE = (0, uE.useContext)(lE);
+       (0, uE.useLayoutEffect)((() => {
+         if (EE) return mE((EE => EE + 1)), () => {
+           mE((EE => EE - 1))
+         }
+       }), [EE, mE])
```

#### 50. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1080` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L611) · [Before (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1080)

```diff
-   10078: (kk, Rk, jk) => {
+   38596: (EE, mE, XE) => {
```

#### 51. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1082` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L613) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1082)

```diff
-       c: () => yk
+       b: () => pE
```

#### 52. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1084-L1089` → after: `L615-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L615-L616) · [Before (L1084-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1084-L1089)

```diff
-     var rk = jk(1383),
-       Yk = jk.n(rk),
-       Qk = jk(7891),
-       wk = jk(1528),
-       Tk = jk(7887),
-       ck = jk(1413);
+     var uE = XE(1897),
+       OE = XE(1412);
```

#### 53. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1093-L1095` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L620) · [Before (L1093-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1093-L1095)

```diff
-         selected: Rk,
-         onSelect: jk,
-         imageUrl: rk
+         icon: mE
```

#### 54. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1097-L1124` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L622-L624) · [Before (L1097-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1097-L1124)

```diff
-       const {
-         t: yk
-       } = (0, wk.D)();
-       return (0, ck.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: Qk.L.map((kk => {
-           const Qk = rk(kk);
-           return (0, ck.jsxs)("button", {
-             type: "button",
-             "aria-pressed": kk === Rk,
-             className: Yk()("ShaderPackViewOption", {
-               Selected: kk === Rk
-             }),
-             onClick: () => {
-               jk(kk)
-             },
- ... (12 more removed lines; see GitHub link above)
+       return "string" === typeof mE ? (0, OE.jsx)(uE.d, {
+         name: mE
+       }) : (0, OE.jsx)(mE, {})
```

#### 55. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1127` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L627) · [Before (L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1127)

```diff
-   10195: (kk, Rk, jk) => {
+   10185: (EE, mE, XE) => {
```

#### 56. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1129` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L629) · [Before (L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1129)

```diff
-       d: () => Qk,
+       b: () => pE,
```

#### 57. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1132` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L632) · [Before (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1132)

```diff
-     var rk = jk(76);
+     var uE = XE(86);
```

#### 58. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1141` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L641) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1141)

```diff
-       Uk = `input, textarea, select, [contenteditable], [${Yk}]`;
+       CE = `input, textarea, select, [contenteditable], [${OE}]`;
```

#### 59. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1188` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L688) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1188)

```diff
-   10164: (kk, Rk, jk) => {
+   12769: (EE, mE, XE) => {
```

#### 60. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1190-L1191` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L690-L691) · [Before (L1190-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1190-L1191)

```diff
-       b: () => Qk,
-       c: () => wk
+       e: () => UE,
+       i: () => DE
```

#### 61. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1193-L1198` → after: `L693-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L693-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L693-L700) · [Before (L1193-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1193-L1198)

```diff
-     var rk = jk(76);
-     const Yk = new WeakMap,
-       Qk = kk => {
-         var Rk;
-         const jk = kk.closest("[data-pad-slider]");
-         return jk && null !== (Rk = Yk.get(jk)) && void 0 !== Rk ? Rk : null
+     var uE = XE(25),
+       OE = XE(1817),
+       pE = XE(129);
+     const lE = {
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
```

#### 62. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L1200-L1216` → after: `L702-L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L702-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/195.js#L702-L740) · [Before (L1200-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/195.js#L1200-L1216)

```diff
-       wk = (kk, Rk) => {
-         const jk = (0, rk.useRef)(Rk);
-         jk.current = Rk, (0, rk.useEffect)((() => {
-           if (kk.current) return ((kk, Rk) => (Yk.set(kk, Rk), () => {
-             Yk.get(kk) === Rk && Yk.delete(kk)
-           }))(kk.current, {
-             adjust: kk => {
-               jk.current.adjust(kk)
-             },
-             setFraction: kk => {
-               jk.current.setFraction(kk)
-             },
-             endDrag: () => {
-               jk.current.endDrag()
-             }
-           })
- ... (1 more removed lines; see GitHub link above)
+       hitLanded: {
+         pattern: [20],
+         priority: 2,
+         minGapMs: 80
+       },
+       damageTaken: {
+         pattern: [45],
+         priority: 3,
+         minGapMs: 250
+       },
+       fishBite: {
+         pattern: null,
+         priority: 3,
+         minGapMs: 0
+       },
+       death: {
+ ... (23 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/196.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/196.js#L2)

```diff
- export const ids = [196, 204];
+ export const ids = [196];
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/196.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/196.js#L4-L12)

```diff
-   10138: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       SHADER_PACK_PRESETS: () => ck,
-       isShaderPackPreset: () => yk,
-       loadShaderPackPreset: () => Ak,
-       shippedPresetOf: () => Uk,
-       toStoredPreset: () => Ck,
-       turnOffFailedPreset: () => Gk,
-       withCurrentPreset: () => Ek
+   10192: (EE, mE, XE) => {
+     XE.d(mE, {
+       encodeBinaryMessageWithMetricsCookies: () => OE
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L14-L19` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/196.js#L8) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/196.js#L14-L19)

```diff
-     var rk = jk(10109),
-       Yk = jk(10144),
-       Qk = jk(5775),
-       wk = jk(1249),
-       Tk = jk(5727);
-     const ck = ["low", "high", "ultra"];
+     var uE = XE(3448);
```

#### 4. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L22-L391` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/196.js#L11) · [Before (L22-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/196.js#L22-L391)

```diff
-       return ck.includes(kk)
-     }
- 
-     function Uk(kk) {
-       return yk(kk.preset) ? kk.preset : void 0
-     }
-     async function Ak(kk) {
-       const {
-         PRESET_SOURCES: Rk
-       } = await jk.e(284).then((() => jk(38780)));
-       return (0, rk.g)(Rk[kk])
-     }
- 
-     function Ck(kk, Rk, jk) {
-       return {
-         ...(0, Yk.toStoredShaderPack)(kk, Rk),
- ... (354 more removed lines; see GitHub link above)
+       return uE.i.toBuffer(EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/197.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/197.js#L4)

```diff
-   10111: (kk, Rk, jk) => {
+   10231: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/197.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/197.js#L6)

```diff
-       loadPageShaderPackCompiler: () => LR
+       BloxdDiscordSDK: () => AE,
+       DiscordLoginCancelledError: () => eE,
+       discordPopupTimeoutMs: () => ME
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L8-L24` → after: `L10-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/197.js#L10-L26) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/197.js#L8-L24)

```diff
-     var rk = {};
-     jk.r(rk), jk.d(rk, {
-       gM: () => Yk,
-       lN: () => Qk,
-       default: () => mk,
-       R7: () => wk,
-       N7: () => Tk,
-       initSync: () => Pk,
-       Or: () => ck,
-       qN: () => yk,
-       Z2: () => Uk,
-       q4: () => Ak,
-       WH: () => Ck,
-       o4: () => Ek,
-       pN: () => Gk,
-       W4: () => Lk
- ... (1 more removed lines; see GitHub link above)
+     var uE = XE(739),
+       OE = XE(449),
+       pE = XE(1448),
+       lE = XE(1473),
+       UE = XE.n(lE),
+       DE = XE(1547),
+       qE = XE(51),
+       CE = XE(756),
+       IE = XE(2543),
+       cE = XE(1850),
+       LE = XE(1549);
+     const ME = 6e5;
+     class eE extends Error {
+       constructor() {
+         super(...arguments), this.name = pE.discordLoginCancelledErrorName
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L26-L28` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/197.js#L28-L37) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/197.js#L26-L28)

```diff
-       static __wrap(kk) {
-         const Rk = Object.create(Yk.prototype);
-         return Rk.__wbg_ptr = kk, bk.register(Rk, Rk.__wbg_ptr, Rk), Rk
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const EE = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (mE => {
+           var XE;
+           if (mE.origin !== EE || "oauth_authentication_discord" !== (null === (XE = mE.data) || void 0 === XE ? void 0 : XE.type)) return;
+           if ("string" !== typeof mE.data.code || !mE.data.code) return void this.failPopup(new eE("Discord authentication was cancelled on Discord"));
+           const uE = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === uE || void 0 === uE || uE(mE.data.code)
+         }))
```

#### 5. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L30-L32` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/197.js#L39-L40) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/197.js#L30-L32)

```diff
-       __destroy_into_raw() {
-         const kk = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, bk.unregister(this), kk
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L34-L36` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/197.js#L42-L45) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/197.js#L34-L36)

```diff
-       free() {
-         const kk = this.__destroy_into_raw();
-         Vk.hzKk(kk, 0)
+       failPopup(EE) {
+         var mE;
+         const XE = this.popupWindowPromiseReject;
+         null === (mE = this.popupWindow) || void 0 === mE || mE.close(), this.resetPopupState(), null === XE || void 0 === XE || XE(EE)
```

#### 7. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L38-L39` → after: `L47-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L47-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/197.js#L47-L112) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/197.js#L38-L39)

```diff
-       get O4() {
-         let kk, Rk;
+       openDiscordOAuthWindow() {
+         const EE = LE.e.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${EE}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
+       }
+       async showDiscordAuthPrompt() {
+         return new Promise(((EE, mE) => {
+           cE.NotificationProvider.showPromptPopup({
+             title: "Discord Login Required",
+             confirmText: "Continue",
+             confirmTooltip: "Open Discord login window",
+             cancelText: "Cancel",
+             cancelTooltip: "Cancel Discord login"
+           }).getResult().then((XE => {
+             !0 === XE ? EE() : mE(new eE("Discord login was cancelled"))
+           })).catch(mE)
+         }))
+ ... (50 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L41-L44` → after: `L114-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L114-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/197.js#L114-L135) · [Before (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/197.js#L41-L44)

```diff
-           const jk = Vk.rwnv(this.__wbg_ptr);
-           return kk = jk[0], Rk = jk[1], qk(jk[0], jk[1])
-         } finally {
-           Vk.csFJ(kk, Rk, 1)
+           const uE = await UE()((async () => {
+             try {
+               return await (0, pE.postJsonWithMetricsCookiesAndJsonResponse)(`${DE.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: mE
+               }, {
+                 retries: 0
+               }, EE.getMetricsCookies())
+             } catch (XE) {
+               if (PE(XE)) throw new(UE().AbortError)(XE);
+               (0, IE.d)(XE)
+             }
+           }), {
+             retries: 3
+           });
+           XE = uE.accessToken, qE.d.setItem(this.bloxdDiscordRefreshTokenKey, uE.refreshToken)
+         } catch (uE) {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L47-L182` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/197.js#L138-L139) · [Before (L47-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/197.js#L47-L182)

```diff
-       get features() {
-         const kk = Vk.oc7I(this.__wbg_ptr);
-         var Rk = Ik(kk[0], kk[1]);
-         return Vk.csFJ(kk[0], 4 * kk[1], 4), Rk
-       }
-       get hooks() {
-         const kk = Vk.Wt5J(this.__wbg_ptr);
-         var Rk = dk(kk[0], kk[1]).slice();
-         return Vk.csFJ(kk[0], 1 * kk[1], 1), Rk
-       }
-       mapValidationMessage(kk, Rk, jk, rk, Yk) {
-         let Qk, wk;
-         try {
-           const yk = Vk.i841(this.__wbg_ptr, kk, Rk, jk, Bk(rk), Bk(Yk));
-           var Tk = yk[0],
-             ck = yk[1];
- ... (120 more removed lines; see GitHub link above)
+       signOut() {
+         this.failPopup(new eE("Signed out of Discord during login")), qE.d.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 10. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L187-L766` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/197.js#L144) · [Before (L187-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/197.js#L187-L766)

```diff
-       let Rk, jk;
-       try {
-         const Qk = Vk.qMVw(kk);
-         var rk = Qk[0],
-           Yk = Qk[1];
-         if (Qk[3]) throw rk = 0, Yk = 0, Xk(Qk[2]);
-         return Rk = rk, jk = Yk, qk(rk, Yk)
-       } finally {
-         Vk.csFJ(Rk, jk, 1)
-       }
-     }
- 
-     function Ck() {
-       return Vk.y3zK() >>> 0
-     }
- 
- ... (564 more removed lines; see GitHub link above)
+       return EE instanceof uE.d && 435 === EE.httpCode && !(0, IE.c)(EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/198.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/198.js#L2)

```diff
- export const ids = [198, 288];
+ export const ids = [198];
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4-L10` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/198.js#L4-L7) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/198.js#L4-L10)

```diff
-   38815: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       CAPPED_COUNTS_VISIT_CAP: () => Qk,
-       reportCappedWasmFailure: () => ck,
-       reportUncappedWasmFailure: () => Tk,
-       reportWasmCrash: () => Yk,
-       reportWasmFailure: () => wk
+   10243: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE,
+       g: () => UE
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L12-L44` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/198.js#L9-L11) · [Before (L12-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/198.js#L12-L44)

```diff
-     var rk = jk(2421);
- 
-     function Yk(kk) {
-       (0, rk.reportClientError)("wasm_load", kk.message, kk.code)
-     }
-     const Qk = rk.MAX_ERRORS_PER_VISIT - 4;
- 
-     function wk(kk, Rk, jk, Yk) {
-       (0, rk.reportClientError)(kk, Rk, jk, !1, rk.MAX_ERRORS_PER_VISIT, {
-         context: Yk
-       })
-     }
- 
-     function Tk(kk, Rk, jk, Yk) {
-       (0, rk.reportClientError)(kk, Rk, jk, !1, 1 / 0, {
-         context: Yk
- ... (17 more removed lines; see GitHub link above)
+     var uE = XE(129);
+     const OE = "AW-16469618203",
+       pE = !(0, uE.isMobileApp)();
```

#### 4. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L47-L499` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/198.js#L14) · [Before (L47-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/198.js#L47-L499)

```diff
-       return wk()('(()=>{var kk={d:(Rk,jk)=>{for(var rk in jk)kk.o(jk,rk)&&!kk.o(Rk,rk)&&Object.defineProperty(Rk,rk,{enumerable:!0,get:jk[rk]})},o:(kk,Rk)=>Object.prototype.hasOwnProperty.call(kk,Rk),r:kk=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(k … [truncated]
-     }
-     var ck = jk(3373),
-       yk = jk(41356),
-       Uk = jk(10114);
-     let Ak = null;
- 
-     function Ck() {
-       return Ak ??= (async () => (0, yk.c)((() => (0, ck.D)(new URL(new URL(new jk.U(jk(41363)).href, globalThis.location?.href).href), (0, Uk.d)("bloxd_wasm_textures", "optional")))))().catch((kk => {
-         throw function(kk, Rk) {
-           return new Error(`${kk}: ${Rk instanceof Error?`${Rk.name}: ${Rk.message}`:String(Rk)}`, {
-             cause: Rk
-           })
-         }((0, ck.F)(kk), kk)
-       })), Ak
-     }
- ... (437 more removed lines; see GitHub link above)
+       pE && window.gtag("config", OE)
```

#### 5. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L503` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/198.js#L18-L20) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/198.js#L503)

```diff
-       return null !== Yk
+       pE && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${OE}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 6. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L506-L508` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/198.js#L23-L25) · [Before (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/198.js#L506-L508)

```diff
-   10114: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk
+   10235: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       BloxdFirebaseSdk: () => LE
```

#### 7. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L510` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/198.js#L27-L33) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/198.js#L510)

```diff
-     var rk = jk(3373);
+     var uE = XE(1225),
+       OE = XE(5875),
+       pE = XE(10243),
+       lE = XE(140),
+       UE = XE(129),
+       DE = XE(2322),
+       qE = XE(2830);
```

#### 8. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L512-L523` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/198.js#L35-L40) · [Before (L512-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/198.js#L512-L523)

```diff
-       bloxd_wasm: () => "98d28265b77a5057e373a661f7a2caa0678147d4d47e3da4620a942b4ed0429d",
-       bloxd_wasm_client: () => "cc40583641b5bee0d03c64c3d1a0ef81fd378238a797cf5d20d5ad6349b535f5",
-       bloxd_wasm_workers: () => "14ff90a2cf0672bb8906091e2285e1c13241fb57ce88eb51e2b3d8a1fd3a9272",
-       bloxd_wasm_models: () => "6b98ce6a128c9a234fc14273598ec118b7ffbe4a697bd5eb6e4c9825a9af51e1",
-       bloxd_wasm_webgpu: () => "da83e0b83a9ca19a4500cdd444647d6bed25eacd5af9927dd35f47e3022aa7af",
-       bloxd_wasm_webgl: () => "5cfe6f748879e889d8af50f31ee0da7ac8af4bea5e23baa841718d049a3daad8",
-       bloxd_wasm_webgl1: () => "57c35e645e7655ace7a199497f3ec667b9519c2f8e40b437d5f5b147ef39391e",
-       bloxd_wasm_replay: () => "3ed44889e63edad7fd7cc3effc96a628c53304f539792417fd701bd63b9b2662",
-       bloxd_wasm_recorder: () => "8ba45dde72694ba340c2709962dfb03b33930b0677f76dfa4605ba8466e11f60",
-       bloxd_wasm_anim: () => "4c020fadd517db97192de43dc408576a662cd60620f91da78aed06591106e044",
-       bloxd_wasm_textures: () => "cb0d618701161dd5ebf7e60d031094649b287fc3147a75f27b6993cdf2df5627",
-       bloxd_wasm_shader_pack: () => "afa960d6520746def8bc5c13c32ce0538aed015788e3831f5235bf0fbe83d084"
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
```

#### 9. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L525-L535` → after: `L42-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L42-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/198.js#L42-L50) · [Before (L525-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/198.js#L525-L535)

```diff
-     var Qk = jk(7623);
- 
-     function wk(kk, Rk) {
-       const jk = Object.prototype.hasOwnProperty.call(Yk, kk) ? Yk[kk]() : void 0;
-       if (void 0 !== jk) return {
-         sha256: jk,
-         onMismatch: () => {
-           (0, Qk.o)(kk, Rk)
-         },
-         onReloaded: () => {
-           (0, Qk.o)(kk, "reload")
+     var IE = XE(2433),
+       cE = XE(2356);
+     class LE {
+       constructor() {}
+       static async setup() {
+         try {
+           return await LE.setupInternal()
+         } catch (EE) {
+           return console.error("Failed to setup Firebase SDK:", EE), null
```

#### 10. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L537-L538` → after: `L52-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L52-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/198.js#L52-L180) · [Before (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/198.js#L537-L538)

```diff
-       };
-       throw new rk.j(`${kk} has no release digest, so this build refuses it`)
+       }
+       static async setupInternal() {
+         const EE = await Promise.all([XE.e(333), XE.e(332)]).then((() => XE(43486))),
+           mE = await Promise.all([XE.e(333), XE.e(334)]).then((() => XE(43503))),
+           ME = await Promise.all([XE.e(333), XE.e(335)]).then((() => XE(43506))),
+           eE = EE.initializeApp({
+             ...CE,
+             measurementId: OE.bloxdGa4MeasurementId
+           });
+         (0, OE.setUpGtag)(), window.gtag("config", OE.bloxdGa4MeasurementId), (0, OE.markBloxdGa4Configured)(), (0, pE.e)();
+         const AE = mE.getAnalytics(eE),
+           PE = {
+             portal: lE.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         mE.setUserProperties(AE, PE);
+ ... (113 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/199.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/199.js#L4-L7)

```diff
-   43970: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => Tk,
-       h: () => ck
+   10250: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       BloxdDiscordActivitySdk: () => HE
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L9-L15` → after: `L8-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L8-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/199.js#L8-L90) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/199.js#L9-L15)

```diff
-     var rk = jk(41356),
-       Yk = jk(43978),
-       Qk = jk(5971),
-       wk = jk(3134);
- 
-     function Tk() {
-       (0, wk.h)() && (0, rk.j)()
+     var uE = XE(10256),
+       OE = XE(449),
+       pE = XE(756),
+       lE = XE(2391),
+       UE = XE(1817),
+       DE = XE(25),
+       qE = XE(1549),
+       CE = XE(148),
+       IE = XE(1530),
+       cE = XE(1580),
+       LE = XE(3089);
+     const ME = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (67 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L17-L19` → after: `L92-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L92-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/199.js#L92-L115) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/199.js#L17-L19)

```diff
- 
-     function ck() {
-       (0, Qk.i)() && (0, Yk.k)()
+     var PE = XE(298);
+     class oE {
+       constructor(EE, mE, XE) {
+         this.fetchCount = EE, this.subscribeToCount = mE, this.onChange = XE, this.count = null
+       }
+       async start() {
+         this.subscribeToCount((EE => {
+           this.set(EE)
+         })).catch((EE => {
+           console.error("Failed to follow the Discord Activity's participants:", EE)
+         }));
+         try {
+           const EE = await this.fetchCount();
+           null === this.count && (this.count = EE)
+         } catch (EE) {
+           console.error("Failed to get the Discord Activity's participants:", EE)
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L21-L37` → after: `L117-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L117-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/199.js#L117-L157) · [Before (L21-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/199.js#L21-L37)

```diff
-   },
-   43998: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => yk,
-       f: () => Uk
-     });
-     var rk = jk(44005),
-       Yk = jk(43951),
-       Qk = jk(6883),
-       wk = jk(1026),
-       Tk = jk(41620),
-       ck = jk(43970);
-     async function yk(kk, Rk) {
-       return await Promise.all([(0, Qk.h)(void 0, !0), (0, wk.k)()]), (0, ck.d)(), (0, ck.h)(), (0, rk.p)(kk, Yk.g, {
-         ...Rk,
-         memoryMaximumBytes: (0, Tk.l)()
- ... (1 more removed lines; see GitHub link above)
+     var JE = XE(2545);
+     class TE {
+       constructor(EE) {
+         this.discordSdk = EE
+       }
+       async getSkus() {
+         const {
+           skus: EE
+         } = await (0, JE.h)("getSkus", this.discordSdk.commands.getSkus()), mE = cE.c.get().getCurrentLanguageCode();
+         return EE.map((EE => {
+           let {
+             id: XE,
+             price: OE
+           } = EE;
+           return {
+             id: XE,
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L39-L325` → after: `L159-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L159-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/199.js#L159-L236) · [Before (L39-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/199.js#L39-L325)

```diff
-     async function Uk() {
-       return await (0, Qk.h)(void 0, !0), (0, rk.u)((0, Tk.l)())
-     }
-   },
-   43967: (kk, Rk, jk) => {
-     kk.exports = jk.p + "static/media/bloxd_wasm_models_bg.5725eb8f79ca69bbd0fe.wasm"
-   },
-   43958: (kk, Rk, jk) => {
-     kk.exports = jk.p + "static/media/bloxd_wasm_workers_bg.3b35e6de51488d47b83e.wasm"
-   },
-   44005: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => bk,
-       g: () => lk,
-       j: () => Kk,
-       n: () => Lk,
- ... (271 more removed lines; see GitHub link above)
+     var yE = function(EE) {
+         return EE.APPLICATION_COMMANDS = "applications.commands", EE.IDENTIFY = "identify", EE.GUILDS = "guilds", EE.READ_DM_CHANNELS = "dm_channels.read", EE.WRITE_ACTIVITIES = "rpc.activities.write", EE
+       }(yE || {}),
+       bE = function(EE) {
+         return EE[EE.PLAYING = 0] = "PLAYING", EE
+       }(bE || {});
+     class HE {
+       constructor(EE) {
+         this.discordSdk = EE, this.guildNameCache = {}, this.startTime = Date.now(), this.cachedAccessToken = null, this.activityUpdateId = 0, this.authenticatedAccessToken = null, this.presence = null, this.participants = new oE((async () => {
+           const {
+             participants: EE
+           } = await (0, JE.h)("getActivityInstanceConnectedParticipants", this.discordSdk.commands.getActivityInstanceConnectedParticipants());
+           return EE.length
+         }), (EE => (0, JE.h)("subscribe", this.discordSdk.subscribe("ACTIVITY_INSTANCE_PARTICIPANTS_UPDATE", (mE => {
+           let {
+             participants: XE
+ ... (62 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L327-L658` → after: `L238-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/199.js#L238-L242) · [Before (L327-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/199.js#L327-L658)

```diff
-             Qk = () => {
-               (0, rk.m)((0, rk.f)((kk => {
-                 const Rk = () => {
-                   const jk = Yk?.core;
-                   if (void 0 === jk) return void kk();
-                   const Qk = () => {
-                     Yk?.core === jk ? kk() : Rk()
-                   };
-                   (0, rk.m)(jk, Qk, Qk)
-                 };
-                 Rk()
-               })), jk, jk)
-             };
-           (0, rk.m)(Rk, Qk, Qk)
-         })), kk);
-       return Yk.optional = wk(jk), jk
- ... (316 more removed lines; see GitHub link above)
+             timestamps: {
+               start: this.startTime
+             },
+             party: null === uE ? void 0 : {
+               size: uE
```

#### 7. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L661-L663` → after: `L245-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L245-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/199.js#L245-L304) · [Before (L661-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/199.js#L661-L663)

```diff
-         }, {
-           __proto__: null
-         });
+         })).catch((mE => {
+           console.error(`Failed to update Discord activity rich presence with description="${EE}":`, mE)
+         }))
+       }
+       async invite(EE, mE) {
+         try {
+           return await (0, JE.h)("openInviteDialog", this.discordSdk.commands.openInviteDialog()), "dialog"
+         } catch (uE) {
+           console.log("Discord's invite dialog didn't open, so sharing a link instead:", uE)
+         }
+         const {
+           success: XE
+         } = await (0, JE.h)("shareLink", this.discordSdk.commands.shareLink({
+           message: mE,
+           custom_id: null !== EE && void 0 !== EE ? EE : void 0
+         }));
+ ... (44 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L665-L666` → after: `L306-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L306-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/199.js#L306-L326) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/199.js#L665-L666)

```diff
-       }(),
-       pk = function() {
+       }
+       getCachedAccessToken() {
+         return this.cachedAccessToken
+       }
+       setCachedAccessToken(EE) {
+         this.cachedAccessToken = EE
+       }
+       isAuthenticatedWith(EE) {
+         return this.authenticatedAccessToken === EE
+       }
+       registerGuild(EE, mE) {
+         this.guildNameCache[EE] = mE
+       }
+       async authenticate(EE) {
+         await (0, JE.h)("authenticate", this.discordSdk.commands.authenticate({
+           access_token: EE
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L668-L701` → after: `L328-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L328-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/199.js#L328-L386) · [Before (L668-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/199.js#L668-L701)

```diff
-           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== ak && (0, ck.i)(nk, "Response", !0) && (0, ck.i)(Kk, "ReadableStream", !0) && (0, ck.i)(ak.enqueue, "enqueue") && (0, ck.i)(ak.close, "close") && (0, ck.i)(ak.e … [truncated]
-         } catch {
-           return !1
-         }
-       }();
-     async function zk(kk, Rk, jk, wk, Tk, ck, yk) {
-       const Uk = new qk(Rk),
-         {
-           controller: Ak,
-           compiled: Ck
-         } = function(kk) {
-           try {
-             let kk;
-             const Rk = new Kk({
-                 __proto__: null,
-                 start(Rk) {
- ... (18 more removed lines; see GitHub link above)
+           const {
+             locale: EE
+           } = await (0, JE.h)("userSettingsGetLocale", this.discordSdk.commands.userSettingsGetLocale());
+           return EE
+         } catch (EE) {
+           return console.error("Failed to get user locale from Discord:", EE), null
+         }
+       }
+       async getChannelName(EE) {
+         return (0, JE.h)("getChannel", this.discordSdk.commands.getChannel({
+           channel_id: EE
+         })).then((EE => EE.name)).catch((() => "Your Current Discord Chat"))
+       }
+       async getDiscordContextFromChannelId(EE) {
+         const mE = await this.getChannelName(EE);
+         return OE.k.from({
+ ... (43 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L703-L920` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/199.js#L388) · [Before (L703-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/199.js#L703-L920)

```diff
-         }(kk),
-         {
-           enqueue: Ek,
-           close: Gk,
-           error: Lk
-         } = ak,
-         Dk = kk => {
-           try {
-             Sk(Lk, Ak, [kk])
-           } catch {}
-         };
-       let bk = 0;
-       const Bk = (jk, rk) => {
-         if (bk + rk > Rk) throw new Error(`${kk} decoded past its module's ${Rk} bytes`);
-         Sk(Yk.Z, new Yk.n(Uk), [new Yk.n(jk), bk]);
-         try {
- ... (202 more removed lines; see GitHub link above)
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (239 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4-L22` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L4) · [Before (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L4-L22)

```diff
-   38822: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       d: () => wk,
-       e: () => Qk
-     });
-     var rk = jk(975),
-       Yk = jk(38831);
- 
-     function Qk() {
-       var kk;
-       return null !== (kk = (0, rk.w)()) && void 0 !== kk ? kk : "unknown"
-     }
- 
-     function wk(kk, Rk, jk, rk, Qk) {
-       const wk = null === Rk ? "untimed" : `${Math.round(Rk)} ms`;
-       return `frames stalled, ${jk}, gpu ${(0,Yk.c)(Qk)}, blocking ${wk}, drawn ${Math.round(kk)} ms apart, timers ${rk.timers}, timer gap ${Math.round(rk.longestGapMs)} ms`
- ... (3 more removed lines; see GitHub link above)
+   10256: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L25-L26` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L8-L13) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L25-L26)

```diff
-       f: () => ck,
-       g: () => wk,
+       i: () => Pl,
+       m: () => ZX
+     });
+     var uE = {};
+     XE.r(uE), XE.d(uE, {
+       d: () => xu,
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L28-L30` → after: `L15-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L15-L32) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L28-L30)

```diff
-       l: () => Ak,
-       p: () => Ek,
-       t: () => Ck
+       g: () => Fu,
+       n: () => Qu,
+       r: () => zu,
+       s: () => CO,
+       u: () => Ru,
+       t: () => Bu,
+       x: () => LO,
+       y: () => OO,
+       B: () => cO,
+       C: () => Su,
+       F: () => iu,
+       H: () => lO,
+       K: () => qO,
+       L: () => IO,
+       Q: () => su,
+       P: () => gu,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L32-L33` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L34) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L32-L33)

```diff
-     var rk = jk(933),
-       Yk = jk(7094);
+     var OE = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L36` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L37) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L36)

```diff
-       return wk(kk) === rk.c.gameOrPluginOnPlayerAuthRejected.code
+       return EE && EE.__esModule && Object.prototype.hasOwnProperty.call(EE, "default") ? EE.default : EE
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L39-L42` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L46) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L39-L42)

```diff
-     function wk(kk) {
-       return "object" === typeof kk && null !== kk ? kk.code : void 0
-     }
-     const Tk = new Set([rk.c.failedConnectionArgs.code, rk.c.failedConnectionArgs2.code, rk.c.failedConnectionArgs4.code, rk.c.failedConnectionArgs5.code]);
+         function uE() {}
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L44-L47` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L48-L50) · [Before (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L44-L47)

```diff
-     function ck(kk) {
-       return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Tk.has(kk.code)
-     }
-     let yk = 0;
+         function OE(EE, mE, XE) {
+           this.eI = EE, this.context = mE, this.once = XE || !1
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L49-L51` → after: `L52-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L52-L57) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L49-L51)

```diff
-     function Uk() {
-       return yk++, 1 === yk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
-     }
+         function pE(EE, mE, uE, pE, lE) {
+           if ("function" !== typeof uE) throw new TypeError("The listener must be a function");
+           var UE = new OE(uE, pE || EE, lE),
+             DE = XE ? XE + mE : mE;
+           return EE._events[DE] ? EE._events[DE].eI ? EE._events[DE] = [EE._events[DE], UE] : EE._events[DE].push(UE) : (EE._events[DE] = UE, EE._eventsCount++), EE
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L53-L56` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L59-L61) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L53-L56)

```diff
-     function Ak(kk) {
-       var Rk;
-       return null !== (Rk = Object.keys(Yk.d).find((Rk => Yk.d[Rk] === kk))) && void 0 !== Rk ? Rk : null
-     }
+         function lE(EE, mE) {
+           0 === --EE._eventsCount ? EE._events = new uE : delete EE._events[mE]
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L58-L87` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L63-L64) · [Before (L58-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L58-L87)

```diff
-     function Ck(kk) {
-       return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Ek = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   38831: (kk, Rk, jk) => {
-     function rk(kk) {
-       return String(kk).replace(/\d/g, (kk => String.fromCharCode(97 + Number(kk))))
-     }
-     jk.d(Rk, {
-       c: () => rk
- ... (14 more removed lines; see GitHub link above)
+         function UE() {
+           this._events = new uE, this._eventsCount = 0
```

#### 11. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L90-L95` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L215-L216) · [Before (L90-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L90-L95)

```diff
-       get open() {
-         return null !== this.startMs && !this.over
-       }
-       start(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "boot";
-         return null === this.startMs && !this.over && (this.startMs = kk, this.step = jk, this.stepAtMs = kk, Rk || this.show(kk), !0)
+       get errors() {
+         return this.issues
```

#### 12. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L97-L98` → after: `L218-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L218-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L218-L244) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L97-L98)

```diff
-       reach(kk, Rk) {
-         !this.open || Yk.indexOf(kk) <= Yk.indexOf(this.step) || (this.step = kk, this.stepAtMs = Rk, this.stepVisibleMs = 0, null !== this.visibleFromMs && (this.visibleMs += Math.max(Rk - this.visibleFromMs, 0), this.visibleFromMs = Rk, this.gap.restart(Rk)))
+       format(EE) {
+         const mE = EE || function(EE) {
+             return EE.message
+           },
+           XE = {
+             _errors: []
+           },
+           uE = EE => {
+             for (const OE of EE.issues)
+               if ("invalid_union" === OE.code) OE.unionErrors.map(uE);
+               else if ("invalid_return_type" === OE.code) uE(OE.returnTypeError);
+             else if ("invalid_arguments" === OE.code) uE(OE.argumentsError);
+             else if (0 === OE.path.length) XE._errors.push(mE(OE));
+             else {
+               let EE = XE,
+                 uE = 0;
+ ... (11 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L100-L101` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L246-L247) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L100-L101)

```diff
-       pageShown(kk) {
-         this.open && null === this.visibleFromMs && this.show(kk)
+       static assert(EE) {
+         if (!(EE instanceof eE)) throw new Error(`Not a ZodError: ${EE}`)
```

#### 14. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L103-L104` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L249-L250) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L103-L104)

```diff
-       done() {
-         this.over || (this.over = !0, this.stopFrames(), this.gap.stop(), this.onOver())
+       toString() {
+         return this.message
```

#### 15. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L106-L127` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L252-L253) · [Before (L106-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L106-L127)

```diff
-       end(kk, Rk) {
-         var jk, rk, Yk, Qk;
-         const wk = this.startMs;
-         if (null === wk || this.over) return null;
-         const Tk = null === this.visibleFromMs ? 0 : Math.max(Rk - this.visibleFromMs, 0);
-         if (this.visibleMs + Tk < 2e3) return "hidden" !== kk ? this.done() : null !== this.visibleFromMs && (this.hide(Rk), this.hides++), null;
-         const ck = null === this.visibleFromMs ? null : this.gap.seen(Rk),
-           yk = {
-             end: kk,
-             step: this.step,
-             stepVisibleMs: this.stepVisibleMs + Tk,
-             visibleMs: this.visibleMs + Tk,
-             waitedMs: Math.max(Rk - wk, 0),
-             stepWaitedMs: Math.max(Rk - this.stepAtMs, 0),
-             hides: this.hides,
-             page: null === ck ? "" : this.gap.words(!1, Rk),
- ... (6 more removed lines; see GitHub link above)
+       get message() {
+         return JSON.stringify(this.issues, DE.jsonStringifyReplacer, 2)
```

#### 16. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L129-L130` → after: `L255-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L255-L256) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L129-L130)

```diff
-       show(kk) {
-         this.visibleFromMs = kk, this.gap.restart(kk), this.frameId ??= this.frames.request(this.onFrame)
+       get isEmpty() {
+         return 0 === this.issues.length
```

#### 17. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L132-L135` → after: `L258-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L258-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L258-L266) · [Before (L132-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L132-L135)

```diff
-       hide(kk) {
-         if (null === this.visibleFromMs) return;
-         const Rk = Math.max(kk - this.visibleFromMs, 0);
-         this.visibleMs += Rk, this.stepVisibleMs += Rk, this.visibleFromMs = null, this.stopFrames(), this.gap.pause()
+       flatten() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EE => EE.message;
+         const mE = {},
+           XE = [];
+         for (const uE of this.issues) uE.path.length > 0 ? (mE[uE.path[0]] = mE[uE.path[0]] || [], mE[uE.path[0]].push(EE(uE))) : XE.push(EE(uE));
+         return {
+           formErrors: XE,
+           fieldErrors: mE
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L137-L138` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L268-L269) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L137-L138)

```diff
-       stopFrames() {
-         null !== this.frameId && (this.frames.cancel(this.frameId), this.frameId = null)
+       get formErrors() {
+         return this.flatten()
```

#### 19. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L141-L170` → after: `L272-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L272-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L272-L326) · [Before (L141-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L141-L170)

```diff
- 
-     function wk(kk, Rk) {
-       const jk = [
-         ["", `boot unshown, ${kk.step}, ended ${kk.end}`], ...Rk.matchmaking ? [
-           [", ", "matchmaking"]
-         ] : [], ...Rk.pack ? [
-           [", ", "pack"]
-         ] : [], ..."none" === Rk.videoAd ? [] : [
-           [", ", `ad:${Rk.videoAd}`]
-         ],
-         [", ", `step visible ${(0,rk.i)(kk.stepVisibleMs)}`],
-         [", ", `visible ${(0,rk.i)(kk.visibleMs)}`], ...kk.page.split(" ").filter((kk => "" !== kk)).map(((kk, Rk) => [0 === Rk ? ", " : " ", kk])), [", ", `waited ${(0,rk.i)(kk.waitedMs)}`], ...kk.hides > 0 ? [
-           [", ", "hid"]
-         ] : []
-       ];
-       return (0, rk.f)(jk)
- ... (14 more removed lines; see GitHub link above)
+     eE.create = EE => new eE(EE);
+     const AE = (EE, mE) => {
+       let XE;
+       switch (EE.code) {
+         case ME.invalid_type:
+           XE = EE.received === cE.undefined ? "Required" : `Expected ${EE.expected}, received ${EE.received}`;
+           break;
+         case ME.invalid_literal:
+           XE = `Invalid literal value, expected ${JSON.stringify(EE.expected,DE.jsonStringifyReplacer)}`;
+           break;
+         case ME.unrecognized_keys:
+           XE = `Unrecognized key(s) in object: ${DE.joinValues(EE.keys,", ")}`;
+           break;
+         case ME.invalid_union:
+           XE = "Invalid input";
+           break;
+ ... (39 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L172-L173` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L328) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L172-L173)

```diff
-         text: (Rk ? kk.slice(0, -rk.j.length) : kk) || null,
-         dropsCache: Rk
+         message: XE
```

#### 21. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L175-L176` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L330-L331) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L175-L176)

```diff
-     }
-     const wk = "Either your internet isn't working or this is a bug.";
+     };
+     let PE = AE;
```

#### 22. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L178-L180` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L333-L334) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L178-L180)

```diff
-     function Tk(kk, Rk) {
-       const jk = yk(kk);
-       return null !== jk.name && "" === rk.c[jk.name].text && null !== Rk ? Rk : jk.reason
+     function oE() {
+       return PE
```

#### 23. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L182-L195` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L336) · [Before (L182-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L182-L195)

```diff
-     const ck = "You were removed from the game.";
- 
-     function yk(kk) {
-       var Rk;
-       let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const Qk = null !== (Rk = Object.keys(rk.c).find((Rk => rk.c[Rk].code === kk))) && void 0 !== Rk ? Rk : null;
-       if (null === Qk) return {
-         code: kk,
-         name: Qk,
-         reason: null !== jk && void 0 !== jk ? jk : `${wk}\nCode: ${kk}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
+     const JE = EE => {
```

#### 24. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L197-L199` → after: `L338-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L338-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L338-L356) · [Before (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L197-L199)

```diff
-         text: Tk,
-         canReconnect: yk = !1
-       } = rk.c[Qk], Uk = kk === rk.c.outdatedVersion.code || kk === rk.c.loadRecaptchaError.code;
+         data: mE,
+         path: XE,
+         errorMaps: uE,
+         issueData: OE
+       } = EE, pE = [...XE, ...OE.path || []], lE = {
+         ...OE,
+         path: pE
+       };
+       if (void 0 !== OE.message) return {
+         ...OE,
+         path: pE,
+         message: OE.message
+       };
+       let UE = "";
+       const DE = uE.filter((EE => !!EE)).slice().reverse();
+       for (const qE of DE) UE = qE(lE, {
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L201-L221` → after: `L358-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L358-L360) · [Before (L201-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L201-L221)

```diff
-         code: kk,
-         name: Qk,
-         reason: "" !== Tk ? Tk : null !== jk && void 0 !== jk ? jk : kk === rk.c.gameOrPluginKick.code ? ck : `Code: ${kk}`,
-         canReconnect: yk,
-         automaticallyReconnect: (0, Yk.v)(kk),
-         requiresRefresh: Uk
-       }
-     }
-   },
-   41673: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => rk,
-       g: () => Uk,
-       j: () => wk,
-       m: () => Yk,
-       n: () => Tk,
- ... (5 more removed lines; see GitHub link above)
+         ...OE,
+         path: pE,
+         message: UE
```

#### 26. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L223-L233` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L362) · [Before (L223-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L223-L233)

```diff
-     }
- 
-     function Yk(kk) {
-       return kk instanceof RangeError && /call stack/i.test(kk.message) || kk instanceof Error && "InternalError" === kk.name && /recursion/i.test(kk.message)
-     }
-     const Qk = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function wk(kk) {
-       var Rk;
-       return kk instanceof WebAssembly.RuntimeError || kk instanceof rk || Yk(kk) && Qk.test(null !== (Rk = kk.stack) && void 0 !== Rk ? Rk : "")
-     }
+     };
```

#### 27. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L236-L237` → after: `L365-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L365-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L365-L372) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L236-L237)

```diff
-       if (wk(kk)) throw kk;
-       console.error(Rk, kk)
+       const XE = oE(),
+         uE = JE({
+           issueData: mE,
+           data: EE.data,
+           path: EE.path,
+           errorMaps: [EE.common.contextualErrorMap, EE.schemaErrorMap, XE, XE === AE ? void 0 : AE].filter((EE => !!EE))
+         });
+       EE.common.issues.push(uE)
```

#### 28. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L239-L241` → after: `L374-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L374-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L374-L422) · [Before (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L239-L241)

```diff
- 
-     function ck(kk, Rk, jk, Yk, Qk) {
-       if (Rk % Yk !== 0 || Rk + jk > kk.byteLength) throw new rk(`${Qk}: ${jk} bytes at ${Rk}, ${Yk}-aligned, outside ${kk.byteLength} bytes of memory`)
+     class yE {
+       constructor() {
+         this.value = "valid"
+       }
+       JF() {
+         "valid" === this.value && (this.value = "JF")
+       }
+       abort() {
+         "aborted" !== this.value && (this.value = "aborted")
+       }
+       static mergeArray(EE, mE) {
+         const XE = [];
+         for (const uE of mE) {
+           if ("aborted" === uE.status) return bE;
+           "JF" === uE.status && EE.JF(), XE.push(uE.value)
+         }
+ ... (33 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L244-L245` → after: `L440-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L440-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L440-L442) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L244-L245)

```diff
-     function yk(kk, Rk, jk, rk, Yk) {
-       return 0 === jk ? null : (ck(Rk, jk, rk * kk.BYTES_PER_ELEMENT, kk.BYTES_PER_ELEMENT, Yk), new kk(Rk, jk, rk))
+     function iE(EE, mE, XE, uE) {
+       if ("function" === typeof mE ? EE !== mE || !uE : !mE.has(EE)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return mE.get(EE)
```

#### 30. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L249-L266` → after: `L446-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L446-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L446-L462) · [Before (L249-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L249-L266)

```diff
-       return 0 === Rk ? null : (ck(kk, Rk, jk, rk, Yk), new DataView(kk, Rk, jk))
-     }
-   },
-   41792: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => rk
-     });
-     const rk = {
-       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
-       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
-       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
-       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
-       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
-       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
-       destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
-       destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
- ... (2 more removed lines; see GitHub link above)
+       if ("function" === typeof mE ? EE !== mE || !OE : !mE.has(EE)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return mE.set(EE, XE), XE
+     }
+     var RE, BE, fE;
+     "function" === typeof SuppressedError && SuppressedError,
+       function(EE) {
+         EE.errToObj = EE => "string" === typeof EE ? {
+           message: EE
+         } : EE || {}, EE.toString = EE => "string" === typeof EE ? EE : null === EE || void 0 === EE ? void 0 : EE.message
+       }(RE || (RE = {}));
+     class KE {
+       constructor(EE, mE, XE, uE) {
+         this._cachedPath = [], this.parent = EE, this.data = mE, this._path = XE, this._key = uE
+       }
+       get path() {
+         return this._cachedPath.length || (this._key instanceof Array ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L268-L281` → after: `L464-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L464-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L464-L478) · [Before (L268-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L268-L281)

```diff
-   },
-   41654: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       b: () => Gk,
-       d: () => Lk,
-       f: () => Ck,
-       h: () => Ak
-     });
-     const rk = 2e3,
-       Yk = "unavailable";
-     let Qk = () => Promise.resolve().then((() => jk(2428))),
-       wk = null,
-       Tk = null,
-       ck = yk();
+     const gE = (EE, mE) => {
+       if (QE(mE)) return {
+         success: !0,
+         data: mE.value
+       };
+       if (!EE.common.issues.length) throw new Error("Validation failed but no issues detected.");
+       return {
+         success: !1,
+         get error() {
+           if (this._error) return this._error;
+           const mE = new eE(EE.common.issues);
+           return this._error = mE, this._error
+         }
+       }
+     };
```

#### 32. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L283-L284` → after: `L480-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L480-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L480-L492) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L283-L284)

```diff
-     function yk() {
-       let kk = () => {};
+     function WE(EE) {
+       if (!EE) return {};
+       const {
+         errorMap: mE,
+         invalid_type_error: XE,
+         required_error: uE,
+         description: OE
+       } = EE;
+       if (mE && (XE || uE)) throw new Error('Can\'t use "invalid_type_error" or "required_error" in conjunction with custom error map.');
+       if (mE) return {
+         errorMap: mE,
+         description: OE
+       };
```

#### 33. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L286-L288` → after: `L494-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L494-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L494-L506) · [Before (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L286-L288)

```diff
-         promise: new Promise((Rk => {
-           kk = () => {
-             Rk(null)
+         errorMap: (mE, OE) => {
+           var pE, lE;
+           const {
+             message: UE
+           } = EE;
+           return "invalid_enum_value" === mE.code ? {
+             message: null !== UE && void 0 !== UE ? UE : OE.defaultError
+           } : "undefined" === typeof OE.data ? {
+             message: null !== (pE = null !== UE && void 0 !== UE ? UE : uE) && void 0 !== pE ? pE : OE.defaultError
+           } : "invalid_type" !== mE.code ? {
+             message: OE.defaultError
+           } : {
+             message: null !== (lE = null !== UE && void 0 !== UE ? UE : XE) && void 0 !== lE ? lE : OE.defaultError
```

#### 34. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L290-L291` → after: `L508-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L508-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L508-L509) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L290-L291)

```diff
-         })),
-         resolve: kk
+         },
+         description: OE
```

#### 35. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L294-L301` → after: `L512-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L512-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L512-L616) · [Before (L294-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L294-L301)

```diff
- 
-     function Uk() {
-       if (null === wk) {
-         const kk = Qk();
-         wk = kk, kk.then((Rk => {
-           wk === kk && (Tk = Rk)
-         }), (() => {
-           wk === kk && (wk = null)
+     class xE {
+       constructor(EE) {
+         this.spa = this.safeParseAsync, this._def = EE, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+       }
+       get description() {
+         return this._def.description
+       }
+       _getType(EE) {
+         return LE(EE.data)
+       }
+       _getOrReturnCtx(EE, mE) {
+         return mE || {
+           common: EE.parent.common,
+           data: EE.data,
+           parsedType: LE(EE.data),
+           schemaErrorMap: this._def.errorMap,
+ ... (89 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L304` → after: `L619-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L619-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L619-L708) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L304)

```diff
-       return wk
+       refinement(EE, mE) {
+         return this._refinement(((XE, uE) => !!EE(XE) || (uE.addIssue("function" === typeof mE ? mE(XE, uE) : mE), !1)))
+       }
+       _refinement(EE) {
+         return new Km({
+           schema: this,
+           typeName: rm.ZodEffects,
+           effect: {
+             type: "refinement",
+             refinement: EE
+           }
+         })
+       }
+       superRefine(EE) {
+         return this._refinement(EE)
+       }
+ ... (74 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L307-L308` → after: `L724-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L724-L726) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L307-L308)

```diff
-     function Ak() {
-       Uk().catch((() => {}))
+     function tE(EE) {
+       let mE = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
+       return EE.precision ? mE = `${mE}\\.\\d{${EE.precision}}` : null == EE.precision && (mE = `${mE}(\\.\\d+)?`), mE
```

#### 38. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L311-L312` → after: `L729-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L729-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L729-L732) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L311-L312)

```diff
-     function Ck() {
-       ck.resolve()
+     function Em(EE) {
+       let mE = `${dE}T${tE(EE)}`;
+       const XE = [];
+       return XE.push(EE.local ? "Z?" : "Z"), EE.offset && XE.push("([+-]\\d{2}:?\\d{2})"), mE = `${mE}(${XE.join("|")})`, new RegExp(`^${mE}$`)
```

#### 39. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L315-L327` → after: `L735-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L735-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L735-L895) · [Before (L315-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L315-L327)

```diff
-     function Ek(kk, Rk, jk, rk) {
-       if (null === kk) return {
-         errorKind: Rk,
-         fingerprint: Yk,
-         dedupe: `${Rk}|${rk}`
-       };
-       const {
-         fingerprint: Qk
-       } = kk.clientErrorKey(Rk, jk, rk);
-       return {
-         errorKind: Rk,
-         fingerprint: Qk,
-         dedupe: Qk
+     function mm(EE, mE) {
+       return !("v4" !== mE && mE || !kE.test(EE)) || !("v6" !== mE && mE || !rE.test(EE))
+     }
+     class Xm extends xE {
+       _parse(EE) {
+         this._def.coerce && (EE.data = String(EE.data));
+         if (this._getType(EE) !== cE.string) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.string,
+             received: mE.parsedType
+           }), bE
+         }
+         const mE = new yE;
+         let XE;
+ ... (145 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L329-L346` → after: `L897-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L897-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L897-L902) · [Before (L329-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L329-L346)

```diff
-     }
- 
-     function Gk(kk, Rk, jk, rk) {
-       return null === Tk ? rk ? (Ak(), Ek(null, kk, Rk, jk)) : null : Ek(Tk, kk, Rk, jk)
-     }
-     async function Lk(kk, Rk, jk) {
-       let Yk;
-       const Qk = new Promise((kk => {
-         Yk = setTimeout((() => {
-           kk(null)
-         }), rk)
-       }));
-       try {
-         return Ek(await Promise.race([Uk(), Qk, ck.promise]), kk, Rk, jk)
-       } catch {
-         return Ek(null, kk, Rk, jk)
- ... (2 more removed lines; see GitHub link above)
+       _regex(EE, mE, XE) {
+         return this.refinement((mE => EE.test(mE)), {
+           validation: mE,
+           code: ME.invalid_string,
+           ...RE.errToObj(XE)
+         })
```

#### 41. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L348-L712` → after: `L904-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L904-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L904-L908) · [Before (L348-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L348-L712)

```diff
-     }
-   },
-   41650: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       BUILT_IN_ANIMATIONS_SITE: () => YR,
-       CAMERA_DIRECTOR_SITE: () => UR,
-       CORE_ERRORS_SITE: () => hk,
-       EVENT_OVERFLOW_SITE: () => rR,
-       FIRST_VIEW_SITE: () => TR,
-       GraphicsLostError: () => Cj,
-       HIDDEN_KILL_RETRY_WORDS: () => cr,
-       JOIN_SITE: () => ek,
-       LEAVE_SITE: () => Wk,
-       MAIN_THREAD_SITE: () => cR,
-       MODEL_FEED_SITE: () => Ok,
-       MODEL_POOL_SITE: () => Mk,
- ... (349 more removed lines; see GitHub link above)
+       _addCheck(EE) {
+         return new Xm({
+           ...this._def,
+           checks: [...this._def.checks, EE]
+         })
```

#### 42. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L714-L758` → after: `L910-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L910-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L910-L914) · [Before (L714-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L714-L758)

```diff
-       return Ek
-     }
- 
-     function uR(kk) {
-       eR("counts", (async () => {
-         const {
-           peekVisitSessionId: Rk
-         } = await Promise.resolve().then((() => jk(1245)));
-         null !== Rk() && (await kk(), XR = !0)
-       }))
-     }
- 
-     function PR() {
-       Promise.all([Promise.resolve().then((() => jk(1245))), jk.e(288).then((() => jk(38815)))]).catch((kk => {
-         console.warn(`${mk} the counts' modules didn't load ahead`, kk)
-       }))
- ... (29 more removed lines; see GitHub link above)
+       email(EE) {
+         return this._addCheck({
+           kind: "email",
+           ...RE.errToObj(EE)
+         })
```

#### 43. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L760-L771` → after: `L916-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L916-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L916-L920) · [Before (L760-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L760-L771)

```diff
-     }
- 
-     function eR(kk, Rk) {
-       try {
-         const jk = Rk().catch((Rk => {
-           console.warn(`${mk} could not send the report to ${kk}`, Rk)
-         })).finally((() => {
-           iR.delete(jk)
-         }));
-         iR.add(jk)
-       } catch (jk) {
-         console.warn(`${mk} could not send the report to ${kk}`, jk)
+       url(EE) {
+         return this._addCheck({
+           kind: "url",
+           ...RE.errToObj(EE)
+         })
```

#### 44. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L773-L789` → after: `L922-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L922-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L922-L926) · [Before (L773-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L773-L789)

```diff
-     }
-     async function WR(kk) {
-       let Rk;
-       (0, Gk.f)();
-       const jk = new Promise((jk => {
-         Rk = setTimeout(jk, kk)
-       }));
-       await Promise.race([OR(), jk]), clearTimeout(Rk)
-     }
-     async function OR() {
-       if (await Promise.allSettled([...iR]), XR) try {
-         const {
-           flushClientAnalyticsEvents: kk
-         } = await Promise.resolve().then((() => jk(2009)));
-         await kk()
-       } catch (kk) {
- ... (1 more removed lines; see GitHub link above)
+       emoji(EE) {
+         return this._addCheck({
+           kind: "emoji",
+           ...RE.errToObj(EE)
+         })
```

#### 45. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L791-L858` → after: `L928-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L928-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L928-L931) · [Before (L791-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L791-L858)

```diff
-     }
-     async function MR() {
-       for (; iR.size > 0;) await Promise.allSettled([...iR])
-     }
- 
-     function kj() {
-       JR.clear(), NR = 0, XR = !1, LR = 0, DR.clear(), vR = 0, fR.clear(), (0, Dk.T)()
-     }
- 
-     function Rj(kk) {
-       const Rk = "object" === typeof kk && null !== kk ? kk.type : kk;
-       return "string" !== typeof Rk ? "sky not named" : `sky ${JSON.stringify(Array.from(Rk).slice(0,ER).join(""))}`
-     }
- 
-     function jj(kk, Rk, jk, rk, Yk) {
-       vR += Rk;
- ... (52 more removed lines; see GitHub link above)
+       uuid(EE) {
+         return this._addCheck({
+           kind: "uuid",
+           ...RE.errToObj(EE)
```

#### 46. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L861-L888` → after: `L934-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L934-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L934-L938) · [Before (L861-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L861-L888)

```diff
-     }
- 
-     function rj(kk, Rk) {
-       const jk = {
-           ...kk
-         },
-         rk = "link_read" === kk.twinsCall ? (0, Dk.W)(Rk) : null;
-       null !== rk && (jk.twinsProgram = rk);
-       const Yk = (0, Uk.f)();
-       return null !== Yk && (jk.gpuFamily = Yk), jk
-     }
- 
-     function Yj(kk) {
-       if (kk !== Lk.D.AudioUnknownSound && kk !== Lk.D.PresentationClipUnplayable) return !1;
-       const {
-         gameNameWithVariation: Rk,
- ... (12 more removed lines; see GitHub link above)
+       nanoid(EE) {
+         return this._addCheck({
+           kind: "nanoid",
+           ...RE.errToObj(EE)
+         })
```

#### 47. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L890-L966` → after: `L940-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L940-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L940-L944) · [Before (L890-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L890-L966)

```diff
-     }
- 
-     function wj(kk, Rk, jk) {
-       if (kk === Lk.D.RenderDeviceLost) return null !== jk && void 0 !== jk ? jk : 0 !== (Rk & Lk.L.RESTORE_UNHELD) ? "restoreUnheld" : void 0
-     }
- 
-     function Tj(kk, Rk) {
-       return kk === Lk.D.JobsHeapGaveUp ? "meshHeap" : (0, Dk.t)(kk, Rk) ? "linksReadAfterView" : (0, Dk.o)(kk, Rk) ? "linkCensus" : "coreError"
-     }
- 
-     function cj(kk) {
-       return (0, Vk.m)(kk instanceof sk.d ? kk.trap : kk, Xk.w, Xk.T)
-     }
- 
-     function yj(kk, Rk, jk) {
-       return Aj(kk, Rk, jk, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}, !0)
- ... (61 more removed lines; see GitHub link above)
+       cuid(EE) {
+         return this._addCheck({
+           kind: "cuid",
+           ...RE.errToObj(EE)
+         })
```

#### 48. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L968-L1075` → after: `L946-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L946-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L946-L1136) · [Before (L968-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L968-L1075)

```diff
-     }
- 
-     function Lj(kk, Rk, jk) {
-       return sR({
-         kind: "recovered",
-         code: "reprobed" === kk ? "no_backend_reprobed" : "no_backend_wasm_reload",
-         site: gk,
-         fatal: !1,
-         message: jk,
-         details: {
-           ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
-           decline: Rk,
-           step: kk
-         }
-       })
-     }
- ... (92 more removed lines; see GitHub link above)
+       cuid2(EE) {
+         return this._addCheck({
+           kind: "cuid2",
+           ...RE.errToObj(EE)
+         })
+       }
+       ulid(EE) {
+         return this._addCheck({
+           kind: "ulid",
+           ...RE.errToObj(EE)
+         })
+       }
+       base64(EE) {
+         return this._addCheck({
+           kind: "base64",
+           ...RE.errToObj(EE)
+ ... (175 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1084-L1107` → after: `L1141-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1141-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1141-L1144) · [Before (L1084-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1084-L1107)

```diff
-       const jk = (0, uk.k)(kk),
-         rk = {
-           wasmBuild: Rk.wasm,
-           clientVersion: Rk.client
-         },
-         Yk = kk instanceof nj ? {
-           text: (0, fk.s)(),
-           reload: !1,
-           stillBlocked: null
-         } : void 0,
-         Qk = (0, Zk.i)(kk),
-         wk = "expected" !== Qk;
-       return sR({
-         kind: "join",
-         code: Kj(kk),
-         site: ek,
- ... (8 more removed lines; see GitHub link above)
+       const XE = (EE.toString().split(".")[1] || "").length,
+         uE = (mE.toString().split(".")[1] || "").length,
+         OE = XE > uE ? XE : uE;
+       return parseInt(EE.toFixed(OE).replace(".", "")) % parseInt(mE.toFixed(OE).replace(".", "")) / Math.pow(10, OE)
```

#### 50. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1109-L1110` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1146) · [Before (L1109-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1109-L1110)

```diff
- 
-     function pj(kk, Rk, jk) {
+     Xm.create = EE => {
```

#### 51. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1112-L1130` → after: `L1148-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1148-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1148-L1152) · [Before (L1112-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1112-L1130)

```diff
-       const Yk = (0, Zk.i)(kk),
-         Qk = {
-           cause: (kk instanceof Hk.c || kk instanceof Hk.l) && null !== (rk = kk.serverText) && void 0 !== rk ? rk : "",
-           sinceJoinStart: (0, qk.e)(jk.sinceJoinStartMs),
-           game: jk.game,
-           ...(0, qk.k)(),
-           wasmBuild: Rk.wasm,
-           clientVersion: Rk.client
-         };
-       return sR({
-         kind: "pageJoin",
-         code: Kj(kk),
-         site: ek,
-         fatal: !1,
-         message: (0, uk.k)(kk),
-         details: Qk,
- ... (3 more removed lines; see GitHub link above)
+       return new Xm({
+         checks: [],
+         typeName: rm.ZodString,
+         coerce: null !== (mE = null === EE || void 0 === EE ? void 0 : EE.coerce) && void 0 !== mE && mE,
+         ...WE(EE)
```

#### 52. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1151-L1359` → after: `L1155-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1155-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1155-L1167) · [Before (L1151-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1151-L1359)

```diff
- 
-     function Fj(kk, Rk) {
-       let {
-         unused: jk,
-         answered: rk,
-         xJ: Yk
-       } = kk;
-       const {
-         code: Qk,
-         message: wk
-       } = zj[jk], Tk = {
-         unused: jk,
-         answered: String(rk),
-         xJ: String(Yk),
-         wasmBuild: Rk.wasm,
-         clientVersion: Rk.client
- ... (193 more removed lines; see GitHub link above)
+     class Om extends xE {
+       constructor() {
+         super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf
+       }
+       _parse(EE) {
+         this._def.coerce && (EE.data = Number(EE.data));
+         if (this._getType(EE) !== cE.number) {
+           const mE = this._getOrReturnCtx(EE);
+           return TE(mE, {
+             code: ME.invalid_type,
+             expected: cE.number,
+             received: mE.parsedType
+           }), bE
```

#### 53. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1361-L1425` → after: `L1169-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1169-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1169-L1206) · [Before (L1361-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1361-L1425)

```diff
-       })
-     }
- 
-     function Vj(kk, Rk, jk, rk) {
-       const Yk = {
-           reason: kk,
-           pageBuild: rk.build,
-           pageAgeMin: String(Math.floor(rk.ageMs / 6e4)),
-           wasmBuild: jk.wasm,
-           clientVersion: jk.client
-         },
-         Qk = Rk ? "a world-gen worker's code did not load" : "a world-gen worker was lost";
-       return sR({
-         kind: "recovered",
-         code: "CORE-worldgenWorkerLost",
-         site: ak.M,
- ... (49 more removed lines; see GitHub link above)
+         let mE;
+         const XE = new yE;
+         for (const uE of this._def.checks)
+           if ("int" === uE.kind) DE.isInteger(EE.data) || (mE = this._getOrReturnCtx(EE, mE), TE(mE, {
+             code: ME.invalid_type,
+             expected: "integer",
+             received: "float",
+             message: uE.message
+           }), XE.JF());
+           else if ("min" === uE.kind) {
+           (uE.inclusive ? EE.data < uE.value : EE.data <= uE.value) && (mE = this._getOrReturnCtx(EE, mE), TE(mE, {
+             code: ME.too_small,
+             minimum: uE.value,
+             type: "number",
+             inclusive: uE.inclusive,
+             exact: !1,
+ ... (22 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1441-L1670` → after: `L1209-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1209-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1209-L1210) · [Before (L1441-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1441-L1670)

```diff
-     }
- 
-     function hj(kk, Rk, jk, rk) {
-       const Yk = (0, Dk.R)(),
-         Qk = {
-           ...mj(kk, Rk, jk, rk),
-           renderWarned: String(Yk)
-         },
-         wk = `first view drew no whole terrain in ${Nk.d/1e3} s, ${Rk}${Yk?", render warned":""}`;
-       return sR({
-         kind: "noTerrain",
-         code: "CORE-firstViewNoTerrain",
-         site: TR,
-         fatal: !1,
-         message: wk,
-         details: Qk
- ... (214 more removed lines; see GitHub link above)
+       gte(EE, mE) {
+         return this.setLimit("min", EE, !0, RE.toString(mE))
```

#### 55. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1672-L1782` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1212-L1213) · [Before (L1672-L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1672-L1782)

```diff
-     }
- 
-     function Cr(kk, Rk, jk) {
-       const {
-         count: rk
-       } = Ar("webgpu", kk, Rk, jk);
-       void 0 !== rk && mR(rk)
-     }
-     const Er = {
-       samples: null,
-       sunShadows: null,
-       renderDistance: null
-     };
- 
-     function Gr(kk) {
-       var Rk;
- ... (95 more removed lines; see GitHub link above)
+       gt(EE, mE) {
+         return this.setLimit("min", EE, !1, RE.toString(mE))
```

#### 56. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1784-L1851` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1215-L1216) · [Before (L1784-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1784-L1851)

```diff
-     };
- 
-     function Br(kk, Rk, jk, rk) {
-       const {
-         site: Yk,
-         prefix: Qk,
-         name: wk
-       } = br[kk], {
-         stage: Tk,
-         error: ck
-       } = jk;
-       return sR({
-         kind: kk,
-         code: "decode" === Tk ? null === ck ? `${Qk}-decode` : `${Qk}-trap` : ck instanceof xk.f ? `${Qk}-${ck.status}` : `${Qk}-network`,
-         site: Yk,
-         fatal: !1,
- ... (52 more removed lines; see GitHub link above)
+       lte(EE, mE) {
+         return this.setLimit("max", EE, !0, RE.toString(mE))
```

#### 57. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1853-L1869` → after: `L1218-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1218-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1218-L1258) · [Before (L1853-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1853-L1869)

```diff
-     }
-     class Tk {
-       constructor(kk, Rk, jk, rk) {
-         let Qk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
-         this.on = kk, this.signals = Rk, this.clock = jk, this.onCeiling = rk, this.log = Qk, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [ … [truncated]
-           this.queue.push((() => {
-             let rk;
-             try {
-               rk = kk()
-             } catch (Yk) {
-               rk = Promise.reject(Yk)
-             }
-             return rk.then(Rk, jk)
-           })), this.pump()
-         })) : kk(), this.ceiling = kk ? {
-           ...Yk
- ... (1 more removed lines; see GitHub link above)
+       lt(EE, mE) {
+         return this.setLimit("max", EE, !1, RE.toString(mE))
+       }
+       setLimit(EE, mE, XE, uE) {
+         return new Om({
+           ...this._def,
+           checks: [...this._def.checks, {
+             kind: EE,
+             value: mE,
+             inclusive: XE,
+             message: RE.toString(uE)
+           }]
+         })
+       }
+       _addCheck(EE) {
+         return new Om({
+ ... (25 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1871-L1877` → after: `L1260-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1260-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1260-L1266) · [Before (L1871-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1871-L1877)

```diff
-       join() {
-         if (!this.on) return;
-         this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
-         const kk = this.reachableTarget();
-         this.setCeiling(null !== kk && ck(Yk, kk) ? null : {
-           ...Yk
-         }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
+       nonpositive(EE) {
+         return this._addCheck({
+           kind: "max",
+           value: 0,
+           inclusive: !0,
+           message: RE.toString(EE)
+         })
```

#### 59. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1879-L1880` → after: `L1268-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1268-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1268-L1274) · [Before (L1879-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1879-L1880)

```diff
-       view() {
-         null !== this.joinedAt && (this.viewed = !0)
+       nonnegative(EE) {
+         return this._addCheck({
+           kind: "min",
+           value: 0,
+           inclusive: !0,
+           message: RE.toString(EE)
+         })
```

#### 60. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L1882-L1884` → after: `L1276-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1276-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/200.js#L1276-L1281) · [Before (L1882-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/200.js#L1882-L1884)

```diff
-       leave() {
-         let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         null !== this.joinedAt && (kk ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
+       multipleOf(EE, mE) {
+         return this._addCheck({
+           kind: "multipleOf",
+           value: EE,
+           message: RE.toString(mE)
+         })
```
