# Changed — Bundle Modifications Report (Part 014 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `14 / 84` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/184.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/184.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e)

#### 38. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L521-L529` → after: `L727-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L727-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L727-L746) · [Before (L521-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L521-L529)

```diff
-     function oV(VV, GV, FV, kV) {
-       const iV = LV(kV);
-       if (FV >= iV) return VV("friendsFeed:today");
-       const lV = new Date(iV);
-       return lV.setDate(lV.getDate() - 1), FV >= lV.getTime() ? VV("friendsFeed:yesterday") : new Date(FV).toLocaleDateString(GV, {
-         weekday: "short",
-         month: "short",
-         day: "numeric"
-       })
+     function Gi(ii) {
+       return ii.flatMap((ii => {
+         const ui = (0, ei.E)(ii);
+         return null === ui ? (console.warn(`Billing: a MemberCore subscription can change to ${ii}, which is no MemberCore plan`), []) : [ui]
+       }))
+     }
+ 
+     function Ii(ii, ui) {
+       return ii.filter((ii => ui.includes(ii.cores)))
+     }
+ 
+     function vi(ii, ui, Ui) {
+       if (null === ii) return new Map;
+       let ei = [];
+       return ii.date.renews ? null !== ui && (ei = (0, Ri.d)(Ui, ui)) : ei = Ui, new Map(ei.map((ui => {
+         let {
+ ... (4 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L532` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L749) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L532)

```diff
-   10151: (VV, GV, FV) => {
+   10292: (ii, ui, Ui) => {
```

#### 40. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L536` → after: `L752-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L752-L753) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L536)

```diff
-       e: () => IV
+       f: () => Di,
+       g: () => Pi
```

#### 41. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L538-L540` → after: `L755-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L755-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L755-L761) · [Before (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L538-L540)

```diff
-     var kV = FV(76),
-       iV = FV(2019),
-       lV = FV(10158);
+     var ei = Ui(80),
+       Ri = Ui(2735),
+       Wi = Ui(5357),
+       mi = Ui(2696),
+       li = Ui(10270),
+       Gi = Ui(10278),
+       Ii = Ui(5629);
```

#### 42. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L542-L543` → after: `L763-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L763-L764) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L542-L543)

```diff
-     function fV() {
-       return FV.e(185).then((() => FV(43859)))
+     function vi(ii) {
+       return null !== ii && ii.info.store === (0, mi.getBillingStore)()
```

#### 43. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L547-L548` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L767-L768) · [Before (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L547-L548)

```diff
-     function yV(VV, GV, FV) {
-       return iV.e.setFriendsFeedPrivacy(VV, GV, FV)
+     function Si(ii) {
+       return (0, ei.useMemo)((() => null === ii ? [] : (0, Gi.e)(ii)), [ii])
```

#### 44. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L551-L589` → after: `L771-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L771-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L771-L810) · [Before (L551-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L551-L589)

```diff
-     function IV(VV, GV) {
-       var FV;
-       const [IV, dV] = (0, kV.useState)(null), [XV, MV] = (0, kV.useState)(null), LV = (0, kV.useRef)({
-         userContext: VV,
-         target: GV
-       });
-       LV.current = {
-         userContext: VV,
-         target: GV
-       };
-       const jV = (0, kV.useRef)(0),
-         RV = (0, kV.useCallback)(((VV, GV) => {
-           const FV = () => LV.current.userContext === VV && LV.current.target === GV;
-           if (!FV()) return Promise.resolve(!1);
-           const kV = ++jV.current;
-           return MV(null), iV.e.getFriendsFeed(VV, GV === KV ? null : GV).then((iV => {
- ... (23 more removed lines; see GitHub link above)
+     function Pi(ii) {
+       let {
+         subscription: ui,
+         reload: Ui
+       } = ii;
+       const ei = Si(vi(ui) && (0, mi.storeChangesPlansHere)() ? ui.actions.changeTo : null);
+       return null === ui || 0 === ei.length ? null : {
+         subscription: ui,
+         levels: ei,
+         reload: Ui
+       }
+     }
+ 
+     function Di(ii) {
+       let {
+         subscription: ui
+ ... (24 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L591-L608` → after: `L812-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L812-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L812-L844) · [Before (L591-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L591-L608)

```diff
-           picks: YV,
-           setPick: wV
-         } = (0, lV.c)(VV, GV, yV, gV, "Failed to set friends feed privacy");
-       (0, kV.useEffect)((() => {
-         if (null !== GV) return fV(), RV(VV, GV), eV
-       }), [VV, GV, RV, eV]);
-       const oV = (null === IV || void 0 === IV ? void 0 : IV.target) === GV && IV.userContext === VV ? IV : null,
-         OV = (0, kV.useMemo)((() => null !== oV && void 0 !== oV && oV.privacy ? {
-           ...oV.privacy,
-           ...YV
-         } : null), [oV, YV]);
-       let tV = "waiting";
-       return oV ? tV = "answered" : (null === XV || void 0 === XV ? void 0 : XV.target) === GV && XV.userContext === VV && (tV = "failed"), {
-         feed: null !== (FV = null === oV || void 0 === oV ? void 0 : oV.feed) && void 0 !== FV ? FV : null,
-         privacy: OV,
-         answer: tV,
- ... (2 more removed lines; see GitHub link above)
+           offer: vi,
+           purchaseUnderWay: Si,
+           notice: Pi,
+           subscribeHeld: Di,
+           mountedRef: Xi,
+           checkOut: Qi,
+           retry: zi
+         } = (0, Ii.g)(Zi, ii),
+         [Yi, di] = (0, ei.useState)(!1);
+       let si = null;
+       async function Oi(ii) {
+         if (!(0, Wi.f)() || ui) return !0;
+         di(!0);
+         const Ui = await (0, Wi.g)((0, Ri.C)(ii.cores), ii.pkg);
+         return Xi.current && di(!1), Ui && Xi.current
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L612` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L848) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L612)

```diff
-   10158: (VV, GV, FV) => {
+   10297: (ii, ui, Ui) => {
```

#### 47. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L614` → after: `L850-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L850-L851) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L614)

```diff
-       c: () => fV
+       b: () => zi,
+       d: () => Yi
```

#### 48. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L616-L617` → after: `L853-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L853-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L853-L865) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L616-L617)

```diff
-     var kV = FV(76),
-       iV = FV(1863);
+     var ei = Ui(80),
+       Ri = Ui(5036),
+       Wi = Ui(5028),
+       mi = Ui(159),
+       li = Ui(1397),
+       Gi = Ui(2199),
+       Ii = Ui(2696),
+       vi = Ui(5087),
+       Si = Ui(5393),
+       Pi = Ui(5397),
+       Di = Ui(5377),
+       Zi = Ui(5011),
+       Xi = Ui(5020);
```

#### 49. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L619-L623` → after: `L867-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L867-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L867-L875) · [Before (L619-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L619-L623)

```diff
-     function lV(VV, GV, FV) {
-       const kV = {
-         ...VV
-       };
-       return kV[GV] = FV, kV
+     function Qi(ii, ui) {
+       let {
+         customerInfo: Ui
+       } = ii;
+       const ei = (0, mi.e)(Ui.entitlements, ui);
+       if (void 0 !== ei) return Object.entries(Ui.subscriptions).find((ii => {
+         let [, ui] = ii;
+         return ui.productId === ei.productId && ui.store === ei.store && !(0, Ri.g)(ui.status)
+       }))
```

#### 50. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L626-L657` → after: `L878-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L878-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L878-L904) · [Before (L626-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L626-L657)

```diff
-     function fV(VV, GV, FV, fV, KV) {
-       const [yV, IV] = (0, kV.useState)(null), [dV, XV] = (0, kV.useState)(GV);
-       dV !== GV && (XV(GV), IV(null));
-       const MV = (0, kV.useRef)({}),
-         LV = (0, kV.useRef)(0),
-         jV = (0, kV.useRef)(null),
-         RV = (0, kV.useRef)({}),
-         eV = (0, kV.useRef)(!0);
-       (0, kV.useEffect)((() => (eV.current = !0, () => {
-         eV.current = !1
-       })), []);
-       const gV = (0, kV.useCallback)(((VV, GV, FV) => {
-           IV((kV => {
-             const iV = (null === kV || void 0 === kV ? void 0 : kV.userContext) === VV ? kV.bySection : {};
-             return {
-               userContext: VV,
- ... (16 more removed lines; see GitHub link above)
+     function zi(ii) {
+       var ui;
+       return null !== (ui = ii.pendingProductId) && void 0 !== ui ? ui : ii.productId
+     }
+ 
+     function Yi(ii, ui) {
+       var Ui;
+       const {
+         userContext: Ri
+       } = (0, li.d)(), Yi = (0, Ii.usePurchasesAllowed)(), di = ui && Yi, si = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.placementId) && void 0 !== Ui ? Ui : null, Oi = (0, ei.useRef)(ii);
+       Oi.current = ii;
+       const [ti, Ti] = (0, ei.useState)(null), [qi, gi] = (0, ei.useState)(!1), [ri, ki] = (0, ei.useState)(!1), [ji, ni] = (0, ei.useState)(null), [Vi, Hi] = (0, ei.useState)(0);
+       (0, ei.useEffect)((() => {
+         if (!di) return;
+         let ii = !1;
+         const ui = () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L659-L674` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L906) · [Before (L659-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L659-L674)

```diff
-             if (console.error(KV, GV, FV), dV()) {
-               if (eV.current) {
-                 gV(VV, GV, (() => {
-                   var FV;
-                   return (null === (FV = jV.current) || void 0 === FV ? void 0 : FV.userContext) === VV ? jV.current.bySection[GV] : void 0
-                 })());
-                 const kV = null === FV || void 0 === FV ? void 0 : FV.errorMessageForUser;
-                 iV.NotificationProvider.showAlertPopup({
-                   title: null !== kV && void 0 !== kV ? kV : "general:error",
-                   confirmText: "general:ok"
-                 })
-               }
-               fV(GV).then((FV => {
-                 FV && eV.current && dV() && gV(VV, GV, void 0)
-               }))
-             }
+             console.error("Billing: loading the player's subscriptions failed:", ui), ii || gi(!0)
```

#### 52. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L676` → after: `L908-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L908-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L908-L931) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L676)

```diff
-         }), [VV, FV, fV, KV, gV]);
+         };
+         ui();
+         const Ui = Gi.b.addRefetchListener("billing", ui);
+         return () => {
+           ii = !0, Ui()
+         }
+       }), [di, Ri, si, Vi]);
+       const Ei = di && null !== ii && null !== ti && ti.for === Ri,
+         fi = Ei ? function(ii, ui, Ui, ei) {
+           var Ri, li;
+           const Gi = (0, Di.b)(ii.customerInfo, ui, ei),
+             vi = null === Gi ? void 0 : Qi(ii, ui);
+           if (null === Gi || void 0 === vi) return null;
+           const [Pi, Zi] = vi, Xi = (0, Ii.getBillingStore)(), Yi = (0, Ii.getBillingSurface)(), di = zi(Zi), si = Zi.store === Xi && null !== (Ri = Ui.find((ii => ii.productId === di))) && void 0 !== Ri ? Ri : null;
+           return {
+             key: Pi,
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L678-L683` → after: `L933-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L933-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L933-L976) · [Before (L678-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L678-L683)

```diff
-         picks: (0, kV.useMemo)((() => {
-           const GV = {},
-             FV = (null === yV || void 0 === yV ? void 0 : yV.userContext) === VV ? yV.bySection : {};
-           for (const VV of Object.keys(FV)) {
-             const kV = FV[VV];
-             void 0 !== kV && (GV[VV] = kV)
+         subscription: fi,
+         loaded: Ei,
+         loading: di && null !== ii && !Ei && !Ni,
+         loadFailed: Ni,
+         busy: ri,
+         errorKey: ji,
+         change: async function(ii, ui) {
+           if (null === fi || ri || (0, Pi.b)(Ri)) return !1;
+           if (void 0 !== ui && !await ui()) return !1;
+           ki(!0), ni(null);
+           try {
+             const ui = await
+             function(ii, ui) {
+               const Ui = (0, Xi.getBillingClient)();
+               switch (ui) {
+                 case "cancel":
+ ... (28 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L685-L687` → after: `L978-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L978-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L978-L981) · [Before (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L685-L687)

```diff
-           return GV
-         }), [yV, VV]),
-         setPick: YV
+         },
+         reload: function() {
+           gi(!1), Hi((ii => ii + 1))
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L691` → after: `L985-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L985-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L985-L1002) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L691)

```diff
-   10145: (VV, GV, FV) => {
+   10283: (ii, ui, Ui) => {
+     function ei(ii, ui) {
+       let Ui = function(ii) {
+         let ui = 0;
+         for (const {
+             cores: Ui
+           }
+           of ii) ui += Ui;
+         return ui
+       }(ii);
+       const ei = [],
+         Ri = [...ii].sort(((ii, ui) => ui.startedAt - ii.startedAt));
+       for (const Wi of Ri) {
+         if (Ui <= ui) break;
+         ei.push(Wi), Ui -= Wi.cores
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/184.js` (Changed code · before: `L693-L699` → after: `L1004-L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35eR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-734e819634925cd5047d8afb0e0504123dcf1bf450badfc794572c81b154e35e) · [After (L1004-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/184.js#L1004-L1005) · [Before (L693-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/184.js#L693-L699)

```diff
-       e: () => kV,
-       i: () => iV,
-       m: () => lV
-     });
-     const kV = 50,
-       iV = ["gameAndTime", "gameOnly", "hidden"],
-       lV = ["shown", "hidden"]
+       d: () => ei
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/185.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/185.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072)

#### 1. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/185.js#L4)

```diff
-   43859: (VV, GV, FV) => {
+   38919: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L6-L35` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L6-L11) · [Before (L6-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/185.js#L6-L35)

```diff
-       FeedRowAchievements: () => pV,
-       FriendsFeedList: () => JV,
-       default: () => CV
-     });
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(169),
-       KV = FV(797),
-       yV = FV(4503),
-       IV = FV(2076),
-       dV = FV(1565),
-       XV = FV(5171),
-       MV = FV(1649),
-       LV = FV(4254),
-       jV = FV(2991),
- ... (14 more removed lines; see GitHub link above)
+       prefetchStoreOffers: () => li
+     });
+     var ei = Ui(22),
+       Ri = Ui(5011),
+       Wi = Ui(2375),
+       mi = Ui(10318);
```

#### 3. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L38-L48` → after: `L14-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L14-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L14-L170) · [Before (L38-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/185.js#L38-L48)

```diff
-       let {
-         entry: GV,
-         achievements: FV,
-         listed: kV
-       } = VV;
-       const iV = kV ? void 0 : TV(GV, FV)[0],
-         lV = void 0 !== iV && !0 === (null === FV || void 0 === FV ? void 0 : FV.hasFriendsFeedAchievementIcon(iV)) ? iV : void 0;
-       if (void 0 !== lV && FV) return (0, OV.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowAchievement",
-         children: (0, OV.jsx)(FV.FriendsFeedAchievementIcon, {
-           achievementKey: lV
+       let ui = !1;
+       (0, Wi.d)((() => {
+         (0, Ri.i)();
+         (ui || void 0 === ii ? "landingPage" === ei.c.get("gameState") : ii) && (0, mi.b)()
+       })), ui = !0
+     }
+   },
+   10318: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Zi,
+       c: () => zi,
+       g: () => Qi
+     });
+     var ei = Ui(80),
+       Ri = Ui(2735),
+       Wi = Ui(2696),
+ ... (141 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L50-L57` → after: `L172-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L172-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L172-L206) · [Before (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/185.js#L50-L57)

```diff
-       });
-       const fV = "played" === GV.ffKind && null !== GV.ffMinutes ? "stopwatch" : YV.f[GV.ffKind];
-       return (0, OV.jsx)("span", {
-         className: `PlayerProfileFriendsFeedRowKind PlayerProfileFriendsFeedRowKind-${GV.ffKind}`,
-         children: (0, OV.jsx)(eV.e, {
-           name: fV
-         })
-       })
+       }
+     }
+     const vi = new Ii;
+ 
+     function Si() {
+       const {
+         userContext: ii
+       } = (0, li.d)();
+       (0, ei.useEffect)((() => vi.refetchWhileShown()), []);
+       const ui = (0, Ri.i)(vi, !0);
+       return ui.accountId === ii.whamm ? ui : {
+         ...ui,
+         data: null
+       }
+     }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L61-L199` → after: `L210-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L210-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L210-L221) · [Before (L61-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/185.js#L61-L199)

```diff
-       let {
-         entry: GV,
-         achievements: FV,
-         beyondNamed: iV
-       } = VV;
-       const {
-         t: lV
-       } = (0, dV.D)(), [fV, KV] = (0, kV.useState)(!1), yV = (0, kV.useRef)(null), IV = TV(GV, FV);
-       if ((0, kV.useEffect)((() => {
-           var VV;
-           fV && (null === (VV = yV.current) || void 0 === VV || VV.focus())
-         }), [fV]), "achievements" !== GV.ffKind || !FV || 0 === IV.length) return null;
-       if (1 === IV.length) return (0, OV.jsx)("div", {
-         className: "PlayerProfileFriendsFeedRowAchievementSingle",
-         children: FV.getFriendsFeedAchievementDescription(IV[0])
-       });
- ... (123 more removed lines; see GitHub link above)
+       return ii.flatMap((ii => {
+         const ui = (0, ei.E)(ii.productId);
+         return null === ui ? (console.warn(`Billing: the MemberCores placement sells ${ii.productId}, which is no MemberCore plan`), []) : [{
+           cores: ui,
+           pkg: ii
+         }]
+       })).sort(((ii, ui) => ii.cores - ui.cores))
+     }
+     const li = {
+       entitlementId: ei.A,
+       placementId: ei.I
+     };
```

#### 6. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L202-L317` → after: `L224-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L224-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L224-L250) · [Before (L202-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/185.js#L202-L317)

```diff
-       var GV;
-       let {
-         player: FV,
-         isYou: kV
-       } = VV;
-       const iV = (0, OV.jsx)(LV.d, {
-         cosmetics: null !== (GV = null === FV || void 0 === FV ? void 0 : FV.ffCosmetics) && void 0 !== GV ? GV : {}
-       });
-       return kV || !FV ? (0, OV.jsx)("span", {
-         className: "PlayerProfileFriendsFeedRowHead",
-         children: iV
-       }) : (0, OV.jsx)(RV.LinkPreserveSearch, {
-         className: "PlayerProfileFriendsFeedRowHead",
-         to: (0, KV.h)({
-           urlId: FV.ffUrlId,
-           name: FV.ffName
- ... (100 more removed lines; see GitHub link above)
+       return ii.flatMap((ii => {
+         const ui = (0, ei.E)(ii);
+         return null === ui ? (console.warn(`Billing: a MemberCore subscription can change to ${ii}, which is no MemberCore plan`), []) : [ui]
+       }))
+     }
+ 
+     function Ii(ii, ui) {
+       return ii.filter((ii => ui.includes(ii.cores)))
+     }
+ 
+     function vi(ii, ui, Ui) {
+       if (null === ii) return new Map;
+       let ei = [];
+       return ii.date.renews ? null !== ui && (ei = (0, Ri.d)(Ui, ui)) : ei = Ui, new Map(ei.map((ui => {
+         let {
+           delegationId: Ui
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L319-L632` → after: `L252-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L252-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L252-L259) · [Before (L319-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/185.js#L319-L632)

```diff
-         }), []), VV
-       }(), LV = GV.fetchedAt, jV = (0, kV.useMemo)((() => ({
-         bloxdGame: VV => function(VV, GV) {
-           const FV = (0, wV.t)(GV),
-             kV = (0, wV.d)(VV, FV);
-           return null === kV ? null : {
-             name: kV,
-             path: "classic_worlds" === FV ? null : (0, IV.x)(FV)
-           }
-         }(fV, VV),
-         customGamePath: IV.i,
-         achievementTitle: VV => {
-           var GV;
-           return null !== (GV = null === yV || void 0 === yV ? void 0 : yV.getFriendsFeedAchievementTitle(VV)) && void 0 !== GV ? GV : null
-         },
-         formatMinutes: XV.c
- ... (298 more removed lines; see GitHub link above)
+           of ii) ui += Ui;
+         return ui
+       }(ii);
+       const ei = [],
+         Ri = [...ii].sort(((ii, ui) => ui.startedAt - ii.startedAt));
+       for (const Wi of Ri) {
+         if (Ui <= ui) break;
+         ei.push(Wi), Ui -= Wi.cores
```

#### 8. `bundles/bloxd.io/chunks/js/185.js` (Changed code · before: `L636-L680` → after: `L263-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-473ed846ce39d9fbdcaa8d5153ba63437cc301253b83861ece08a7f15597d072) · [After (L263-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/185.js#L263-L265) · [Before (L636-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/185.js#L636-L680)

```diff
- 
-     function YV(VV) {
-       const GV = [],
-         FV = new Map;
-       for (const kV of function(VV) {
-           return VV.map((VV => {
-             if ("streakMilestone" !== VV.ffKind && "streakLost" !== VV.ffKind || VV.ffAt % iV.f !== iV.f - 1) return VV;
-             const GV = new Date(VV.ffAt),
-               FV = new Date(GV.getUTCFullYear(), GV.getUTCMonth(), GV.getUTCDate(), 12).getTime();
-             return {
-               ...VV,
-               ffAt: Math.min(VV.ffAt, FV)
-             }
-           })).sort(((VV, GV) => GV.ffAt - VV.ffAt))
-         }(VV)) {
-         const VV = RV(kV),
- ... (29 more removed lines; see GitHub link above)
+     Ui.d(ui, {
+       d: () => ei
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/186.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/186.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f)

#### 1. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L4)

```diff
-   10165: (VV, GV, FV) => {
+   10353: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L8-L27` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L8-L41) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L8-L27)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(2645),
-       fV = FV(1422),
-       KV = FV(1565),
-       yV = FV(1897),
-       IV = FV(1988),
-       dV = FV(2043),
-       XV = FV(1979),
-       MV = FV(1472),
-       LV = FV(4987),
-       jV = FV(10169),
-       RV = FV(10269),
-       eV = FV(7641),
-       gV = FV(10278),
-       YV = FV(10254),
- ... (4 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(2020),
+       Wi = Ui(778),
+       mi = Ui(2616),
+       li = Ui(1329),
+       Gi = Ui(7820),
+       Ii = Ui(1470),
+       vi = Ui(1845),
+       Si = Ui(1956),
+       Pi = Ui(2013),
+       Di = Ui(1939),
+       Zi = Ui(7315),
+       Xi = Ui(1397),
+       Qi = Ui(1320),
+       zi = Ui.n(Qi),
+       Yi = Ui(1569),
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L30-L32` → after: `L44-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L44-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L44-L117) · [Before (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L30-L32)

```diff
-       } = (0, KV.D)(), FV = (0, dV.useNavigatePreserveSearch)(), oV = (0, iV.o)(), {
-         urlId: OV = ""
-       } = (0, iV.r)(), {
+       } = (0, Ii.H)(), [Wi, mi] = (0, ei.useState)(!1), li = (0, ei.useRef)(null), Gi = (0, ei.useRef)(null), Si = (0, ei.useCallback)((() => {
+         mi(!1)
+       }), []);
+       (0, si.b)(li, Si), (0, Yi.q)("popup", Gi, Si, Wi), (0, ei.useEffect)((() => {
+         if (!Wi) return;
+         const ii = ii => {
+           "Escape" === ii.key && (ii.stopPropagation(), Si())
+         };
+         return window.addEventListener("keydown", ii, !0), () => {
+           window.removeEventListener("keydown", ii, !0)
+         }
+       }), [Wi, Si]);
+       return (0, ti.jsxs)("div", {
+         ref: li,
+         className: "FriendsFeedFilter",
+         onClick: ii => {
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L35-L37` → after: `L120-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L120-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L120-L124) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L35-L37)

```diff
-       } = (0, MV.e)(), [AV, TV] = (0, kV.useState)({
-         status: "loading"
-       }), [cV, pV] = (0, kV.useState)(0), [aV] = (0, kV.useState)(Date.now);
+       } = (0, Xi.d)(), {
+         feed: Yi,
+         answer: di,
+         refetch: si
+       } = (0, ri.k)(Qi, zi ? null : ri.h), [Oi, Ti] = (0, ei.useState)(ki);
```

#### 5. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L41` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L128) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L41)

```diff
-         }), fV.f.close({
+         }), li.h.close({
```

#### 6. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L44-L74` → after: `L131-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L131-L135) · [Before (L44-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L44-L74)

```diff
-       }), [oV.key]), (0, kV.useEffect)((() => {
-         if (qV) return;
-         let VV = !1;
-         return TV({
-           status: "loading"
-         }), LV.e.get(tV, {
-           urlId: OV
-         }).then((GV => {
-           VV || TV({
-             status: "loaded",
-             profile: GV
-           })
-         }), (GV => {
-           console.warn("Failed to load the profile of a Match history page", GV), VV || TV({
-             status: "failed"
-           })
- ... (15 more removed lines; see GitHub link above)
+       }), [Ui.key]);
+       const qi = (0, Wi.k)({
+           name: Qi.getPlayerName()
+         }),
+         ji = () => {
```

#### 7. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L77-L133` → after: `L138-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L138-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L138-L146) · [Before (L77-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L77-L133)

```diff
-         },
-         children: ["failed" === AV.status && (0, wV.jsxs)(RV.b, {
-           children: [(0, wV.jsx)(yV.e, {
-             name: "face-dizzy"
-           }), (0, wV.jsx)("div", {
-             children: GV("matchHistory:loadFailed")
-           }), (0, wV.jsx)(XV.d, {
-             onClick: () => {
-               pV(cV + 1)
-             },
-             children: GV("general:tryAgain")
-           })]
-         }), "failed" !== AV.status && (null === mV || null === CV) && (0, wV.jsx)(RV.b, {
-           children: (0, wV.jsx)(IV.c, {})
-         }), null !== mV && null !== CV && (0, wV.jsx)(YV.c, {
-           texts: (0, jV.d)(GV, mV, DV),
- ... (41 more removed lines; see GitHub link above)
+         };
+       (0, Zi.d)(ji);
+       const ni = "answered" === di && (null === Yi || 0 === Yi.entries.length);
+       return (0, ei.useEffect)((() => {
+         ni && ui(qi, {
+           replace: !0
+         })
+       }), [ni, ui, qi]), (0, ti.jsxs)("div", {
+         className: "FriendsFeedPage",
```

#### 8. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L135` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L148) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L135)

```diff
-           className: "MatchListPageBackground",
+           className: "FriendsFeedPageBackground",
```

#### 9. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L137` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L150) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L137)

```diff
-             className: "MatchListPageBackgroundTexture",
+             className: "FriendsFeedPageBackgroundTexture",
```

#### 10. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L139` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L152) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L139)

```diff
-               backgroundImage: `url(${kV})`
+               backgroundImage: `url(${Gi})`
```

#### 11. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L143-L144` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L156-L157) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L143-L144)

```diff
-           className: "MatchListPageHeader",
-           children: (0, KV.jsx)(lV.c, {
+           className: "FriendsFeedPageHeader",
+           children: (0, ti.jsx)(Di.b, {
```

#### 12. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L149-L154` → after: `L162-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L162-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L162-L170) · [Before (L149-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L149-L154)

```diff
-           className: "MatchListPageBody",
-           children: [(0, KV.jsxs)("h1", {
-             className: "MatchListPageTitle FullyFancyText",
-             children: [GV, null !== FV && (0, KV.jsx)("span", {
-               className: "MatchListPageOwner SmallTextLight",
-               children: FV
+           className: "FriendsFeedPageBody",
+           children: [(0, ti.jsxs)("div", {
+             className: "FriendsFeedPageTitleRow",
+             children: [(0, ti.jsx)("h1", {
+               className: "FriendsFeedPageTitle FullyFancyText",
+               children: ii("friendsFeed:title")
+             }), Yi && Yi.entries.length > 0 && (0, ti.jsx)(gi, {
+               hidden: Oi,
+               setHidden: Ti
```

#### 13. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L156` → after: `L172-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L172-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L172-L190) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L156)

```diff
-           }), IV]
+           }), "failed" === di && (0, ti.jsxs)("div", {
+             className: "FriendsFeedPageMessage",
+             children: [(0, ti.jsx)(vi.e, {
+               name: "face-dizzy"
+             }), (0, ti.jsx)("div", {
+               children: ii("friendsFeed:loadFailed")
+             }), (0, ti.jsx)(Di.e, {
+               onClick: () => {
+                 si()
+               },
+               children: ii("general:tryAgain")
+             })]
+           }), "waiting" === di && (0, ti.jsx)("div", {
+             className: "FriendsFeedPageMessage",
+             children: (0, ti.jsx)(Si.e, {})
+           }), Yi && Yi.entries.length > 0 && (0, ti.jsx)(Vi, {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L163` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L197-L198) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L163)

```diff
-         children: GV
+         feed: ui,
+         hiddenKinds: Ui
```

#### 15. `bundles/bloxd.io/chunks/js/186.js` (Changed code · before: `L165-L167` → after: `L200-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1fR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e2a168e7c587bf5e3593bbecd60f15a6ef281bb450dfbacb4a16cdbbc743ce1f) · [After (L200-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/186.js#L200-L212) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/186.js#L165-L167)

```diff
-       return (0, KV.jsx)("div", {
-         className: "MatchListPageMessage",
-         children: GV
+       const {
+         t: Ri
+       } = (0, Ii.H)(), Wi = (0, ei.useMemo)((() => (0, Oi.r)(ui.entries)), [ui]), mi = (0, ei.useMemo)((() => Wi.filter((ii => !Ui.has(ii.ffKind)))), [Wi, Ui]);
+       return 0 === mi.length ? (0, ti.jsx)("div", {
+         className: "FriendsFeedPageFilteredEmpty",
+         children: Ri("friendsFeed:filteredEmpty")
+       }) : (0, ti.jsx)(ei.Suspense, {
+         fallback: (0, ti.jsx)(Si.e, {}),
+         children: (0, ti.jsx)(ji, {
+           feed: ui,
+           entries: mi,
+           expanded: !0
+         })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/187.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/187.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3)

#### 1. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L4-L7)

```diff
-   10169: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => pV,
-       h: () => aV
+   43839: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       FeedRowAchievements: () => ki,
+       FriendsFeedList: () => Ni,
+       default: () => Ei
```

#### 2. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L9-L14` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L10-L11) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L9-L14)

```diff
-     FV(10176);
-     var kV = FV(76),
-       iV = FV(1565),
-       lV = FV(1863),
-       fV = FV(1683),
-       KV = FV(1414),
+     var ei = Ui(80),
+       Ri = Ui(1320),
```

#### 3. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L16-L28` → after: `L13-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L13-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L13-L64) · [Before (L16-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L16-L28)

```diff
-       IV = FV(1979),
-       dV = FV(1897),
-       XV = FV(1988),
-       MV = FV(10184),
-       LV = FV(10200),
-       jV = FV(10237),
-       RV = FV(10242),
-       eV = FV(1878),
-       gV = FV(1444);
- 
-     function YV(VV) {
-       let {
-         className: GV
+       mi = Ui(171),
+       li = Ui(778),
+       Gi = Ui(4733),
+       Ii = Ui(2046),
+       vi = Ui(1470),
+       Si = Ui(5438),
+       Pi = Ui(1557),
+       Di = Ui(4460),
+       Zi = Ui(2990),
+       Xi = Ui(2013),
+       Qi = Ui(1845),
+       zi = Ui(1390),
+       Yi = Ui(10356),
+       di = Ui(3120);
+     var si = Ui(7828),
+       Oi = Ui(1366);
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L32-L81` → after: `L68-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L68-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L68-L129) · [Before (L32-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L32-L81)

```diff
-       } = (0, iV.D)();
-       return (0, gV.jsx)(eV.i, {
-         delayShow: 0,
-         tapToggles: !0,
-         tooltipInner: (0, gV.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: FV("matchHistory:potgMeaning")
-         }),
-         children: (0, gV.jsx)("button", {
-           type: "button",
-           className: yV()("PotgTerm", GV),
-           "aria-label": FV("matchHistory:potgMeaning"),
-           children: FV("matchHistory:potg")
-         })
-       })
-     }
- ... (34 more removed lines; see GitHub link above)
+       } = (0, vi.H)(), [mi, li] = (0, ei.useState)(!1), Gi = (0, ei.useRef)(null), Ii = gi(ui, Ui);
+       if ((0, ei.useEffect)((() => {
+           var ii;
+           mi && (null === (ii = Gi.current) || void 0 === ii || ii.focus())
+         }), [mi]), "achievements" !== ui.ffKind || !Ui || 0 === Ii.length) return null;
+       if (1 === Ii.length) return (0, Oi.jsx)("div", {
+         className: "PlayerProfileFriendsFeedRowAchievementSingle",
+         children: Ui.getFriendsFeedAchievementDescription(Ii[0])
+       });
+       const Si = Ri ? Ii.slice(1) : Ii,
+         Pi = Ii.length - Si.length,
+         Di = Ri ? 1 / 0 : Yi.c,
+         {
+           listed: Zi,
+           more: Xi,
+           canOpen: zi
+ ... (46 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L83-L140` → after: `L131-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L131-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L131-L136) · [Before (L83-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L83-L140)

```diff
-         now: fV,
-         goTo: KV
-       } = VV;
-       const {
-         t: yV
-       } = (0, iV.D)(), [dV, MV] = (0, kV.useState)({
-         status: "loading"
-       }), [LV, RV] = (0, kV.useState)(0);
-       return (0, kV.useEffect)((() => {
-         let VV = !1;
-         return MV({
-           status: "loading"
-         }), GV.getReport(FV).then((GV => {
-           VV || MV({
-             status: "loaded",
-             view: GV
- ... (42 more removed lines; see GitHub link above)
+         player: Ui,
+         isYou: Ri,
+         names: Wi,
+         nowMs: li,
+         achievements: Gi,
+         expanded: Ii
```

#### 6. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L145-L168` → after: `L141-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L141-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L141-L177) · [Before (L145-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L145-L168)

```diff
-       } = (0, iV.D)(), oV = (0, kV.useMemo)((() => (0, jV.k)(FV)), [FV]), [OV, tV] = (0, kV.useState)(!1), [AV, TV] = (0, kV.useState)(!1), [cV, pV] = (0, kV.useState)(null), aV = (0, jV.O)(FV.key, null !== (GV = null === lV || void 0 === lV ? void 0 : lV.savedKey) && void 0 !==  … [truncated]
-         dateStyle: "medium",
-         timeStyle: "short"
-       }), (0, jV.c)(FV.lengthMs)].join(" \xb7 "), JV = oV.advanced.length > 0, EV = (0, jV.C)(FV), uV = (0, jV.v)(FV) ? IV.h : IV.e, rV = VV => {
-         mV ? TV(!0) : KV((0, jV.F)(BV, FV.game, VV))
-       };
-       return (0, gV.jsxs)(gV.Fragment, {
-         children: [(0, gV.jsxs)("div", {
-           className: yV()("MatchReportHeader", `Result-${oV.result}`),
-           children: [(0, gV.jsxs)("div", {
-             className: "MatchReportTitle",
-             children: [(0, gV.jsx)("div", {
-               className: "MatchReportResult FullyFancyText",
-               children: eV(MV.e[oV.result])
-             }), (0, gV.jsx)("div", {
-               className: "MatchReportInfo SmallTextLight",
- ... (8 more removed lines; see GitHub link above)
+       } = (0, vi.H)(), Di = gi(ui, Gi).length, Zi = Ii && Di >= 2, [Xi, Qi] = (0, ei.useState)(!1), zi = !Zi && Di >= 2, di = (0, Yi.h)(Si, ui, Ri, Zi ? function(ii) {
+         return {
+           ...ii,
+           achievementTitle: () => null
+         }
+       }(Wi) : Wi), si = "homePage:profileTimeAgo", ti = "streakMilestone" === ui.ffKind || "streakLost" === ui.ffKind ? null : Si(si, {
+         time: (0, mi.W)((0, vi.s)(Pi.code, si), ui.ffAt, li)
+       });
+       return (0, Oi.jsxs)("li", {
+         className: "PlayerProfileFriendsFeedRow",
+         children: [(0, Oi.jsx)(ni, {
+           player: Ui,
+           isYou: Ri
+         }), (0, Oi.jsx)(ri, {
+           entry: ui,
+           achievements: Gi,
+ ... (21 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L170-L237` → after: `L179-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L179-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L179-L196) · [Before (L170-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L170-L237)

```diff
-               })]
-             })]
-           }), (0, gV.jsxs)("div", {
-             className: "MatchReportActions",
-             children: [(0, gV.jsxs)(IV.e, {
-               className: yV()("MatchReportAction", {
-                 Expired: mV
-               }),
-               onClick: () => {
-                 rV(null)
-               },
-               title: mV ? eV(DV) : void 0,
-               analyticsClick: {
-                 id: "match_history.watch",
-                 value: mV ? "expired" : FV.game
-               },
- ... (52 more removed lines; see GitHub link above)
+               }, ui) : (0, Oi.jsx)("span", {
+                 children: ii
+               }, ui)
+             }
+             return "player" === ii.ffSlot ? (0, Oi.jsx)(Vi, {
+               player: Ui,
+               isYou: Ri
+             }, ui) : (0, Oi.jsx)(Hi, {
+               game: di.game
+             }, ui)
+           }))
+         }), null !== ti && (0, Oi.jsx)("span", {
+           className: "PlayerProfileFriendsFeedRowTime",
+           children: ti
+         }), (Ii || zi && Xi) && (0, Oi.jsx)(ki, {
+           entry: ui,
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L240-L287` → after: `L199-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L199-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L199-L228) · [Before (L240-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L240-L287)

```diff
-     }
- 
-     function qV(VV) {
-       let {
-         saver: GV,
-         matchKey: FV,
-         game: lV,
-         saved: fV,
-         onNote: KV
-       } = VV;
-       const yV = function(VV, GV, FV) {
-         const {
-           t: lV
-         } = (0, iV.D)(), [fV, KV] = (0, kV.useState)(FV ? "saved" : "idle");
-         (0, kV.useEffect)((() => {
-           KV(FV ? "saved" : "idle")
- ... (32 more removed lines; see GitHub link above)
+     }));
+ 
+     function ni(ii) {
+       var ui;
+       let {
+         player: Ui,
+         isYou: ei
+       } = ii;
+       const Ri = (0, Oi.jsx)(Di.b, {
+         cosmetics: null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.ffCosmetics) && void 0 !== ui ? ui : {}
+       });
+       return ei || !Ui ? (0, Oi.jsx)("span", {
+         className: "PlayerProfileFriendsFeedRowHead",
+         children: Ri
+       }) : (0, Oi.jsx)(Xi.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedRowHead",
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L291-L327` → after: `L232-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L232-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L232-L240) · [Before (L291-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L291-L327)

```diff
-       } = (0, iV.D)(), [MV, LV] = (0, kV.useState)("match" === KV.kind ? KV.entry : null), [jV] = (0, kV.useState)(Date.now), RV = "list" === KV.kind, eV = (0, kV.useRef)(null), YV = (0, kV.useRef)(0);
-       (0, kV.useLayoutEffect)((() => {
-         null !== eV.current && (eV.current.scrollTop = null === MV ? YV.current : 0)
-       }), [MV]), dV.current = () => !(!RV || null === MV) && (LV(null), !0);
-       return (0, gV.jsxs)("div", {
-         ref: eV,
-         className: "MatchHistoryOverlay",
-         children: [RV && (0, gV.jsxs)("div", {
-           className: "MatchHistoryOverlayList",
-           hidden: null !== MV,
-           children: [(0, gV.jsx)(fV.d, {
-             children: XV("matchHistory:title")
-           }), (0, gV.jsx)(AV.c, {
-             texts: pV(XV, GV, FV),
-             source: lV,
-             now: jV,
- ... (21 more removed lines; see GitHub link above)
+       } = (0, vi.H)();
+       return Ui || !ui ? (0, Oi.jsx)("span", {
+         className: "PlayerProfileFriendsFeedName",
+         children: Ui ? ei("friendsFeed:you") : "?"
+       }) : (0, Oi.jsx)(Xi.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedName PlayerProfileFriendsFeedLink",
+         to: (0, li.k)({
+           urlId: ui.ffUrlId,
+           name: ui.ffName
```

#### 10. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L329-L376` → after: `L242-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L242-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L242-L303) · [Before (L329-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L329-L376)

```diff
-         empty: VV(FV ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
-       }
-     }
- 
-     function aV(VV) {
-       const GV = {
-         current: () => !1
-       };
-       let FV = () => {};
-       const kV = () => {
-         GV.current() || FV()
-       };
-       lV.NotificationProvider.showCustomPopup({
-         body: kV => (FV = kV, (0, gV.jsx)(cV, {
-           ...VV,
-           close: kV,
- ... (32 more removed lines; see GitHub link above)
+         children: ui.ffName
+       })
+     }
+ 
+     function Hi(ii) {
+       let {
+         game: ui
+       } = ii;
+       return ui ? null === ui.path ? (0, Oi.jsx)("span", {
+         className: "PlayerProfileFriendsFeedGame",
+         children: ui.name
+       }) : (0, Oi.jsx)(Xi.LinkPreserveSearch, {
+         className: "PlayerProfileFriendsFeedGame PlayerProfileFriendsFeedLink",
+         to: ui.path,
+         children: ui.name
+       }) : null
+ ... (46 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L381-L388` → after: `L308-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L308-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L308-L332) · [Before (L381-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L381-L388)

```diff
-       } = (0, lV.D)(), eV = (0, XV.T)(iV, (0, MV.n)()), gV = (0, XV.g)(eV), YV = (0, lV.p)(RV.code, "homePage:profileTimeAgo"), wV = (0, XV.y)(eV.game), oV = [null === wV ? eV.game : jV(wV), jV("homePage:profileTimeAgo", {
-         time: (0, XV.G)(YV, eV.endedAt, KV)
-       }), (0, XV.c)(eV.lengthMs)].join(" \xb7 ");
-       return (0, LV.jsxs)("button", {
-         type: "button",
-         className: IV()("MatchHistoryRow", `Result-${null!==(GV=gV.result)&&void 0!==GV?GV:"none"}`),
-         onClick: () => {
-           yV(eV)
+       } = (0, vi.H)(), Gi = function() {
+         const [ii, ui] = (0, ei.useState)(null);
+         return (0, ei.useEffect)((() => {
+           let ii = !1;
+           return null === qi || void 0 === qi || qi().then((Ui => {
+             ii || ui(Ui)
+           })).catch((ii => {
+             console.error("Failed to load achievement titles", ii)
+           })), () => {
+             ii = !0
+           }
+         }), []), ii
+       }(), Di = ui.fetchedAt, Zi = (0, ei.useMemo)((() => ({
+         bloxdGame: ii => function(ii, ui) {
+           const Ui = (0, di.q)(ui),
+             ei = (0, di.c)(ii, Ui);
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L390-L392` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L334-L340) · [Before (L390-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L390-L392)

```diff
-         ...(0, fV.getAnalyticsClickAttributes)({
-           id: "profile.match_history_open",
-           value: eV.game
+         formatMinutes: Si.c
+       })), [li.code, Gi]), Xi = ui.viewerName.toLowerCase(), Qi = (0, Yi.p)(Ui), si = (0, vi.s)(li.code, "friendsFeed:today"), ti = (0, zi.y)();
+       return (0, Oi.jsx)(Pi.e, {
+         level: 2,
+         surface: "panel",
+         className: Wi()("PlayerProfileFriendsFeedList", {
+           PlayerProfileFriendsFeedListPortrait: ti
```

#### 13. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L394-L404` → after: `L342-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L342-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L342-L452) · [Before (L394-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L394-L404)

```diff
-         children: [(0, LV.jsxs)("span", {
-           className: "MatchHistoryRowMain",
-           children: [(0, LV.jsxs)("span", {
-             className: "MatchHistoryRowTop",
-             children: [null !== gV.resultKey && (0, LV.jsx)("span", {
-               className: "MatchHistoryRowResult",
-               children: jV(gV.resultKey)
-             }), null !== gV.place && (0, LV.jsx)("span", {
-               className: "MatchHistoryRowPlace",
-               children: jV("matchHistory:place", {
-                 place: gV.place
+         children: Qi.map((ii => (0, Oi.jsxs)("div", {
+           className: "PlayerProfileFriendsFeedDay",
+           children: [(0, Oi.jsx)("div", {
+             className: "PlayerProfileFriendsFeedDayLabel SmallTextLight",
+             children: (0, Yi.f)(mi, si, ii.dayStart, Di)
+           }), (0, Oi.jsx)("ul", {
+             className: "PlayerProfileFriendsFeedRows",
+             children: ii.entries.map(((ii, Ui) => {
+               const ei = ui.players[ii.ffPlayer];
+               return (0, Oi.jsx)(ji, {
+                 entry: ii,
+                 player: ei,
+                 isYou: (null === ei || void 0 === ei ? void 0 : ei.ffName.toLowerCase()) === Xi,
+                 names: Zi,
+                 nowMs: Di,
+                 achievements: Gi,
+ ... (95 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L406-L499` → after: `L454-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L454-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L454-L562) · [Before (L406-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L406-L499)

```diff
-             }), null !== gV.teamColour && (0, LV.jsx)("span", {
-               className: "MatchHistoryRowTeam",
-               style: {
-                 "--teamColour": gV.teamColour
-               },
-               title: null !== (FV = gV.teamName) && void 0 !== FV ? FV : void 0,
-               children: (0, LV.jsx)("span", {
-                 className: "VisuallyHidden",
-                 children: jV("matchHistory:teamName", {
-                   team: gV.teamName
-                 })
-               })
-             }), null !== gV.award && (0, LV.jsx)("span", {
-               className: IV()("PostMatchTag", `Tag-${gV.award}`),
-               children: jV("mvp" === gV.award ? "postMatch:mvp" : "postMatch:svp")
-             }), gV.potg && (0, LV.jsxs)("span", {
- ... (78 more removed lines; see GitHub link above)
+             }
+             return ui.sort(((ii, ui) => {
+               var Ui, ei;
+               return (null !== (Ui = ui.minutes) && void 0 !== Ui ? Ui : -1) - (null !== (ei = ii.minutes) && void 0 !== ei ? ei : -1)
+             }))
+           }((null !== (Ri = ui.ffPlays) && void 0 !== Ri ? Ri : [ui]).map((ui => ({
+             game: Ii(ii, ui, ei),
+             minutes: ui.ffMinutes
+           }))));
+           if (Ui.length >= 2) {
+             const ii = Ui.map((ii => {
+               let {
+                 game: ui,
+                 minutes: Ui
+               } = ii;
+               return {
+ ... (93 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L501-L506` → after: `L564-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L564-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L564-L622) · [Before (L501-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L501-L506)

```diff
-         }), (GV => {
-           console.warn(`Failed to load ${FV}`, GV), VV || YV({
-             status: "failed"
-           })
-         })), () => {
-           VV = !0
+         }(ii, null !== (ei = ui.games) && void 0 !== ei ? ei : []) : [{
+           ffSlot: Ui.ffSlotName
+         }];
+         var ei
+       })).filter((ii => !("ffText" in ii) || "" !== ii.ffText))
+     }
+ 
+     function Di(ii) {
+       const ui = new Date(ii);
+       return ui.setHours(0, 0, 0, 0), ui.getTime()
+     }
+ 
+     function Zi(ii) {
+       const ui = ii.ffPlayed;
+       return "ffGame" in ui || null !== ui.ffSchematicId ? "ffGame" in ui ? `g${ui.ffGame}` : `c${ui.ffSchematicId}` : null
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L508-L568` → after: `L624-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L624-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L624-L627) · [Before (L508-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L508-L568)

```diff
-       }), [IV, wV, FV]);
-       const qV = "loaded" === eV.status ? eV.page : null;
-       return (0, LV.jsxs)("div", {
-         className: `ProfileMatchList ${GV}`,
-         children: [(0, LV.jsx)("div", {
-           className: "ProfileMatchListTitle SmallTextBold",
-           children: FV
-         }), !0 === (null === qV || void 0 === qV ? void 0 : qV.hidden) && (0, LV.jsx)("div", {
-           className: "MatchHistoryNote SmallTextLight",
-           children: yV.hidden
-         }), null !== qV && !qV.hidden && 0 === qV.entries.length && (0, LV.jsx)("div", {
-           className: "MatchHistoryNote SmallTextLight",
-           children: yV.empty
-         }), "failed" === eV.status && (0, LV.jsxs)("div", {
-           className: "MatchHistoryNote SmallTextLight",
-           children: [RV("matchHistory:loadFailed"), (0, LV.jsx)(KV.e, {
- ... (45 more removed lines; see GitHub link above)
+       }
+       if ("achievements" === ii.ffKind && "achievements" === ui.ffKind) {
+         const Ui = Array.from(new Set([...ii.ffKeys, ...ui.ffKeys])).slice(0, ei.b);
+         return {
```

#### 17. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L570-L584` → after: `L629-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L629-L631) · [Before (L570-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L570-L584)

```diff
-           status: "loading"
-         }))), FV.getPage(MV.cursor, iV.e).then((GV => {
-           VV || XV((VV => ({
-             entries: null === MV.cursor ? GV.entries : [...VV.entries, ...GV.entries],
-             cursor: GV.cursor,
-             status: "loaded",
-             hidden: GV.hidden
-           })))
-         }), (() => {
-           VV || XV((VV => ({
-             ...VV,
-             status: "failed"
-           })))
-         })), () => {
-           VV = !0
+           ffAt: Math.max(ii.ffAt, ui.ffAt),
+           ffKeys: Ui,
+           ffCount: ii.ffCount + ui.ffCount
```

#### 18. `bundles/bloxd.io/chunks/js/187.js` (Changed code · before: `L586-L637` → after: `L633-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ecdceb37e1d7ec2943e19ae387cada6651900f9a70c96641384ca65be9a5edf3) · [After (L633-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/187.js#L633-L678) · [Before (L586-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/187.js#L586-L637)

```diff
-       }), [FV, MV]), (0, LV.jsxs)("div", {
-         className: "MatchListPaged",
-         children: [dV.hidden && (0, LV.jsx)("div", {
-           className: "MatchHistoryNote SmallTextLight",
-           children: GV.hidden
-         }), !dV.hidden && "loaded" === dV.status && 0 === dV.entries.length && (0, LV.jsx)("div", {
-           className: "MatchHistoryNote SmallTextLight",
-           children: GV.empty
-         }), (0, LV.jsxs)("div", {
-           className: "MatchHistoryRows",
-           children: [dV.entries.map((VV => (0, LV.jsx)(jV, {
-             entry: VV,
-             now: fV,
-             onOpen: yV
-           }, VV.key))), "loading" === dV.status && (0, LV.jsx)(gV, {
-             count: 0 === dV.entries.length ? 5 : 2
- ... (36 more removed lines; see GitHub link above)
+       }
+       return ii
+     }
+ 
+     function Yi(ii) {
+       const ui = [],
+         Ui = new Map;
+       for (const ei of function(ii) {
+           return ii.map((ii => {
+             if ("streakMilestone" !== ii.ffKind && "streakLost" !== ii.ffKind || ii.ffAt % Ri.f !== Ri.f - 1) return ii;
+             const ui = new Date(ii.ffAt),
+               Ui = new Date(ui.getUTCFullYear(), ui.getUTCMonth(), ui.getUTCDate(), 12).getTime();
+             return {
+               ...ii,
+               ffAt: Math.min(ii.ffAt, Ui)
+             }
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/188.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/188.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071)

#### 1. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L4` → after: `L4-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L4-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L4-L111) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/188.js#L4)

```diff
-   10278: (VV, GV, FV) => {
+   10378: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => si
+     });
+     var ei = Ui(80),
+       Ri = Ui(2020),
+       Wi = Ui(2616),
+       mi = Ui(1329),
+       li = Ui(1470),
+       Gi = Ui(1845),
+       Ii = Ui(1956),
+       vi = Ui(2013),
+       Si = Ui(1939),
+       Pi = Ui(1397),
+       Di = Ui(5203),
+       Zi = Ui(10382),
+ ... (92 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L6-L7` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L113-L114) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/188.js#L6-L7)

```diff
-       b: () => IV,
-       d: () => KV
+       e: () => Gi,
+       c: () => Ii
```

#### 3. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L9-L16` → after: `L116-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L116-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L116-L120) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/188.js#L9-L16)

```diff
-     var kV = FV(2019),
-       iV = FV(10237),
-       lV = FV(10247),
-       fV = FV(10242);
-     const KV = {
-       save: fV.j,
-       remove: fV.h
-     };
+     var ei = Ui(7820),
+       Ri = Ui(1470),
+       Wi = Ui(1939),
+       mi = Ui(7315),
+       li = Ui(1366);
```

#### 4. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L19-L234` → after: `L123-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L123-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L123-L139) · [Before (L19-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/188.js#L19-L234)

```diff
-       const GV = new Error(`Social answered with no ${VV}`);
-       return console.error(GV), GV
-     }
- 
-     function IV(VV, GV, FV) {
-       return {
-         async getPage(FV, lV) {
-           const fV = await kV.e.getMatchHistory(VV, GV, FV, lV);
-           if (!(0, iV.n)(fV)) throw yV("match history page");
-           return fV
-         },
-         async getReport(lV) {
-           const fV = await kV.e.getMatchReport(VV, lV, FV ? null : GV);
-           if (!(0, iV.s)(fV)) throw yV("match report");
-           return fV
-         },
- ... (200 more removed lines; see GitHub link above)
+       let {
+         title: ui,
+         owner: Ui,
+         goBack: Gi,
+         children: Ii
+       } = ii;
+       const {
+         t: vi
+       } = (0, Ri.H)();
+       return (0, mi.d)(Gi), (0, li.jsxs)("div", {
+         className: "MatchListPage",
+         children: [(0, li.jsx)("div", {
+           className: "MatchListPageBackground",
+           children: (0, li.jsx)("div", {
+             className: "MatchListPageBackgroundTexture",
+             style: {
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L236-L320` → after: `L141-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L141-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L141-L157) · [Before (L236-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/188.js#L236-L320)

```diff
-           };
-         case "notKept":
-           return {
-             saved: !1, disabled: !0, loading: !1, note: {
-               key: "matchHistory:saveNotKept"
-             }
-           };
-         case "dailyLimit":
-           return {
-             saved: !1, disabled: !0, loading: !1, note: {
-               key: "matchHistory:saveDailyLimit"
-             }
-           };
-         case "failed":
-           return {
-             saved: !1, disabled: !1, loading: !1, note: {
- ... (69 more removed lines; see GitHub link above)
+           })
+         }), (0, li.jsx)("div", {
+           className: "MatchListPageHeader",
+           children: (0, li.jsx)(Wi.b, {
+             onClick: Gi,
+             children: vi("general:back")
+           })
+         }), (0, li.jsxs)("div", {
+           className: "MatchListPageBody",
+           children: [(0, li.jsxs)("h1", {
+             className: "MatchListPageTitle FullyFancyText",
+             children: [ui, null !== Ui && (0, li.jsx)("span", {
+               className: "MatchListPageOwner SmallTextLight",
+               children: Ui
+             })]
+           }), Ii]
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L325-L333` → after: `L162-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L162-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L162-L167) · [Before (L325-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/188.js#L325-L333)

```diff
-       const {
-         saved: GV,
-         removed: FV,
-         version: kV
-       } = IV.get();
-       IV.set({
-         saved: GV,
-         removed: new Set(FV).add(VV),
-         version: kV + 1
+       let {
+         children: ui
+       } = ii;
+       return (0, li.jsx)("div", {
+         className: "MatchListPageMessage",
+         children: ui
```

#### 7. `bundles/bloxd.io/chunks/js/188.js` (Changed code · before: `L336-L357` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ba03af99f28a2fee79aeba9ce3fe5622d65ceeb368a98e4c9444772c6a847071) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/188.js#L170) · [Before (L336-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/188.js#L336-L357)

```diff
- 
-     function MV() {
-       return function(VV) {
-         const [GV, FV] = (0, lV.useState)((() => VV.get()));
-         return (0, lV.useEffect)((() => {
-           const GV = () => {
-             FV((() => VV.get()))
-           };
-           return GV(), VV.subscribe(GV)
-         }), [VV]), GV
-       }(IV)
-     }
-   },
-   10263: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => iV,
- ... (6 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/189.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/189.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63)

#### 1. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/189.js#L4)

```diff
-   10224: (VV, GV, FV) => {
+   10382: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/189.js#L6)

```diff
-       b: () => iV
+       d: () => ki,
+       f: () => ji
```

#### 3. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L8-L30` → after: `L9-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L9-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L9-L256) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/189.js#L8-L30)

```diff
-     var kV = FV(10231);
- 
-     function iV() {
-       return (0, kV.i)("Leave current game and play recording?")
-     }
-   },
-   10215: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => MV,
-       c: () => jV,
-       g: () => LV,
-       k: () => RV
-     });
-     var kV = FV(76),
-       iV = FV(2645),
-       lV = FV(10221),
- ... (7 more removed lines; see GitHub link above)
+     Ui(10390);
+     var ei = Ui(80),
+       Ri = Ui(1470),
+       Wi = Ui(1803),
+       mi = Ui(1590),
+       li = Ui(1320),
+       Gi = Ui.n(li),
+       Ii = Ui(1939),
+       vi = Ui(1845),
+       Si = Ui(1956),
+       Pi = Ui(10397),
+       Di = Ui(10422),
+       Zi = Ui(10480),
+       Xi = Ui(10486),
+       Qi = Ui(1815),
+       zi = Ui(1366);
+ ... (232 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L32-L110` → after: `L258-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L258-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L258-L270) · [Before (L32-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/189.js#L32-L110)

```diff
-           me: GV,
-           myTeam: FV
-         } = this, kV = "me" === this.scope;
-         switch (VV.kind) {
-           case "kill":
-             return !kV || VV.killer === GV || VV.victim === GV;
-           case "death":
-             return !kV || VV.victim === GV;
-           case "bed":
-             return !kV || VV.breaker === GV || VV.team === FV;
-           case "feed":
-             return !kV || VV.actor === GV || VV.targetId === GV;
-           case "armour":
-             return !kV && !this.found.ownRecording || VV.player === GV;
-           case "upgrade":
-             return !kV && !this.found.ownRecording || VV.team === FV
- ... (63 more removed lines; see GitHub link above)
+           t: Wi
+         } = (0, Ri.H)(), [mi, li] = (0, ei.useState)(Ui ? "saved" : "idle");
+         (0, ei.useEffect)((() => {
+           li(Ui ? "saved" : "idle")
+         }), [Ui]);
+         const Gi = (0, di.h)(mi);
+         return {
+           view: Gi,
+           note: null === Gi.note ? null : Wi(Gi.note.key),
+           save: () => {
+             li("saving"), ii.save(ui).then((ii => {
+               "ok" in ii ? (li("saved"), (0, Xi.e)(ui, ii.clip.key)) : "notPlayed" === ii.error ? li("failed") : li(ii.error)
+             }))
```

#### 5. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L114-L296` → after: `L337-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L337-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L337-L356) · [Before (L114-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/189.js#L114-L296)

```diff
-       name(VV) {
-         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
-         return VV === this.me && this.found.ownRecording ? GV : this.found.names.get(VV) || KV
-       }
-     }
-     var IV = FV(1692);
-     const dV = new class {
-       constructor(VV, GV, FV) {
-         this.scan = VV, this.replayId = GV, this.playbackMark = FV, this.listeners = new IV.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
-       }
-       async open(VV, GV) {
-         var FV, kV;
-         const iV = ++this.opens;
-         this.opening.add(iV), this.crop = null;
-         const lV = this.startScan(VV, iV);
-         try {
- ... (167 more removed lines; see GitHub link above)
+     }
+ 
+     function ji(ii) {
+       const ui = {
+         current: () => !1
+       };
+       let Ui = () => {};
+       const ei = () => {
+         ui.current() || Ui()
+       };
+       Wi.NotificationProvider.showCustomPopup({
+         body: ei => (Ui = ei, (0, zi.jsx)(ri, {
+           ...ii,
+           close: ei,
+           back: ui
+         })),
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L299` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L359) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/189.js#L299)

```diff
-   10200: (VV, GV, FV) => {
+   10492: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L302-L304` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L362) · [Before (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/189.js#L302-L304)

```diff
-       e: () => jV,
-       g: () => RV,
-       i: () => eV
+       d: () => Xi
```

#### 8. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L306-L326` → after: `L364-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L364-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L364-L570) · [Before (L306-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/189.js#L306-L326)

```diff
-     var kV = FV(2645),
-       iV = FV(2674),
-       lV = FV(10203),
-       fV = FV(10210),
-       KV = FV(6640),
-       yV = FV(10215),
-       IV = FV(10224),
-       dV = FV(10234),
-       XV = FV(2208);
-     let MV = !1;
-     const LV = new Set;
- 
-     function jV(VV) {
-       return LV.has(VV)
-     }
-     async function RV(VV, GV) {
- ... (5 more removed lines; see GitHub link above)
+     Ui(10390);
+     var ei = Ui(80),
+       Ri = Ui(10495),
+       Wi = Ui(1470),
+       mi = Ui(1970),
+       li = Ui(1939),
+       Gi = Ui(1320),
+       Ii = Ui.n(Gi),
+       vi = Ui(1845),
+       Si = Ui(10480),
+       Pi = Ui(10486),
+       Di = Ui(1366);
+ 
+     function Zi(ii) {
+       var ui, Ui, ei;
+       let {
+ ... (191 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L328-L333` → after: `L572-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L572-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L572-L590) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/189.js#L328-L333)

```diff
-       const kV = GV.followEntityId;
-       await wV(null === kV ? FV : {
-         bytes: FV.bytes,
-         source: {
-           ...FV.source,
-           followEntityId: kV
+       return (0, ei.useEffect)((() => {
+         let ii = !1;
+         return Si((ii => ({
+           ...ii,
+           status: "loading"
+         }))), Ui.getPage(Pi.cursor, Ri.e).then((ui => {
+           ii || Si((ii => ({
+             entries: null === Pi.cursor ? ui.entries : [...ii.entries, ...ui.entries],
+             cursor: ui.cursor,
+             status: "loaded",
+             hidden: ui.hidden
+           })))
+         }), (() => {
+           ii || Si((ii => ({
+             ...ii,
+             status: "failed"
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L335-L366` → after: `L592-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L592-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L592-L625) · [Before (L335-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/189.js#L335-L366)

```diff
-       }, {
-         fromStart: !1
-       })
-     }
-     async function eV(VV, GV) {
-       if (!MV && gV(VV)) {
-         MV = !0;
-         try {
-           if (!await (0, IV.b)() || !gV(VV)) return;
-           const kV = await (0, lV.e)(VV).catch((GV => {
-             var FV;
-             GV instanceof Error && GV.message === fV.b.matchNotKept.text && (LV.add(VV), (null === (FV = iV.b.values.matchReplay) || void 0 === FV ? void 0 : FV.key) === VV && iV.b.apply({
-               matchReplay: null
-             }));
-             throw GV
-           }));
- ... (16 more removed lines; see GitHub link above)
+       }), [Ui, Pi]), (0, Di.jsxs)("div", {
+         className: "MatchListPaged",
+         children: [vi.hidden && (0, Di.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: ui.hidden
+         }), !vi.hidden && "loaded" === vi.status && 0 === vi.entries.length && (0, Di.jsx)("div", {
+           className: "MatchHistoryNote SmallTextLight",
+           children: ui.empty
+         }), (0, Di.jsxs)("div", {
+           className: "MatchHistoryRows",
+           children: [vi.entries.map((ii => (0, Di.jsx)(Zi, {
+             entry: ii,
+             now: mi,
+             onOpen: Gi
+           }, ii.key))), "loading" === vi.status && (0, Di.jsx)(zi, {
+             count: 0 === vi.entries.length ? 5 : 2
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/189.js` (Changed code · before: `L368-L578` → after: `L627-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c7374bdf4a8900feebc3c06cc25d62eb9fbb822f9abf8ab08119d9092e535e63) · [After (L627-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/189.js#L627-L644) · [Before (L368-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/189.js#L368-L578)

```diff
-           } catch (FV) {
-             throw YV() && (0, dV.h)("/"), FV
-           }
-         } finally {
-           MV = !1
-         }
-       }
-     }
- 
-     function gV(VV) {
-       var GV;
-       return (null === (GV = iV.b.values.matchReplay) || void 0 === GV ? void 0 : GV.key) === VV && YV() && !(0, KV.g)()
-     }
- 
-     function YV() {
-       const {
- ... (195 more removed lines; see GitHub link above)
+           },
+           children: Ii("matchHistory:loadMore")
+         })]
+       })
+     }
+ 
+     function zi(ii) {
+       let {
+         count: ui
+       } = ii;
+       return (0, Di.jsx)(Di.Fragment, {
+         children: Array.from({
+           length: ui
+         }, ((ii, ui) => (0, Di.jsx)("div", {
+           className: "MatchHistoryRow Placeholder",
+           "aria-hidden": !0
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/190.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/190.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f)

#### 1. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L4-L6)

```diff
-   13115: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => EG
+   10507: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ii,
+       f: () => li
```

#### 2. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L8-L32` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L9-L16) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L8-L32)

```diff
-     var kV = FV(2054),
-       iV = FV(21),
-       lV = FV(7277),
-       fV = FV(76),
-       KV = FV(1966);
-     var yV = FV(2645),
-       IV = FV(2043),
-       dV = FV(1863),
-       XV = FV(1565),
-       MV = FV(13123),
-       LV = FV(13126),
-       jV = FV(13133),
-       RV = FV(3108),
-       eV = FV(453),
-       gV = FV(1475),
-       YV = FV(1558),
- ... (9 more removed lines; see GitHub link above)
+     var ei = Ui(1996),
+       Ri = Ui(10480),
+       Wi = Ui(10489),
+       mi = Ui(10486);
+     const li = {
+       save: mi.p,
+       remove: mi.m
+     };
```

#### 3. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L34-L37` → after: `L18-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L18-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L18-L28) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L34-L37)

```diff
-     function aV() {
-       (0, cV.h)();
-       const VV = () => {
-           setTimeout(cV.v, 0)
+     function Gi(ii) {
+       const ui = new Error(`Social answered with no ${ii}`);
+       return console.error(ui), ui
+     }
+ 
+     function Ii(ii, ui, Ui) {
+       return {
+         async getPage(Ui, Wi) {
+           const mi = await ei.d.getMatchHistory(ii, ui, Ui, Wi);
+           if (!(0, Ri.h)(mi)) throw Gi("match history page");
+           return mi
```

#### 4. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L39-L45` → after: `L30-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L30-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L30-L35) · [Before (L39-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L39-L45)

```diff
-         GV = GV => {
-           (function(VV) {
-             return !/^F\d+$/.test(VV.key) && (0, pV.e)(VV)
-           })(GV) && VV()
-         };
-       return window.addEventListener("click", VV), window.addEventListener("keydown", GV), () => {
-         window.removeEventListener("click", VV), window.removeEventListener("keydown", GV)
+         async getReport(Wi) {
+           const mi = await ei.d.getMatchReport(ii, Wi, Ui ? null : ui);
+           if (!(0, Ri.q)(mi)) throw Gi("match report");
+           return mi
+         },
+         saver: Ui && (0, Wi.d)(ii.type) ? li : null
```

#### 5. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L48-L53` → after: `L38-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L38-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L38-L63) · [Before (L48-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L48-L53)

```diff
-     var BV = FV(6450),
-       mV = FV(7005),
-       DV = FV(6808),
-       CV = FV(6712),
-       UV = FV(6276),
-       JV = FV(3122),
+   },
+   10480: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       A: () => Vi,
+       C: () => di,
+       E: () => ti,
+       H: () => Ti,
+       I: () => Hi,
+       J: () => qi,
+       b: () => Yi,
+       e: () => Zi,
+       g: () => gi,
+       h: () => Xi,
+       k: () => Oi,
+       o: () => zi,
+       q: () => Qi,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L55-L96` → after: `L65-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L65-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L65-L78) · [Before (L55-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L55-L96)

```diff
-       uV = FV(10203),
-       rV = FV(146),
-       ZV = FV(790),
-       WV = FV(167),
-       vV = FV(6735),
-       SV = FV(786),
-       PV = FV(2019),
-       HV = FV(1870),
-       nV = FV(13140),
-       xV = FV(6054),
-       sV = FV(1444);
- 
-     function NV() {
-       (0, fV.useEffect)((() => {
-         xV.d.skipPlayWait()
-       }), [])
- ... (26 more removed lines; see GitHub link above)
+       Gi = Ui(143),
+       Ii = Ui(10430),
+       vi = Ui(10405),
+       Si = Ui(10417);
+     const Pi = {
+         win: "matchHistory:win",
+         loss: "matchHistory:loss",
+         draw: "matchHistory:draw"
+       },
+       Di = {
+         finalKills: {
+           icon: "skull",
+           labelKey: "postMatch:finalKills",
+           shortLabelKey: "matchHistory:finalsShort"
```

#### 7. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L98-L100` → after: `L80-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L80-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L80-L83) · [Before (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L98-L100)

```diff
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: FV
+         bedKills: {
+           icon: "bed",
+           labelKey: "postMatch:bedsBroken",
+           shortLabelKey: "matchHistory:bedsShort"
```

#### 8. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L102-L103` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L85) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L102-L103)

```diff
-       })
-     }
+       };
```

#### 9. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L106-L131` → after: `L88-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L88-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L88-L99) · [Before (L106-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L106-L131)

```diff
-       let {
-         onRetry: GV,
-         onSkip: FV
-       } = VV;
-       return NV(), (0, sV.jsx)(HV.k, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: GV
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: FV
-         }
- ... (10 more removed lines; see GitHub link above)
+       const ui = null === ii.team ? void 0 : (0, ei.lb)(ii.team),
+         Ui = void 0 === ui ? null : (0, Si.e)(ui);
+       return {
+         result: ii.result,
+         resultKey: null === ii.result ? null : Pi[ii.result],
+         teamColour: Ui,
+         teamName: null === Ui ? null : ii.team,
+         place: ii.left ? null : ii.place,
+         kd: (Wi = ii.kills, mi = ii.deaths, null === Wi || null === mi ? null : {
+           kills: Wi,
+           deaths: mi,
+           ratio: 0 === mi ? 0 === Wi ? "0.00" : null : (Wi / mi).toFixed(2)
```

#### 10. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L133-L138` → after: `L101-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L101-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L101-L114) · [Before (L133-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L133-L138)

```diff
-         iV = () => {
-           kV.tearDownNotification()
-         };
-       return null === GV || void 0 === GV || GV.addEventListener("abort", iV, {
-         once: !0
-       }), await kV.getResult(), null === GV || void 0 === GV || GV.removeEventListener("abort", iV), FV && !(null !== GV && void 0 !== GV && GV.aborted)
+         stats: ii.stats.flatMap((ii => {
+           const ui = (0, Ri.e)(Di, ii.key);
+           return void 0 === ui ? [] : [{
+             key: ii.key,
+             value: ii.value,
+             ...ui
+           }]
+         })),
+         award: ii.award,
+         potg: null !== ii.potgEntityId,
+         saved: ii.saved,
+         left: ii.left
+       };
+       var Wi, mi
```

#### 11. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L160-L175` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L118) · [Before (L160-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L160-L175)

```diff
-       VV.setGamePackConfirm(QV), GG = VV
-     }
-     var kG = FV(1244),
-       iG = FV(6726),
-       lG = FV(6703),
-       fG = FV(2490),
-       KG = FV(13144),
-       yG = FV(2461),
-       IG = FV(13150),
-       dG = FV(3032),
-       XG = FV(13153),
-       MG = FV(6490);
-     class LG extends Error {
-       constructor() {
-         super("A later join started before matchmaking ahead could")
-       }
+       return Array.isArray(null === ii || void 0 === ii ? void 0 : ii.entries)
```

#### 12. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L206-L211` → after: `L122-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L122-L124) · [Before (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L206-L211)

```diff
-       return RV.d.setupDiscordLobby(VV, "classic").then((() => ({
-         next: "matchmake",
-         discordContext: VV
-       }))).catch((VV => (console.error("Failed to setup discord lobby", VV), {
-         next: "back"
-       })))
+       const ui = ii,
+         Ui = null === ui || void 0 === ui ? void 0 : ui.report;
+       return void 0 !== (null === ui || void 0 === ui ? void 0 : ui.potg) && [null === Ui || void 0 === Ui ? void 0 : Ui.players, null === Ui || void 0 === Ui ? void 0 : Ui.winnerIndices, null === Ui || void 0 === Ui ? void 0 : Ui.svpIndices, null === Ui || void 0 === Ui ? void 0 … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L215-L226` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L128) · [Before (L215-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L215-L226)

```diff
-       switch (VV.next) {
-         case "joinWithContext":
-           return mG(VV.discordContext);
-         case "discordLogin":
-           return {
-             next: "discordLogin"
-           };
-         case "joinByName":
-           return {
-             next: "matchmake"
-           }
-       }
+       return ii instanceof Wi.d && 435 === ii.httpCode && (0, mi.k)(ii.responseBody)
```

#### 14. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L230-L232` → after: `L132-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L132-L136) · [Before (L230-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L230-L232)

```diff
-       if (null === VV || void 0 === VV || !VV.isError()) return !1;
-       const GV = VV.asError();
-       return GV.code === eV.o.REQUEST_TO_MATCHMAKING && !(0, gG.e)(GV.debugResult.error)
+       const ui = Math.max(0, Math.round(ii / 1e3)),
+         Ui = Math.floor(ui / 3600),
+         ei = Math.floor(ui % 3600 / 60),
+         Ri = String(ui % 60).padStart(2, "0");
+       return Ui > 0 ? `${Ui}:${String(ei).padStart(2,"0")}:${Ri}` : `${ei}:${Ri}`
```

#### 15. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L235-L311` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L139-L140) · [Before (L235-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L235-L311)

```diff
-     function UG(VV) {
-       return !0 === (null === VV || void 0 === VV ? void 0 : VV.isError()) && !0 === VV.asError().debugResult.serverWaitEnded
-     }
-     async function JG(VV, GV, FV, kV) {
-       const fV = (0, jG.J)(GV);
-       async function KV(VV, GV, FV, KV) {
-         if (KV.aborted) return null;
-         null === iV.e.get("gameEntrySource") && (0, iV.j)("directPlayUrl"), (0, nV.loadWasmPlay)().catch((() => {})), iV.e.set({
-           gameState: "findingLobby"
-         }), wV.i.wX("loadingScreenState", "loadingPage:findingLobby");
-         const IV = await gV.userContextManager.getCurrentUserContext();
-         IV.markTrafficCodeWanted(), IV.playerHasRank("admin") || yV.gameBridge.send("setRequestedReview", null), yV.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: GV,
-           discordContext: VV instanceof ZV.g ? VV.getSerialisableParams() : null
-         });
-         const dV = xV.d.playInputAt();
- ... (61 more removed lines; see GitHub link above)
+     function di(ii, ui, Ui) {
+       return (0, ei.W)(ii, ui, Ui)
```

#### 16. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L314-L612` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L143-L147) · [Before (L314-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L314-L612)

```diff
-     function EG() {
-       const {
-         t: VV
-       } = (0, XV.D)(), GV = (0, IV.useNavigatePreserveSearch)(), FV = (0, kV.o)(), RV = (0, kV.r)(), YV = (0, fV.useRef)({
-         t: VV,
-         navigate: GV
-       });
-       YV.current = {
-         t: VV,
-         navigate: GV
-       };
-       const pV = (0, fV.useRef)("");
-       pV.current = FV.pathname + FV.search;
-       const {
-         gameState: EV,
-         clientEscMenuOptions: ZV
- ... (283 more removed lines; see GitHub link above)
+     function si(ii) {
+       var ui, Ui;
+       const ei = Gi.d,
+         Wi = null !== (ui = (0, Ri.e)(ei, ii)) && void 0 !== ui ? ui : (0, Ri.e)(ei, ii.split("_")[0]);
+       return null !== (Ui = null === Wi || void 0 === Wi ? void 0 : Wi.title) && void 0 !== Ui ? Ui : null
```

#### 17. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L634-L665` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L150-L151) · [Before (L634-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L634-L665)

```diff
-     function eV(VV, GV) {
-       const FV = !0 === GV.debugResult.gameRefused,
-         lV = FV || GV.code === kV.o.REQUEST_TO_MATCHMAKING ? (0, LV.p)(GV.message) : null;
-       if (null !== lV) return OV(VV, VV((0, LV.v)(lV)), VV(LV.t[lV])), !0;
-       if (FV) return async function(VV) {
-         const {
-           gameNameWithVariation: GV,
-           lobbyName: FV,
-           shownLobbyName: kV
-         } = yV.gameBridge.latest("connectedGame"), iV = "classic" === GV && (0, KV.w)(FV) ? kV : await (0, IV.k)(VV, GV, FV);
-         return "" !== iV ? VV("general:cantJoinGame", {
-           game: iV
-         }) : VV("general:cantJoinThisGame")
-       }(VV).then((FV => {
-         OV(VV, FV, GV.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function Oi(ii, ui, Ui) {
+       return !ui && ii + mi.i < Ui
```

#### 18. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L669-L690` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L155) · [Before (L669-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L669-L690)

```diff
-       !0 !== (null === GV || void 0 === GV ? void 0 : GV.takenDown) ? OV(VV, VV("general:cantJoinThisGame"), iV.e.customGameTakenDown.text) : wV(VV, "lock", VV("studio:gameTakenDownTitle", {
-         game: GV.name
-       }), VV("studio:viewInStudio"), GV.schematicId)
-     }
- 
-     function YV() {
-       return (0, lV.v)(yV.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function wV(VV, GV, FV, kV, iV) {
-       !0 === await XV.NotificationProvider.showPromptPopup({
-         icon: GV,
-         title: FV,
-         confirmText: kV,
-         cancelText: VV("general:cancel")
-       }).getResult() && (0, jV.navigatePreserveSearch)((0, RV.q)((0, fV.c)(iV), "manage"))
-     }
- ... (6 more removed lines; see GitHub link above)
+       return null !== ui && void 0 !== ui ? ui : ii
```

#### 19. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L694-L700` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L159-L161) · [Before (L694-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L694-L700)

```diff
-       XV.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: GV,
-         subtitle: FV,
-         confirmText: VV("general:ok"),
-         cancelText: ""
-       })
+       var ei;
+       const Ri = null !== (ei = Ui.saved.get(ii)) && void 0 !== ei ? ei : ui;
+       return null !== Ri && Ui.removed.has(Ri) ? null : Ri
```

#### 20. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L720-L743` → after: `L165-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L165-L171) · [Before (L720-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L720-L743)

```diff
-       return "start" === GV.from ? VV : null !== GV.followEntityId && kV.d.test(GV.followEntityId) ? `${VV}${IV}~${GV.followEntityId}` : `${VV}${IV}`
-     }
- 
-     function XV() {
-       const VV = fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM);
-       return null === VV ? null : (fV.currentUrl.removeSearchParam(fV.MATCH_REPLAY_PARAM), function(VV) {
-         const GV = VV.indexOf(IV),
-           FV = GV < 0 ? VV : VV.slice(0, GV);
-         if (!(0, kV.i)(FV)) return null;
-         if (GV < 0) return {
-           key: FV,
-           start: {
-             from: "start"
-           }
-         };
-         const iV = VV.slice(GV + IV.length);
- ... (8 more removed lines; see GitHub link above)
+       const Ui = Ti(ii.key, ii.savedKey, ui),
+         ei = null !== Ui;
+       return ei === ii.saved && Ui === ii.savedKey ? ii : {
+         ...ii,
+         saved: ei,
+         savedKey: Ui
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L746-L747` → after: `L174-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L174-L177) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L746-L747)

```diff
-     function MV() {
-       return fV.currentUrl.getSearchParam(fV.MATCH_REPLAY_PARAM)
+     function gi(ii) {
+       var ui;
+       const Ui = null === ii.viewerIndex || ii.viewerIndex === ii.ownerIndex ? void 0 : ii.report.players[ii.viewerIndex];
+       return (0, vi.h)(ii.report, ri(ii), null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : null)
```

#### 22. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L751-L754` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L181-L182) · [Before (L751-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L751-L754)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV();
-       if (null === GV) return VV;
-       const FV = new URL(VV, window.location.origin);
-       return FV.searchParams.set(fV.MATCH_REPLAY_PARAM, GV), FV.pathname + FV.search + FV.hash
+       var ui, Ui;
+       return null === ii.ownerIndex ? null : null !== (ui = null === (Ui = ii.report.players[ii.ownerIndex]) || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ui ? ui : null
```

#### 23. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L898` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L186) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L898)

```diff
-       return VV instanceof Error && KV.has(VV.message) ? VV.message : void 0
+       return null !== ii.potg && null !== ii.potg.playerIndex && ii.potg.playerIndex === ii.viewerIndex
```

#### 24. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L902` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L190-L192) · [Before (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L902)

```diff
-       kV.i.wX("hideBottomMessage", VV.text)
+       var ui, Ui, ei, Ri;
+       const Wi = null !== (ui = null === (Ui = ii.potg) || void 0 === Ui ? void 0 : Ui.playerIndex) && void 0 !== ui ? ui : null;
+       return null === Wi ? null : null !== (ei = null === (Ri = ii.report.players[Wi]) || void 0 === Ri ? void 0 : Ri.name) && void 0 !== ei ? ei : null
```

#### 25. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L907-L912` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L197) · [Before (L907-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L907-L912)

```diff
-       const FV = null !== (GV = VV.timeoutMs) && void 0 !== GV ? GV : "Error" === VV.type ? iV : lV;
-       kV.i.wX("showBottomMessage", {
-         message: VV.text,
-         timeoutLength: FV,
-         type: VV.type
-       })
+       return null === ii.potg ? null : null !== (ui = Reflect.get(ii.potg, "entityId")) && void 0 !== ui ? ui : null
```

#### 26. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L925-L928` → after: `L200-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L200-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L200-L203) · [Before (L925-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L925-L928)

```diff
-     function lV(VV) {
-       kV = VV, iV = !1;
-       const GV = () => {
-         kV === VV && (iV = !1)
+     function Vi(ii, ui) {
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
+         from: "start",
+         followEntityId: null
```

#### 27. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L930-L938` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L205) · [Before (L930-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L930-L938)

```diff
-       VV.then(GV, GV)
-     }
- 
-     function fV() {
-       return kV
-     }
- 
-     function KV() {
-       iV = !0
+       return (0, Ii.h)((0, li.b)(ui), (0, Ii.o)(ii, Ui))
```

#### 28. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L941-L942` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L208-L209) · [Before (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L941-L942)

```diff
-     function yV() {
-       return iV
+     function Hi(ii) {
+       return void 0 === ii.highlights || !0 === ii.savedMatchesHidden ? null : ii.highlights
```

#### 29. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L945` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L212) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L945)

```diff
-   13126: (VV, GV, FV) => {
+   10489: (ii, ui, Ui) => {
```

#### 30. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L947-L953` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L214-L215) · [Before (L947-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L947-L953)

```diff
-       b: () => lV,
-       f: () => yV,
-       i: () => fV,
-       m: () => dV,
-       p: () => XV,
-       t: () => LV,
-       v: () => MV
+       d: () => Ri,
+       h: () => Wi
```

#### 31. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L955-L960` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L217) · [Before (L955-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L955-L960)

```diff
-     var kV = FV(948),
-       iV = FV(7126);
- 
-     function lV(VV) {
-       return fV(VV) === kV.e.gameOrPluginOnPlayerAuthRejected.code
-     }
+     var ei = Ui(1182);
```

#### 32. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L963` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L220) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L963)

```diff
-       return "object" === typeof VV && null !== VV ? VV.code : void 0
+       return null !== ii && ii !== ei.d.ANONYMOUS
```

#### 33. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L968-L988` → after: `L224-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L224-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L224-L261) · [Before (L968-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L968-L988)

```diff
-       return "refused" === (null === VV || void 0 === VV ? void 0 : VV.at) && KV.has(VV.code)
-     }
-     let IV = 0;
- 
-     function dV() {
-       return IV++, 1 === IV ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
-     }
- 
-     function XV(VV) {
-       var GV;
-       return null !== (GV = Object.keys(iV.b).find((GV => iV.b[GV] === VV))) && void 0 !== GV ? GV : null
-     }
- 
-     function MV(VV) {
-       return "notWhitelisted" === VV ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
- ... (5 more removed lines; see GitHub link above)
+       switch (ii) {
+         case "saved":
+           return {
+             saved: !0, disabled: !0, loading: !1, note: null
+           };
+         case "saving":
+           return {
+             saved: !1, disabled: !1, loading: !0, note: null
+           };
+         case "full":
+           return {
+             saved: !1, disabled: !1, loading: !1, note: {
+               key: "matchHistory:savedFull"
+             }
+           };
+         case "notKept":
+ ... (22 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L991` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L264) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L991)

```diff
-   13166: (VV, GV, FV) => {
+   10486: (ii, ui, Ui) => {
```

#### 35. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L993` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L266-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L266-L270) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L993)

```diff
-       c: () => fV
+       e: () => vi,
+       i: () => Si,
+       m: () => Gi,
+       p: () => li,
+       q: () => Pi
```

#### 36. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L995-L1001` → after: `L272-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L272-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L272-L283) · [Before (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L995-L1001)

```diff
-     var kV = FV(21),
-       iV = FV(1184),
-       lV = FV(116);
- 
-     function fV() {
-       const VV = kV.e.get("clientEscMenuOptions");
-       return kV.e.get("isTouchScreen") || (0, lV.isMobile)() ? (0, iV.t)(VV) : VV.mouseSensitivity
+     var ei = Ui(1996),
+       Ri = Ui(1399),
+       Wi = Ui(80),
+       mi = Ui(1605);
+     async function li(ii) {
+       try {
+         return await ei.d.saveMatchHighlight(await Ri.userContextManager.getCurrentUserContext(), ii)
+       } catch (ui) {
+         return console.warn("Couldn't save the match", ui), {
+           error: "failed"
+         }
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1003-L1013` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L285) · [Before (L1003-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L1003-L1013)

```diff
-   },
-   13123: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => IV,
-       h: () => yV
-     });
-     var kV = FV(169);
- 
-     function iV(VV) {
-       if (!VV.startsWith("{")) return VV;
-       let GV;
+     async function Gi(ii) {
```

#### 38. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1015-L1017` → after: `L287-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L287-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L287-L289) · [Before (L1015-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L1015-L1017)

```diff
-         GV = JSON.parse(VV)
-       } catch {
-         return VV
+         return await ei.d.removeMatchHighlight(await Ri.userContextManager.getCurrentUserContext(), ii), !0
+       } catch (ui) {
+         return console.warn("Couldn't remove the saved match", ui), !1
```

#### 39. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1027-L1028` → after: `L292-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L292-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L292-L311) · [Before (L1027-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L1027-L1028)

```diff
-     var lV = FV(1565),
-       fV = FV(1623);
+     const Ii = new class {
+       constructor(ii) {
+         this.value = ii, this.listeners = new mi.b
+       }
+       get() {
+         return this.value
+       }
+       set(ii) {
+         this.value = ii, this.listeners.forEach((ii => {
+           ii()
+         }))
+       }
+       subscribe(ii) {
+         return this.listeners.add(ii)
+       }
+     }({
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1030-L1031` → after: `L313-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L313-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L313-L323) · [Before (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L1030-L1031)

```diff
-     function KV(VV) {
-       return (0, lV.A)(fV.f.get().getCurrentLanguageCode(), VV.translationKey, VV.params)
+     function vi(ii, ui) {
+       const {
+         saved: Ui,
+         removed: ei,
+         version: Ri
+       } = Ii.get(), Wi = new Set(ei);
+       Wi.delete(ui), Ii.set({
+         saved: new Map(Ui).set(ii, ui),
+         removed: Wi,
+         version: Ri + 1
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1035-L1036` → after: `L327-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L327-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L327-L336) · [Before (L1035-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L1035-L1036)

```diff
-       const GV = iV(VV);
-       return "string" === typeof GV ? GV : KV(GV)
+       const {
+         saved: ui,
+         removed: Ui,
+         version: ei
+       } = Ii.get();
+       Ii.set({
+         saved: ui,
+         removed: new Set(Ui).add(ii),
+         version: ei + 1
+       })
```

#### 42. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1039-L1046` → after: `L339-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L339-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L339-L348) · [Before (L1039-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L1039-L1046)

```diff
-     function IV(VV) {
-       const GV = iV(VV);
-       return "string" === typeof GV ? GV : KV({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: KV(GV)
-         }
-       })
+     function Pi() {
+       return function(ii) {
+         const [ui, Ui] = (0, Wi.useState)((() => ii.get()));
+         return (0, Wi.useEffect)((() => {
+           const ui = () => {
+             Ui((() => ii.get()))
+           };
+           return ui(), ii.subscribe(ui)
+         }), [ii]), ui
+       }(Ii)
```

#### 43. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1049` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L351) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L1049)

```diff
-   10212: (VV, GV, FV) => {
+   10495: (ii, ui, Ui) => {
```

#### 44. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1053-L1054` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L354) · [Before (L1053-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L1053-L1054)

```diff
-       g: () => iV,
-       i: () => MV
+       g: () => ei
```

#### 45. `bundles/bloxd.io/chunks/js/190.js` (Changed code · before: `L1056-L1080` → after: `L356-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5fR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-f6b96cdb231db32cfc4d4f75a5fef7d01823db42f3495314b0bf2ca58f375f5f) · [After (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/190.js#L356-L359) · [Before (L1056-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/190.js#L1056-L1080)

```diff
-     const kV = {
-       reason: "matchNotKept"
-     };
- 
-     function iV(VV) {
-       return "object" === typeof VV && null !== VV && VV.reason === kV.reason
-     }
-     const lV = "replays/m/",
-       fV = 7776e6,
-       KV = "A-Za-z0-9_",
-       yV = new RegExp(`^${lV.replace(/\//g,"\\/")}\\d{8}\\/[${KV}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
- 
-     function IV(VV) {
-       return "string" === typeof VV && yV.test(VV)
-     }
-     const dV = /^[0-9A-Za-z_-]{1,24}$/;
- ... (9 more removed lines; see GitHub link above)
+     const ei = 3,
+       Ri = 20
+   },
+   10390: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/191.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/191.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f)

#### 1. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L2)

```diff
- export const ids = [191, 192];
+ export const ids = [191];
```

#### 2. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L4)

```diff
-   10303: (VV, GV, FV) => {
+   10461: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L6)

```diff
-       c: () => iV
+       e: () => Ri
```

#### 4. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L8)

```diff
-     var kV = FV(1444);
+     var ei = Ui(10469);
```

#### 5. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L10-L24` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L10-L11) · [Before (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L10-L24)

```diff
-     function iV(VV) {
-       let {
-         href: GV,
-         children: FV
-       } = VV;
-       return (0, kV.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: GV,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [FV, " ", (0, kV.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
+     function Ri() {
+       return (0, ei.g)("Leave current game and play recording?")
```

#### 6. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L27` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L14) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L27)

```diff
-   10300: (VV, GV, FV) => {
+   10458: (ii, ui, Ui) => {
```

#### 7. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L29-L32` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L16-L20) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L29-L32)

```diff
-       WorldCodeAiChatGptNotice: () => LV,
-       WorldCodeAiDeepSeekNotice: () => MV,
-       WorldCodeAiMistralNotice: () => XV,
-       c: () => fV,
+       C: () => Qi,
+       G: () => Si,
+       K: () => li,
+       b: () => Ri,
+       e: () => ei,
```

#### 8. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L36` → after: `L23-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L23-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L23-L29) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L36)

```diff
-       k: () => KV
+       j: () => Ii,
+       k: () => vi,
+       o: () => Pi,
+       r: () => Zi,
+       v: () => Xi,
+       w: () => Di,
+       z: () => Gi
```

#### 9. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L38-L45` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L31-L32) · [Before (L38-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L38-L45)

```diff
-     var kV = FV(1565),
-       iV = FV(10303),
-       lV = FV(1444);
-     const fV = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       KV = "https://openai.com/policies/terms-of-use/",
-       yV = "https://openai.com/policies/privacy-policy/",
-       IV = "https://openai.com/enterprise-privacy/",
-       dV = "https://legal.mistral.ai/terms/privacy-policy";
+     const ei = [1, 2, 4, 8, 16, 32, 64],
+       Ri = 5;
```

#### 10. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L47-L59` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L34-L35) · [Before (L47-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L47-L59)

```diff
-     function XV() {
-       const {
-         t: VV
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [VV("aiHelperSafetyCheck:notice"), " ", (0, lV.jsx)(iV.c, {
-           href: IV,
-           children: VV("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, lV.jsx)(iV.c, {
-           href: dV,
-           children: VV("aiHelperSafetyCheck:privacyPolicy")
-         })]
-       })
+     function Wi(ii, ui) {
+       return Math.max(0, Math.min(ii, ui))
```

#### 11. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L62-L71` → after: `L38-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L38-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L38-L47) · [Before (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L62-L71)

```diff
-     function MV() {
-       const {
-         t: VV
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [VV("superBotXd:deepSeekNotice"), " ", (0, lV.jsx)(iV.c, {
-           href: fV,
-           children: VV("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+     function mi(ii) {
+       const ui = ii.maxTick + 1,
+         Ui = Math.max(1, Math.ceil(ui / ii.zoomLevel)),
+         ei = Math.floor(Ui / 2);
+       let Ri = ii.centerTick - ei;
+       Ri = Math.max(0, Math.min(Ri, ii.maxTick - Ui + 1));
+       return {
+         viewStart: Ri,
+         viewEnd: Math.min(ii.maxTick, Ri + Ui - 1)
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L74-L86` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L50-L51) · [Before (L74-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L74-L86)

```diff
-     function LV() {
-       const {
-         t: VV
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [VV("aiHelperChatGpt:notice"), " ", (0, lV.jsx)(iV.c, {
-           href: KV,
-           children: VV("aiHelperChatGpt:terms")
-         }), " ", (0, lV.jsx)(iV.c, {
-           href: yV,
-           children: VV("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
+     function li(ii, ui, Ui) {
+       return Ui <= ui ? 0 : (ii - ui) / (Ui - ui) * 100
```

#### 13. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L107-L223` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L54-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L54-L56) · [Before (L107-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L107-L223)

```diff
-     function eV(VV) {
-       let {
-         allowsPersonalizedAds: GV
-       } = VV;
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h2", {
-           children: "4. Cookies and Tracking Technologies"
-         }), (0, RV.jsx)("h3", {
-           children: "4.1 What Are Cookies?"
-         }), (0, RV.jsx)("p", {
-           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
-         }), (0, RV.jsx)("h3", {
-           children: "4.2 Types of Cookies We Use"
-         }), (0, RV.jsx)("p", {
-           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
-         }), (0, RV.jsxs)("table", {
- ... (101 more removed lines; see GitHub link above)
+     function Gi(ii, ui, Ui) {
+       const ei = Ui - ui;
+       return Math.round(ui + ii / 100 * ei)
```

#### 14. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L226-L585` → after: `L59-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L59-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L59-L63) · [Before (L226-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L226-L585)

```diff
-     function gV(VV) {
-       let {
-         allowsPersonalizedAds: GV
-       } = VV;
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h2", {
-           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
-         }), (0, RV.jsx)("h3", {
-           children: "2.1 Visitors"
-         }), (0, RV.jsx)("h4", {
-           children: "2.1.1 Data Collection and Usage"
-         }), (0, RV.jsxs)("p", {
-           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
-         }), (0, RV.jsxs)("table", {
-           children: [(0, RV.jsxs)("tr", {
-             children: [(0, RV.jsx)("td", {
- ... (344 more removed lines; see GitHub link above)
+     function Ii(ii, ui) {
+       const Ui = Math.floor(ii / ui / 60),
+         ei = Math.floor(ii / ui % 60),
+         Ri = ii % ui;
+       return `${Ui.toString().padStart(2,"0")}:${ei.toString().padStart(2,"0")}:${Ri.toString().padStart(2,"0")}`
```

#### 15. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L590-L1091` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L67-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L67-L80) · [Before (L590-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L590-L1091)

```diff
-       let {
-         allowsPersonalizedAds: GV
-       } = VV;
-       const FV = GV ? ", personalized with your consent" : "";
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h3", {
-           children: "3.3 Service Providers"
-         }), (0, RV.jsx)("p", {
-           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
-         }), (0, RV.jsx)("h4", {
-           children: "Hosting and Data Storage"
-         }), (0, RV.jsxs)("table", {
-           children: [(0, RV.jsxs)("tr", {
-             children: [(0, RV.jsx)("td", {
-               children: (0, RV.jsx)("p", {
-                 children: "Service Provider"
- ... (486 more removed lines; see GitHub link above)
+       return Number.isInteger(ii) || ei.includes(ii) ? `${Math.round(ii)}\xd7` : `${ii.toFixed(1)}\xd7`
+     }
+ 
+     function Si(ii, ui) {
+       const Ui = ei.indexOf(ii);
+       if (-1 !== Ui) return "in" === ui ? ei[Math.min(Ui + 1, ei.length - 1)] : ei[Math.max(Ui - 1, 0)];
+       if ("in" === ui) {
+         for (const ui of ei)
+           if (ui >= ii) return ui;
+         return ii
+       }
+       for (let Ri = ei.length - 1; Ri >= 0; Ri--)
+         if (ei[Ri] <= ii) return ei[Ri];
+       return ei[0]
```

#### 16. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1532` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L84-L87) · [Before (L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1532)

```diff
-       return VV.replace(/^the /, "").localeCompare(GV.replace(/^the /, ""))
+       const Ui = ui.getBoundingClientRect();
+       if (Ui.width <= 0) return 0;
+       const ei = (ii - Ui.left) / Ui.width * 100;
+       return Math.max(0, Math.min(100, ei))
```

#### 17. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1534-L1535` → after: `L89-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L89-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L89-L120) · [Before (L1534-L1535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1534-L1535)

```diff
-     const qV = new Intl.ListFormat("en-GB", {
-       type: "conjunction"
+ 
+     function Di(ii, ui) {
+       return ui <= 0 ? 0 : ii / ui * 100
+     }
+ 
+     function Zi(ii, ui, Ui) {
+       const ei = [];
+       let Ri = Math.ceil(ii / Ui) * Ui;
+       for (; Ri <= ui;) ei.push(Ri), Ri += Ui;
+       return ei
+     }
+ 
+     function Xi(ii, ui) {
+       return null !== ii && null !== ui && ii.inTick === ui.inTick && ii.outTick === ui.outTick
+     }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1539-L1558` → after: `L366-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L366-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L366-L396) · [Before (L1539-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1539-L1558)

```diff
-       const {
-         countries: VV,
-         subdivisions: GV
-       } = function(VV) {
-         const GV = [],
-           FV = [];
-         for (const [kV, iV] of Object.entries(oV))
-           if ("bySubdivision" === iV.status) {
-             const GV = Object.entries(OV).filter((GV => {
-               let [FV, iV] = GV;
-               return FV.startsWith(`${kV}-`) && VV(iV)
-             })).map((VV => {
-               let [, GV] = VV;
-               return GV.name
-             }));
-             GV.length > 0 && FV.push({
- ... (4 more removed lines; see GitHub link above)
+       return Pi
+     }
+     async function Zi(ii, ui) {
+       var Ui;
+       const ei = Pi;
+       Pi = void 0 !== ui.matchKey;
+       const Ri = null !== (Ui = ui.followEntityId) && void 0 !== Ui ? Ui : null;
+       try {
+         await Si.open(ii, (() => (0, Wi.d)().open(ii, ui)), null === Ri ? null : {
+           ke: Ri,
+           whole: !0 === ui.fromStart
+         })
+       } catch (mi) {
+         throw Pi = ei, mi
+       }
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1560-L1561` → after: `L398-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L398-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L398-L413) · [Before (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1560-L1561)

```diff
-             status: iV.status
-           }) && GV.push(iV.name);
+             me: ui.ke
+           } : ii
+         }(Ri, mi, ui, Wi)), [Ri, mi, ui, Wi]),
+         Pi = Si.scopeFor(ii),
+         Di = null === Ii || null === Ii.me ? "all" : null !== Pi && void 0 !== Pi ? Pi : Ii.ownRecording ? "me" : "all",
+         Zi = (0, ei.useMemo)((() => null === Ii ? [] : function(ii, ui) {
+           const Ui = new Gi(ii, null === ii.me ? "all" : ui);
+           return ii.moments.filter((ii => Ui.shows(ii))).map((ii => Ui.marker(ii)))
+         }(Ii, Di)), [Ii, Di]),
+         Xi = (0, ei.useCallback)((ui => {
+           null !== ii && Si.chooseScope(ii, ui)
+         }), [ii]);
+       return (0, ei.useMemo)((() => {
+         if (null === Ii || 0 === Ii.moments.length) return null;
+         const ii = null === Ii.me ? null : Ii.ownRecording ? "Me" : Ii.names.get(Ii.me) || li,
+           ui = Ii.ownRecording ? null : Wi;
```

#### 20. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1563-L1564` → after: `L415-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L415-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L415-L419) · [Before (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1563-L1564)

```diff
-           countries: GV.sort(tV),
-           subdivisions: FV.sort(((VV, GV) => tV(VV.country, GV.country)))
+           markers: Zi,
+           followed: ii,
+           scope: Di,
+           onScopeChange: Xi,
+           gameMark: ui
```

#### 21. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1566-L1568` → after: `L421-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L421-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L421-L451) · [Before (L1566-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1566-L1568)

```diff
-       }((VV => {
-         let {
-           status: GV
+       }), [Ii, Zi, Xi, Wi, Di])
+     }
+   },
+   10422: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => si,
+       e: () => Zi,
+       i: () => Xi,
+       m: () => Qi
+     });
+     var ei = Ui(2616),
+       Ri = Ui(2633),
+       Wi = Ui(10430),
+       mi = Ui(10435),
+       li = Ui(6901),
+       Gi = Ui(10445),
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1570-L1583` → after: `L453-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L453-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L453-L460) · [Before (L1570-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1570-L1583)

```diff
-         return "off" === GV
-       }));
-       return (0, RV.jsxs)("ul", {
-         children: [(0, RV.jsxs)("li", {
-           children: ["Countries and territories: ", qV.format(VV), "."]
-         }), GV.map((VV => {
-           let {
-             country: GV,
-             names: FV
-           } = VV;
-           return (0, RV.jsxs)("li", {
-             children: ["In ", GV, ": ", qV.format(FV), "."]
-           }, GV)
-         }))]
+       await di(null === ei ? Ui : {
+         bytes: Ui.bytes,
+         source: {
+           ...Ui.source,
+           followEntityId: ei
+         }
+       }, {
+         fromStart: "start" === ui.from
```

#### 23. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1588-L1621` → after: `L507-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L507-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L507-L564) · [Before (L1588-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1588-L1621)

```diff
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, RV.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "Where we never record: we only record when your IP address shows which country you\u2019re in and your device\u2019s time zone is in the same country, never when your IP address belongs to a VPN, proxy or hosting service, and never in these places:"
- ... (18 more removed lines; see GitHub link above)
+       const {
+         websocketUrl: ii,
+         replay: ui
+       } = ei.gameBridge.latest("connectedGame");
+       return null !== ii && !ui
+     }
+     async function di(ii, ui) {
+       let {
+         fromStart: Ui
+       } = ui;
+       await Oi({
+         bytes: ii.bytes,
+         source: Ui ? {
+           ...ii.source,
+           fromStart: Ui
+         } : ii.source
+ ... (42 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1625-L1633` → after: `L568-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L568-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L568-L590) · [Before (L1625-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1625-L1633)

```diff
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, RV.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, RV.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
-       })
+       const ii = mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM);
+       return null === ii ? null : (mi.currentUrl.removeSearchParam(mi.MATCH_REPLAY_PARAM), function(ii) {
+         const ui = ii.includes(vi),
+           Ui = ui ? vi : Ii,
+           Ri = ii.indexOf(Ui),
+           Wi = Ri < 0 ? ii : ii.slice(0, Ri);
+         if (!(0, ei.m)(Wi)) return null;
+         if (Ri < 0) return {
+           key: Wi,
+           start: {
+             from: "start",
+             followEntityId: null
+           }
+         };
+         const mi = ii.slice(Ri + Ui.length);
+         return "" === mi || mi.startsWith("~") ? {
+ ... (7 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1639-L1718` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L594) · [Before (L1639-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1639-L1718)

```diff
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, RV.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, RV.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, RV.jsxs)("ul", {
-           children: [(0, RV.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, RV.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, RV.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, RV.jsx)("li", {
-             children: "Limit Data Collection: Request that we limit the collection or use of your data."
- ... (64 more removed lines; see GitHub link above)
+       return mi.currentUrl.getSearchParam(mi.MATCH_REPLAY_PARAM)
```

#### 26. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1722-L1761` → after: `L598-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L598-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L598-L601) · [Before (L1722-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1722-L1761)

```diff
-       let {
-         section: GV
-       } = VV;
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsxs)("h3", {
-           children: [GV, " The AI Helper in the Code Editor"]
-         }), (0, RV.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, RV.jsxs)("ul", {
-           children: [(0, RV.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: YV.g,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, RV.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
- ... (24 more removed lines; see GitHub link above)
+       let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Di();
+       if (null === ui) return ii;
+       const Ui = new URL(ii, window.location.origin);
+       return Ui.searchParams.set(mi.MATCH_REPLAY_PARAM, ui), Ui.pathname + Ui.search + Ui.hash
```

#### 27. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1765-L1853` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L632) · [Before (L1765-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1765-L1853)

```diff
-       let {
-         section: GV
-       } = VV;
-       return (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, RV.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, RV.jsxs)("table", {
-           children: [(0, RV.jsxs)("tr", {
-             children: [(0, RV.jsx)("td", {
-               children: (0, RV.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, RV.jsx)("td", {
-               children: (0, RV.jsx)("p", {
-                 children: "What They Collect"
-               })
- ... (73 more removed lines; see GitHub link above)
+       ei = ii
```

#### 28. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L1857-L2025` → after: `L636-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L636-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L636-L675) · [Before (L1857-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L1857-L2025)

```diff
-       const {
-         t: VV
-       } = (0, lV.D)(), GV = !(0, KV.shouldUseUkPrivacyPolicy)(), FV = LV.d ? "2.7" : "2.5";
-       return (0, RV.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, RV.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: VV("homePage:privacyPolicy")
-         }), (0, RV.jsx)("p", {
-           children: (0, RV.jsxs)("em", {
-             children: ["Last updated: ", MV.i.toLocaleDateString()]
-           })
-         }), (0, RV.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, RV.jsx)("h2", {
-           children: "1. Who We Are"
- ... (153 more removed lines; see GitHub link above)
+       return ei
+     }
+     let mi = !1;
+     async function li(ii, ui) {
+       if (!mi) {
+         mi = !0;
+         try {
+           const [{
+             reloadBloxd: ei
+           }, {
+             NotificationProvider: Ri
+           }] = await Promise.all([Promise.resolve().then((() => Ui(2365))), Promise.resolve().then((() => Ui(1803)))]);
+           if (!ii || !0 === await Ri.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+ ... (24 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2028-L2045` → after: `L692-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L692-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L692-L693) · [Before (L2028-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L2028-L2045)

```diff
-     function UV() {
-       const {
-         adMobPrivacyOptionsRequired: VV
-       } = (0, dV.l)(["adMobPrivacyOptionsRequired"]);
-       if (!VV) return null;
-       return (0, RV.jsx)(yV.d, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await XV.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (VV) {
-               console.error("Failed to open AdMob privacy options:", VV)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function Ri(ii) {
+       return "object" === typeof ii && null !== ii && ii.reason === ei.reason
```

#### 30. `bundles/bloxd.io/chunks/js/191.js` (Changed code · before: `L2048-L2065` → after: `L700-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803fR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-fdc086fc6be43cf89eb083ed6ce41b81932f7f6f5f17969b18d48a29a3f0803f) · [After (L700-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/191.js#L700-L710) · [Before (L2048-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/191.js#L2048-L2065)

```diff
-     function JV() {
-       return (0, iV.useEffect)((() => {
-         const VV = window.location.hash.slice(1);
-         var GV;
-         "" !== VV && (null === (GV = document.getElementById(VV)) || void 0 === GV || GV.scrollIntoView())
-       }), []), (0, RV.jsxs)(RV.Fragment, {
-         children: [(0, fV.isDiscordClient)() && (0, RV.jsx)(RV.Fragment, {
-           children: (0, RV.jsx)(yV.d, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, IV.p)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, RV.jsx)(UV, {}), (0, RV.jsx)(jV.d, {
-           className: "PrivacyPolicyLinks"
- ... (2 more removed lines; see GitHub link above)
+     function Ii(ii) {
+       return "string" === typeof ii && Gi.test(ii)
+     }
+     const vi = /^[0-9A-Za-z_-]{1,24}$/;
+     const Si = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
+     new RegExp(`(${Gi.source})|(${Si.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+ 
+     function Pi(ii) {
+       return Ii(ii) || function(ii) {
+         return "string" === typeof ii && Si.test(ii)
+       }(ii)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/192.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/192.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4)

#### 1. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L4` → after: `L4-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L4-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/192.js#L4-L615) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/192.js#L4)

```diff
-   10300: (VV, GV, FV) => {
+   13418: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => Ku
+     });
+     var ei = Ui(2020),
+       Ri = Ui(22),
+       Wi = Ui(7509),
+       mi = Ui(80),
+       li = Ui(1928);
+     var Gi = Ui(2616),
+       Ii = Ui(2013),
+       vi = Ui(1803),
+       Si = Ui(1470),
+       Pi = Ui(13425),
+       Di = Ui(13429),
+       Zi = Ui(13436),
+ ... (596 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L6-L8` → after: `L617-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L617-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/192.js#L617-L785) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/192.js#L6-L8)

```diff
-       WorldCodeAiChatGptNotice: () => LV,
-       WorldCodeAiDeepSeekNotice: () => MV,
-       WorldCodeAiMistralNotice: () => XV,
+       d: () => Qi,
+       g: () => zi
+     });
+     var ei = Ui(433),
+       Ri = Ui(914),
+       Wi = Ui(162),
+       mi = Ui(1294),
+       li = Ui(764),
+       Gi = Ui(2616),
+       Ii = Ui(3120),
+       vi = Ui(1996),
+       Si = Ui(1803),
+       Pi = Ui(1399),
+       Di = Ui(13429),
+       Zi = Ui(2013),
+       Xi = Ui(2038);
+ ... (153 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L15-L35` → after: `L930-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L930-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/192.js#L930-L1053) · [Before (L15-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/192.js#L15-L35)

```diff
-     var kV = FV(1565),
-       iV = FV(10303),
-       lV = FV(1444);
-     const fV = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       KV = "https://openai.com/policies/terms-of-use/",
-       yV = "https://openai.com/policies/privacy-policy/",
-       IV = "https://openai.com/enterprise-privacy/",
-       dV = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function XV() {
-       const {
-         t: VV
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [VV("aiHelperSafetyCheck:notice"), " ", (0, lV.jsx)(iV.c, {
-           href: IV,
- ... (5 more removed lines; see GitHub link above)
+     let ei = Promise.resolve(),
+       Ri = !1;
+ 
+     function Wi(ii) {
+       ei = ii, Ri = !1;
+       const ui = () => {
+         ei === ii && (Ri = !1)
+       };
+       ii.then(ui, ui)
+     }
+ 
+     function mi() {
+       return ei
+     }
+ 
+     function li() {
+ ... (108 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/192.js` (Changed code · before: `L38-L63` → after: `L1056-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a72956b091e31a0f93096377f5216072d3ad0a1d42a36863fff6e65613ad28a4) · [After (L1056-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/192.js#L1056-L1086) · [Before (L38-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/192.js#L38-L63)

```diff
- 
-     function MV() {
-       const {
-         t: VV
-       } = (0, kV.D)();
-       return (0, lV.jsxs)(lV.Fragment, {
-         children: [VV("superBotXd:deepSeekNotice"), " ", (0, lV.jsx)(iV.c, {
-           href: fV,
-           children: VV("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
-     }
- 
-     function LV() {
-       const {
-         t: VV
- ... (10 more removed lines; see GitHub link above)
+   },
+   10443: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => vi,
+       i: () => mi,
+       k: () => Ri,
+       m: () => Pi
+     });
+     const ei = {
+       reason: "matchNotKept"
+     };
+ 
+     function Ri(ii) {
+       return "object" === typeof ii && null !== ii && ii.reason === ei.reason
+     }
+     const Wi = "replays/m/",
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/193.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/193.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2)

#### 1. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [192, 193, 706];
+ export const ids = [193, 194];
```

#### 2. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L4)

```diff
-   10303: (VV, GV, FV) => {
+   10526: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L6)

```diff
-       c: () => iV
+       e: () => Ri
```

#### 4. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L8)

```diff
-     var kV = FV(1444);
+     var ei = Ui(1366);
```

#### 5. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L27)

```diff
-   10300: (VV, GV, FV) => {
+   10520: (ii, ui, Ui) => {
```

#### 6. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L32` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L32-L33) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L32)

```diff
-       c: () => fV,
+       b: () => mi,
+       e: () => vi,
```

#### 7. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L34-L36` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L35-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L34-L36)

```diff
-       g: () => IV,
-       i: () => yV,
-       k: () => KV
+       j: () => Gi,
+       l: () => li
```

#### 8. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L38-L40` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L38-L40) · [Before (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L38-L40)

```diff
-     var kV = FV(1565),
-       iV = FV(10303),
-       lV = FV(1444);
+     var ei = Ui(1470),
+       Ri = Ui(10526),
+       Wi = Ui(1366);
```

#### 9. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L50)

```diff
-       } = (0, kV.D)();
+       } = (0, ei.H)();
```

#### 10. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L52)

```diff
-         children: [VV("aiHelperSafetyCheck:notice"), " ", (0, lV.jsx)(iV.c, {
+         children: [ii("aiHelperSafetyCheck:notice"), " ", (0, Wi.jsx)(Ri.e, {
```

#### 11. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L55)

```diff
-         }), " ", (0, lV.jsx)(iV.c, {
+         }), " ", (0, Wi.jsx)(Ri.e, {
```

#### 12. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L65)

```diff
-       } = (0, kV.D)();
+       } = (0, ei.H)();
```

#### 13. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L67)

```diff
-         children: [VV("superBotXd:deepSeekNotice"), " ", (0, lV.jsx)(iV.c, {
+         children: [ii("superBotXd:deepSeekNotice"), " ", (0, Wi.jsx)(Ri.e, {
```

#### 14. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L77)

```diff
-       } = (0, kV.D)();
+       } = (0, ei.H)();
```

#### 15. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L79` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L79) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L79)

```diff
-         children: [VV("aiHelperChatGpt:notice"), " ", (0, lV.jsx)(iV.c, {
+         children: [ii("aiHelperChatGpt:notice"), " ", (0, Wi.jsx)(Ri.e, {
```

#### 16. `bundles/bloxd.io/chunks/js/193.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-40568fa61fcffce0b645945701bcc18a709070513404ff9d8560475374f1cce2) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/193.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/193.js#L82)

```diff
-         }), " ", (0, lV.jsx)(iV.c, {
+         }), " ", (0, Wi.jsx)(Ri.e, {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/194.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/194.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27)

#### 1. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/194.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/194.js#L4-L6)

```diff
-   10310: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => lV
+   10520: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       WorldCodeAiChatGptNotice: () => Di,
+       WorldCodeAiDeepSeekNotice: () => Pi,
+       WorldCodeAiMistralNotice: () => Si,
+       b: () => mi,
+       e: () => vi,
+       f: () => Ii,
+       j: () => Gi,
+       l: () => li
```

#### 2. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L8-L9` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/194.js#L15-L22) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/194.js#L8-L9)

```diff
-     var kV = FV(1565),
-       iV = FV(1444);
+     var ei = Ui(1470),
+       Ri = Ui(10526),
+       Wi = Ui(1366);
+     const mi = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       li = "https://openai.com/policies/terms-of-use/",
+       Gi = "https://openai.com/policies/privacy-policy/",
+       Ii = "https://openai.com/enterprise-privacy/",
+       vi = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 3. `bundles/bloxd.io/chunks/js/194.js` (Changed code · before: `L14-L244` → after: `L27-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-1b646589dfafb69df0901537330f00ab7735d6900f2004d6835b9182bd6afc27) · [After (L27-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/194.js#L27-L61) · [Before (L14-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/194.js#L14-L244)

```diff
-       } = (0, kV.D)();
-       return (0, iV.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, iV.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: VV("homePage:termsOfService")
-         }), (0, iV.jsx)("p", {
-           children: (0, iV.jsx)("em", {
-             children: "Last updated: December 22, 2026"
-           })
-         }), (0, iV.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, iV.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, iV.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (215 more removed lines; see GitHub link above)
+       } = (0, ei.H)();
+       return (0, Wi.jsxs)(Wi.Fragment, {
+         children: [ii("aiHelperSafetyCheck:notice"), " ", (0, Wi.jsx)(Ri.e, {
+           href: Ii,
+           children: ii("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Wi.jsx)(Ri.e, {
+           href: vi,
+           children: ii("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function Pi() {
+       const {
+         t: ii
+       } = (0, ei.H)();
+ ... (19 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/195.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/195.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985)

#### 1. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/195.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/195.js#L2)

```diff
- export const ids = [195];
+ export const ids = [194, 195, 708];
```

#### 2. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/195.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/195.js#L4-L6)

```diff
-   10316: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => jV
+   10526: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Ri
```

#### 3. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L8-L18` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/195.js#L8-L45) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/195.js#L8-L18)

```diff
-     var kV = FV(1988),
-       iV = FV(76),
-       lV = FV(130),
-       fV = FV(2054),
-       KV = FV(790),
-       yV = FV(481),
-       IV = FV(2517);
-     const dV = new URL(KV.m[yV.b.PRODUCTION]),
-       XV = dV.origin,
-       MV = [IV.e, ...[dV.hostname, ...yV.D].flatMap((VV => "bloxd.dev" === VV ? [VV] : [VV, `www.${VV}`]))].map((VV => `https://${VV}`));
-     var LV = FV(1444);
+     var ei = Ui(1366);
+ 
+     function Ri(ii) {
+       let {
+         href: ui,
+         children: Ui
+       } = ii;
+       return (0, ei.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: ui,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Ui, " ", (0, ei.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/195.js` (Changed code · before: `L21-L42` → after: `L48-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ff2e53c57b8e3bfd5a65ae7e717792a927abc2bcf720cb3f2b9d00b9ea2a4985) · [After (L48-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/195.js#L48-L85) · [Before (L21-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/195.js#L21-L42)

```diff
-       const VV = (0, fV.r)();
-       return (0, iV.useEffect)((() => {
-         const GV = lV.currentUrl.getSearchParam("code");
-         lV.currentUrl.removeSearchParam("code"), null === GV && (console.error("No authorization code found in the URL"), window.close());
-         const FV = {
-           type: `oauth_authentication_${VV.providerName}`,
-           code: GV
-         };
-         for (const VV of (iV = window.location.origin) === XV ? MV : [iV]) {
-           var kV;
-           null === (kV = window.opener) || void 0 === kV || kV.postMessage(FV, VV)
-         }
-         var iV;
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
- ... (6 more removed lines; see GitHub link above)
+       const {
+         t: ii
+       } = (0, ei.H)();
+       return (0, Wi.jsxs)(Wi.Fragment, {
+         children: [ii("aiHelperSafetyCheck:notice"), " ", (0, Wi.jsx)(Ri.e, {
+           href: Ii,
+           children: ii("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Wi.jsx)(Ri.e, {
+           href: vi,
+           children: ii("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function Pi() {
+       const {
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/196.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/196.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38)

#### 1. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/196.js#L4)

```diff
-   10318: (VV, GV, FV) => {
+   10535: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L33` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/196.js#L8-L9) · [Before (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/196.js#L8-L33)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(1414),
-       fV = FV.n(lV),
-       KV = FV(481),
-       yV = FV(7961),
-       IV = FV(1897),
-       dV = FV(2043),
-       XV = FV(7061),
-       MV = FV(1979),
-       LV = FV(5288),
-       jV = FV(7064),
-       RV = FV(2351),
-       eV = FV(7053),
-       gV = FV(1472),
-       YV = FV(1422),
- ... (10 more removed lines; see GitHub link above)
+     var ei = Ui(1470),
+       Ri = Ui(1366);
```

#### 3. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L35-L115` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/196.js#L11) · [Before (L35-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/196.js#L35-L115)

```diff
-     function BV(VV) {
-       let {
-         pack: GV,
-         view: FV,
-         favourite: kV,
-         notice: iV
-       } = VV;
-       const {
-         width: lV,
-         height: KV
-       } = yV.A.thumb, {
-         live: XV
-       } = GV;
-       return (0, aV.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, aV.jsx)(pV.e, {
- ... (65 more removed lines; see GitHub link above)
+     function Wi() {
```

#### 4. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L118` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/196.js#L14) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/196.js#L118)

```diff
-       } = (0, tV.D)(), IV = (0, mV.m)(), dV = Date.now(), XV = null === GV ? 0 : "owned" === GV.kind ? GV.packs.length : GV.page.results.length;
+       } = (0, ei.H)();
```

#### 5. `bundles/bloxd.io/chunks/js/196.js` (Changed code · before: `L120-L160` → after: `L16-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-b843f49f0e535142ef42f73638f5afe28b19d675515151140e417a7fe2a36a38) · [After (L16-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/196.js#L16-L244) · [Before (L120-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/196.js#L120-L160)

```diff
-         className: fV()("ShaderPackBrowseResults", {
-           Loading: FV && null !== GV
-         }),
-         children: [FV && null === GV && (0, aV.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, aV.jsx)(qV.c, {})
-         }), kV && (0, aV.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [yV("shaderPackListing:loadFailed"), (0, aV.jsx)(MV.d, {
-             onClick: iV,
-             children: yV("general:tryAgain")
-           })]
-         }), "listing" === (null === GV || void 0 === GV ? void 0 : GV.kind) && XV > 0 && (0, aV.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: GV.page.results.map((VV => (0, aV.jsx)(BV, {
-             pack: {
- ... (25 more removed lines; see GitHub link above)
+         className: "LegalText",
+         children: [(0, Ri.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: ii("homePage:termsOfService")
+         }), (0, Ri.jsx)("p", {
+           children: (0, Ri.jsx)("em", {
+             children: "Last updated: December 22, 2026"
+           })
+         }), (0, Ri.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, Ri.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, Ri.jsx)("p", {
+           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
+         }), (0, Ri.jsx)("h3", {
+           children: "2. Definitions"
+ ... (213 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/197.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/197.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b)

#### 1. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L319` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/197.js#L4) · [Before (L4-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/197.js#L4-L319)

```diff
-   10440: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => gV,
-       e: () => qV,
-       g: () => YV,
-       h: () => tV
-     });
-     var kV = FV(76),
-       iV = FV(10446),
-       lV = FV(6816),
-       fV = FV(1878),
-       KV = FV(5086),
-       yV = FV(1414),
-       IV = FV.n(yV),
-       dV = FV(21),
-       XV = FV(2208),
- ... (300 more removed lines; see GitHub link above)
+   10538: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L323-L350` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/197.js#L8-L18) · [Before (L323-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/197.js#L323-L350)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(7961),
-       fV = FV(786),
-       KV = FV(169),
-       yV = FV(2076),
-       IV = FV(1988),
-       dV = FV(2043),
-       XV = FV(1979),
-       MV = FV(1878),
-       LV = FV(2168),
-       jV = FV(4969),
-       RV = FV(5617),
-       eV = FV(7053),
-       gV = FV(1472),
-       YV = FV(2019),
- ... (12 more removed lines; see GitHub link above)
+     var ei = Ui(1956),
+       Ri = Ui(80),
+       Wi = Ui(135),
+       mi = Ui(2020),
+       li = Ui(771),
+       Gi = Ui(476),
+       Ii = Ui(2456);
+     const vi = new URL(li.o[Gi.b.PRODUCTION]),
+       Si = vi.origin,
+       Pi = [Ii.d, ...[vi.hostname, ...Gi.M].flatMap((ii => "bloxd.dev" === ii ? [ii] : [ii, `www.${ii}`]))].map((ii => `https://${ii}`));
+     var Di = Ui(1366);
```

#### 3. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L352-L376` → after: `L20-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L20-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/197.js#L20-L31) · [Before (L352-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/197.js#L352-L376)

```diff
-     function BV(VV) {
-       let {
-         details: GV,
-         owner: FV,
-         onChanged: iV
-       } = VV;
-       const {
-         t: fV
-       } = (0, oV.D)(), KV = (0, dV.useNavigatePreserveSearch)(), {
-         userContext: yV
-       } = (0, gV.e)(), [MV, LV] = (0, kV.useState)(!1), [jV, RV] = (0, kV.useState)(null), [eV, wV] = (0, kV.useState)(!1), {
-         packId: OV,
-         name: tV,
-         description: BV,
-         live: mV
-       } = GV;
- ... (9 more removed lines; see GitHub link above)
+     function Zi() {
+       const ii = (0, mi.C)();
+       return (0, Ri.useEffect)((() => {
+         const ui = Wi.currentUrl.getSearchParam("code");
+         Wi.currentUrl.removeSearchParam("code"), null === ui && (console.error("No authorization code found in the URL"), window.close());
+         const Ui = {
+           type: `oauth_authentication_${ii.providerName}`,
+           code: ui
+         };
+         for (const ii of (Ri = window.location.origin) === Si ? Pi : [Ri]) {
+           var ei;
+           null === (ei = window.opener) || void 0 === ei || ei.postMessage(Ui, ii)
```

#### 4. `bundles/bloxd.io/chunks/js/197.js` (Changed code · before: `L378-L739` → after: `L33-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ddc51a5d30b08818b359b809ca95b903232f1ed065213a39cef649977fe89b3b) · [After (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/197.js#L33-L41) · [Before (L378-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/197.js#L378-L739)

```diff
-       }
-       const CV = (0, cV.p)(yV);
-       return (0, pV.jsxs)("section", {
-         className: "ShaderPackOwnerPanel",
-         children: [(0, pV.jsx)("h2", {
-           className: "ShaderPackSectionTitle",
-           children: fV("general:manage")
-         }), (0, cV.Q)(FV, !(null === mV || void 0 === mV || !mV.renderId), Date.now(), fV).map((VV => (0, pV.jsxs)("div", {
-           className: qV()("ShaderPackOwnerNotice", {
-             Warning: "warning" === VV.tone
-           }),
-           children: [(0, pV.jsx)(AV.e, {
-             name: "warning" === VV.tone ? "triangle-exclamation" : "circle-info"
-           }), (0, pV.jsxs)("div", {
-             children: [VV.text, VV.detail && (0, pV.jsx)("pre", {
-               className: "ShaderPackOwnerNoticeDetail",
- ... (346 more removed lines; see GitHub link above)
+         var Ri;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       })), (0, Di.jsx)("div", {
+         className: "AuthCallback",
+         children: (0, Di.jsx)(ei.e, {
+           showFace: !0,
+           loading: !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/198.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/198.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31)

#### 1. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L2)

```diff
- export const ids = [198, 207];
+ export const ids = [198];
```

#### 2. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L4)

```diff
-   10409: (VV, GV, FV) => {
+   10546: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L6-L12)

```diff
-       SHADER_PACK_PRESETS: () => yV,
-       isShaderPackPreset: () => IV,
-       loadShaderPackPreset: () => XV,
-       shippedPresetOf: () => dV,
-       toStoredPreset: () => MV,
-       turnOffFailedPreset: () => jV,
-       withCurrentPreset: () => LV
+       default: () => Ki
```

#### 4. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L14-L19` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L8-L33) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L14-L19)

```diff
-     var kV = FV(10372),
-       iV = FV(10411),
-       lV = FV(10419),
-       fV = FV(1274),
-       KV = FV(5868);
-     const yV = ["low", "high", "ultra"];
+     var ei = Ui(80),
+       Ri = Ui(2020),
+       Wi = Ui(1320),
+       mi = Ui.n(Wi),
+       li = Ui(476),
+       Gi = Ui(8217),
+       Ii = Ui(1845),
+       vi = Ui(2013),
+       Si = Ui(7320),
+       Pi = Ui(1939),
+       Di = Ui(5583),
+       Zi = Ui(7322),
+       Xi = Ui(2304),
+       Qi = Ui(7315),
+       zi = Ui(1397),
+       Yi = Ui(1329),
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L22` → after: `L36-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L36-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L36-L103) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L22)

```diff
-       return yV.includes(VV)
+       let {
+         pack: ui,
+         view: Ui,
+         favourite: ei,
+         notice: Ri
+       } = ii;
+       const {
+         width: Wi,
+         height: li
+       } = Gi.C.thumb, {
+         live: Si
+       } = ui;
+       return (0, ji.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, ji.jsx)(ki.e, {
+           level: 3,
+ ... (52 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L26` → after: `L108-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L108-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L108-L162) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L26)

```diff
-       return IV(VV.preset) ? VV.preset : void 0
+       let {
+         results: ui,
+         loading: Ui,
+         failed: ei,
+         onRetry: Ri,
+         view: Wi,
+         previewView: li
+       } = ii;
+       const {
+         t: Gi
+       } = (0, ti.H)(), Ii = (0, Vi.h)(), vi = Date.now(), Si = null === ui ? 0 : "owned" === ui.kind ? ui.packs.length : ui.page.results.length;
+       return (0, ji.jsxs)("div", {
+         className: mi()("ShaderPackBrowseResults", {
+           Loading: Ui && null !== ui
+         }),
+         children: [Ui && null === ui && (0, ji.jsx)("div", {
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L28` → after: `L164-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L164-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L164-L176) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L28)

```diff
-     async function XV(VV) {
+ 
+     function Ei(ii) {
+       return "mine" === ii.section ? "shaderPackListing:noOwnPacks" : (0, gi.u)(ii) ? "general:noResults" : "favourites" === ii.section ? "shaderPackListing:noFavourites" : "general:noResults"
+     }
+     var fi = Ui(10571);
+     const Ni = 24,
+       yi = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
+ 
+     function Ki() {
+       var ii, ui, Ui, Wi;
```

#### 8. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L30-L38` → after: `L178-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L178-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L178-L193) · [Before (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L30-L38)

```diff
-         PRESET_SOURCES: GV
-       } = await FV.e(336).then((() => FV(43870)));
-       return (0, kV.c)(GV[VV])
-     }
- 
-     function MV(VV, GV, FV) {
-       return {
-         ...(0, iV.toStoredShaderPack)(VV, GV),
-         preset: FV
+         t: Ti
+       } = (0, ti.H)(), qi = (0, vi.useNavigatePreserveSearch)(), ri = (0, Ri.x)(), {
+         userContext: ki,
+         isUserContextUpdating: ni
+       } = (0, zi.d)(), [Ei, Ki] = (0, Vi.g)(), [ci, oi] = (0, Vi.f)(), Fi = (0, ei.useRef)(!1), [xi, ai] = (0, Si.m)(), Ai = (0, gi.E)(xi), [Mi, bi] = (0, ei.useState)(null !== (ii = Ai.searchQuery) && void 0 !== ii ? ii : ""), Ji = (0, ei.useRef)(null), {
+         searchQuery: wi
+       } = Ai;
+       (0, ei.useEffect)((() => {
+         bi(null !== wi && void 0 !== wi ? wi : ""), Ji.current && (Ji.current.value = null !== wi && void 0 !== wi ? wi : "")
+       }), [wi]);
+       const [Bi, Li] = (0, ei.useState)(null), [Ci, iu] = (0, ei.useState)(!1), [uu, Uu] = (0, ei.useState)(!1), [eu, Ru] = (0, ei.useState)(0), Wu = (0, ei.useRef)(0), mu = JSON.stringify(Ai), lu = (0, gi.m)();
+ 
+       function Gu() {
+         null !== lu ? (qi(lu.path), lu.onPauseMenu && Yi.h.openEscMenu(), Yi.h.openPage(li.r.SETTINGS, {
+           openSettingsCategory: "DD"
+         })) : qi("/")
```

#### 9. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L40-L56` → after: `L195-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L195-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L195-L257) · [Before (L40-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L40-L56)

```diff
-     }
-     async function LV(VV, GV) {
-       if (!IV(VV.preset)) return VV;
-       const FV = await RV(VV.preset);
-       return null === FV || eV(VV, FV) && !(0, KV.v)(VV.validation) ? VV : await (0, iV.replaceShaderPack)(VV, FV, GV) ? FV : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), VV)
-     }
-     async function jV(VV) {
-       var GV, FV;
-       if (!IV(VV.preset)) return;
-       const kV = null !== (0, KV.s)(VV),
-         yV = kV ? await RV(VV.preset) : null,
-         dV = await (0, lV.i)(!0);
-       if ((null === dV || void 0 === dV ? void 0 : dV.preset) !== VV.preset) return;
-       if (!kV && (!0 !== (null === (GV = dV.validation) || void 0 === GV ? void 0 : GV.ok) || !eV(dV, VV))) return;
-       const XV = null !== yV && void 0 !== yV ? yV : dV,
-         MV = {
- ... (1 more removed lines; see GitHub link above)
+ 
+       function Iu(ii) {
+         ai((ui => {
+           (0, gi.qb)(ui, {
+             ...Ai,
+             pageNumber: 1,
+             ...ii
+           })
+         }))
+       }
+ 
+       function vu() {
+         const ii = Mi.trim() || null;
+         Iu({
+           searchQuery: ii,
+           ...null !== ii && !Fi.current && (0, gi.p)(Ai) && {
+ ... (47 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L58-L77` → after: `L259-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L259-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L259-L434) · [Before (L58-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L58-L77)

```diff
-       await (0, iV.replaceShaderPack)(dV, {
-         ...XV,
-         validation: {
-           ...null !== (FV = dV.validation) && void 0 !== FV ? FV : KV.e,
-           ok: !1,
-           failedInGame: MV
-         }
-       }, null)
-     }
-     async function RV(VV) {
-       try {
-         return MV(await XV(VV), null, VV)
-       } catch (GV) {
-         return console.error(`Failed to load shader pack preset ${VV}`, GV), null
-       }
-     }
- ... (4 more removed lines; see GitHub link above)
+       return (0, ji.jsxs)("div", {
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, ji.jsx)(Pi.b, {
+           onClick: Gu,
+           children: Ti(null === lu ? "homePage:backToGames" : "shaderPackListing:backToSettings")
+         }), (0, ji.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
+           children: [(0, ji.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, ji.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: Ti("shaderPackListing:title")
+             }), (0, ji.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, ji.jsx)("div", {
+                 className: mi()("ShaderPackBrowseSort", {
+ ... (160 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L80` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L437) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L80)

```diff
-   10372: (VV, GV, FV) => {
+   10550: (ii, ui, Ui) => {
```

#### 12. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L82` → after: `L439-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L439-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L439-L463) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L82)

```diff
-       b: () => IV,
+       b: () => li
+     });
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(1470),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+       let {
+         item: ui,
+         className: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Wi.H)();
+       return null === ui.renderId || ui.previewsOutdated ? (0, mi.jsx)("div", {
+ ... (9 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L85-L258` → after: `L466-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L466-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L466-L471) · [Before (L85-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L85-L258)

```diff
-     var kV = FV(8124),
-       iV = FV(8120),
-       lV = FV(6159);
-     const fV = 33554432,
-       KV = 1024,
-       yV = 65536;
-     async function IV(VV) {
-       const GV = (0, lV.k)(VV);
-       if (GV) {
-         if (GV.size > fV) throw new lV.b("shaderPack:loadZipTooBig", {
-           megabytes: String(fV / 1048576)
-         });
-         return async function(VV) {
-           return XV((0, lV.e)(VV, KV).map((GV => ({
-             path: GV.path,
-             read: FV => (0, lV.i)(VV, GV, FV)
- ... (158 more removed lines; see GitHub link above)
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(8217),
+       mi = Ui(1470),
+       li = Ui(8208),
+       Gi = Ui(1366);
```

#### 14. `bundles/bloxd.io/chunks/js/198.js` (Changed code · before: `L261-L391` → after: `L474-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-3ca29988f219e37e8160a06dde09f8a6b458a9d812752a71fcc51ce5597b5d31) · [After (L474-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/198.js#L474-L506) · [Before (L261-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/198.js#L261-L391)

```diff
-       return Object.keys(VV.files).map((GV => ({
-         path: GV,
-         source: VV.files[GV]
-       })))
-     }
-     let RV = Promise.resolve();
- 
-     function eV(VV) {
-       const GV = RV.then(VV);
-       return RV = GV.catch((() => {})), GV
-     }
- 
-     function gV(VV, GV) {
-       return eV((async () => {
-         const FV = await qV(VV, GV);
-         return FV && void 0 === VV.preset && await lV.g.removeItem(XV), FV
- ... (115 more removed lines; see GitHub link above)
+       let {
+         selected: ui,
+         onSelect: Ui,
+         imageUrl: ei
+       } = ii;
+       const {
+         t: Ii
+       } = (0, mi.H)();
+       return (0, Gi.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: Wi.Q.map((ii => {
+           const Wi = ei(ii);
+           return (0, Gi.jsxs)("button", {
+             type: "button",
+             "aria-pressed": ii === ui,
+             className: Ri()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/199.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/199.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93)

#### 1. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L4-L23` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L4-L9) · [Before (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L4-L23)

```diff
-   10375: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       loadPageShaderPackCompiler: () => jG
-     });
-     var kV = {};
-     FV.r(kV), FV.d(kV, {
-       wVV: () => iV,
-       eW: () => lV,
-       default: () => nV,
-       zGV: () => fV,
-       bGV: () => KV,
-       initSync: () => HV,
-       EG: () => yV,
-       wW: () => IV,
-       hGV: () => dV,
-       QGV: () => XV,
- ... (4 more removed lines; see GitHub link above)
+   10690: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => zi,
+       f: () => Ti,
+       h: () => Yi,
+       j: () => ti
```

#### 2. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L25-L184` → after: `L11-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L11-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L11-L24) · [Before (L25-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L25-L184)

```diff
-     class iV {
-       static __wrap(VV) {
-         const GV = Object.create(iV.prototype);
-         return GV.__wbg_ptr = VV, gV.register(GV, GV.__wbg_ptr, GV), GV
-       }
-       __destroy_into_raw() {
-         const VV = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, gV.unregister(this), VV
-       }
-       free() {
-         const VV = this.__destroy_into_raw();
-         vV.wHa5(VV, 0)
-       }
-       get FFV() {
-         let VV, GV;
-         try {
- ... (144 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(10698),
+       Wi = Ui(7103),
+       mi = Ui(1815),
+       li = Ui(5328),
+       Gi = Ui(1320),
+       Ii = Ui.n(Gi),
+       vi = Ui(22),
+       Si = Ui(2190),
+       Pi = Ui(1803),
+       Di = Ui(2365),
+       Zi = Ui(10685),
+       Xi = Ui(10719),
+       Qi = Ui(1366);
```

#### 3. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L187-L210` → after: `L27-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L27-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L27-L70) · [Before (L187-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L187-L210)

```diff
-       let GV, FV;
-       try {
-         const lV = vV.lGIy(VV);
-         var kV = lV[0],
-           iV = lV[1];
-         if (lV[3]) throw kV = 0, iV = 0, UV(lV[2]);
-         return GV = kV, FV = iV, qV(kV, iV)
-       } finally {
-         vV.wUum(GV, FV, 1)
-       }
-     }
- 
-     function MV() {
-       return vV.Yu3P() >>> 0
-     }
- 
- ... (8 more removed lines; see GitHub link above)
+       let {
+         label: ui,
+         onClick: Ui,
+         checked: ei,
+         circleInfoText: Ri,
+         className: li,
+         disabled: Gi,
+         note: vi
+       } = ii;
+       return (0, Qi.jsxs)("div", {
+         "aria-disabled": Gi || void 0,
+         "data-pad-focusable": !0,
+         className: Ii()("SettingBox CheckboxContainer", {
+           [li]: li,
+           SettingBoxDisabled: Gi
+         }),
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L213-L227` → after: `L73-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L73-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L73-L145) · [Before (L213-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L213-L227)

```diff
-     function jV(VV, GV) {
-       let FV, kV;
-       try {
-         const fV = CV(VV, vV.QlMB),
-           KV = SV,
-           yV = DV(GV, vV.QlMB),
-           IV = SV,
-           dV = vV.HpGo(fV, KV, yV, IV);
-         var iV = dV[0],
-           lV = dV[1];
-         if (dV[3]) throw iV = 0, lV = 0, UV(dV[2]);
-         return FV = iV, kV = lV, qV(iV, lV)
-       } finally {
-         vV.wUum(FV, kV, 1)
-       }
+     function Yi(ii) {
+       let {
+         name: ui,
+         onChange: Ui,
+         min: Ri,
+         max: Wi,
+         step: li,
+         initValue: Gi,
+         circleInfoText: vi,
+         format: Si,
+         formatLabel: Pi = Si,
+         className: Di,
+         padStep: Zi,
+         disabled: Xi = !1,
+         selectableMax: zi,
+         cappedNote: Yi,
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L231-L240` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L150-L151) · [Before (L231-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L231-L240)

```diff
-       let GV, FV;
-       try {
-         const lV = vV.fIqL(YV(VV));
-         var kV = lV[0],
-           iV = lV[1];
-         if (lV[3]) throw kV = 0, iV = 0, UV(lV[2]);
-         return GV = kV, FV = iV, qV(kV, iV)
-       } finally {
-         vV.wUum(GV, FV, 1)
-       }
+       var ui;
+       return (null !== (ui = String(ii).split(".")[1]) && void 0 !== ui ? ui : "").length
```

#### 6. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L243-L286` → after: `L154-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L154-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L154-L211) · [Before (L243-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L243-L286)

```diff
-     function eV() {
-       return {
-         __proto__: null,
-         nWJT: {
-           __proto__: null,
-           K6OH: function(VV, GV) {
-             return YV(Error(qV(VV, GV)))
-           },
-           IRtz: function(VV) {
-             return null === aV(VV)
-           },
-           iYcr: function(VV) {
-             return "string" === typeof aV(VV)
-           },
-           MOrg: function(VV, GV) {
-             const FV = aV(GV),
- ... (28 more removed lines; see GitHub link above)
+     function Oi(ii) {
+       let {
+         value: ui,
+         min: Ui,
+         max: Wi,
+         step: mi,
+         onChange: li,
+         orientation: Gi,
+         reverse: Ii,
+         setIsChanging: vi,
+         tooltip: Si,
+         labels: Pi,
+         handleLabel: Di,
+         format: zi,
+         onChangeStart: Yi,
+         onChangeComplete: Oi,
+ ... (42 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L288-L289` → after: `L213-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L213-L214) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L288-L289)

```diff
-           PPuh: function(VV, GV) {
-             return aV(VV).charCodeAt(GV >>> 0)
+           Ri = ii => {
+             Ui = Array.from(ii.touches).some((ii => ii.target instanceof Node && ui.contains(ii.target))), "touchcancel" !== ii.type || Ui || ei()
```

#### 8. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L291-L292` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L216-L217) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L291-L292)

```diff
-           Cso0: function(VV, GV) {
-             console.error(qV(VV, GV))
+           Wi = () => {
+             Ui || document.hasFocus() || ei()
```

#### 9. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L294-L295` → after: `L219-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L219-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L219-L259) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L294-L295)

```diff
-           e00S: function(VV) {
-             return aV(VV).length
+           mi = ii => {
+             Ui || ii.buttons !== 1 << [0, 2, 1][ii.button] || ei()
+           };
+         return ui.addEventListener("touchstart", Ri, !0), ui.addEventListener("touchend", Ri, !0), ui.addEventListener("touchcancel", Ri, !0), window.addEventListener("blur", Wi), document.addEventListener("mousedown", mi, !0), () => {
+           ui.removeEventListener("touchstart", Ri, !0), ui.removeEventListener("touchend", Ri, !0), ui.removeEventListener("touchcancel", Ri, !0), window.removeEventListener("blur", Wi), document.removeEventListener("mousedown", mi, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const Hi = (0, ei.useRef)(!1);
+       return (0, Zi.e)(gi, {
+         adjust: ii => {
+           if (Ti) return;
+           const ei = null !== ti && void 0 !== ti ? ti : Math.max(mi, Math.round((Wi - Ui) / 20 / mi) * mi),
+             Ri = ki(ui + ii * ei * (Ii ? -1 : 1));
+           Ri !== ui && (null === Yi || void 0 === Yi || Yi(), li(Ri), null === Oi || void 0 === Oi || Oi())
+         },
+         setFraction: ii => {
+ ... (25 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L297-L298` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L261-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L261-L268) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L297-L298)

```diff
-           gaZN: function(VV, GV) {
-             return YV(qV(VV, GV))
+           orientation: Gi,
+           reverse: Ii,
+           tooltip: Si,
+           labels: Pi,
+           handleLabel: Di,
+           format: zi,
+           onChangeStart: () => {
+             null === Yi || void 0 === Yi || Yi(), null === vi || void 0 === vi || vi(!0)
```

#### 11. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L300-L301` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L270-L271) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L300-L301)

```diff
-           ynLV: function(VV) {
-             UV(VV)
+           onChangeComplete: () => {
+             Vi.current()
```

#### 12. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L303-L323` → after: `L273-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L273-L274) · [Before (L303-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L303-L323)

```diff
-         }
-       }
-     }
-     Symbol.dispose && (iV.prototype[Symbol.dispose] = iV.prototype.free);
-     const gV = "undefined" === typeof FinalizationRegistry ? {
-       register: () => {},
-       unregister: () => {}
-     } : new FinalizationRegistry((VV => vV.wHa5(VV, 1)));
- 
-     function YV(VV) {
-       mV === BV.length && BV.push(BV.length + 1);
-       const GV = mV;
-       return mV = BV[GV], BV[GV] = VV, GV
-     }
- 
-     function wV(VV, GV) {
- ... (5 more removed lines; see GitHub link above)
+         })
+       })
```

#### 13. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L325-L349` → after: `L276-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L276-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L276-L287) · [Before (L325-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L325-L349)

```diff
- 
-     function oV(VV, GV) {
-       return VV >>>= 0, pV().subarray(VV / 1, VV / 1 + GV)
-     }
-     let OV = null;
- 
-     function tV() {
-       return null !== OV && OV.buffer === vV.memory.buffer || (OV = new DataView(vV.memory.buffer)), OV
-     }
- 
-     function qV(VV, GV) {
-       return function(VV, GV) {
-         uV += GV, uV >= EV && (JV = new TextDecoder("utf-8", {
-           ignoreBOM: !0,
-           fatal: !0
-         }), JV.decode(), uV = GV);
- ... (9 more removed lines; see GitHub link above)
+     async function ti() {
+       const ii = Pi.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: "",
+         unlockPointerKey: "reloadToApplyPopup",
+         padStartsOn: "inGame" !== vi.c.get("gameState") || (0, Si.q)() ? "confirm" : "cancel"
+       });
+       !0 === await ii.getResult() && (0, Di.reloadBloxd)()
```

#### 14. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L353-L368` → after: `L291-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L291-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L291-L316) · [Before (L353-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L353-L368)

```diff
-       return BV[VV]
-     }
-     let BV = new Array(1024).fill(void 0);
-     BV.push(void 0, null, !0, !1);
-     let mV = BV.length;
- 
-     function DV(VV, GV) {
-       const FV = GV(4 * VV.length, 4) >>> 0;
-       return (null !== TV && 0 !== TV.byteLength || (TV = new Uint32Array(vV.memory.buffer)), TV).set(VV, FV / 4), SV = VV.length, FV
-     }
- 
-     function CV(VV, GV) {
-       const FV = GV(4 * VV.length, 4) >>> 0,
-         kV = tV();
-       for (let iV = 0; iV < VV.length; iV++) kV.setUint32(FV + 4 * iV, YV(VV[iV]), !0);
-       return SV = VV.length, FV
+       let {
+         label: ui,
+         options: Ui,
+         value: ei,
+         onChange: Ri,
+         circleInfoText: Wi,
+         note: Gi
+       } = ii;
+       return (0, Qi.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, Qi.jsxs)("div", {
+           className: "SliderText",
+           children: [ui, Wi && (0, Qi.jsx)(mi.e, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: Wi
+           })]
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L372-L389` → after: `L353-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L353-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L353-L377) · [Before (L372-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L372-L389)

```diff
-       const GV = aV(VV);
-       return function(VV) {
-         VV < 1028 || (BV[VV] = mV, mV = VV)
-       }(VV), GV
-     }
-     let JV = new TextDecoder("utf-8", {
-       ignoreBOM: !0,
-       fatal: !0
-     });
-     JV.decode();
-     const EV = 2146435072;
-     let uV = 0;
-     const rV = new TextEncoder;
-     "encodeInto" in rV || (rV.encodeInto = function(VV, GV) {
-       const FV = rV.encode(VV);
-       return GV.set(FV), {
- ... (2 more removed lines; see GitHub link above)
+       let {
+         details: ui,
+         owner: Ui,
+         onChanged: Ri
+       } = ii;
+       const {
+         t: mi
+       } = (0, si.H)(), li = (0, vi.useNavigatePreserveSearch)(), {
+         userContext: Gi
+       } = (0, zi.d)(), [Pi, Di] = (0, ei.useState)(!1), [Zi, Xi] = (0, ei.useState)(null), [Qi, di] = (0, ei.useState)(!1), {
+         packId: Oi,
+         name: ti,
+         description: ni,
+         live: Vi
+       } = ui;
+       async function Hi(ii) {
+ ... (9 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L391-L395` → after: `L379-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L379-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L379-L513) · [Before (L391-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L391-L395)

```diff
-     });
-     let ZV, WV, vV, SV = 0;
- 
-     function PV(VV, GV) {
-       return WV = VV, vV = VV.exports, ZV = GV, OV = null, AV = null, TV = null, cV = null, vV.uHxt(), vV
+       const Ei = (0, ri.r)(Gi);
+       return (0, ki.jsxs)("section", {
+         className: "ShaderPackOwnerPanel",
+         children: [(0, ki.jsx)("h2", {
+           className: "ShaderPackSectionTitle",
+           children: mi("general:manage")
+         }), (0, ri._)(Ui, !(null === Vi || void 0 === Vi || !Vi.renderId), Date.now(), mi).map((ii => (0, ki.jsxs)("div", {
+           className: Ti()("ShaderPackOwnerNotice", {
+             Warning: "warning" === ii.tone
+           }),
+           children: [(0, ki.jsx)(qi.e, {
+             name: "warning" === ii.tone ? "triangle-exclamation" : "circle-info"
+           }), (0, ki.jsxs)("div", {
+             children: [ii.text, ii.detail && (0, ki.jsx)("pre", {
+               className: "ShaderPackOwnerNoticeDetail",
+               children: ii.detail
+ ... (119 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L399-L413` → after: `L526-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L526-L528) · [Before (L399-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L399-L413)

```diff
-       if (void 0 !== vV) return vV;
-       void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
-         module: VV
-       } = VV) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
-       const GV = eV();
-       VV instanceof WebAssembly.Module || (VV = new WebAssembly.Module(VV));
-       return PV(new WebAssembly.Instance(VV, GV), VV)
-     }
-     async function nV(VV) {
-       if (void 0 !== vV) return vV;
-       void 0 !== VV && (Object.getPrototypeOf(VV) === Object.prototype ? ({
-         module_or_path: VV
-       } = VV) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
-       const GV = eV();
-       ("string" === typeof VV || "function" === typeof Request && VV instanceof Request || "function" === typeof URL && VV instanceof URL) && (VV = fetch(VV));
+       let {
+         item: ui
+       } = ii;
```

#### 18. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L415-L432` → after: `L530-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L530-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L530-L599) · [Before (L415-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L415-L432)

```diff
-         instance: FV,
-         module: kV
-       } = await async function(VV, GV) {
-         if ("function" === typeof Response && VV instanceof Response) {
-           if (!VV.ok) throw new Error(`failed to fetch Wasm: ${VV.status} ${VV.statusText} fetching '${VV.url}'`);
-           if ("function" === typeof WebAssembly.instantiateStreaming) try {
-             return await WebAssembly.instantiateStreaming(VV, GV)
-           } catch (FV) {
-             if (! function(VV) {
-                 switch (VV) {
-                   case "basic":
-                   case "cors":
-                   case "default":
-                     return !0
-                 }
-                 return !1
- ... (2 more removed lines; see GitHub link above)
+         t: Ui
+       } = (0, si.H)(), [Ri] = (0, yi.g)(), [mi, li] = (0, ei.useState)(Ri), [Gi, Ii] = (0, ei.useState)(!1), [vi, Si] = (0, ei.useState)(!1), {
+         s3Url: Pi
+       } = Ni.clientSideServerUrls, {
+         width: Di,
+         height: Zi
+       } = Wi.C.large, Xi = (0, Wi.G)(Pi, ui, mi, "large"), {
+         renderVersion: Qi
+       } = ui;
+       return (0, ki.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, ki.jsx)(ci.c, {
+           selected: mi,
+           onSelect: ii => {
+             li(ii), Ii(!1)
+           },
+ ... (54 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L434-L444` → after: `L601-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L601-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L601-L602) · [Before (L434-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L434-L444)

```diff
-           const kV = await VV.arrayBuffer();
-           return await WebAssembly.instantiate(kV, GV)
-         } {
-           const FV = await WebAssembly.instantiate(VV, GV);
-           return FV instanceof WebAssembly.Instance ? {
-             instance: FV,
-             module: VV
-           } : FV
-         }
-       }(await VV, GV);
-       return PV(FV, kV)
+         })]
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L459-L465` → after: `L605-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L605-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L605-L615) · [Before (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L459-L465)

```diff
-     function hV() {
-       return zV ? Promise.resolve(zV) : (bV || (bV = async function() {
-         let VV;
-         try {
-           VV = await (0, xV.I)(new FV.U(FV(10384)), (0, sV.e)("bloxd_wasm_shader_pack", "optional"))
-         } catch (GV) {
-           throw new NV((0, xV.N)(GV), GV)
+     function xi(ii) {
+       let {
+         fullUrl: ui,
+         largeUrl: Ui,
+         alt: Ri,
+         onClose: Wi
+       } = ii;
+       const mi = (0, ei.useRef)(null);
+       return (0, Ei.q)("popup", mi, Wi), (0, ei.useEffect)((() => {
+         function ii(ii) {
+           "Escape" === ii.key && (ii.stopPropagation(), Wi())
```

#### 21. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L467-L472` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L617-L618) · [Before (L467-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L467-L472)

```diff
-         try {
-           await nV({
-             module_or_path: VV
-           })
-         } catch (GV) {
-           throw new NV("instantiate", GV)
+         return window.addEventListener("keydown", ii, !0), () => {
+           window.removeEventListener("keydown", ii, !0)
```

#### 22. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L474-L477` → after: `L620-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L620-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L620-L636) · [Before (L474-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L474-L477)

```diff
-         return zV = kV, zV
-       }(), bV.then(void 0, (() => {
-         bV = null
-       }))), bV)
+       }), [Wi]), (0, Vi.createPortal)((0, ki.jsxs)("div", {
+         ref: mi,
+         className: "ShaderPackFullSize",
+         onClick: Wi,
+         children: [(0, ki.jsx)("img", {
+           className: "ShaderPackFullSizeImage",
+           src: ui,
+           alt: Ri,
+           draggable: !1,
+           style: {
+             backgroundImage: `url(${Ui})`
+           }
+         }), (0, ki.jsx)(Si.h, {
+           className: "ShaderPackFullSizeClose",
+           onClick: Wi
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L479` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L638) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L479)

```diff
-     var QV = FV(10397);
+     const ai = 5;
```

#### 24. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L482-L489` → after: `L641-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L641-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L641-L651) · [Before (L482-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L482-L489)

```diff
-       let [GV, FV, kV, iV] = VV;
-       const lV = {
-         file: GV,
-         line: FV,
-         message: kV
-       };
-       return iV && (lV.variants = iV.map(QV.l)), lV
-     }
+       let {
+         item: ui,
+         packUrl: Ui,
+         baselineUrl: Ri
+       } = ii;
+       const {
+         t: mi
+       } = (0, si.H)(), [li, Gi] = (0, ei.useState)(50), Ii = (0, ei.useRef)(!1), vi = (0, ei.useRef)(null), {
+         width: Si,
+         height: Pi
+       } = Wi.C.large;
```

#### 25. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L491-L493` → after: `L653-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L653-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L653-L655) · [Before (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L491-L493)

```diff
-     function GG(VV) {
-       return JSON.parse(VV).map(VG)
-     }
+       function Di(ii) {
+         Gi((ui => (0, Hi.d)(ui + ii, 0, 100)))
+       }
```

#### 26. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L495-L497` → after: `L657-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L657-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L657-L724) · [Before (L495-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L495-L497)

```diff
-     function FG(VV, GV) {
-       if (!Number.isInteger(VV) || VV < 0 || VV > 4294967295) throw new Error(`${GV} ${VV} is not a whole number from 0 to 4294967295`);
-       return VV
+       function Zi(ii) {
+         const ui = ii.currentTarget.getBoundingClientRect();
+         Gi((0, Hi.d)((ii.clientX - ui.left) / ui.width * 100, 0, 100))
+       }
+       return (0, fi.e)(vi, {
+         adjust: ii => {
+           Di(ii * ai)
+         },
+         setFraction: ii => {
+           Gi(100 * ii)
+         },
+         endDrag: () => {}
+       }), (0, ki.jsxs)(oi.e, {
+         level: 3,
+         surface: "raised",
+         ref: vi,
+ ... (52 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L501-L513` → after: `L728-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L728-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L728-L741) · [Before (L501-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L501-L513)

```diff
-       return [VV.named.map((VV => VV.name)), Uint32Array.from(VV.named, (VV => FG(VV.id, "Texture ID")))]
-     }
-     const iG = new WeakMap;
-     const lG = new WeakMap,
-       fG = new WeakSet;
- 
-     function KG(VV, GV) {
-       if (fG.has(VV)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
-       try {
-         return GV()
-       } catch (FV) {
-         throw FV instanceof WebAssembly.RuntimeError && fG.add(VV), FV
-       }
+       let {
+         side: ui,
+         onClick: Ui,
+         children: ei
+       } = ii;
+       return (0, ki.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${ui}`,
+         onClick: Ui,
+         children: (0, ki.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: ei
+         })
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L517-L523` → after: `L757-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L757-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L757-L779) · [Before (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L517-L523)

```diff
-       let GV = lG.get(VV);
-       if (!GV) {
-         let FV, kV;
-         GV = {
-           eW: (GV, FV) => KG(VV, (() => function(VV, GV, FV) {
-             const kV = VV.eW(GV.map((VV => VV.path)), GV.map((VV => VV.source)), ...kG(FV), FV.aliases.map((VV => VV.name)), FV.aliases.map((VV => VV.texture)), FV.aliases.map((VV => VV.kind)));
-             let iV = !1;
+       const {
+         userContext: ui
+       } = (0, zi.d)(), [Ri, Wi] = (0, ei.useState)(null), [mi, li] = (0, ei.useState)(!1), [Gi, Ii] = (0, ei.useState)(!1), [vi, Si] = (0, ei.useState)(null), Pi = null === ii || void 0 === ii ? void 0 : ii.packId, Di = null === ii || void 0 === ii ? void 0 : ii.sourceHash;
+       return (0, ei.useEffect)((() => {
+         if (li(!1), Si(null), void 0 === Pi) return;
+         let ii = !1;
+         return Promise.all([(0, di.hasUsableWebGpuAdapter)(), (0, Bi.g)()]).then((ui => {
+           let [Ui, ei] = ui;
+           var Ri;
+           ii || (Wi(Ui), li((null === ei || void 0 === ei || null === (Ri = ei.listing) || void 0 === Ri ? void 0 : Ri.packId) === Pi && ei.listing.sourceHash === Di))
+         })).catch((ui => {
+           console.error("Failed to check whether this shader pack can be used", ui), ii || Wi(!1)
+         })), () => {
+           ii = !0
+         }
+       }), [Pi, Di]), {
+ ... (7 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L525-L543` → after: `L781-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L781-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L781-L795) · [Before (L525-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L525-L543)

```diff
-               const VV = kV.validationModuleCodes,
-                 GV = Array.from(kV.validationModuleKeys, ((GV, FV) => ({
-                   key: (0, QV.l)(GV),
-                   code: VV[FV]
-                 }))),
-                 FV = {
-                   errors: GG(kV.FFV),
-                   offInStrict: GG(kV.kFV),
-                   warnings: GG(kV.iFV),
-                   variants: (0, QV.g)(kV),
-                   validationModules: GV,
-                   features: kV.features
-                 };
-               return GV.forEach(((VV, GV) => {
-                 iG.set(VV, {
-                   pack: kV,
- ... (3 more removed lines; see GitHub link above)
+               const {
+                 installListedShaderPack: ei
+               } = await Promise.all([Ui.e(105), Ui.e(200), Ui.e(201), Ui.e(164)]).then((() => Ui(43869))), Ri = await ei({
+                 packId: ii.packId,
+                 sourceHash: ii.sourceHash,
+                 name: ii.name,
+                 ownerName: ii.ownerName,
+                 description: ii.description
+               });
+               if ("failed" === Ri.kind) return void Si(Li[Ri.reason]);
+               li(!0), Yi.d.recordShaderPackDownload(ui, ii.packId).catch((ii => {
+                 console.error("Failed to count a shader pack's download", ii)
+               })), (0, bi.j)()
+             } catch (ei) {
+               console.error("Failed to use the shader pack", ei), Si("shaderPack:unexpectedError")
```

#### 30. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L545` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L797) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L545)

```diff
-               iV || kV.free()
+               Ii(!1)
```

#### 31. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L547-L577` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L799-L800) · [Before (L547-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L547-L577)

```diff
-           }(VV, GV, FV))),
-           mapValidationMessage: (GV, FV) => {
-             const kV = iG.get(GV);
-             if (!kV) throw new Error("mapValidationMessage takes a validation module this compiler made");
-             return VG(JSON.parse(KG(VV, (() => kV.pack.mapValidationMessage(kV.index, FV.lineNum, FV.linePos, FV.message, FV.type)))))
-           },
-           wW: GV => KG(VV, (() => function(VV, GV) {
-             const FV = new Int32Array(GV.length),
-               kV = [];
-             return GV.forEach(((VV, GV) => {
-               FV[GV] = VV.variants ? VV.variants.length : -1;
-               for (const FV of VV.variants ?? []) kV.push((0, QV.i)(FV))
-             })), GG(VV.wW(GV.map((VV => VV.file)), Uint32Array.from(GV, (VV => FG(VV.line, "Diagnostic line"))), GV.map((VV => VV.message)), FV, Uint8Array.from(kV)))
-           }(VV, GV))),
-           mJ: GV => KG(VV, (() => VV.mJ(...kG(GV)))),
-           get SHADER_PACK_HEADER_VERSION() {
- ... (15 more removed lines; see GitHub link above)
+           }(ii)
+         }
```

#### 32. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L587-L602` → after: `L804-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L804-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L804-L836) · [Before (L587-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L587-L602)

```diff
-     function jG() {
-       return LG ??= async function() {
-         if ("undefined" === typeof WebAssembly) return RG("unsupported", "This browser has no WebAssembly"), null;
-         const VV = (0, XG.e)().then((() => !0), (VV => (console.error("Could not load the shader pack textures, so shader packs can't run", VV), !1)));
-         try {
-           await (0, dG.p)();
-           const GV = await async function() {
-             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hV;
-             return yG(await VV())
-           }();
-           return await VV ? GV : null
-         } catch (GV) {
-           const VV = GV instanceof Error ? GV.message : String(GV);
-           return RG(IG.c[GV instanceof NV ? GV.stage : "instantiate"], VV), null
-         }
-       }(), LG
+     function iu(ii) {
+       let {
+         packUse: ui
+       } = ii;
+       const {
+         t: Ui
+       } = (0, si.H)(), {
+         webGpuUsable: ei,
+         inUse: Ri,
+         busy: Wi,
+         errorKey: mi,
+         use: li
+       } = ui, Gi = (0, wi.e)(), Ii = Ri && !Gi;
+       return (0, ki.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, ki.jsxs)(Si.j, {
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L605-L631` → after: `L839-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L839-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L839-L848) · [Before (L605-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L605-L631)

```diff
-     function RG(VV, GV) {
-       (0, IG.i)(MG, `Shader pack wasm ${VV}, so shader packs can't run: ${GV}`, GV, `shader_pack_${VV}`)
-     }
-   },
-   10384: (VV, GV, FV) => {
-     VV.exports = FV.p + "static/media/bloxd_wasm_shader_pack_bg.934481e0116f595f5c00.wasm"
-   },
-   10381: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
-     });
-     var kV = FV(3376);
-     const iV = {
-       bloxd_wasm: () => "faad68e291a93e90f5683bbe10c7297d0a6af583296540c0c555d41a6ad8562c",
-       bloxd_wasm_client: () => "a7f74cd7c62b500344627c644b4b3aa840848b3ceb1ed79c3981104712054204",
-       bloxd_wasm_workers: () => "63f4ab4e95ca4473984320215771d88803277dcd8b72f6b43734e7bec6b517c4",
- ... (11 more removed lines; see GitHub link above)
+     function uu() {
+       var ii;
+       const {
+         t: ui
+       } = (0, si.H)(), Ui = (0, vi.useNavigatePreserveSearch)(), {
+         packId: Wi
+       } = (0, Ri.C)(), {
+         userContext: mi,
+         isUserContextUpdating: li
+       } = (0, zi.d)(), [Pi, Zi] = (0, ei.useState)(null), [Xi, di] = (0, ei.useState)(null), [Oi, ti] = (0, ei.useState)(0), Ti = (0, ei.useRef)(0);
```

#### 34. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L633-L638` → after: `L850-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L850-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L850-L865) · [Before (L633-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L633-L638)

```diff
-     function fV(VV, GV) {
-       const FV = Object.prototype.hasOwnProperty.call(iV, VV) ? iV[VV]() : void 0;
-       if (void 0 !== FV) return {
-         sha256: FV,
-         onMismatch: () => {
-           (0, lV.k)(VV, GV)
+       function qi() {
+         var ii;
+         null !== (ii = (0, vi.getPreviousLocation)()) && void 0 !== ii && ii.startsWith(ri.Z) ? Ui(-1) : Ui(ri.Z)
+       }(0, Qi.d)(qi), (0, yi.d)(), (0, ei.useEffect)((() => {
+         if (li || void 0 === Wi) return;
+         const ii = ++Ti.current;
+         di(null), Yi.d.getShaderPack(mi, Wi).then((ui => {
+           Ti.current === ii && Zi(ui)
+         })).catch((ui => {
+           Ti.current === ii && (console.error("Failed to get the shader pack", ui), Zi(null), di({
+             error: ui
+           }))
+         }))
+       }), [Wi, mi, li, Oi]);
+       const gi = () => {
+           ti((ii => ii + 1))
```

#### 35. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L640-L644` → after: `L867-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L867-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L867-L912) · [Before (L640-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L640-L644)

```diff
-         onReloaded: () => {
-           (0, lV.k)(VV, "reload")
-         }
-       };
-       throw new kV.j(`${VV} has no release digest, so this build refuses it`)
+         ji = (null === Pi || void 0 === Pi ? void 0 : Pi.packId) === Wi ? Pi : null,
+         Vi = (0, yi.h)(),
+         Hi = Ci(null !== (ii = null === ji || void 0 === ji ? void 0 : ji.live) && void 0 !== ii ? ii : null),
+         Ei = null !== ji && void 0 !== ji && ji.live ? (0, ki.jsx)(Uu, {
+           item: ji.live,
+           favourites: Vi,
+           packUse: Hi
+         }) : null;
+       return (0, ki.jsxs)("article", {
+         className: "ShaderPackInformation AnimFadeIn",
+         children: [null !== ji && (0, ki.jsx)(Di.b, {
+           meta: (0, Gi.db)(ji.name)
+         }), (0, ki.jsx)(Si.b, {
+           onClick: qi,
+           children: ui("shaderPackListing:backToPacks")
+         }), null === ji && null === Xi && (0, ki.jsx)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L674-L677` → after: `L916-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L916-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L916-L934) · [Before (L674-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L674-L677)

```diff
-       if (!VV) return 0;
-       const GV = oV.indexOf(VV);
-       if (GV <= 0) throw new Error(`"${VV}" is not a shader pack hook function`);
-       return GV
+       let {
+         item: ui,
+         favourites: Ui,
+         packUse: ei
+       } = ii;
+       const Ri = Ui.isFavourite(ui.packId);
+       return (0, ki.jsxs)("div", {
+         className: "ShaderPackInformationActions",
+         children: [di.featureFlags.settings.canUseShaderPacks && (0, ki.jsx)(iu, {
+           packUse: ei
+         }), (0, ki.jsx)(Si.x, {
+           className: "ShaderPackInformationLike",
+           onClick: () => {
+             Ui.toggle(ui.packId)
+           },
+           isLiked: !0 === Ri,
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L681-L684` → after: `L938-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L938-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L938-L1026) · [Before (L681-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L681-L684)

```diff
-       if (0 === VV) return null;
-       const GV = oV[VV];
-       if (void 0 === GV) throw new Error(`${VV} is not a shader pack hook function id`);
-       return GV
+       let {
+         item: ui,
+         ownerPreview: Ui,
+         bloxdhubSlug: ei,
+         actions: Ri
+       } = ii;
+       const {
+         t: li
+       } = (0, si.H)(), Gi = (0, Xi.m)(), Ii = null === ei ? null : (0, Wi.g)(ei);
+       return (0, ki.jsxs)("div", {
+         className: "ShaderPackFacts",
+         children: [ui.description && (0, ki.jsx)("p", {
+           className: "ShaderPackDescription",
+           children: ui.description
+         }), (0, ki.jsxs)("div", {
+           className: "ShaderPackFeatureList",
+ ... (73 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L688-L691` → after: `L1030-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1030-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1030-L1044) · [Before (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L688-L691)

```diff
-       const GV = kV.d.length;
-       return {
-         strict: VV >= GV,
-         program: kV.d[VV % GV]
+       let {
+         label: ui,
+         time: Ui,
+         now: ei
+       } = ii;
+       const {
+         t: Ri,
+         selectedLanguage: Wi
+       } = (0, si.H)(), mi = new Date(Ui);
+       let Gi = mi.toLocaleDateString();
+       if (ei - Ui <= 30 * li.f) {
+         const ii = (0, si.s)(Wi.code, "shaderPackListing:timeAgo");
+         Gi = Ri("shaderPackListing:timeAgo", {
+           time: (0, li.W)(ii, Ui, ei)
+         })
```

#### 39. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L696-L707` → after: `L1068-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1068-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1068-L1080) · [Before (L696-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L696-L707)

```diff
-       return Number(VV.strict) * kV.d.length + kV.d.indexOf(VV.program)
-     }
- 
-     function TV(VV) {
-       return "" === VV ? [] : VV.split(" ")
-     }
- 
-     function cV(VV) {
-       if (null === VV) return 0;
-       if (VV === kV.l) return jV;
-       if (VV === kV.j) return RV;
-       throw new Error(`"${VV}" is not what bloxdSky calls`)
+       let {
+         item: ui,
+         className: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Wi.H)();
+       return null === ui.renderId || ui.previewsOutdated ? (0, mi.jsx)("div", {
+         className: Ri()("ShaderPackPreviewsNotice", Ui),
+         children: (0, mi.jsx)("span", {
+           children: ei(null === ui.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 40. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L711-L727` → after: `L1095-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1095-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1095-L1127) · [Before (L711-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L711-L727)

```diff
-       const GV = {
-         variantFlags: new Uint16Array(iV),
-         hooks: new Uint8Array(iV * lV),
-         moduleCodes: Array(iV).fill(""),
-         reads: Array(2 * iV).fill("")
-       };
-       for (const FV of VV) {
-         const VV = AV(FV.key),
-           kV = (VV, GV) => null === FV.hooks.surface || FV.reads.fragment.includes(VV) ? 0 : GV;
-         GV.variantFlags[VV] = (FV.sceneDepth ? fV : 0) | (FV.movesVertices ? KV : 0) | (FV.sunShadow ? yV : 0) | (FV.airShadow ? IV : 0) | (FV.discards ? dV : 0) | kV("localPosition", XV) | kV("enchantSpeed", MV) | kV("enchantTier", LV) | cV(FV.sky) | (FV.noise ? eV : 0) | (FV.st … [truncated]
-       }
-       if (VV.some((VV => void 0 !== VV.retryModuleCode))) {
-         const FV = Array(iV).fill("");
-         for (const GV of VV) FV[AV(GV.key)] = GV.retryModuleCode ?? "";
-         GV.moduleCodes.push(...FV)
-       }
- ... (1 more removed lines; see GitHub link above)
+       let {
+         selected: ui,
+         onSelect: Ui,
+         imageUrl: ei
+       } = ii;
+       const {
+         t: Ii
+       } = (0, mi.H)();
+       return (0, Gi.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: Wi.Q.map((ii => {
+           const Wi = ei(ii);
+           return (0, Gi.jsxs)("button", {
+             type: "button",
+             "aria-pressed": ii === ui,
+             className: Ri()("ShaderPackViewOption", {
+ ... (17 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L730-L744` → after: `L1146-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1146-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1146-L1160) · [Before (L730-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L730-L744)

```diff
-     function aV(VV) {
-       const {
-         hooks: GV,
-         moduleCodes: FV,
-         reads: XV
-       } = VV;
-       return Array.from(VV.variantFlags, ((VV, MV) => {
-         const LV = MV * lV,
-           oV = FV[iV + MV];
-         return {
-           key: qV(MV),
-           hooks: {
-             vertex: tV(GV[LV]),
-             surface: tV(GV[LV + 1]),
-             light: tV(GV[LV + 2])
+     function Si(ii, ui, Ui) {
+       const Ri = (0, ei.useRef)(Ui);
+       Ri.current = Ui, (0, ei.useEffect)((() => {
+         const Ui = ii.current;
+         if (!ui || null === Ui) return;
+         let ei = null;
+         const Wi = ii => {
+             ei = null;
+             const ui = ii.touches[0];
+             1 !== ii.touches.length || !(ii.target instanceof Element) || ui.clientX < Ii || ui.clientX > window.innerWidth - Ii || null !== ii.target.closest(vi) || (ei = {
+               x: ui.clientX,
+               y: ui.clientY,
+               time: ii.timeStamp,
+               target: ii.target
+             })
```

#### 42. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L746-L760` → after: `L1162-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1162-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1162-L1174) · [Before (L746-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L746-L760)

```diff
-           moduleCode: FV[MV],
-           sceneDepth: 0 !== (VV & fV),
-           sunShadow: 0 !== (VV & yV),
-           airShadow: 0 !== (VV & IV),
-           movesVertices: 0 !== (VV & KV),
-           discards: 0 !== (VV & dV),
-           sky: 0 !== (VV & jV) ? kV.l : 0 !== (VV & RV) ? kV.j : null,
-           noise: 0 !== (VV & eV),
-           stars: 0 !== (VV & gV),
-           texel: 0 !== (VV & YV),
-           skyCells: 0 !== (VV & wV),
-           skyCellReach: /fn bloxdCloudSignedDistance(Ahead)?\(/.test(FV[MV]),
-           reads: {
-             vertex: TV(XV[2 * MV]),
-             fragment: TV(XV[2 * MV + 1])
+           Si = ii => {
+             const ui = ei;
+             if (ei = null, null === ui || ii.touches.length > 0 || ii.timeStamp - ui.time > Gi) return;
+             const Wi = ii.changedTouches[0],
+               Ii = Wi.clientX - ui.x,
+               vi = Wi.clientY - ui.y;
+             Math.abs(Ii) >= mi && Math.abs(Ii) >= li * Math.abs(vi) && ! function(ii, ui) {
+               for (let Ui = ii; null !== Ui && Ui !== ui; Ui = Ui.parentElement)
+                 if (Ui.scrollWidth > Ui.clientWidth + 1) {
+                   const ii = getComputedStyle(Ui).overflowX;
+                   if ("auto" === ii || "scroll" === ii) return !0
+                 } return !1
+             }(ui.target, Ui) && Ri.current(Ii < 0 ? 1 : -1)
```

#### 43. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L762-L764` → after: `L1176-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1176-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1176-L1186) · [Before (L762-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L762-L764)

```diff
-           ...oV ? {
-             retryModuleCode: oV
-           } : {}
+           Pi = () => {
+             ei = null
+           };
+         return Ui.addEventListener("touchstart", Wi, {
+           passive: !0
+         }), Ui.addEventListener("touchend", Si, {
+           passive: !0
+         }), Ui.addEventListener("touchcancel", Pi, {
+           passive: !0
+         }), () => {
+           Ui.removeEventListener("touchstart", Wi), Ui.removeEventListener("touchend", Si), Ui.removeEventListener("touchcancel", Pi)
```

#### 44. `bundles/bloxd.io/chunks/js/199.js` (Changed code · before: `L766` → after: `L1188-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-a3741a2244857a8caf864e40fb0caad762c97431a5df71c8c32dab5885a5bd93) · [After (L1188-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/199.js#L1188-L1232) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/199.js#L766)

```diff
-       }))
+       }), [ii, ui])
+     }
+   },
+   10685: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi,
+       e: () => mi
+     });
+     var ei = Ui(80);
+     const Ri = new WeakMap,
+       Wi = ii => {
+         var ui;
+         const Ui = ii.closest("[data-pad-slider]");
+         return Ui && null !== (ui = Ri.get(Ui)) && void 0 !== ui ? ui : null
+       },
+       mi = (ii, ui) => {
+ ... (29 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 1. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/200.js#L2)

```diff
- export const ids = [200, 300];
+ export const ids = [200, 209];
```

#### 2. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/200.js#L4)

```diff
-   41451: (VV, GV, FV) => {
+   10646: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L6-L10` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L6-L12) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/200.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => lV,
-       reportCappedWasmFailure: () => yV,
-       reportUncappedWasmFailure: () => KV,
-       reportWasmCrash: () => iV,
-       reportWasmFailure: () => fV
+       SHADER_PACK_PRESETS: () => Gi,
+       isShaderPackPreset: () => Ii,
+       loadShaderPackPreset: () => Si,
+       shippedPresetOf: () => vi,
+       toStoredPreset: () => Pi,
+       turnOffFailedPreset: () => Zi,
+       withCurrentPreset: () => Di
```

#### 4. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L12-L34` → after: `L14-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L14-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L14-L77) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/200.js#L12-L34)

```diff
-     var kV = FV(2461);
- 
-     function iV(VV) {
-       (0, kV.reportClientError)("wasm_load", VV.message, VV.code)
-     }
-     const lV = kV.MAX_ERRORS_PER_VISIT - 4;
- 
-     function fV(VV, GV, FV, iV) {
-       (0, kV.reportClientError)(VV, GV, FV, !1, kV.MAX_ERRORS_PER_VISIT, {
-         context: iV
-       })
-     }
- 
-     function KV(VV, GV, FV, iV) {
-       (0, kV.reportClientError)(VV, GV, FV, !1, 1 / 0, {
-         context: iV
- ... (7 more removed lines; see GitHub link above)
+     var ei = Ui(10603),
+       Ri = Ui(10652),
+       Wi = Ui(10660),
+       mi = Ui(1208),
+       li = Ui(6174);
+     const Gi = ["low", "high", "ultra"];
+ 
+     function Ii(ii) {
+       return Gi.includes(ii)
+     }
+ 
+     function vi(ii) {
+       return Ii(ii.preset) ? ii.preset : void 0
+     }
+     async function Si(ii) {
+       const {
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L37-L343` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L80) · [Before (L37-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/200.js#L37-L343)

```diff
-   41447: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       WasmTextureWorker: () => AV
-     });
-     var kV = FV(460),
-       iV = FV(6188),
-       lV = FV(41449),
-       fV = FV.n(lV);
- 
-     function KV() {
-       return fV()('(()=>{var VV={d:(GV,FV)=>{for(var kV in FV)VV.o(FV,kV)&&!VV.o(GV,kV)&&Object.defineProperty(GV,kV,{enumerable:!0,get:FV[kV]})},o:(VV,GV)=>Object.prototype.hasOwnProperty.call(VV,GV),r:VV=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(V … [truncated]
-     }
-     var yV = FV(3376),
-       IV = FV(41465),
-       dV = FV(10381);
-     let XV = null;
- ... (291 more removed lines; see GitHub link above)
+   10603: (ii, ui, Ui) => {
```

#### 6. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L349-L415` → after: `L85-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L85-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L85-L116) · [Before (L349-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/200.js#L349-L415)

```diff
-     const kV = 1024,
-       iV = 1024 * kV;
- 
-     function lV(VV) {
-       return (VV / iV).toFixed(1)
-     }
-   },
-   41463: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV,
-       d: () => lV,
-       f: () => IV
-     });
-     var kV = FV(15);
-     const iV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
- ... (51 more removed lines; see GitHub link above)
+     var ei = Ui(8383),
+       Ri = Ui(8378),
+       Wi = Ui(6469);
+     const mi = 33554432,
+       li = 1024,
+       Gi = 65536;
+     async function Ii(ii) {
+       const ui = (0, Wi.r)(ii);
+       if (ui) {
+         if (ui.size > mi) throw new Wi.e("shaderPack:loadZipTooBig", {
+           megabytes: String(mi / 1048576)
+         });
+         return async function(ii) {
+           return Si((0, Wi.j)(ii, li).map((ui => ({
+             path: ui.path,
+             read: Ui => (0, Wi.o)(ii, ui, Ui)
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L417-L459` → after: `L118-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L118-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L118-L139) · [Before (L417-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/200.js#L417-L459)

```diff
-       } catch (IV) {
-         if (!kV) throw Error("Inline worker is not supported");
-         return new iV[GV](kV, FV)
-       }
-     }
-   },
-   41471: (VV, GV, FV) => {
-     VV.exports = FV.p + "static/media/bloxd_wasm_textures_bg.6913099c14bae9764a79.wasm"
-   },
-   41465: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => yV,
-       i: () => IV,
-       m: () => dV,
-       n: () => lV
-     });
- ... (27 more removed lines; see GitHub link above)
+       })))
+     }
+     async function Si(ii) {
+       const ui = function(ii) {
+           const ui = ii.length > 0 ? ii[0].path.indexOf("/") : -1;
+           if (-1 === ui) return ii;
+           const Ui = ii[0].path.slice(0, ui + 1);
+           if (!ii.every((ii => ii.path.startsWith(Ui)))) return ii;
+           return ii.map((ii => ({
+             ...ii,
+             path: ii.path.slice(Ui.length)
+           })))
+         }(ii.filter((ii => !(0, Wi.h)(ii.path)))),
+         Ui = ui.filter((ii => "pack.json" === ii.path.toLowerCase()));
+       if (0 === Ui.length) throw new Wi.e("shaderPack:loadNoManifest");
+       if (Ui.length > 1) throw new Wi.e("shaderPack:loadDuplicateManifest");
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L462` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L142) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/200.js#L462)

```diff
-             VV = GV()
+             ui = JSON.parse(ii)
```

#### 9. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L464-L499` → after: `L144-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L144-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L144-L296) · [Before (L464-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/200.js#L464-L499)

```diff
-             return void iV(lV)
-           }(0, kV.x)(VV, FV, iV)
-         };
-         (0, kV.x)(VV, lV, lV)
-       }))
-     }
- 
-     function yV(VV) {
-       if (null === iV) return VV();
-       const GV = KV(iV.core, VV);
-       return iV.core = fV(GV), GV
-     }
- 
-     function IV(VV) {
-       if (null === iV) return VV();
-       const GV = iV.optional,
- ... (20 more removed lines; see GitHub link above)
+             throw new Wi.e("shaderPack:loadManifestNotJson", {
+               error: Ii.message
+             }, {
+               cause: Ii
+             })
+           }
+           if ("object" !== typeof ui || null === ui || Array.isArray(ui)) throw new Wi.e("shaderPack:loadManifestNotObject");
+           const {
+             apiVersion: Ui,
+             name: ei,
+             author: mi,
+             description: li,
+             keepCircleShadows: Gi
+           } = ui;
+           if (void 0 === Ui) throw new Wi.e("shaderPack:loadNoApiVersion", {
+             version: String(Ri.c)
+ ... (137 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L503-L538` → after: `L300-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L300-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/200.js#L300-L391) · [Before (L503-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/200.js#L503-L538)

```diff
-       return null !== iV
-     }
-   },
-   10381: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => fV
-     });
-     var kV = FV(3376);
-     const iV = {
-       bloxd_wasm: () => "faad68e291a93e90f5683bbe10c7297d0a6af583296540c0c555d41a6ad8562c",
-       bloxd_wasm_client: () => "a7f74cd7c62b500344627c644b4b3aa840848b3ceb1ed79c3981104712054204",
-       bloxd_wasm_workers: () => "63f4ab4e95ca4473984320215771d88803277dcd8b72f6b43734e7bec6b517c4",
-       bloxd_wasm_models: () => "6d517c05385089173f3e7e89cebc8c80a5ed990f832cb7d613285ad31ddf04af",
-       bloxd_wasm_webgpu: () => "dd86d9a58b52af6be52186168e5f8d84e4f5d4c9b30738c8cf405044252256aa",
-       bloxd_wasm_webgl: () => "8a4dbf4ae3ed201f118d3d9aa6f57159edc1265c798eb7a90547bfa45eb3786d",
-       bloxd_wasm_webgl1: () => "4ff53b493098b0de453f5212531ab3adf5de525d953e812ec89fa29d6edae1b8",
- ... (20 more removed lines; see GitHub link above)
+       return Qi((async () => {
+         await Wi.g.removeItem(Si)
+       }))
+     }
+ 
+     function ti(ii, ui, Ui) {
+       return Qi((async () => JSON.stringify(await (0, Ii.g)()) === JSON.stringify(ii) && (null === ui ? (await qi(), !0) : Ti(ui, Ui))))
+     }
+     async function Ti(ii, ui) {
+       const Ui = await Wi.g.setItem(Ii.d, ii);
+       return Ui && Ni(ii, ui), Ui
+     }
+     async function qi() {
+       await Wi.g.removeItem(Ii.d), (0, li.j)(null)
+     }
+ 
+ ... (76 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L7` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L4-L23) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L4-L7)

```diff
-   44061: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => KV,
-       d: () => yV
+   10607: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       loadPageShaderPackCompiler: () => Qu
+     });
+     var ei = {};
+     Ui.r(ei), Ui.d(ei, {
+       i9: () => Ri,
+       JF: () => Wi,
+       default: () => bi,
+       kui: () => mi,
+       jui: () => li,
+       initSync: () => Mi,
+       We: () => Gi,
+       Rx: () => Ii,
+       nui: () => vi,
+       Vui: () => Si,
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L9-L12` → after: `L25-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L25-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L25-L132) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L9-L12)

```diff
-     var kV = FV(41465),
-       iV = FV(44064),
-       lV = FV(5946),
-       fV = FV(3151);
+     class Ri {
+       static __wrap(ii) {
+         const ui = Object.create(Ri.prototype);
+         return ui.__wbg_ptr = ii, zi.register(ui, ui.__wbg_ptr, ui), ui
+       }
+       __destroy_into_raw() {
+         const ii = this.__wbg_ptr;
+         return this.__wbg_ptr = 0, zi.unregister(this), ii
+       }
+       free() {
+         const ii = this.__destroy_into_raw();
+         xi.AS10(ii, 0)
+       }
+       get fui() {
+         let ii, ui;
+         try {
+ ... (92 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L15` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L135-L137) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L15)

```diff
-       (0, fV.h)() && (0, kV.n)()
+       const ii = xi.XpDZ();
+       var ui = di(ii[0], ii[1]);
+       return xi.cuLF(ii[0], 4 * ii[1], 4), ui
```

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L19` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L141-L143) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L19)

```diff
-       (0, lV.l)() && (0, iV.g)()
+       const ii = xi.cVTy();
+       var ui = di(ii[0], ii[1]);
+       return xi.cuLF(ii[0], 4 * ii[1], 4), ui
```

#### 5. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L21-L40` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L145-L147) · [Before (L21-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L21-L40)

```diff
-   },
-   44086: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => IV,
-       d: () => dV
-     });
-     var kV = FV(44090),
-       iV = FV(44042),
-       lV = FV(6887),
-       fV = FV(1021),
-       KV = FV(41710),
-       yV = FV(44061);
-     async function IV(VV, GV) {
-       return await Promise.all([(0, lV.k)(void 0, !0), (0, fV.p)()]), (0, yV.c)(), (0, yV.d)(), (0, kV.p)(VV, iV.f, {
-         ...GV,
-         memoryMaximumBytes: (0, KV.l)()
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Gi() {
+       xi.CUTH()
```

#### 6. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L72-L75` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L150-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L150-L173) · [Before (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L72-L75)

```diff
-     function jV(VV) {
-       const GV = GV => VV.filter((VV => XV.get(VV)?.state === GV)).length,
-         FV = GV("compiled");
-       return FV > 0 && FV === VV.length ? "compiled" : FV + GV("compiling") > 0 ? "compiling" : "none"
+     function Ii(ii, ui, Ui, ei, Ri) {
+       let Wi, mi;
+       try {
+         const Ii = Ei(ii, xi.v8jc),
+           vi = ai,
+           Si = Hi(ui, xi.v8jc),
+           Pi = ai,
+           Di = Ei(Ui, xi.v8jc),
+           Zi = ai,
+           Xi = Hi(ei, xi.v8jc),
+           Qi = ai,
+           zi = function(ii, ui) {
+             const Ui = ui(1 * ii.length, 1) >>> 0;
+             return ki().set(ii, Ui / 1), ai = ii.length, Ui
+           }(Ri, xi.v8jc),
+           Yi = ai,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L79` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L177-L183) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L79)

```diff
-       return LV ?? jV([...XV.keys()])
+       let ii, ui;
+       try {
+         const Ui = xi.tCxy();
+         return ii = Ui[0], ui = Ui[1], Ti(Ui[0], Ui[1])
+       } finally {
+         xi.cuLF(ii, ui, 1)
+       }
```

#### 8. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L82-L87` → after: `L186-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L186-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L186-L196) · [Before (L82-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L82-L87)

```diff
-     function eV(VV, GV, FV) {
-       if (null === IV) IV = tV(VV, GV, FV?.memoryMaximumBytes);
-       else if (function(VV, GV, FV) {
-           GV !== VV.build ? console.warn(`Bloxd wasm: ${GV.name} was asked for after ${VV.build.name} started loading, which this thread keeps`) : FV.name !== VV.workers.name && console.warn(`Bloxd wasm: ${FV.name} was asked for workers after ${VV.workers.name}, which this thread … [truncated]
-         }(IV, VV, GV), IV.recycled && null !== IV.tX.compiled) return IV = wV(IV.build, IV.workers, IV.tX.compiled, FV?.memoryMaximumBytes ?? IV.memoryMaximumBytes), IV.loaded;
-       return FV?.reloadFailedDownload && !dV && (0, kV._)() && (dV = !0, IV = tV(IV.build, IV.workers, IV.memoryMaximumBytes)), IV.loaded
+     function Si(ii) {
+       let ui, Ui;
+       try {
+         const Wi = xi.ktOL(ii);
+         var ei = Wi[0],
+           Ri = Wi[1];
+         if (Wi[3]) throw ei = 0, Ri = 0, fi(Wi[2]);
+         return ui = ei, Ui = Ri, Ti(ei, Ri)
+       } finally {
+         xi.cuLF(ui, Ui, 1)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L91` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L200) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L91)

```diff
-       return null !== IV && !IV.recycled && null !== IV.tX.compiled && "ready" === (0, kV.B)() && (0, kV.k)() === IV.build && "function" === typeof IV.build.bindings.UL
+       return xi.lg2F() >>> 0
```

#### 10. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L95-L120` → after: `L204-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L204-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L204-L226) · [Before (L95-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L95-L120)

```diff
-       return !(null === IV || !gV()) && (IV.build.bindings.UL(), (0, kV.bb)(), MV.clear(), IV = {
-         ...IV,
-         loaded: (0, iV.k)((VV => {
-           VV(!1)
-         })),
-         recycled: !0
-       }, !0)
-     }
- 
-     function wV(VV, GV, FV, iV) {
-       const lV = (0, kV.G)((() => ((0, KV.l)(), MV.clear(), MV.set(VV.name, {
-         path: "tX",
-         ms: 0
-       }), MV.set(GV.name, {
-         path: "tX",
-         ms: 0
- ... (10 more removed lines; see GitHub link above)
+       let ii, ui;
+       try {
+         const Ui = xi.wsV6();
+         return ii = Ui[0], ui = Ui[1], Ti(Ui[0], Ui[1])
+       } finally {
+         xi.cuLF(ii, ui, 1)
+       }
+     }
+ 
+     function Zi(ii, ui) {
+       let Ui, ei;
+       try {
+         const mi = Ei(ii, xi.v8jc),
+           li = ai,
+           Gi = Hi(ui, xi.v8jc),
+           Ii = ai,
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L125-L134` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L231-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L231-L239) · [Before (L125-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L125-L134)

```diff
-       if (null === IV) return (0, iV.k)((VV => {
-         VV(!1)
-       }));
-       if (!IV.recycled && (0, kV.X)()) {
-         const {
-           build: GV,
-           workers: FV,
-           tX: kV
-         } = IV, iV = VV ?? IV.memoryMaximumBytes;
-         IV = null === kV.compiled ? tV(GV, FV, iV) : wV(GV, FV, kV.compiled, iV)
+       let ui, Ui;
+       try {
+         const Wi = xi.Bdqt(Yi(ii));
+         var ei = Wi[0],
+           Ri = Wi[1];
+         if (Wi[3]) throw ei = 0, Ri = 0, fi(Wi[2]);
+         return ui = ei, Ui = Ri, Ti(ei, Ri)
+       } finally {
+         xi.cuLF(ui, Ui, 1)
```

#### 12. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L139-L194` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L243) · [Before (L139-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L139-L194)

```diff
-     function OV(VV, GV, FV) {
-       if (null !== IV) return (0, iV.g)([]);
-       const kV = VV.filter((VV => !XV.has(VV.name))).map((VV => {
-         const kV = new AbortController,
-           KV = () => {
-             dV.downloaded = !1, null !== IV && kV.abort()
-           },
-           dV = {
-             compiled: (0, lV.e)((() => (0, yV.c)(VV, (0, fV.e)(VV.name, "ahead"), {
-               priority: GV,
-               uG: kV.signal,
-               onProgress: FV,
-               onDownloaded: () => {
-                 dV.downloaded = !0
-               },
-               onRefetch: KV,
- ... (40 more removed lines; see GitHub link above)
+     function Qi() {
```

#### 13. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L196-L201` → after: `L245-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L245-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L245-L303) · [Before (L196-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L196-L201)

```diff
-         build: VV,
-         workers: GV,
-         memoryMaximumBytes: FV,
-         loaded: fV,
-         tX: lV,
-         recycled: !1
+         __proto__: null,
+         MxQB: {
+           __proto__: null,
+           gAmm: function(ii, ui) {
+             return Yi(Error(Ti(ii, ui)))
+           },
+           hW8i: function(ii) {
+             return null === ji(ii)
+           },
+           ODlS: function(ii) {
+             return "string" === typeof ji(ii)
+           },
+           JdVh: function(ii, ui) {
+             const Ui = ji(ui),
+               ei = "string" === typeof Ui ? Ui : void 0;
+             var Ri, Wi = void 0 === (Ri = ei) || null === Ri ? 0 : function(ii, ui, Ui) {
+ ... (43 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L206` → after: `L313-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L313-L315) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L206)

```diff
-       return MV.get(VV)
+       Vi === ni.length && ni.push(ni.length + 1);
+       const ui = Vi;
+       return Vi = ni[ui], ni[ui] = ii, ui
```

#### 15. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L209-L242` → after: `L318-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L318-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L318-L322) · [Before (L209-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L209-L242)

```diff
-     function AV(VV) {
-       let GV = performance.now();
-       const FV = XV.get(VV.name);
-       XV.delete(VV.name);
-       const kV = !0 === FV?.downloaded ? FV : void 0;
-       return void 0 !== FV && void 0 === kV && FV.cancel.abort(), (0, iV.k)(((FV, fV) => {
-         const KV = (kV, iV) => {
-             MV.set(VV.name, {
-               path: iV,
-               ms: performance.now() - GV
-             }), FV(kV)
-           },
-           yV = () => {
-             (0, iV.x)(cV(VV, "load", {}, (() => {
-               (0, lV.m)() && (GV = performance.now())
-             })), (VV => {
- ... (18 more removed lines; see GitHub link above)
+     function di(ii, ui) {
+       ii >>>= 0;
+       const Ui = ti(),
+         ei = [];
+       for (let Ri = ii; Ri < ii + 4 * ui; Ri += 4) ei.push(fi(Ui.getUint32(Ri, !0)));
```

#### 16. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L245-L267` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L325-L327) · [Before (L245-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L245-L267)

```diff
-     async function cV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         kV = arguments.length > 3 ? arguments[3] : void 0;
-       const iV = () => (kV?.(), (0, yV.d)(VV, (0, fV.e)(VV.name, GV), FV));
-       return await ("optional" === GV ? (0, lV.i)(iV) : (0, lV.e)(iV))
-     }
-   },
-   44042: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => iV,
-       f: () => kV
-     });
-     const kV = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new FV.U(FV(44051))
- ... (7 more removed lines; see GitHub link above)
+ 
+     function si(ii, ui) {
+       return ii >>>= 0, ki().subarray(ii / 1, ii / 1 + ui)
```

#### 17. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L281-L298` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L332) · [Before (L281-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L281-L298)

```diff
-       if (null === iV) {
-         const VV = (0, kV.k)((VV => {
-           VV()
-         }));
-         iV = {
-           core: VV,
-           optional: VV
-         }
-       }
-     }
- 
-     function fV(VV) {
-       return (0, kV.k)((GV => {
-         const FV = () => {
-           GV()
-         };
- ... (2 more removed lines; see GitHub link above)
+       return null !== Oi && Oi.buffer === xi.memory.buffer || (Oi = new DataView(xi.memory.buffer)), Oi
```

#### 18. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L302-L312` → after: `L336-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L336-L342) · [Before (L302-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L302-L312)

```diff
-       return (0, kV.k)(((FV, iV) => {
-         const lV = () => {
-           let VV;
-           try {
-             VV = GV()
-           } catch (lV) {
-             return void iV(lV)
-           }(0, kV.x)(VV, FV, iV)
-         };
-         (0, kV.x)(VV, lV, lV)
-       }))
+       return function(ii, ui) {
+         Ki += ui, Ki >= yi && (Ni = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), Ni.decode(), Ki = ui);
+         return Ni.decode(ki().subarray(ii, ii + ui))
+       }(ii >>> 0, ui)
```

#### 19. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L315-L318` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L348-L349) · [Before (L315-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L315-L318)

```diff
-     function yV(VV) {
-       if (null === iV) return VV();
-       const GV = KV(iV.core, VV);
-       return iV.core = fV(GV), GV
+     function ki() {
+       return null !== ri && 0 !== ri.byteLength || (ri = new Uint8Array(xi.memory.buffer)), ri
```

#### 20. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L322-L343` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L353) · [Before (L322-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L322-L343)

```diff
-       if (null === iV) return VV();
-       const GV = iV.optional,
-         FV = KV((0, kV.k)((VV => {
-           const FV = () => {
-               VV()
-             },
-             lV = () => {
-               (0, kV.x)((0, kV.k)((VV => {
-                 const GV = () => {
-                   const FV = iV?.core;
-                   if (void 0 === FV) return void VV();
-                   const lV = () => {
-                     iV?.core === FV ? VV() : GV()
-                   };
-                   (0, kV.x)(FV, lV, lV)
-                 };
- ... (6 more removed lines; see GitHub link above)
+       return ni[ii]
```

#### 21. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L346-L347` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L359-L361) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L346-L347)

```diff
-     function dV() {
-       return null !== iV
+     function Hi(ii, ui) {
+       const Ui = ui(4 * ii.length, 4) >>> 0;
+       return (null !== gi && 0 !== gi.byteLength || (gi = new Uint32Array(xi.memory.buffer)), gi).set(ii, Ui / 4), ai = ii.length, Ui
```

#### 22. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L372-L382` → after: `L365-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L365-L368) · [Before (L372-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L372-L382)

```diff
-       const FV = Object.prototype.hasOwnProperty.call(iV, VV) ? iV[VV]() : void 0;
-       if (void 0 !== FV) return {
-         sha256: FV,
-         onMismatch: () => {
-           (0, lV.k)(VV, GV)
-         },
-         onReloaded: () => {
-           (0, lV.k)(VV, "reload")
-         }
-       };
-       throw new kV.j(`${VV} has no release digest, so this build refuses it`)
+       const Ui = ui(4 * ii.length, 4) >>> 0,
+         ei = ti();
+       for (let Ri = 0; Ri < ii.length; Ri++) ei.setUint32(Ui + 4 * Ri, Yi(ii[Ri]), !0);
+       return ai = ii.length, Ui
```

#### 23. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L399-L403` → after: `L372-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L372-L375) · [Before (L399-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L399-L403)

```diff
-       const GV = VV.url();
-       fV.set(GV.href, {
-         url: GV,
-         replace: !0 === fV.get(GV.href)?.replace
-       })
+       const ui = ji(ii);
+       return function(ii) {
+         ii < 1028 || (ni[ii] = Vi, Vi = ii)
+       }(ii), ui
```

#### 24. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L406-L411` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L394-L395) · [Before (L406-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L406-L411)

```diff
-     function IV(VV) {
-       const GV = VV.url();
-       (0, lV.k)(GV), fV.set(GV.href, {
-         url: GV,
-         replace: !0
-       })
+     function Ai(ii, ui) {
+       return Fi = ii, xi = ii.exports, oi = ui, Oi = null, qi = null, gi = null, ri = null, xi.jh6C(), xi
```

#### 25. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L414-L418` → after: `L398-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L398-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L398-L441) · [Before (L414-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L414-L418)

```diff
-     function dV() {
-       let VV = 0;
-       for (const {
-           url: GV,
-           replace: FV
+     function Mi(ii) {
+       if (void 0 !== xi) return xi;
+       void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
+         module: ii
+       } = ii) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const ui = Qi();
+       ii instanceof WebAssembly.Module || (ii = new WebAssembly.Module(ii));
+       return Ai(new WebAssembly.Instance(ii, ui), ii)
+     }
+     async function bi(ii) {
+       if (void 0 !== xi) return xi;
+       void 0 !== ii && (Object.getPrototypeOf(ii) === Object.prototype ? ({
+         module_or_path: ii
+       } = ii) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const ui = Qi();
+       ("string" === typeof ii || "function" === typeof Request && ii instanceof Request || "function" === typeof URL && ii instanceof URL) && (ii = fetch(ii));
+ ... (28 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L420-L423` → after: `L443-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L443-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L443-L453) · [Before (L420-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L420-L423)

```diff
-         of fV.values())(0, lV.g)(GV, FV) && VV++;
-       return {
-         due: fV.size - VV,
-         filledBefore: VV
+       }(await ii, ui);
+       return Ai(Ui, ei)
+     }
+     var Ji = Ui(3395),
+       wi = Ui(10615);
+     class Bi extends Error {
+       stage;
+       constructor(ii, ui) {
+         super((0, Ji.A)(ii, ui), {
+           cause: ui
+         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = ii
```

#### 27. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L428-L451` → after: `L460-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L460-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L460-L475) · [Before (L428-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L428-L451)

```diff
-       return KV ??= async function() {
-         const VV = {
-           downloaded: 0,
-           failed: 0
-         };
-         for (const [FV, {
-             url: KV,
-             replace: yV
-           }] of [...fV])
-           if ((0, lV.g)(KV, yV)) fV.delete(FV);
-           else {
-             try {
-               await (0, iV.L)(KV, {
-                 priority: "low",
-                 cache: yV ? "reload" : "default",
-                 keep: !1
- ... (8 more removed lines; see GitHub link above)
+       return Li ? Promise.resolve(Li) : (Ci || (Ci = async function() {
+         let ii;
+         try {
+           ii = await (0, Ji.E)(new Ui.U(Ui(10624)), (0, wi.d)("bloxd_wasm_shader_pack", "optional"))
+         } catch (ui) {
+           throw new Bi((0, Ji.M)(ui), ui)
+         }
+         try {
+           await bi({
+             module_or_path: ii
+           })
+         } catch (ui) {
+           throw new Bi("instantiate", ui)
+         }
+         return Li = ei, Li
+       }(), Ci.then(void 0, (() => {
```

#### 28. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L453` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L477) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L453)

```diff
-       })), KV
+       }))), Ci)
```

#### 29. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L455-L466` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L479) · [Before (L455-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L455-L466)

```diff
-   },
-   44078: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => XV,
-       g: () => RV,
-       k: () => LV,
-       n: () => MV,
-       r: () => eV
-     });
-     const kV = "bloxd-wasmDownloaded",
-       iV = "bloxd-wasmFilled",
-       lV = 12;
+     var uu = Ui(10636);
```

#### 30. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L469` → after: `L482-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L482-L488) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L469)

```diff
-       return VV.pathname.slice(VV.pathname.lastIndexOf("/") + 1)
+       let [ui, Ui, ei, Ri] = ii;
+       const Wi = {
+         file: ui,
+         line: Ui,
+         message: ei
+       };
+       return Ri && (Wi.variants = Ri.map(uu.h)), Wi
```

#### 31. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L473-L487` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L492) · [Before (L473-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L473-L487)

```diff
-       try {
-         if ("undefined" === typeof localStorage) return null;
-         const GV = JSON.parse(localStorage.getItem(VV) ?? "[]");
-         return Array.isArray(GV) ? GV.filter((VV => "string" === typeof VV)) : []
-       } catch (GV) {
-         return console.warn(`Bloxd wasm: the record ${VV} could not be read: taking it as empty`, GV), null
-       }
-     }
- 
-     function yV(VV, GV, FV) {
-       try {
-         localStorage.setItem(VV, JSON.stringify(GV.slice(-lV)))
-       } catch (kV) {
-         console.warn(`Bloxd wasm: ${FV}`, kV)
-       }
+       return JSON.parse(ii).map(Uu)
```

#### 32. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L491-L496` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L496-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L496-L497) · [Before (L491-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L491-L496)

```diff
-       return VV.filter((VV => VV !== GV))
-     }
- 
-     function dV(VV, GV, FV) {
-       const kV = KV(VV);
-       null !== kV && yV(VV, [...IV(kV, GV), GV], FV)
+       if (!Number.isInteger(ii) || ii < 0 || ii > 4294967295) throw new Error(`${ui} ${ii} is not a whole number from 0 to 4294967295`);
+       return ii
```

#### 33. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L500-L502` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L501) · [Before (L500-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L500-L502)

```diff
-       return function(VV, GV) {
-         return KV(VV)?.includes(fV(GV)) ?? !1
-       }(kV, VV)
+       return [ii.named.map((ii => ii.name)), Uint32Array.from(ii.named, (ii => Ru(ii.id, "Texture ID")))]
```

#### 34. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L505-L506` → after: `L507-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L507-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L507-L513) · [Before (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L505-L506)

```diff
-     function MV(VV) {
-       dV(kV, fV(VV), `${fV(VV)} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`)
+     function Iu(ii, ui) {
+       if (Gu.has(ii)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return ui()
+       } catch (Ui) {
+         throw Ui instanceof WebAssembly.RuntimeError && Gu.add(ii), Ui
+       }
```

#### 35. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L510-L512` → after: `L517-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L517-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L517-L579) · [Before (L510-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L510-L512)

```diff
-       const GV = KV(kV),
-         FV = fV(VV);
-       !0 === GV?.includes(FV) && yV(kV, IV(GV, FV), `${FV} could not be dropped from the record of downloads: a later join asks the HTTP cache for it`)
+       let ui = lu.get(ii);
+       if (!ui) {
+         let Ui, ei;
+         ui = {
+           JF: (ui, Ui) => Iu(ii, (() => function(ii, ui, Ui) {
+             const ei = ii.JF(ui.map((ii => ii.path)), ui.map((ii => ii.source)), ...Wu(Ui), Ui.aliases.map((ii => ii.name)), Ui.aliases.map((ii => ii.texture)), Ui.aliases.map((ii => ii.kind)));
+             let Ri = !1;
+             try {
+               const ii = ei.validationModuleCodes,
+                 ui = Array.from(ei.validationModuleKeys, ((ui, Ui) => ({
+                   key: (0, uu.h)(ui),
+                   code: ii[Ui]
+                 }))),
+                 Ui = {
+                   errors: eu(ei.fui),
+                   offInStrict: eu(ei.Nui),
+ ... (47 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L515-L516` → after: `L587-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L587-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L587-L602) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L515-L516)

```diff
-     function jV(VV, GV) {
-       return GV ? `${fV(VV)}#replace` : fV(VV)
+     function Qu() {
+       return Xu ??= async function() {
+         if ("undefined" === typeof WebAssembly) return zu("unsupported", "This browser has no WebAssembly"), null;
+         const ii = (0, Du.b)().then((() => !0), (ii => (console.error("Could not load the shader pack textures, so shader packs can't run", ii), !1)));
+         try {
+           await (0, Pu.i)();
+           const ui = await async function() {
+             let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iu;
+             return vu(await ii())
+           }();
+           return await ii ? ui : null
+         } catch (ui) {
+           const ii = ui instanceof Error ? ui.message : String(ui);
+           return zu(Su.d[ui instanceof Bi ? ui.stage : "instantiate"], ii), null
+         }
+       }(), Xu
```

#### 37. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L520` → after: `L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L606) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L520)

```diff
-       return KV(iV)?.includes(jV(VV, GV)) ?? !1
+       (0, Su.i)(Zu, `Shader pack wasm ${ii}, so shader packs can't run: ${ui}`, ui, `shader_pack_${ii}`)
```

#### 38. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L524` → after: `L634-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L634-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L634-L644) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L524)

```diff
-       dV(iV, jV(VV, GV), `${fV(VV)} could not be recorded as downloaded for the HTTP cache: a later session may download it again`), MV(VV)
+       const Ui = Object.prototype.hasOwnProperty.call(Ri, ii) ? Ri[ii]() : void 0;
+       if (void 0 !== Ui) return {
+         sha256: Ui,
+         onMismatch: () => {
+           (0, Wi.l)(ii, ui)
+         },
+         onReloaded: () => {
+           (0, Wi.l)(ii, "reload")
+         }
+       };
+       throw new ei.g(`${ii} has no release digest, so this build refuses it`)
```

#### 39. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L527` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L647) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L527)

```diff
-   44064: (VV, GV, FV) => {
+   10636: (ii, ui, Ui) => {
```

#### 40. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L530` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L650) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L530)

```diff
-       c: () => vV,
+       e: () => ji,
```

#### 41. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L532` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L652) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L532)

```diff
-       g: () => UV
+       h: () => Ti
```

#### 42. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L534-L554` → after: `L654-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L654-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L654-L671) · [Before (L534-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L534-L554)

```diff
-     var kV = FV(3379),
-       iV = FV(3376),
-       lV = FV(3382),
-       fV = FV(44073),
-       KV = FV(44078),
-       yV = FV(7670);
-     const IV = Reflect.apply,
-       dV = "undefined" === typeof Worker ? void 0 : Worker,
-       XV = dV?.prototype.postMessage,
-       MV = dV?.prototype.terminate,
-       LV = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
-       jV = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
-       RV = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
-       eV = function() {
-         try {
-           return (0, yV.e)(dV, "Worker", !0) && (0, yV.e)(XV, "postMessage") && (0, yV.e)(MV, "terminate") && (0, yV.e)(RV, "buffer") && void 0 !== LV && void 0 !== jV
- ... (5 more removed lines; see GitHub link above)
+     var ei = Ui(6185);
+     const Ri = 8,
+       Wi = 3,
+       mi = 1,
+       li = 2,
+       Gi = 4,
+       Ii = 8,
+       vi = 16,
+       Si = 32,
+       Pi = 64,
+       Di = 128,
+       Zi = 256,
+       Xi = 512,
+       Qi = 1024,
+       zi = 2048,
+       Yi = 16384,
+ ... (2 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L556-L632` → after: `L673-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L673-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L673-L677) · [Before (L556-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L556-L632)

```diff
-     function YV() {
-       return eV && !gV
-     }
-     class wV {
-       worker = null;
-       failed = !1;
-       constructor() {
-         if (YV()) try {
-           this.worker = OV(), IV(LV, this.worker, ["error", () => {
-             this.failed = !0
-           }])
-         } catch {
-           this.stop()
-         }
-       }
-       take() {
- ... (61 more removed lines; see GitHub link above)
+     function Oi(ii) {
+       if (!ii) return 0;
+       const ui = si.indexOf(ii);
+       if (ui <= 0) throw new Error(`"${ii}" is not a shader pack hook function`);
+       return ui
```

#### 44. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L635-L796` → after: `L680-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L680-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L680-L684) · [Before (L635-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L635-L796)

```diff
-     function OV() {
-       if (globalThis.Worker !== dV) throw new Error("Worker is not the one the page loaded with");
-       return new Worker(new URL(FV.p + FV.u(93), FV.b), {
-         name: "wasmZstdDecoder",
-         type: "module"
-       })
-     }
-     const tV = Reflect.apply,
-       qV = ArrayBuffer,
-       AV = "undefined" === typeof Response ? void 0 : Response,
-       TV = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
-       cV = function() {
-         let VV;
-         void 0 !== TV && new TV({
-           __proto__: null,
-           start(GV) {
- ... (146 more removed lines; see GitHub link above)
+     function ti(ii) {
+       if (0 === ii) return null;
+       const ui = si[ii];
+       if (void 0 === ui) throw new Error(`${ii} is not a shader pack hook function id`);
+       return ui
```

#### 45. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L800-L802` → after: `L688-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L688-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L688-L692) · [Before (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L800-L802)

```diff
-       try {
-         (0, iV.W)(VV.cancel())
-       } catch {}
+       const ui = ei.e.length;
+       return {
+         strict: ii >= ui,
+         program: ei.e[ii % ui]
+       }
```

#### 46. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L808-L809` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L695-L696) · [Before (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L808-L809)

```diff
-     function UV() {
-       CV = !0
+     function qi(ii) {
+       return Number(ii.strict) * ei.e.length + ei.e.indexOf(ii.program)
```

#### 47. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L814-L891` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L700) · [Before (L814-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L814-L891)

```diff
-       return JV ??= function() {
-         const VV = new Map,
-           GV = "bloxd_wasm_webgpu:6383019,bloxd_wasm_webgl:6893413,bloxd_wasm_webgl1:5569024,bloxd_wasm_workers:513989,bloxd_wasm_models:481206,bloxd_wasm_client:4090058";
-         for (const FV of GV?.split(",") ?? []) {
-           const [GV = "", kV] = FV.split(":"), iV = Number(kV);
-           Number.isInteger(iV) && iV > 0 && VV.set(GV, iV)
-         }
-         return VV
-       }(), JV.get(VV)
-     }
-     async function uV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const yV = EV(VV.name);
-       if (void 0 === yV) return WV(await vV(VV, GV, FV), "cold-wasm");
-       const IV = pV && !CV ? new wV : null;
-       let dV;
- ... (62 more removed lines; see GitHub link above)
+       return "" === ii ? [] : ii.split(" ")
```

#### 48. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L895` → after: `L704-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L704-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L704-L707) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L895)

```diff
-       return !CV && pV && YV() ? `${VV.url().href}${mV}` : null
+       if (null === ii) return 0;
+       if (ii === ei.o) return Zi;
+       if (ii === ei.k) return Xi;
+       throw new Error(`"${ii}" is not what bloxdSky calls`)
```

#### 49. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L898-L902` → after: `L710-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L710-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/201.js#L710-L720) · [Before (L898-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/201.js#L898-L902)

```diff
-     function WV(VV, GV) {
-       return {
-         __proto__: null,
-         module: VV,
-         path: GV
+     function ki(ii) {
+       const ui = {
+         variantFlags: new Uint16Array(Ri),
+         hooks: new Uint8Array(Ri * Wi),
+         moduleCodes: Array(Ri).fill(""),
+         reads: Array(2 * Ri).fill("")
+       };
+       for (const Ui of ii) {
+         const ii = qi(Ui.key),
+           ei = (ii, ui) => null === Ui.hooks.surface || Ui.reads.fragment.includes(ii) ? 0 : ui;
+         ui.variantFlags[ii] = (Ui.sceneDepth ? mi : 0) | (Ui.movesVertices ? li : 0) | (Ui.sunShadow ? Gi : 0) | (Ui.airShadow ? Ii : 0) | (Ui.discards ? vi : 0) | ei("localPosition", Si) | ei("enchantSpeed", Pi) | ei("enchantTier", Di) | ri(Ui.sky) | (Ui.noise ? Qi : 0) | (Ui.st … [truncated]
```
