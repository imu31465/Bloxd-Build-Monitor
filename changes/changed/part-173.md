# Changed — Bundle Modifications Report (Part 173 / 175)

- **Updated at**: `2026-12-05T00:12 JST`
- **Part**: `173 / 175` (**273** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 172](part-172.md) · [Part 174 →](part-174.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (1424 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 776. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20585` → after: `L17427-L17432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17427-L17432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L17427-L17432) · [Before (L20585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20585)

```diff
-             b: () => AI
+             d: () => Xs,
+             e: () => Ys,
+             h: () => Es,
+             l: () => qs,
+             n: () => Gs,
+             o: () => rs
```

#### 777. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20587-L20593` → after: `L17434-L17903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17434-L17903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L17434-L17903) · [Before (L20587-L20593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20587-L20593)

```diff
-           var WI = sI(336),
-             QI = sI(117),
-             TI = sI(43),
-             eI = sI(921);
-           const gI = "mobile_action_buttons_v2_cohort",
-             MI = "ab_p_mobile_action_buttons_v1";
-           let OI = null;
+           var fs = xs(418),
+             Bs = xs(429);
+           const Gs = {
+               standing: [0, 0, 0],
+               sitting: [0, -.25, 0],
+               zombie: [0, 0, 0],
+               gliding: [0, -.25, 0],
+               driving: [0, -.25, 0],
+               sleeping: [0, -.58, 0],
+               riding: [0, -.25, 0]
+             },
+             Ys = {
+               droppedBlockSize: .3,
+               uV: .5,
+               gV: 1.8,
+               playerHitboxHeights: {
+ ... (454 more added lines; see GitHub link above)
```

#### 778. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20596-L20615` → after: `L17906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L17906) · [Before (L20596-L20615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20596-L20615)

```diff
-             const RI = function() {
-               const II = parseFloat(TI.j.getItem(MI));
-               return II >= 0 && II < 1 ? (0, WI.d)({
-                 on: 1,
-                 off: 1
-               }, II, "mobile_action_buttons_v1") : null
-             }();
-             return null !== RI ? "on" === RI ? "kept_on" : "kept_off" : II && null === TI.j.getItem("touchActionButtons") ? QI.featureFlags.tellsNewPlayers ? "new" : "excluded" : "kept_off"
-           }
- 
-           function AI() {
-             if (null === OI) {
-               const RI = TI.j.getItem(gI);
-               "new" === (II = RI) || "kept_on" === II || "kept_off" === II || "excluded" === II ? OI = RI : (OI = lI(eI.x), "new" !== OI || function() {
-                 const II = TI.j.setItem(gI, "new");
-                 return TI.j.removeItem(gI), II
- ... (4 more removed lines; see GitHub link above)
+             return ss < Xs.serverDisconnected.code
```

#### 779. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20617-L20619` → after: `L17908-L17913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17908-L17913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L17908-L17913) · [Before (L20617-L20619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20617-L20619)

```diff
- 
-           function cI(II) {
-             OI = lI(II), TI.j.setItem(gI, OI) || "new" !== OI || (OI = "excluded")
+           const qs = atob("I0lW"),
+             Ns = new Set;
+           for (const Ks in Xs) {
+             const ss = Xs[Ks].code;
+             if (Ns.has(ss)) throw new Error(`Duplicate leave code: ${ss}`);
+             Ns.add(ss)
```

#### 780. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20621-L20633` → after: `L17915-L17921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17915-L17921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L17915-L17921) · [Before (L20621-L20633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20621-L20633)

```diff
-         }, , , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             e: () => CI,
-             i: () => bI,
-             k: () => SI,
-             n: () => mI,
-             o: () => HI,
-             p: () => jI,
-             t: () => nI,
-             w: () => DI,
-             x: () => FI,
-             y: () => rI,
-             C: () => BI
+         }, , , , , (ss, ds, xs) => {
+           xs.r(ds), xs.d(ds, {
+             canonicaliseZonesWhenIdle: () => Os,
+             countryTimezones: () => qs,
+             isTimezoneCountryOneOf: () => ps,
+             shouldUseUkPrivacyPolicy: () => us,
+             ukCountryCodes: () => Ns
```

#### 781. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20635-L20688` → after: `L17923-L18017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R17923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L17923-L18017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L17923-L18017) · [Before (L20635-L20688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20635-L20688)

```diff
-           var WI = sI(866),
-             QI = sI(786),
-             TI = sI(164),
-             eI = sI(176),
-             gI = sI(43),
-             MI = sI(928);
-           const OI = "guestBackupUnreadGuest";
-           var lI = sI(117),
-             AI = sI(360),
-             cI = sI(854);
-           const zI = "recoveredGuestId",
-             JI = "recoveredGuestIdPT",
-             qI = {
-               partitioned: !0
-             };
- 
- ... (38 more removed lines; see GitHub link above)
+           var fs = xs(870),
+             Bs = xs.n(fs),
+             Gs = xs(872),
+             Ys = xs.n(Gs),
+             Xs = xs(878),
+             rs = xs.n(Xs),
+             Es = xs(883);
+           Bs().extend(Ys()), Bs().extend(rs());
+           const qs = {
+               AT: ["Europe/Vienna"],
+               BE: ["Europe/Brussels"],
+               BG: ["Europe/Sofia"],
+               HR: ["Europe/Zagreb"],
+               CY: ["Asia/Famagusta", "Asia/Nicosia"],
+               CZ: ["Europe/Prague"],
+               DK: ["Europe/Copenhagen"],
+ ... (79 more added lines; see GitHub link above)
```

#### 782. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20691-L20705` → after: `L18020-L18026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18020-L18026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18020-L18026) · [Before (L20691-L20705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20691-L20705)

```diff
-             var RI, sI;
-             return null !== (RI = null === (sI = (0, WI.b)(II)) || void 0 === sI ? void 0 : sI.x) && void 0 !== RI ? RI : null
-           }
- 
-           function HI() {
-             var II;
-             const RI = bI();
-             if (null !== RI) return RI;
-             const sI = null !== (II = (0, cI.g)()) && void 0 !== II ? II : xI();
-             return (0, cI.l)(sI), sI
-           }
- 
-           function pI(II, RI, sI) {
-             let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-             gI.e.setItem(II, sI.token, WI), null !== sI.recoveredGuestId ? gI.e.setItem(RI, sI.recoveredGuestId, WI) : null !== XI(RI) && gI.e.removeItem(RI, WI)
+             try {
+               return new Intl.DateTimeFormat("en", {
+                 timeZone: ss
+               }).resolvedOptions().timeZone
+             } catch {
+               return null
+             }
```

#### 783. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20708-L20709` → after: `L18031-L18033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18031-L18033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18031-L18033) · [Before (L20708-L20709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20708-L20709)

```diff
-           function vI(II) {
-             gI.j.setItem(cI.d, II.token), null !== II.recoveredGuestId ? gI.j.setItem(zI, II.recoveredGuestId) : gI.j.removeItem(zI)
+           function Vs(ss, ds) {
+             let xs = Ls.get(ds);
+             return void 0 === xs && (xs = Ks(ds), null === xs && console.error(`LocationDetection: "${ds}" (listed for ${ss}) is not a timezone this browser recognises`), Ls.set(ds, xs)), xs
```

#### 784. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20713-L20722` → after: `L18037-L18038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18037-L18038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18037-L18038) · [Before (L20713-L20722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20713-L20722)

```diff
-             const sI = kI(),
-               WI = {
-                 token: II,
-                 recoveredGuestId: RI ? SI(II) : II === (null === sI || void 0 === sI ? void 0 : sI.token) ? sI.recoveredGuestId : null
-               };
-             pI(cI.e, zI, WI), (0, AI.f)() ? XI(cI.e) === II ? function() {
-               null !== XI(cI.f) && gI.e.removeItem(cI.f, qI);
-               null !== XI(JI) && gI.e.removeItem(JI, qI);
-               null !== wI() && (gI.j.removeItem(cI.d), gI.j.removeItem(zI))
-             }() : (pI(cI.f, JI, WI, qI), vI(WI)) : (0, lI.isMobileApp)() && vI(WI)
+             var xs;
+             return (null !== (xs = ws[ss]) && void 0 !== xs ? xs : []).some((xs => Vs(ss, xs) === ds))
```

#### 785. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20726` → after: `L18042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18042) · [Before (L20726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20726)

```diff
-             (0, cI.l)(null), KI(II, RI.fromRecovery), CI.keep(dI(II))
+             return ss.some((ss => Fs(ss, ds)))
```

#### 786. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20730-L20735` → after: `L18046-L18059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18046-L18059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18046-L18059) · [Before (L20730-L20735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20730-L20735)

```diff
-             var RI;
-             return {
-               token: II,
-               fromRecovery: null !== jI(II),
-               accountId: null !== (RI = SI(II)) && void 0 !== RI ? RI : void 0
-             }
+             const ds = [...new Set([...ss, ...Object.keys(ws)])].flatMap((ss => {
+               var ds;
+               return (null !== (ds = ws[ss]) && void 0 !== ds ? ds : []).map((ds => ({
+                 code: ss,
+                 zone: ds
+               })))
+             }));
+             let xs = 0;
+             const fs = ss => {
+               const Bs = Math.min(xs + 8, ds.length);
+               for (; xs < Bs && ss.timeRemaining() > 0;) Vs(ds[xs].code, ds[xs].zone), xs++;
+               xs < ds.length && (0, Es.d)(fs)
+             };
+             (0, Es.d)(fs)
```

#### 787. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20739-L20741` → after: `L18063-L18066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18063-L18066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18063-L18066) · [Before (L20739-L20741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20739-L20741)

```diff
-             var RI, sI;
-             const WI = null !== (RI = null === (sI = kI()) || void 0 === sI ? void 0 : sI.recoveredGuestId) && void 0 !== RI ? RI : null;
-             return null !== WI && SI(II) === WI ? WI : null
+             const ds = Ks(Bs().tz.guess());
+             if (null === ds || !is(ss, ds)) return !1;
+             const xs = Object.keys(ws).find((ss => Fs(ss, ds)));
+             return void 0 !== xs && ss.includes(xs)
```

#### 788. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20743-L20745` → after: `L18068-L18070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18068-L18070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18068-L18070) · [Before (L20743-L20745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20743-L20745)

```diff
- 
-           function nI() {
-             return (0, cI.l)(null), gI.e.removeItem(cI.e), gI.e.removeItem(zI), gI.e.removeItem(cI.f, qI), gI.e.removeItem(JI, qI), gI.j.removeItem(cI.d), gI.j.removeItem(zI), CI.keep(null)
+           const us = () => {
+             const ss = Ks(Bs().tz.guess());
+             return null !== ss && is(Ns, ss)
```

#### 789. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20747-L20774` → after: `L18072-L18097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18072-L18097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18072-L18097) · [Before (L20747-L20774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20747-L20774)

```diff
-           const ZI = "undefined" !== typeof window,
-             LI = ZI ? (0, TI.c)() : null,
-             CI = new class {
-               constructor(II, RI, sI, WI, QI) {
-                 this.loadBridge = II, this.page = RI, this.appHello = sI, this.repliesWithHello = WI, this.read = !1, this.conflicting = null, this.GO = void 0, this.wanted = void 0, this.lastStore = Promise.resolve(), this.listeners = new Set, this.markReplied = () => {}, this.r … [truncated]
-                   this.markReplied = II
-                 })), this.replyWait = null, this.switchedOff = !1, void 0 !== QI && this.take(QI)
-               }
-               state() {
-                 return null !== this.conflicting ? "conflict" : this.read ? "known" : this.mayHoldUnseenGuest() ? "unread" : "none"
-               }
-               keepsGuestLogin() {
-                 return !this.switchedOff && this.listsGuestBackup()
-               }
-               policyApplied(II) {
-                 this.switchedOff = II, this.changed()
- ... (12 more removed lines; see GitHub link above)
+         }, , , , , , , , , function(ss) {
+           ss.exports = function() {
+             var ss = 1e3,
+               ds = 6e4,
+               xs = 36e5,
+               fs = "millisecond",
+               Bs = "second",
+               Gs = "minute",
+               Ys = "hour",
+               Xs = "day",
+               rs = "week",
+               Es = "month",
+               qs = "quarter",
+               Ns = "year",
+               Ks = "date",
+               ws = "Invalid Date",
+ ... (10 more added lines; see GitHub link above)
```

#### 790. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20776-L20791` → after: `L18099-L18301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18099-L18301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18099-L18301) · [Before (L20776-L20791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20776-L20791)

```diff
-               }
-               helloAnswered(II) {
-                 let {
-                   state: RI,
-                   guestToken: sI,
-                   ...WI
-                 } = II;
-                 this.appHello = WI, this.markReplied(!this.read && void 0 !== sI && this.take(sI)), this.changed(), this.sync()
-               }
-               waitForReply() {
-                 return this.replyWait ??= new Promise((II => {
-                   let RI = null,
-                     sI = !1;
-                   const WI = WI => {
-                       var TI;
-                       sI || (sI = !0, clearTimeout(QI), null === (TI = RI) || void 0 === TI || TI.stop(), II(WI))
+               },
+               is = function(ss, ds, xs) {
+                 var fs = String(ss);
+                 return !fs || fs.length >= ds ? ss : "" + Array(ds + 1 - fs.length).join(xs) + ss
+               },
+               Os = {
+                 s: is,
+                 z: function(ss) {
+                   var ds = -ss.utcOffset(),
+                     xs = Math.abs(ds),
+                     fs = Math.floor(xs / 60),
+                     Bs = xs % 60;
+                   return (ds <= 0 ? "+" : "-") + is(fs, 2, "0") + ":" + is(Bs, 2, "0")
+                 },
+                 m: function ss(ds, xs) {
+                   if (ds.date() < xs.date()) return -ss(xs, ds);
+ ... (187 more added lines; see GitHub link above)
```

#### 791. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20793-L20826` → after: `L18303-L18438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18303-L18438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18303-L18438) · [Before (L20793-L20826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20793-L20826)

```diff
-                     QI = setTimeout((() => {
-                       WI(!1)
-                     }), 3e4);
-                   setTimeout((() => {
-                     sI || (RI = new MI.e(3500, (() => {
-                       WI(!1)
-                     })))
-                   }), 0), this.replied.then(WI)
-                 })), this.replyWait
-               }
-               async untilKnown() {
-                 await this.waitForReply(), void 0 === this.GO && this.sync(), await this.lastStore
-               }
-               startedGuest(II) {
-                 this.read || gI.j.setItem(OI, II)
-               }
- ... (18 more removed lines; see GitHub link above)
+                     Ks = function(ss) {
+                       return bs.s(Gs % 12 || 12, ss, "0")
+                     },
+                     Ls = qs || function(ss, ds, xs) {
+                       var fs = ss < 12 ? "AM" : "PM";
+                       return xs ? fs.toLowerCase() : fs
+                     };
+                   return fs.replace(Vs, (function(ss, fs) {
+                     return fs || function(ss) {
+                       switch (ss) {
+                         case "YY":
+                           return String(ds.$y).slice(-2);
+                         case "YYYY":
+                           return bs.s(ds.$y, 4, "0");
+                         case "M":
+                           return Xs + 1;
+ ... (120 more added lines; see GitHub link above)
```

#### 792. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20828-L20829` → after: `L18440-L18527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18440-L18527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18440-L18527) · [Before (L20828-L20829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20828-L20829)

```diff
-               sync() {
-                 return this.lastStore = this.lastStore.then((() => this.store())), this.lastStore
+             })), Ss.extend = function(ss, ds) {
+               return ss.$i || (ss(ds, Ws, Ss), ss.$i = !0), Ss
+             }, Ss.locale = Rs, Ss.isDayjs = es, Ss.unix = function(ss) {
+               return Ss(1e3 * ss)
+             }, Ss.en = us[ps], Ss.Ls = us, Ss.p = {}, Ss
+           }()
+         }, , function(ss) {
+           ss.exports = function() {
+             var ss = "minute",
+               ds = /[+-]\d\d(?::?\d\d)?/g,
+               xs = /([+-]|\d\d)/g;
+             return function(fs, Bs, Gs) {
+               var Ys = Bs.prototype;
+               Gs.utc = function(ss) {
+                 return new Bs({
+                   date: ss,
+ ... (72 more added lines; see GitHub link above)
```

#### 793. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20831-L20842` → after: `L18529-L18571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18529-L18571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18529-L18571) · [Before (L20831-L20842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20831-L20842)

```diff
-               async store() {
-                 const II = this.wanted;
-                 if (!(void 0 === II || "known" !== this.state() || this.switchedOff && null !== II)) {
-                   try {
-                     const RI = await this.loadBridge();
-                     if (await RI.ready, !this.listsGuestBackup() || this.holds(II)) return;
-                     await RI.request("guestBackup.store", null !== II && void 0 !== II ? II : {
-                       token: null,
-                       fromRecovery: !1
-                     }), this.GO = II, null !== II && II.accountId === gI.j.getItem(OI) && gI.j.removeItem(OI)
-                   } catch (RI) {
-                     this.GO = void 0, console.error("The app's guest token backup may keep an outdated token, as storing the current one failed:", RI)
+             }
+           }()
+         }, , , , , , function(ss) {
+           ss.exports = function() {
+             var ss = {
+                 year: 0,
+                 month: 1,
+                 day: 2,
+                 hour: 3,
+                 minute: 4,
+                 second: 5
+               },
+               ds = {};
+             return function(xs, fs, Bs) {
+               var Gs, Ys = function(ss, xs, fs) {
+                   void 0 === fs && (fs = {});
+ ... (27 more added lines; see GitHub link above)
```

#### 794. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20844-L20870` → after: `L18573-L18633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18573-L18633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18573-L18633) · [Before (L20844-L20870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20844-L20870)

```diff
-                   this.changed()
-                 }
-               }
-               holds(II) {
-                 const RI = this.GO;
-                 return void 0 === RI || null === II || null === RI ? RI === II : RI.token === II.token && RI.fromRecovery === II.fromRecovery && RI.accountId === II.accountId
-               }
-               take(II) {
-                 this.read = !0, this.GO = II;
-                 const RI = null === II ? null : this.page.idOf(II.token);
-                 null !== II && null === RI && console.warn("The app's guest token backup holds a token that doesn't decode, so the page starts a new guest");
-                 const sI = null === II || null === RI ? null : {
-                     ...II,
-                     accountId: RI
-                   },
-                   WI = this.page.stored();
- ... (11 more removed lines; see GitHub link above)
+                   var Ks = Gs[3],
+                     ws = 24 === Ks ? 0 : Ks,
+                     Ls = Gs[0] + "-" + Gs[1] + "-" + Gs[2] + " " + ws + ":" + Gs[4] + ":" + Gs[5] + ":000",
+                     Vs = +ds;
+                   return (Bs.utc(Ls).valueOf() - (Vs -= Vs % 1e3)) / 6e4
+                 },
+                 rs = fs.prototype;
+               rs.tz = function(ss, ds) {
+                 void 0 === ss && (ss = Gs);
+                 var xs, fs = this.utcOffset(),
+                   Ys = this.toDate(),
+                   Xs = Ys.toLocaleString("en-US", {
+                     timeZone: ss
+                   }),
+                   rs = Math.round((Ys - new Date(Xs)) / 1e3 / 60),
+                   Es = 15 * -Math.round(Ys.getTimezoneOffset() / 15) - rs;
+ ... (45 more added lines; see GitHub link above)
```

#### 795. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20872-L20905` → after: `L18635-L18637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18635-L18637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18635-L18637) · [Before (L20872-L20905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20872-L20905)

```diff
-             }((async () => (await Promise.resolve().then((() => sI(2134)))).appBridge), {
-               stored: () => {
-                 const II = bI();
-                 return null === II ? null : dI(II)
-               },
-               restore: II => {
-                 let {
-                   token: RI,
-                   fromRecovery: sI
-                 } = II;
-                 KI(RI, sI)
-               },
-               idOf: SI
-             }, LI, ZI && null === LI && (0, TI.d)(), ZI ? (0, TI.e)() : void 0),
-             FI = null === bI(),
-             iI = FI && "unread" === CI.state() ? CI.waitForReply() : Promise.resolve(!1),
- ... (18 more removed lines; see GitHub link above)
+             }
+           }()
+         }, , , , , (ss, ds, xs) => {
```

#### 796. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20907-L20910` → after: `L18639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18639) · [Before (L20907-L20910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20907-L20910)

```diff
-             e: () => TI,
-             i: () => QI,
-             l: () => WI,
-             o: () => eI
+             d: () => Bs
```

#### 797. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20912-L20937` → after: `L18641-L18665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18641-L18665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18641-L18665) · [Before (L20912-L20937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20912-L20937)

```diff
- 
-           function WI() {
-             return "undefined" !== typeof document && document.hidden
-           }
-           class QI extends Error {}
-           class TI {
-             constructor(II, RI) {
-               let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : WI;
-               this.ms = II, this.onExpired = RI, this.hidden = sI, this.left = 0, this.last = 0, this.visible = !0, this.timer = null, this.restart()
-             }
-             restart() {
-               this.stop(), this.left = this.ms, this.last = performance.now(), this.visible = !this.hidden(), this.timer = setInterval((() => {
-                 this.nA()
-               }), 250)
-             }
-             elapsedMs() {
- ... (10 more removed lines; see GitHub link above)
+           const fs = {
+               timeRemaining: () => 1 / 0
+             },
+             Bs = function(ss) {
+               var ds;
+               let {
+                 timeoutMs: xs
+               } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+               const Bs = globalThis,
+                 Gs = null !== (ds = Bs.nativeRequestIdleCallback) && void 0 !== ds ? ds : Bs.requestIdleCallback,
+                 Ys = Bs.cancelIdleCallback;
+               if ("function" === typeof Gs && "function" === typeof Ys) {
+                 const ds = void 0 === xs ? Gs.call(globalThis, ss) : Gs.call(globalThis, ss, {
+                   timeout: xs
+                 });
+                 return () => {
+ ... (9 more added lines; see GitHub link above)
```

#### 798. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20939-L20956` → after: `L18667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18667) · [Before (L20939-L20956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20939-L20956)

```diff
-           }
- 
-           function eI(II, RI, sI) {
-             let eI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
-               gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : WI;
-             return new Promise(((WI, MI) => {
-               let OI = !1;
-               const lI = new TI(RI, (() => {
-                 OI = !0, MI(new QI(sI))
-               }), gI);
-               II.then((II => {
-                 lI.stop(), OI ? eI(II) : (OI = !0, WI(II))
-               }), (II => {
-                 lI.stop(), OI || (OI = !0, MI(II))
-               }))
-             }))
- ... (2 more removed lines; see GitHub link above)
+         }, , (ss, ds, xs) => {
```

#### 799. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20965-L20971` → after: `L18670-L18671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18670-L18671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18670-L18671) · [Before (L20965-L20971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20965-L20971)

```diff
-             g: () => MI,
-             h: () => gI,
-             k: () => TI,
-             n: () => QI,
-             r: () => SI,
-             v: () => nI,
-             z: () => jI
+             e: () => Ks,
+             h: () => Es
```

#### 800. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20973-L20978` → after: `L18673-L18677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18673-L18677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18673-L18677) · [Before (L20973-L20978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20973-L20978)

```diff
-           var WI = sI(944);
-           const QI = 1.2,
-             TI = Math.PI - .1,
-             eI = 120,
-             gI = 50,
-             MI = 160;
+           var fs = xs(892),
+             Bs = xs(898),
+             Gs = xs(117),
+             Ys = xs(904),
+             Xs = xs(801);
```

#### 801. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L20982-L21031` → after: `L18681-L18686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18681-L18686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18681-L18686) · [Before (L20982-L21031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L20982-L21031)

```diff
-             return "undefined" !== typeof window && "function" === typeof window.addEventListener && "undefined" !== typeof document && !!document.documentElement
-           }
- 
-           function AI(II, RI) {
-             return II > 0 && RI >= II
-           }
- 
-           function cI() {
-             return lI() && (0, WI.e)(AI)
-           }
-           const zI = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
- 
-           function JI(II) {
-             return "undefined" !== typeof HTMLElement && II instanceof HTMLElement && (!(!II.isContentEditable && "TEXTAREA" !== II.tagName) || "INPUT" === II.tagName && !zI.has(II.type))
-           }
-           const qI = 600;
- ... (34 more removed lines; see GitHub link above)
+             var ss, ds, xs, Bs;
+             if ((0, Ys.h)()) return !1;
+             if (null !== rs) return rs;
+             if ("intel" !== (0, Gs.getGpuVendor)()) return !0;
+             const Es = null !== (ss = null !== (ds = null === (xs = (0, Xs.o)()) || void 0 === xs ? void 0 : xs.renderer) && void 0 !== ds ? ds : null === (Bs = (0, Xs.z)()) || void 0 === Bs ? void 0 : Bs.renderer) && void 0 !== ss ? ss : "";
+             return ws((0, fs.j)(Es).family)
```

#### 802. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21035-L21067` → after: `L18690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18690) · [Before (L21035-L21067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21035-L21067)

```diff
-             return xI(), wI.add(II), () => {
-               wI.delete(II)
-             }
-           }
-           const pI = 1 / 64,
-             vI = 1,
-             KI = .2,
-             rI = 64;
- 
-           function dI(II, RI, sI, WI, QI) {
-             const TI = RI + WI,
-               eI = TI + vI;
-             if (!Number.isFinite(II) || !Number.isFinite(sI) || !Number.isFinite(RI) || !Number.isFinite(eI)) return 1 / 0;
-             const gI = Math.floor(II),
-               MI = Math.floor(sI),
-               OI = Math.floor(II - KI),
- ... (17 more removed lines; see GitHub link above)
+             return !(0, Ys.h)() && Ns(ss)
```

#### 803. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21071-L21073` → after: `L18694-L18697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18694-L18697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18694-L18697) · [Before (L21071-L21073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21071-L21073)

```diff
-             const RI = II.getRenderWidth(),
-               sI = II.getRenderHeight();
-             return RI > 0 && sI > 0 ? RI / sI : 1
+             if (null === ss || "" === ss.vendor) return null;
+             if ("intel" !== (0, Gs.normaliseGpuVendor)(ss.vendor)) return !0;
+             const ds = (0, Bs.e)(ss.vendor, ss.architecture);
+             return "other_intel" === ds ? null : ws(ds)
```

#### 804. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21077` → after: `L18701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18701) · [Before (L21077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21077)

```diff
-             return Math.min(QI * II / 100, TI)
+             rs = Ns(ss)
```

#### 805. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21081-L21082` → after: `L18705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18705) · [Before (L21081-L21082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21081-L21082)

```diff
-             const RI = ZI(SI(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xI()));
-             return II.touchscreenSensitivity * Math.tan(RI / 2) / Math.tan(ZI(eI) / 2)
+             return "intel_arc" === ss || "intel_xe_lpg_plus" === ss
```

#### 806. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21084` → after: `L18707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18707) · [Before (L21084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21084)

```diff
-         }, , , , , , , , (II, RI, sI) => {
+         }, , , , , , , (ss, ds, xs) => {
```

#### 807. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21086` → after: `L18709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18709) · [Before (L21086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21086)

```diff
-             d: () => EI,
+             c: () => Os,
```

#### 808. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21090-L21091` → after: `L18712-L18714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18712-L18714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18712-L18714) · [Before (L21090-L21091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21090-L21091)

```diff
-             m: () => xI,
-             o: () => bI
+             j: () => Ns,
+             n: () => qs,
+             p: () => Vs
```

#### 809. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21093-L21123` → after: `L18716-L18717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18716-L18717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18716-L18717) · [Before (L21093-L21123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21093-L21123)

```diff
-           var WI = sI(73),
-             QI = sI(95),
-             TI = sI(950);
-           const eI = 100,
-             gI = new Set;
-           let MI = null,
-             OI = !1,
-             lI = 0,
-             AI = !1,
-             cI = !1,
-             zI = null;
- 
-           function JI(II, RI) {
-             return RI > II
-           }
- 
- ... (15 more removed lines; see GitHub link above)
+           var fs = xs(117),
+             Bs = xs(801);
```

#### 810. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21125-L21126` → after: `L18719-L18733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18719-L18733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18719-L18733) · [Before (L21125-L21126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21125-L21126)

```diff
-           function EI(II) {
-             AI = II, II && null !== MI && (clearTimeout(MI), MI = null, cI = !0), !II && cI && (cI = !1, XI())
+           function Gs(ss, ds, xs) {
+             switch (ss) {
+               case "windows":
+                 return "intel" === ds ? `windows_intel_${xs()}` : "nvidia" === ds || "amd" === ds ? `windows_${ds}` : "other";
+               case "macos":
+                 return "apple" === ds ? "mac_apple" : "mac_other";
+               case "chrome_os":
+                 return "intel" === ds ? "chromeos_intel" : "chromeos_other";
+               case "android":
+                 return "qualcomm" === ds || "arm" === ds ? `android_${ds}` : "android_other";
+               case "ios":
+                 return "ios";
+               default:
+                 return "other"
+             }
```

#### 811. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21130` → after: `L18788-L18789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18788-L18789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18788-L18789) · [Before (L21130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21130)

```diff
-             return II(document.documentElement.clientWidth, document.documentElement.clientHeight)
+             var ds, xs;
+             return null === (ds = /\(0x(?:0000)?([0-9a-f]{4})\)/i.exec(ss)) || void 0 === ds || null === (xs = ds[1]) || void 0 === xs ? void 0 : xs.toLowerCase()
```

#### 812. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21134-L21137` → after: `L18794-L18805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18794-L18805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18794-L18805) · [Before (L21134-L21137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21134-L21137)

```diff
-             window.addEventListener("resize", II), window.addEventListener("orientationchange", II);
-             const RI = "function" === typeof window.matchMedia ? (0, TI.g)("(orientation: portrait)", II) : null;
-             return () => {
-               window.removeEventListener("resize", II), window.removeEventListener("orientationchange", II), null === RI || void 0 === RI || RI()
+             const ds = ss.toLowerCase(),
+               xs = qs(ds),
+               fs = void 0 === xs ? void 0 : Ks(xs);
+             if (void 0 !== fs) return fs;
+             for (const [Bs, Gs, Ys] of Es)
+               if (Bs.test(ds)) return {
+                 family: Gs,
+                 tier: Ys
+               };
+             return {
+               family: "other_intel",
+               tier: "unknown"
```

#### 813. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21142-L21148` → after: `L18810-L18813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18810-L18813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18810-L18813) · [Before (L21142-L21148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21142-L21148)

```diff
-             const [RI, sI] = (0, WI.useState)((() => kI(II))), QI = (0, WI.useRef)(II);
-             QI.current = II;
-             const TI = (0, WI.useRef)(RI);
-             return TI.current = RI, (0, WI.useEffect)((() => {
-               const II = () => {
-                 const II = kI(QI.current);
-                 II !== TI.current && (TI.current = II, sI(II))
+             for (const [ds, xs, fs] of Ys)
+               if (ds.includes(ss)) return {
+                 family: xs,
+                 tier: fs
```

#### 814. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21150-L21152` → after: `L18815-L18818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18815-L18818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18815-L18818) · [Before (L21150-L21152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21150-L21152)

```diff
-               return 0 === gI.size && (OI = kI(JI), lI = 0, zI = bI(wI)), gI.add(II), II(), () => {
-                 var RI;
-                 (gI.delete(II), 0 === gI.size) && (null === (RI = zI) || void 0 === RI || RI(), zI = null)
+             for (const [ds, xs, fs] of Xs)
+               if (ds.includes(ss.slice(0, 2))) return {
+                 family: xs,
+                 tier: fs
```

#### 815. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21227-L21249` → after: `L18825-L18830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18825-L18830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18825-L18830) · [Before (L21227-L21249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21227-L21249)

```diff
-             return null !== (II = TI.j.getItem("cameraFOVPortrait")) && void 0 !== II ? II : cI()
-           }
- 
-           function XI(II, RI, sI, WI) {
-             const QI = II.cameraFOV !== RI.cameraFOV;
-             (QI || II.cameraFOVPortrait !== RI.cameraFOVPortrait) && TI.j.setItem(MI, WI);
-             const eI = !AI() && QI;
-             eI && !sI && TI.j.setItem(gI, !0), (II.cameraFOVPortrait !== RI.cameraFOVPortrait || eI) && (II.cameraFOVPortrait === cI() ? TI.j.removeItem("cameraFOVPortrait") : TI.j.setItem("cameraFOVPortrait", II.cameraFOVPortrait))
-           }
-         }, , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             d: () => TI,
-             e: () => eI
-           });
-           var WI = sI(43);
-           const QI = "purchaseProtectionPending";
- ... (7 more removed lines; see GitHub link above)
+             return ws ??= function() {
+               const ss = (0, fs.getOperatingSystem)();
+               if ("windows" !== ss) return Fs(ss, (0, fs.getGpuVendor)());
+               const ds = (0, Bs.z)();
+               return null === ds ? null : is(ds)
+             }(), null !== (ss = ws) && void 0 !== ss ? ss : "other"
```

#### 816. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21262-L21263` → after: `L18834-L18842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18834-L18842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18834-L18842) · [Before (L21262-L21263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21262-L21263)

```diff
-             for (const RI of Array.from(II.querySelectorAll(WI))) RI.remove();
-             for (const RI of Array.from(II.querySelectorAll(QI))) RI.closest(TI) || RI.remove()
+             if (null !== ws) return ws;
+             const ds = (0, fs.getOperatingSystem)(),
+               xs = (0, Bs.v)();
+             if ("windows" === ds) {
+               const ss = null === xs ? (0, Bs.x)() : xs;
+               return ss ? is(ss) : null
+             }
+             const Gs = ss || (null === xs || void 0 === xs ? void 0 : xs.vendor);
+             return Gs ? Fs(ds, (0, fs.normaliseGpuVendor)(Gs)) : null
```

#### 817. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21266-L21267` → after: `L18845-L18846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18845-L18846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18845-L18846) · [Before (L21266-L21267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21266-L21267)

```diff
-           function OI(II) {
-             return Array.from(II.addedNodes).some((II => II instanceof Element && (II.matches(eI) || null !== II.querySelector(eI))))
+           function Fs(ss, ds) {
+             return Gs(ss, ds, (() => "unknown"))
```

#### 818. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21271-L21278` → after: `L18850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18850) · [Before (L21271-L21278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21271-L21278)

```diff
-             MI(II);
-             const RI = new MutationObserver((RI => {
-               RI.some(OI) && MI(II)
-             }));
-             return RI.observe(II, {
-               childList: !0,
-               subtree: !0
-             }), () => RI.disconnect()
+             return Gs("windows", (0, fs.normaliseGpuVendor)(ss.vendor), (() => Ns(ss.renderer).tier))
```

#### 819. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21281-L21296` → after: `L18853-L18855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18853-L18855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18853-L18855) · [Before (L21281-L21296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21281-L21296)

```diff
-           function AI() {
-             const II = document.getElementById(gI);
-             if (II) return lI(II);
-             let RI = null;
-             const sI = new MutationObserver((() => {
-               const II = document.getElementById(gI);
-               II && (sI.disconnect(), RI = lI(II))
-             }));
-             return sI.observe(document.documentElement, {
-               childList: !0
-             }), document.body && sI.observe(document.body, {
-               childList: !0
-             }), () => {
-               var II;
-               sI.disconnect(), null === (II = RI) || void 0 === II || II()
-             }
+           function Os(ss, ds) {
+             const xs = ss * ds / 1e6;
+             return xs < 1 ? "under_1" : xs < 2 ? "1_to_2" : xs < 4 ? "2_to_4" : "4_plus"
```

#### 820. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21298` → after: `L18857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18857) · [Before (L21298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21298)

```diff
-         }, , , , (II, RI, sI) => {
+         }, , , , , , (ss, ds, xs) => {
```

#### 821. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21300-L21301` → after: `L18859-L18861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18859-L18861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18859-L18861) · [Before (L21300-L21301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21300-L21301)

```diff
-             c: () => kI,
-             f: () => iI,
+             d: () => Ws,
+             e: () => ps,
+             g: () => Os,
```

#### 822. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21303-L21304` → after: `L18863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18863) · [Before (L21303-L21304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21303-L21304)

```diff
-             k: () => mI,
-             l: () => FI,
+             n: () => us,
```

#### 823. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21306-L21308` → after: `L18865-L18866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18865-L18866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18865-L18866) · [Before (L21306-L21308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21306-L21308)

```diff
-             p: () => ZI,
-             t: () => LI,
-             x: () => DI
+             r: () => cs,
+             t: () => es
```

#### 824. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21310-L21332` → after: `L18868-L18873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18868-L18873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18868-L18873) · [Before (L21310-L21332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21310-L21332)

```diff
-           var WI = sI(1359),
-             QI = sI(1012),
-             TI = sI(1289),
-             eI = sI(1294),
-             gI = sI(1302),
-             MI = sI(1306),
-             OI = sI(1315),
-             lI = sI(1323),
-             AI = sI(1352),
-             cI = sI(157),
-             zI = sI(259),
-             JI = sI(744),
-             qI = sI(406),
-             XI = sI(1326),
-             wI = sI(970),
-             EI = sI(991);
- ... (7 more removed lines; see GitHub link above)
+           var fs = xs(842),
+             Bs = xs(117),
+             Gs = xs(801),
+             Ys = xs(838),
+             Xs = xs(31),
+             rs = xs(892);
```

#### 825. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21334-L21336` → after: `L18875-L18878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18875-L18878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18875-L18878) · [Before (L21334-L21336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21334-L21336)

```diff
-               ["murderMystery"],
-               ["pvpCiv"],
-               ["luckyTowers"]
+               [/mali-t\d/, "mali_midgard"],
+               [/\bg(31|51|52|71|72|76)\b/, "mali_bifrost"],
+               [/\bg(57|68|77|78|310|510|610|615|710|715)\b/, "mali_valhall"],
+               [/\bg(620|625|720|725|925)\b/, "mali_5th_gen"]
```

#### 826. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21339-L21341` → after: `L18889-L18891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18889-L18891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18889-L18891) · [Before (L21339-L21341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21339-L21341)

```diff
-               ["hideseek", "clutch", "arcadeMode", "coreDefenders", "simonSays", "bridgeBattle", "eatToGrow"],
-               ["doodle", "fishing", "bingo", "rocketParkour", "dressUp", "ranked", "lastStand"],
-               ["backrooms", "parkour", "rocketSpleef", "naturalDisaster", "extraction", "paintball"]
+               [9728, "nvidia_lovelace_plus"],
+               [7680, "nvidia_turing_ampere"],
+               [0, "nvidia_pre_turing"]
```

#### 827. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21343-L21356` → after: `L18893-L18972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18893-L18972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18893-L18972) · [Before (L21343-L21356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21343-L21356)

```diff
-             pI = 8,
-             vI = "customGames",
-             KI = new Set([...SI.flat(), ...HI.flat()]);
-           let rI = null,
-             dI = !1;
-           const jI = function() {
-             let II = "bloxd.io";
-             (0, zI.n)() || (0, cI.isDiscordClient)() && ((0, zI.g)() ? (console.log("Discord: in discord preprod, loading preprod"), II = "preprod") : (console.log("Discord: in discord prod, loading bloxd.io"), II = "bloxd.io"));
-             const RI = {
-               crazyGamesNinetyNineNightsBundle: TI.e,
-               coolmathgames: eI.d,
-               preprod: gI.d,
-               staging: MI.b,
-               "bloxd.io": OI.d
+             Ks = [
+               [/quadro (rtx|t\d{3,4})/, "nvidia_turing_ampere"],
+               [/rtx \d{3,4}e? ada|rtx pro|rtx [45]0\d0/, "nvidia_lovelace_plus"],
+               [/gtx 16\d0|rtx [23]0\d0|rtx a\d{3,4}|titan rtx|\bt(400|500|550|600|1000|1200)\b|mx(4[5-9]|5\d)0/, "nvidia_turing_ampere"],
+               [/gtx (10\d0|titan|[6-9]\d\d)|titan (xp?|v|black|z)\b|gt \d{3,4}|mx(1[0-5]|2[0-5]|3[0-5])0|quadro [pkm]\d|\b[6-9]\d[05]mx?\b/, "nvidia_pre_turing"]
+             ],
+             ws = [
+               [/rx [79]\d{3}|radeon(\(tm\))? (7[4-9]|8[4-9])0m/, "amd_rdna_3_plus"],
+               [/rx [56]\d{3}|radeon(\(tm\))? (6[1-8]0)m/, "amd_rdna_1_2"],
+               [/rx (4[6-9]0|5[5-9]0|vega)|\bvega\b|r[579] \d{3}|hd [78]\d{3}|radeon(\(tm\))? pro wx/, "amd_gcn"]
+             ],
+             Ls = [
+               [/\bintel\b/, "intel"],
+               [/nvidia|geforce|quadro|\brtx\b/, "nvidia"],
+               [/radeon|\bamd\b/, "amd"]
+             ],
+ ... (64 more added lines; see GitHub link above)
```

#### 828. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21413-L21414` → after: `L18975-L18980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18975-L18980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18975-L18980) · [Before (L21413-L21414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21413-L21414)

```diff
-           function nI() {
-             return dI ? pI : qI.bc
+           function is(ss, ds) {
+             var xs;
+             return null === (xs = ss.find((ss => {
+               let [xs] = ss;
+               return xs.test(ds)
+             }))) || void 0 === xs ? void 0 : xs[1]
```

#### 829. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21417-L21418` → after: `L18983-L19017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R18983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L18983-L19017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L18983-L19017) · [Before (L21417-L21418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21417-L21418)

```diff
-           function ZI() {
-             return dI ? 2 : 1
+           function Os(ss, ds) {
+             var xs, fs;
+             if ((0, Ys.g)(ds)) return "unknown";
+             if ((0, Ys.i)(ds)) return "other";
+             const Gs = ds.toLowerCase().trim();
+             var Xs;
+             if (/\b(mali|immortalis)\b/.test(Gs)) return null !== (Xs = is(Es, Gs)) && void 0 !== Xs ? Xs : "other_arm";
+             const Fs = /\badreno\D*(\d)\d\d/.exec(Gs);
+             var Os;
+             if (Fs) return null !== (Os = qs[Fs[1]]) && void 0 !== Os ? Os : "other_qualcomm";
+             if (/powervr|\bimg\b/.test(Gs)) return /rogue|\bg[emt]\d{4}/.test(Gs) ? "powervr_rogue" : /[bd]-series|\b[bd]x[met]\b/.test(Gs) ? "powervr_b_d" : "other_powervr";
+             if (/xclipse/.test(Gs)) return "samsung_xclipse";
+             if (/\bapple\b/.test(Gs)) return "apple";
+             const ps = null !== (xs = is(Ls, Gs)) && void 0 !== xs ? xs : (0, Bs.normaliseGpuVendor)(ss),
+               us = rs.e.test(Gs) ? void 0 : function(ss, ds) {
+                 switch (ss) {
+ ... (19 more added lines; see GitHub link above)
```

#### 830. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21421-L21422` → after: `L19020-L19024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19020-L19024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19020-L19024) · [Before (L21421-L21422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21421-L21422)

```diff
-           function LI() {
-             return rI
+           function ps(ss, ds) {
+             var xs, fs, Gs;
+             const Ys = (0, Bs.normaliseGpuVendor)(ss),
+               Xs = ds.toLowerCase().replace(/[^a-z0-9]/g, "");
+             return null !== (xs = null !== (fs = null === (Gs = Fs[Ys]) || void 0 === Gs ? void 0 : Gs[Xs]) && void 0 !== fs ? fs : Vs[Ys]) && void 0 !== xs ? xs : "other"
```

#### 831. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21431-L21432` → after: `L19027-L19029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19027-L19029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19027-L19029) · [Before (L21431-L21432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21431-L21432)

```diff
-           function FI() {
-             return jI
+           function us(ss, ds) {
+             const xs = Fs[(0, Bs.normaliseGpuVendor)(ss)];
+             return void 0 !== xs && Object.values(xs).includes(ds)
```

#### 832. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21435-L21438` → after: `L19033-L19035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19033-L19035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19033-L19035) · [Before (L21435-L21438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21435-L21438)

```diff
-           function iI() {
-             var II;
-             const RI = null !== (II = FI().availableGameNamesWithVariation.categoryGroup) && void 0 !== II ? II : [];
-             return (0, lI.i)(RI)
+           function es(ss, ds) {
+             const xs = Os(ss, ds);
+             Xs.i.getItem(gs) !== xs && Xs.i.setItem(gs, xs)
```

#### 833. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21442-L21445` → after: `L19039-L19041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19039-L19041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19039-L19041) · [Before (L21442-L21445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21442-L21445)

```diff
-             const II = iI();
-             return dI ? function(II) {
-               return II.filter((II => !KI.has(II)))
-             }(II) : II
+             var ss;
+             const ds = Xs.i.getItem(gs);
+             return null !== (ss = fs.p.find((ss => ss === ds && "_unloaded" !== ss))) && void 0 !== ss ? ss : null
```

#### 834. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21449-L21461` → after: `L19045-L19046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19045-L19046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19045-L19046) · [Before (L21449-L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21449-L21461)

```diff
-             const II = (0, AI.b)(FI());
-             return WI.f.filter((RI => II.includes(RI)))
-           }
- 
-           function DI(II, RI) {
-             const sI = II.trim().toLowerCase();
-             if (!sI) return [];
-             const WI = new Set((0, qI.tc)(sI));
-             return [...new Set((0, AI.b)(FI()))].filter((II => {
-               if ((0, XI.k)(II)) return !1;
-               const TI = QI.b[II];
-               return !(0, JI.L)(TI) && (RI(TI.title).toLowerCase().includes(sI) || RI(TI.description).toLowerCase().includes(sI) || WI.has(TI.type))
-             }))
+             const ss = (0, Gs.o)();
+             return null === ss ? Rs() : Os(ss.vendor, ss.renderer)
```

#### 835. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21463-L21489` → after: `L19048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19048) · [Before (L21463-L21489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21463-L21489)

```diff
-         }, , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             d: () => zI,
-             f: () => wI,
-             g: () => AI,
-             i: () => XI
-           });
-           var WI = sI(975),
-             QI = sI(329),
-             TI = sI(157),
-             eI = sI(43);
-           const gI = "cg_first_screen_v1_games",
-             MI = {
-               hero_bedwars: {
-                 game: "bedwars",
-                 taglineKey: "homePage:cgHeroBedwarsTagline"
- ... (11 more removed lines; see GitHub link above)
+           let bs = null;
```

#### 836. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21492` → after: `L19051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19051) · [Before (L21492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21492)

```diff
-             return null !== cI && cI in MI ? cI : null
+             return bs ??= Hs(), bs
```

#### 837. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21496-L21497` → after: `L19055-L19056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19055-L19056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19055-L19056) · [Before (L21496-L21497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21496-L21497)

```diff
-             const II = eI.j.getItem(gI);
-             return "number" === typeof II && Number.isFinite(II) ? II : 0
+             var ss;
+             return null !== (ss = bs) && void 0 !== ss ? ss : Hs()
```

#### 838. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21501` → after: `L19060-L19068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19060-L19068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19060-L19068) · [Before (L21501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21501)

```diff
-             null !== JI() && eI.j.setItem(gI, qI() + 1)
+             const ss = (0, Gs.o)();
+             if (null !== ss) return Os(ss.vendor, ss.renderer);
+             const ds = (0, Gs.m)();
+             if (null === ds) return null;
+             if ("" === ds.architecture || (0, Gs.i)()) {
+               const ss = Rs();
+               if (null !== ss && us(ds.vendor, ss)) return ss
+             }
+             return ps(ds.vendor, ds.architecture)
```

#### 839. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21504-L21506` → after: `L19071-L19091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19071-L19091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19071-L19091) · [Before (L21504-L21506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21504-L21506)

```diff
-           function wI() {
-             const II = JI();
-             return null === II || (0, TI.is99NightsCrazyGamesBundle)() || qI() >= OI ? null : MI[II]
+           function vs(ss, ds) {
+             if (ss) {
+               const ds = ss.trim(),
+                 xs = rs.e.test(ds),
+                 fs = function(ss) {
+                   var ds, xs, fs;
+                   const Bs = /^angle \((.*)\)$/i.exec(ss);
+                   if (!Bs) return ss;
+                   const Gs = Bs[1].split(", "),
+                     Ys = null !== (ds = Gs[1]) && void 0 !== ds ? ds : Gs[0];
+                   return null !== (xs = null === (fs = /^vulkan [\d.]+ \((.*)\)$/i.exec(Ys)) || void 0 === fs ? void 0 : fs[1]) && void 0 !== xs ? xs : Ys.replace(/^angle metal renderer:\s*/i, "")
+                 }(ds.replace(rs.e, "")).replace(/\s+(direct3d\d*|d3d\d+|opengl|vulkan|metal)\b.*$/i, ""),
+                 Bs = (0, rs.n)(fs),
+                 Gs = `${void 0===Bs?"":`:${Bs}`}${xs?":similar":""}`;
+               return `${fs.replace(/\(0x[0-9a-f]+\)/gi,"").replace(/\((r|tm)\)|[\xae\u2122]/gi,"").toLowerCase().replace(/[^a-z0-9.-]+/g,"_").replace(/^_+|_+$/g,"").slice(0,64-Gs.length)}${Gs}`
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 840. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21508` → after: `L19093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19093) · [Before (L21508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21508)

```diff
-         }, , , , , (II, RI, sI) => {
+         }, , , , , , (ss, ds, xs) => {
```

#### 841. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21511` → after: `L19096-L19098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19096-L19098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19096-L19098) · [Before (L21511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21511)

```diff
-             f: () => zI
+             h: () => ps,
+             l: () => ws,
+             m: () => us
```

#### 842. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21513-L21543` → after: `L19100-L19115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19100-L19115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19100-L19115) · [Before (L21513-L21543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21513-L21543)

```diff
-           var WI = sI(982),
-             QI = sI(329),
-             TI = sI(157),
-             eI = sI(133),
-             gI = sI(985),
-             MI = sI(43);
-           const OI = {
-               cg_first_screen_v1: "cg_first_screen_v1_cohort",
-               classic_home_v1: "classic_home_v1_cohort"
-             },
-             lI = "cg_new_player_split";
-           let AI = null;
- 
-           function cI(II, RI) {
-             if ("undefined" === typeof window || !(0, QI.j)(II)) return {
-               inCohort: !1,
- ... (15 more removed lines; see GitHub link above)
+           var fs = xs(943),
+             Bs = xs(961),
+             Gs = xs(910),
+             Ys = xs(117),
+             Xs = xs(925),
+             rs = xs(952);
+           const Es = "iosMemCut",
+             qs = new Set(Object.values(fs.e).flatMap((ss => ss.filter((ss => {
+               let [ds] = ss;
+               return fs.g.includes(ds)
+             })).flatMap((ss => {
+               let [, ds] = ss;
+               return ds
+             }))))),
+             Ns = new rs.e(Bs.i, "iosLowMemMsaaFlagOnAt"),
+             Ks = "undefined" !== typeof window;
```

#### 843. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21545-L21556` → after: `L19117-L19126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19117-L19126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19117-L19126) · [Before (L21545-L21556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21545-L21556)

```diff
-           function zI(II) {
-             var RI;
-             if ("crazygames" !== TI.siteUsed || "true" !== eI.currentUrl.getSearchParam("isFirstSession") || !gI.i || (0, WI.g)()) return !1;
-             if ((0, TI.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === II && "in" !== MI.j.getItem(OI.classic_home_v1);
-             const sI = null !== (RI = AI) && void 0 !== RI ? RI : MI.j.getItem(lI);
-             if ("string" === typeof(cI = sI) && cI in OI) return sI === II;
-             var cI;
-             const zI = "classic_home_v1" === II ? "cg_first_screen_v1" : "classic_home_v1";
-             return ! function(II) {
-               const RI = MI.j.getItem(OI[II]);
-               return "in" === RI || "out" === RI
-             }(zI) && (!(0, QI.j)(zI) || (AI = Math.random() < .5 ? II : zI, MI.j.setItem(lI, AI), AI === II))
+           function ws() {
+             if ("ios" !== (0, Ys.getOperatingSystem)()) return !1;
+             const {
+               screenWidth: ss,
+               screenHeight: ds,
+               devicePixelRatio: xs
+             } = (0, Xs.f)();
+             return function(ss, ds, xs) {
+               return qs.has((0, fs.j)(ss, ds, xs))
+             }(ss, ds, xs)
```

#### 844. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21558-L21568` → after: `L19128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19128) · [Before (L21558-L21568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21558-L21568)

```diff
-         }, , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             d: () => cI,
-             f: () => AI,
-             g: () => gI,
-             i: () => lI
-           });
-           var WI = sI(35),
-             QI = sI(157),
-             TI = sI(133),
-             eI = sI(985);
+           let Ls, Vs;
```

#### 845. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21571` → after: `L19131-L19132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19131-L19132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19131-L19132) · [Before (L21571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21571)

```diff
-             return (0, eI.o)() || TI.currentUrl.hasSearchParam("g") || (0, QI.is99NightsCrazyGamesBundle)()
+             return Ks ? (void 0 === Ls && (ss = new URLSearchParams(window.location.search).get(Es), Ls = "msaa" === ss || "none" !== ss && null), Ls) : null;
+             var ss
```

#### 846. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21577` → after: `L19136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19136) · [Before (L21577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21577)

```diff
-             for (const II of [...OI]) II()
+             return null !== Fs()
```

#### 847. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21580-L21582` → after: `L19139-L19140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19139-L19140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19139-L19140) · [Before (L21580-L21582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21580-L21582)

```diff
-           function AI(II) {
-             let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI.o;
-             return MI.includes(II) || "inGame" !== II && RI()
+           function Os() {
+             return void 0 === Vs && (Vs = ws() && "msaa_off" === Gs.d.ios_lowmem_msaa_v1), Vs
```

#### 848. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21585-L21598` → after: `L19143-L19145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19143-L19145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19143-L19145) · [Before (L21585-L21598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21585-L21598)

```diff
-           function cI(II, RI) {
-             let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eI.o;
-             if (!AI(II, sI)) return void RI();
-             let QI = MI.includes(II);
-             const TI = () => {
-                 WI.m.unsubscribe(lI), OI.delete(gI), RI()
-               },
-               gI = () => {
-                 QI || sI() || TI()
-               },
-               lI = WI.m.subscribe("appManagerUpdated|gameState", (II => {
-                 MI.includes(II) ? QI = !0 : "inGame" !== II && !QI && sI() || TI()
-               }));
-             OI.add(gI)
+           function ps() {
+             var ss;
+             return !!Ks && (null !== (ss = Fs()) && void 0 !== ss ? ss : Os() && Ns.on())
```

#### 849. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21600` → after: `L19147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19147) · [Before (L21600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21600)

```diff
-         }, , , (II, RI, sI) => {
+ 
```

#### 850. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21602-L21603` → after: `L19149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19149) · [Before (L21602-L21603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21602-L21603)

```diff
-             const RI = II.toLowerCase();
-             return "/play" === RI || RI.startsWith("/play/")
+             null === Fs() && Os() && Ns.read(ss)
```

#### 851. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21606-L21607` → after: `L19153-L19154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19153-L19154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19153-L19154) · [Before (L21606-L21607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21606-L21607)

```diff
-             b: () => QI,
-             c: () => WI,
+             d: () => Xs,
+             f: () => ws,
```

#### 852. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21610-L21612` → after: `L19157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19157) · [Before (L21610-L21612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21610-L21612)

```diff
-             k: () => MI,
-             o: () => gI,
-             q: () => eI
+             l: () => Ns
```

#### 853. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21614` → after: `L19159-L19161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19159-L19161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19159-L19161) · [Before (L21614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21614)

```diff
-           const QI = "/updating";
+           var fs = xs(912),
+             Bs = xs(31),
+             Gs = xs(919);
```

#### 854. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21617` → after: `L19164-L19176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19164-L19176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19164-L19176) · [Before (L21617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21617)

```diff
-             return II.toLowerCase() === QI
+             return function(ss, ds) {
+               const xs = Gs.ab[ss].bucketWeights;
+               return (0, fs.b)(xs, ds, ss)
+             }(ss, function(ss) {
+               const ds = `ab_p_${ss}`;
+               let xs = NaN;
+               try {
+                 xs = parseFloat(Bs.i.getItem(ds))
+               } catch (fs) {
+                 console.error(`Failed to parse user percentile for "${ss}", defaulting to a random percentile:`, fs)
+               }
+               return (isNaN(xs) || xs < 0 || xs >= 1) && (xs = Math.random()), Bs.i.setItem(ds, xs), xs
+             }(ss))
```

#### 855. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21620-L21621` → after: `L19184-L19189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19184-L19189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19184-L19189) · [Before (L21620-L21621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21620-L21621)

```diff
-           function eI() {
-             return TI(window.location.pathname)
+           function rs(ss) {
+             const ds = Gs.ab[ss].bucketWeights;
+             return Object.entries(ds).some((ss => {
+               let [ds, xs] = ss;
+               return "control" !== ds && xs > 0
+             }))
```

#### 856. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21624-L21625` → after: `L19193-L19194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19193-L19194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19193-L19194) · [Before (L21624-L21625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21624-L21625)

```diff
-           function gI() {
-             return WI(window.location.pathname)
+           function qs(ss) {
+             return `ab_exposed_${ss}`
```

#### 857. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21661-L21662` → after: `L19197-L19198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19197-L19198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19197-L19198) · [Before (L21661-L21662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21661-L21662)

```diff
-           function lI() {
-             return TI.featureFlags.tellsNewPlayers && eI.i && !(0, QI.g)() && !WI.b
+           function Ns(ss) {
+             Es.add(ss), Bs.i.setItem(qs(ss), !0)
```

#### 858. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21665-L21667` → after: `L19201-L19202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19201-L19202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19201-L19202) · [Before (L21665-L21667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21665-L21667)

```diff
-           function AI() {
-             const II = gI.j.getItem(OI);
-             return "in" === II || "out" === II
+           function Ks(ss) {
+             return Es.has(ss) || !0 === Bs.i.getItem(qs(ss))
```

#### 859. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21683-L21685` → after: `L19206-L19216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19206-L19216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19206-L19216) · [Before (L21683-L21685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21683-L21685)

```diff
-             var II;
-             const RI = null !== (II = window.bloxdRecoveryLink) && void 0 !== II ? II : null;
-             return delete window.bloxdRecoveryLink, RI
+             const ss = Xs.ez_towering_v2;
+             return "off" === ss ? null : "v2" === ss ? "jump" : "grow"
+           }
+         }, , (ss, ds, xs) => {
+           function fs(ss, ds, xs) {
+             let fs = 0;
+             for (const Gs in ss) fs += ss[Gs];
+             let Bs = 0;
+             for (const Gs in ss)
+               if (Bs += ss[Gs], ss[Gs] > 0 && ds <= Bs / fs) return Gs;
+             throw new Error(`Failed to determine A/B testing bucket: test key=${xs} user percentile=${ds} bucket weights=${JSON.stringify(ss)}`)
```

#### 860. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21690-L21692` → after: `L19239-L19247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19239-L19247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19239-L19247) · [Before (L21690-L21692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21690-L21692)

```diff
-             c: () => TR,
-             g: () => gR,
-             j: () => eR
+             db: () => fs,
+             f: () => Os,
+             j: () => gs,
+             m: () => us,
+             o: () => es,
+             q: () => Ls,
+             t: () => Ks,
+             v: () => Fs,
+             w: () => Ns
```

#### 861. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21694-L21787` → after: `L19249-L19268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19249-L19268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19249-L19268) · [Before (L21694-L21787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21694-L21787)

```diff
-           var WI = sI(252),
-             QI = sI(1019),
-             TI = sI(1028);
-           var eI = sI(1032),
-             gI = sI(1038),
-             MI = sI(1045),
-             OI = sI(1052),
-             lI = sI(1055),
-             AI = sI(1062),
-             cI = sI(1068);
-           const zI = {
-             type: "Survival",
-             title: "game:buildAFactory2",
-             description: "game:buildAFactory2Description",
-             smallPicture: "bloxd_factory2_thumbnail_small",
-             largePicture: "bloxd_factory2_thumbnail_large",
- ... (78 more removed lines; see GitHub link above)
+           const Bs = "firefox_exempt",
+             Gs = "unexposed",
+             Ys = "saved_fov",
+             Xs = "not_new_device",
+             rs = ["iphone", "iphone_6gb"],
+             Es = ["ipad", "ipad_m"],
+             qs = ["ipad", "ipad_m"],
+             Ns = "not_ios_lowmem",
+             Ks = "not_iphone_lowmem",
+             ws = "not_ios_mid_frames",
+             Ls = "not_ios_bloxd_web",
+             Vs = "not_ios_model_workers",
+             Fs = "not_ios_safari",
+             is = "not_ios_26_app",
+             Os = "not_android_chromium",
+             ps = "not_weak_phone",
+ ... (4 more added lines; see GitHub link above)
```

#### 862. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21789-L21812` → after: `L19270-L19285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19270-L19285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19270-L19285) · [Before (L21789-L21812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21789-L21812)

```diff
-               parkour: QI.b,
-               fishing: TI.b,
-               flagCapture: {
-                 type: "Duels",
-                 title: "Capture The Flag",
-                 description: "Get the flag and return it to your base. First to 3 wins!",
-                 smallPicture: "ctf_image-compressed",
-                 largePicture: "ctf_image-compressed",
-                 thumbnailUseLongRatio: !1,
-                 badges: [{
-                   type: "limitedTimeGame"
-                 }],
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: []
-               },
-               horrorHotel: {
- ... (8 more removed lines; see GitHub link above)
+               bedwars_tutorial_v1: {
+                 name: "Bedwars new-player tutorial",
+                 summary: "Whether brand-new Bedwars players are guided through their first game.",
+                 arms: {
+                   off: {
+                     label: "No tutorial (current)",
+                     description: "New players start with no guidance."
+                   },
+                   on: {
+                     label: "Tutorial",
+                     description: "New players are guided to collect coal, then buy wool in the shop."
+                   }
+                 },
+                 bucketWeights: {
+                   off: 50,
+                   on: 50
```

#### 863. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21814-L21954` → after: `L19287-L19288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19287-L19288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19287-L19288) · [Before (L21814-L21954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21814-L21954)

```diff
-                 thumbnailUseLongRatio: !1,
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: []
-               },
-               testGym: MI.c,
-               dressUp: UI.d,
-               eatToGrow: hI.e,
-               backrooms: IR.e,
-               heroesvbrainrots: NI.e,
-               coreDefenders: aI.c,
-               containmentBreach: oI.b,
-               containmentBreach_contained: {
-                 ...oI.b,
-                 variationTitle: "Contained"
-               },
-               containmentBreach_breached: {
- ... (125 more removed lines; see GitHub link above)
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["game_name_with_variation"]
```

#### 864. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21956-L21958` → after: `L19290-L19308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19290-L19308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19290-L19308) · [Before (L21956-L21958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21956-L21958)

```diff
-               doodle_duo: {
-                 ...xI.b,
-                 variationTitle: "Duos"
+               pirates_tutorial_v1: {
+                 name: "Pirates new-player tutorial",
+                 summary: "Whether first-time Pirates players are guided to a cannon.",
+                 arms: {
+                   off: {
+                     label: "No tutorial (current)",
+                     description: "First-time players start with no guidance."
+                   },
+                   on: {
+                     label: "Tutorial",
+                     description: "An arrow leads first-time players to the nearest cannon until they fire it."
+                   }
+                 },
+                 bucketWeights: {
+                   off: 50,
+                   on: 50
+ ... (3 more added lines; see GitHub link above)
```

#### 865. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21960-L21963` → after: `L19310-L19328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19310-L19328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19310-L19328) · [Before (L21960-L21963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21960-L21963)

```diff
-               greenville: SI.c,
-               greenville_profIsland: {
-                 ...SI.c,
-                 variationTitle: "Isle of Grove"
+               tsunami_tutorial_v1: {
+                 name: "Tsunami new-player tutorial",
+                 summary: "Whether brand-new Tsunami players are guided through their first brainrot.",
+                 arms: {
+                   off: {
+                     label: "No tutorial (current)",
+                     description: "New players start with no guidance."
+                   },
+                   on: {
+                     label: "Tutorial",
+                     description: "Arrows and text guide new players to grab a brainrot, place it at their base and collect gold."
+                   }
+                 },
+                 bucketWeights: {
+                   off: 50,
+                   on: 50
+ ... (3 more added lines; see GitHub link above)
```

#### 866. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21965-L21968` → after: `L19330-L19348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19330-L19348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19330-L19348) · [Before (L21965-L21968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21965-L21968)

```diff
-               greenville_spleefMM: {
-                 ...SI.c,
-                 smallPicture: "spleef_selector",
-                 variationTitle: "Spleef"
+               containment_breach_thumbnail_v1: {
+                 name: "Containment Breach thumbnail",
+                 summary: "Ended 07-22: which picture Containment Breach's game card showed; the red-eyes picture is now everyone's.",
+                 arms: {
+                   redEyes: {
+                     label: "Red eyes",
+                     description: "The thumbnail picture with red eyes."
+                   },
+                   noRedEyes: {
+                     label: "Original picture",
+                     description: "The thumbnail picture it had before, without red eyes."
+                   }
+                 },
+                 bucketWeights: {
+                   redEyes: 50,
+                   noRedEyes: 50
+ ... (3 more added lines; see GitHub link above)
```

#### 867. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21970-L21979` → after: `L19350-L19374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19350-L19374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19350-L19374) · [Before (L21970-L21979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21970-L21979)

```diff
-               bedwars: {
-                 ...HI.b,
-                 description: "game:bedwars4v4v4v4Description",
-                 defaultListedVariation: "bedwars_4v4v4v4",
-                 badges: [{
-                   type: "popular"
-                 }, {
-                   type: "newMap",
-                   dateAdded: new Date("2026-09-18T12:00:00Z")
-                 }]
+               ez_towering_v2: {
+                 name: "Easy towering",
+                 summary: "What help players get when towering up by jumping and placing a block under themselves.",
+                 arms: {
+                   v2: {
+                     label: "Jump and place",
+                     description: "The game jumps the player and places the block under them as their feet clear it."
+                   },
+                   v1: {
+                     label: "Grow under feet",
+                     description: "The block grows in the player's feet and lifts them, as in the first towering test."
+                   },
+                   off: {
+                     label: "No help (current)",
+                     description: "No towering help, and no setting for it."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 868. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21981-L21989` → after: `L19376-L19399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19376-L19399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19376-L19399) · [Before (L21981-L21989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21981-L21989)

```diff
-               bedwars_solo: {
-                 ...HI.b,
-                 description: "game:bedwarsSolosDescription",
-                 badges: [{
-                   type: "newMap",
-                   dateAdded: new Date("2025-08-21T10:00:00Z")
-                 }],
-                 variationTitle: "game:bedwarsSolos",
-                 variationThumbnailPicture: "bedwars_mode_solo_small"
+               skyblock_toll_v1: {
+                 name: "Skyblock hub portal toll",
+                 summary: "Ended 10-30: what brand-new Skyblock players paid to use each gated hub portal; free won and is now everyone's.",
+                 arms: {
+                   toll_5000: {
+                     label: "5,000 coins (old price)",
+                     description: "Each gated hub portal costs 5,000 coins, the old price."
+                   },
+                   toll_250: {
+                     label: "250 coins",
+                     description: "Each gated hub portal costs 250 coins."
+                   },
+                   toll_free: {
+                     label: "Free",
+                     description: "Gated hub portals are free, and the Market visit before them is skipped."
+                   }
+ ... (8 more added lines; see GitHub link above)
```

#### 869. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L21991-L21999` → after: `L19401-L19419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19401-L19419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19401-L19419) · [Before (L21991-L21999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L21991-L21999)

```diff
-               bedwars_4v4v4v4: {
-                 ...HI.b,
-                 description: "game:bedwars4v4v4v4Description",
-                 badges: [{
-                   type: "newMap",
-                   dateAdded: new Date("2026-02-09T09:00:00Z")
-                 }],
-                 variationTitle: "game:bedwars4v4v4v4",
-                 variationThumbnailPicture: "bedwars_mode_squads_small"
+               webgl_holdback_v1: {
+                 name: "Some devices kept on WebGL",
+                 summary: "Keeps a share of devices on WebGL by default, to compare frame rates with WebGPU.",
+                 arms: {
+                   lite_default: {
+                     label: "WebGPU (current)",
+                     description: "WebGPU is on by default, the usual setting."
+                   },
+                   webgl_default: {
+                     label: "WebGL",
+                     description: "WebGPU is off by default, so the game draws with WebGL; players can still turn it on."
+                   }
+                 },
+                 bucketWeights: {
+                   lite_default: 95,
+                   webgl_default: 5
+ ... (3 more added lines; see GitHub link above)
```

#### 870. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22001-L22009` → after: `L19421-L19444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19421-L19444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19421-L19444) · [Before (L22001-L22009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22001-L22009)

```diff
-               bedwars_duo: {
-                 ...HI.b,
-                 description: "game:bedwarsDuosDescription",
-                 badges: [{
-                   type: "newMap",
-                   dateAdded: new Date("2025-08-21T10:00:00Z")
-                 }],
-                 variationTitle: "game:bedwarsDuos",
-                 variationThumbnailPicture: "bedwars_mode_duo_small"
+               intel_gen9_lite_v1: {
+                 name: "WebGPU on older Intel Windows PCs",
+                 summary: "On Windows PCs with Intel HD or UHD 500-600 series graphics (about 2015 to 2020), which renderer each client defaults to.",
+                 arms: {
+                   lite_default: {
+                     label: "WebGPU on both clients",
+                     description: "The old JS client and the new wasm client both default to WebGPU."
+                   },
+                   wasm_webgpu_default: {
+                     label: "WebGPU on new client (current)",
+                     description: "The new wasm client defaults to WebGPU; the JS client defaults to WebGL."
+                   },
+                   webgl_default: {
+                     label: "WebGL",
+                     description: "Both clients default to WebGL, kept to compare with WebGPU."
+                   }
+ ... (8 more added lines; see GitHub link above)
```

#### 871. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22011-L22019` → after: `L19446-L19464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19446-L19464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19446-L19464) · [Before (L22011-L22019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22011-L22019)

```diff
-               bedwars_trio: {
-                 ...HI.b,
-                 description: "game:bedwarsTriosDescription",
-                 badges: [{
-                   type: "newMap",
-                   dateAdded: new Date("2026-02-09T09:00:00Z")
-                 }],
-                 variationTitle: "game:bedwarsTrios",
-                 variationThumbnailPicture: "bedwars_mode_trios_small"
+               gpu_class_webgl_v1: {
+                 name: "WebGPU on GPUs that default to WebGL2",
+                 summary: "On GPUs where the new client defaults to WebGL2, and Windows PCs without full WebGPU, whether some keep WebGPU.",
+                 arms: {
+                   webgpu_default: {
+                     label: "WebGPU",
+                     description: "WebGPU stays the default on these GPUs."
+                   },
+                   webgl_default: {
+                     label: "WebGL2 (current)",
+                     description: "WebGL2 is the default on these GPUs, as it ran faster or failed less there."
+                   }
+                 },
+                 bucketWeights: {
+                   webgpu_default: 10,
+                   webgl_default: 90
+ ... (3 more added lines; see GitHub link above)
```

#### 872. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22021-L22033` → after: `L19466-L19485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19466-L19485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19466-L19485) · [Before (L22021-L22033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22021-L22033)

```diff
-               bedwars_4v4: {
-                 ...HI.b,
-                 smallPicture: "bloxd_ranked_bedwars_thumbnail_small",
-                 largePicture: "bloxd_ranked_bedwars_thumbnail_large",
-                 description: "game:bedwars4v4Description",
-                 badges: [{
-                   type: "ranked"
-                 }],
-                 thumbnailUseLongRatio: !1,
-                 variationTitle: "game:bedwars4v4",
-                 variationThumbnailPicture: "bedwars_mode_4v4_small",
-                 playAdBeforeMatchmaking: !0,
-                 canJoinPublicRequestedLobbyName: !1
+               gpu_class_webgl_v2_bifrost: {
+                 name: "WebGPU on older Mali Android phones",
+                 summary: "On Android phones with Mali-G31 to G76 graphics, whether a few keep WebGPU as the default instead of WebGL2.",
+                 arms: {
+                   bifrost_webgpu: {
+                     label: "WebGPU",
+                     description: "WebGPU stays the default on these phones."
+                   },
+                   bifrost_webgl2: {
+                     label: "WebGL2 (current)",
+                     description: "WebGL2 is the default on these phones, as their WebGPU froze and loaded slower."
+                   }
+                 },
+                 bucketWeights: {
+                   bifrost_webgpu: 5,
+                   bifrost_webgl2: 95
+ ... (4 more added lines; see GitHub link above)
```

#### 873. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22035-L22047` → after: `L19487-L19507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19487-L19507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19487-L19507) · [Before (L22035-L22047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22035-L22047)

```diff
-               bedwars_1v1: {
-                 ...HI.b,
-                 smallPicture: "bloxd_ranked_bedwars_thumbnail_small",
-                 largePicture: "bloxd_ranked_bedwars_thumbnail_large",
-                 description: "game:bedwars1v1Description",
-                 badges: [{
-                   type: "ranked"
-                 }],
-                 thumbnailUseLongRatio: !1,
-                 variationTitle: "game:bedwars1v1",
-                 variationThumbnailPicture: "bedwars_mode_1v1_small",
-                 playAdBeforeMatchmaking: !0,
-                 canJoinPublicRequestedLobbyName: !1
+               mobile_action_buttons_v2: {
+                 name: "Attack and Use buttons for new mobile players",
+                 summary: "Whether new touch players get on-screen Attack and Use buttons and a crosshair by default.",
+                 arms: {
+                   on: {
+                     label: "Buttons",
+                     description: "Attack and Use buttons and a crosshair are on by default."
+                   },
+                   off: {
+                     label: "No buttons (current)",
+                     description: "No Attack and Use buttons or crosshair by default."
+                   }
+                 },
+                 bucketWeights: {
+                   on: 1,
+                   off: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 874. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22049-L22057` → after: `L19509-L19538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19509-L19538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19509-L19538) · [Before (L22049-L22057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22049-L22057)

```diff
-               murderMystery: pI.c,
-               ranked: FI.d,
-               duels: {
-                 ...FI.d,
-                 title: "game:swordFight",
-                 badges: [],
-                 description: "A simple 1v1 PvP ranked game with armour and a sword.\nFight to the death!",
-                 largePicture: "bloxd_pvp_thumbnail_large",
-                 smallPicture: "bloxd_pvp_thumbnail_small"
+               mobile_walk_curve_v1: {
+                 name: "Mobile walking speed",
+                 summary: "How the joystick's push sets walking speed when Precise Walking is on, the default.",
+                 arms: {
+                   short_creep: {
+                     label: "Shorter slow zone",
+                     description: "The slow walking band ends sooner, so a lighter push walks faster."
+                   },
+                   long_creep: {
+                     label: "Longer slow zone",
+                     description: "The slow walking band lasts longer, for finer control."
+                   },
+                   small_dead_zone: {
+                     label: "Smaller dead zone",
+                     description: "The player starts moving from a smaller push."
+                   },
+ ... (14 more added lines; see GitHub link above)
```

#### 875. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22059-L22065` → after: `L19540-L19558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19540-L19558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19540-L19558) · [Before (L22059-L22065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22059-L22065)

```diff
-               duels_build: {
-                 ...FI.d,
-                 title: "game:buildFight",
-                 description: "Build UHC PvP.\nFight with Nets, Spikes and Bows!",
-                 badges: [],
-                 largePicture: "bloxd_pvp_thumbnail_large",
-                 smallPicture: "bloxd_pvp_thumbnail_small"
+               ios_icon_worker_v1: {
+                 name: "Block icon drawing and iOS crashes",
+                 summary: "On Safari and iOS, whether drawing block icons in a background worker makes the page crash more.",
+                 arms: {
+                   worker: {
+                     label: "Background (current)",
+                     description: "Block icons are drawn in a background worker, as everywhere else."
+                   },
+                   page: {
+                     label: "On the page",
+                     description: "Block icons are drawn on the page itself, as older Safari does."
+                   }
+                 },
+                 bucketWeights: {
+                   worker: 50,
+                   page: 50
+ ... (3 more added lines; see GitHub link above)
```

#### 876. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22067-L22073` → after: `L19560-L19579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19560-L19579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19560-L19579) · [Before (L22067-L22073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22067-L22073)

```diff
-               duels_bed: {
-                 ...FI.d,
-                 title: "game:bedFight",
-                 description: "Bed PvP.\nDestroy the opponent's bed and eliminate them to win!",
-                 badges: [],
-                 largePicture: "bloxd_bedwars_thumbnail_large",
-                 smallPicture: "bloxd_bedwars_thumbnail_small"
+               first_world_setup_v1: {
+                 name: "First My World setup (round 1)",
+                 summary: "Stopped 11-16: whether a player's first My World starts with picking its gamemode and map; too many left before Play.",
+                 arms: {
+                   setup: {
+                     label: "Setup first",
+                     description: "Players pick their world's gamemode and map before it opens."
+                   },
+                   control: {
+                     label: "Straight in",
+                     description: "Players go straight into a Survival world."
+                   }
+                 },
+                 bucketWeights: {
+                   setup: 0,
+                   control: 1
+ ... (4 more added lines; see GitHub link above)
```

#### 877. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22075-L22082` → after: `L19581-L19600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19581-L19600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19581-L19600) · [Before (L22075-L22082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22075-L22082)

```diff
-               bridge: {
-                 ...FI.d,
-                 title: "game:bridgeFight",
-                 description: "game:bridgeDescription",
-                 customLobbyCustomSchematicLimit: 10,
-                 badges: [],
-                 largePicture: "bloxd_bridge_thumbnail_large_1",
-                 smallPicture: "bloxd_bridge_thumbnail_small_1"
+               first_world_setup_v2: {
+                 name: "First My World setup (round 2)",
+                 summary: "Stopped: whether a player's first My World starts with picking its gamemode, map and basic rules.",
+                 arms: {
+                   setup: {
+                     label: "Setup first",
+                     description: "Players pick gamemode, map, day and night, fall damage and guns before the world opens."
+                   },
+                   control: {
+                     label: "Straight in",
+                     description: "Players go straight into a Survival world."
+                   }
+                 },
+                 bucketWeights: {
+                   setup: 0,
+                   control: 1
+ ... (4 more added lines; see GitHub link above)
```

#### 878. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22084-L22095` → after: `L19602-L19622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19602-L19622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19602-L19622) · [Before (L22084-L22095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22084-L22095)

```diff
-               hideseek: vI.c,
-               schematicTester: {
-                 type: "Other",
-                 title: "Test Mode",
-                 description: "Test Mode",
-                 smallPicture: "bloxd_testGame_thumbnail_small",
-                 largePicture: "bloxd_testGame_thumbnail_large",
-                 badges: [],
-                 thumbnailUseLongRatio: !1,
-                 useRejoinLastLobbyButton: !0,
-                 additionalMetaTags: [],
-                 shaderPackPolicy: "allow"
+               first_world_setup_v3: {
+                 name: "First My World popup with Play first",
+                 summary: "Whether a player's first My World opens a popup leading with Play, options folded away, or goes straight in.",
+                 arms: {
+                   setup: {
+                     label: "Play first",
+                     description: "A popup with one big Play and options behind Customize; closing it starts the world too."
+                   },
+                   control: {
+                     label: "Straight in (current)",
+                     description: "Players go straight into a Survival world."
+                   }
+                 },
+                 bucketWeights: {
+                   setup: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 879. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22097-L22111` → after: `L19624-L19643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19624-L19643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19624-L19643) · [Before (L22097-L22111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22097-L22111)

```diff
-               classic: {
-                 ...KI.c,
-                 description: "game:peacefulDescription",
-                 urlGameName: "peaceful",
-                 smallPicture: "bloxd_peaceful_thumbnail_small",
-                 largePicture: "bloxd_peaceful_thumbnail_large",
-                 thumbnailUseLongRatio: !1,
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2025-05-16T15:00:00Z")
-                 }],
-                 variationTitle: "game:peaceful",
-                 listedVariations: sR,
-                 cardEyebrow: WR,
-                 showWorldsInsteadOfCustomLobbies: !0
+               loading_bar_v1: {
+                 name: "Loading screen progress",
+                 summary: "How the game's loading screen shows progress.",
+                 arms: {
+                   ring: {
+                     label: "Logo ring (current)",
+                     description: "A ring around the logo fills as the game loads."
+                   },
+                   bar: {
+                     label: "Progress bar",
+                     description: "A bar fills as the game loads."
+                   }
+                 },
+                 bucketWeights: {
+                   ring: 50,
+                   bar: 50
+ ... (4 more added lines; see GitHub link above)
```

#### 880. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22113-L22131` → after: `L19645-L19665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19645-L19665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19645-L19665) · [Before (L22113-L22131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22113-L22131)

```diff
-               classic_survival: {
-                 ...KI.c,
-                 description: "game:survivalDescription",
-                 urlGameName: "survival",
-                 smallPicture: "bloxd_survival_thumbnail_small",
-                 largePicture: "bloxd_survival_thumbnail_large",
-                 videoPreview: "bloxd_survival_preview_video",
-                 seoStandalonePage: !0,
-                 thumbnailUseLongRatio: !0,
-                 badges: [{
-                   type: "popular"
-                 }, {
-                   type: "updated",
-                   dateAdded: new Date("2026-09-22T12:00:00Z")
-                 }],
-                 variationTitle: "game:survival",
- ... (3 more removed lines; see GitHub link above)
+               world_social_popup_v1: {
+                 name: "World invite popup",
+                 summary: "Whether a world's invite popup opens by itself when its owner spawns there.",
+                 arms: {
+                   off: {
+                     label: "Invite icon only",
+                     description: "The popup opens only when the owner taps the invite icon."
+                   },
+                   auto_open: {
+                     label: "Opens by itself (current)",
+                     description: "The popup opens as the owner spawns in their world."
+                   }
+                 },
+                 bucketWeights: {
+                   off: 1,
+                   auto_open: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 881. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22133-L22149` → after: `L19667-L19686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19667-L19686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19667-L19686) · [Before (L22133-L22149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22133-L22149)

```diff
-               classic_creative: {
-                 ...KI.c,
-                 description: "game:creativeDescription",
-                 urlGameName: "creative",
-                 smallPicture: "bloxd_creative_thumbnail_small",
-                 largePicture: "bloxd_creative_thumbnail_large",
-                 seoStandalonePage: !0,
-                 thumbnailUseLongRatio: !1,
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2025-05-16T15:00:00Z")
-                 }],
-                 variationTitle: "game:creative",
-                 listedVariations: sR,
-                 cardEyebrow: WR,
-                 showWorldsInsteadOfCustomLobbies: !0,
- ... (1 more removed lines; see GitHub link above)
+               intel_gen78_wasm_v1: {
+                 name: "New client on old Intel GPUs",
+                 summary: "On Intel gen 7-8 graphics (about 2012 to 2015): new wasm client vs old JS client; all now get the new one.",
+                 arms: {
+                   wasm_webgl: {
+                     label: "New client",
+                     description: "The game runs on the new wasm client with WebGL2."
+                   },
+                   js_client: {
+                     label: "Old JS client",
+                     description: "The game runs on the old JS client."
+                   }
+                 },
+                 bucketWeights: {
+                   wasm_webgl: 100,
+                   js_client: 0
+ ... (4 more added lines; see GitHub link above)
```

#### 882. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22151-L22166` → after: `L19688-L19712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19688-L19712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19688-L19712) · [Before (L22151-L22166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22151-L22166)

```diff
-               classic_creativeFlat: {
-                 ...KI.c,
-                 description: "game:creativeFlatDescription",
-                 urlGameName: "superflat-creative",
-                 smallPicture: "bloxd_creativeFlat_thumbnail_small",
-                 largePicture: "bloxd_creativeFlat_thumbnail_large",
-                 seoStandalonePage: !0,
-                 thumbnailUseLongRatio: !1,
-                 badges: [{
-                   type: "new",
-                   dateAdded: new Date("2026-10-08T12:00:00Z")
-                 }],
-                 variationTitle: "game:creativeFlat",
-                 listedVariations: sR,
-                 cardEyebrow: WR,
-                 showWorldsInsteadOfCustomLobbies: !0
+               safari26_lite_v1: {
+                 name: "WebGPU on Safari 26",
+                 summary: "On Safari 26 in the browser (Mac, iPhone; iPads stay on WebGL2), whether the old JS client defaults to WebGPU.",
+                 arms: {
+                   lite_default: {
+                     label: "WebGPU",
+                     description: "WebGPU is the default on Macs and iPhones; iPads keep WebGL2."
+                   },
+                   iphone_lite_default: {
+                     label: "WebGPU on iPhones only",
+                     description: "WebGPU is the default on iPhones only; Macs and iPads get WebGL2."
+                   },
+                   webgl_default: {
+                     label: "WebGL2 (current)",
+                     description: "WebGL2 is the default, the usual setting here."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 883. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22168-L22174` → after: `L19714-L19739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19714-L19739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19714-L19739) · [Before (L22168-L22174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22168-L22174)

```diff
-               classic_worlds: {
-                 ...KI.c,
-                 description: "game:worldsDescription",
-                 smallPicture: "bloxd_my_world_thumbnail_small",
-                 variationTitle: "game:worlds",
-                 cardEyebrow: WR,
-                 showWorldsInsteadOfCustomLobbies: !0
+               onboarding_popup_v1: {
+                 name: "New-player welcome screen",
+                 summary: "Whether a new player's first home page asks for a name and a look.",
+                 arms: {
+                   one_screen: {
+                     label: "Name and look screen",
+                     description: "New players pick a name and a look on one screen."
+                   },
+                   one_screen_signin: {
+                     label: "Name and look with log in",
+                     description: "As the name and look screen, with an optional log in row for guests in the apps."
+                   },
+                   control: {
+                     label: "No screen (current)",
+                     description: "New players land on the home page with nothing shown, as before."
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 884. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22176-L22183` → after: `L19741-L19761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19741-L19761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19741-L19761) · [Before (L22176-L22183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22176-L22183)

```diff
-               classic_2d: {
-                 ...KI.c,
-                 title: "game:2d_classic",
-                 description: "game:2dClassicDescription",
-                 smallPicture: "2d-thumbnail-compressed",
-                 badges: [{
-                   type: "limitedTimeGame"
-                 }]
+               ios_lowmem_msaa_v1: {
+                 name: "Antialiasing off on low-memory iOS",
+                 summary: "On iPhones and iPads with 3 GB or less, whether antialiasing off by default cuts crashes (only while switched on).",
+                 arms: {
+                   msaa_off: {
+                     label: "Antialiasing off",
+                     description: "Antialiasing is off by default, to save memory; players can turn it on."
+                   },
+                   control: {
+                     label: "Usual default (current)",
+                     description: "Antialiasing keeps its usual default."
+                   }
+                 },
+                 bucketWeights: {
+                   msaa_off: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 885. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22185-L22193` → after: `L19763-L19787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19763-L19787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19763-L19787) · [Before (L22185-L22193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22185-L22193)

```diff
-               classic_skyGrid: {
-                 ...KI.c,
-                 title: "Sky Grid",
-                 description: "Survive on an endless grid of blocks in the sky.",
-                 smallPicture: "bloxd_skygrid_thumbnail_small",
-                 largePicture: "bloxd_skygrid_thumbnail_large",
-                 badges: [{
-                   type: "limitedTimeGame"
-                 }]
+               mobile_edge_guard_v1: {
+                 name: "Mobile stop at edges",
+                 summary: "On touch, whether running toward a drop of 3 or more blocks, or lava, stops the player at the edge.",
+                 arms: {
+                   short: {
+                     label: "Short stop",
+                     description: "The player stops at the edge; pushing on for 0.4 s or jumping goes over."
+                   },
+                   long: {
+                     label: "Long stop",
+                     description: "The player stops at the edge; pushing on for 1 s or jumping goes over."
+                   },
+                   off: {
+                     label: "No stop (current)",
+                     description: "The player can run off edges, as before."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 886. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22195-L22199` → after: `L19789-L19819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19789-L19819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19789-L19819) · [Before (L22195-L22199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22195-L22199)

```diff
-               classic_anarchy: {
-                 ...KI.c,
-                 title: "Anarchy",
-                 description: "Fight for your mere existence in a brutal persistent open world",
-                 smallPicture: "gamemode_selector"
+               save_prompt_where_v1: {
+                 name: "Where guests are asked to save",
+                 summary: "Where a guest who plays is asked to log in to keep their progress, beyond today's homepage pop-up (not CrazyGames).",
+                 arms: {
+                   in_game: {
+                     label: "Card in the game",
+                     description: "A small corner card at a calm moment after 10 minutes of play."
+                   },
+                   exit_sheet: {
+                     label: "Ask on leaving",
+                     description: "A sheet asks them to save when they press Leave Lobby."
+                   },
+                   hud_chip: {
+                     label: "Save button",
+                     description: "A small Save button in the corner from 5 minutes of play."
+                   },
+ ... (15 more added lines; see GitHub link above)
```

#### 887. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22201-L22216` → after: `L19821-L19841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19821-L19841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19821-L19841) · [Before (L22201-L22216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22201-L22216)

```diff
-               classic_smp2: {
-                 ...KI.c,
-                 title: "game:smp",
-                 description: "game:smpDescription",
-                 urlGameName: "smp",
-                 smallPicture: "bloxd_smp2_thumbnail_small",
-                 largePicture: "bloxd_smp2_thumbnail_large",
-                 thumbnailUseLongRatio: !0,
-                 canCreateCustomLobbies: !1,
-                 canCreatePublicRequestedLobbyName: !1,
-                 badges: [{
-                   type: "new",
-                   dateAdded: new Date("2026-06-05T11:00:00Z")
-                 }],
-                 cardEyebrow: WR,
-                 cardTitle: "game:smpCardTitle"
+               save_prompt_look_v1: {
+                 name: "Save prompt wording",
+                 summary: "What the save pop-up says to a guest (not CrazyGames).",
+                 arms: {
+                   value: {
+                     label: "Save your progress",
+                     description: "Says how long they played and that guest progress lives only in this browser."
+                   },
+                   classic: {
+                     label: "Log in (current)",
+                     description: 'Today\'s "Log in to keep your progress".'
+                   }
+                 },
+                 bucketWeights: {
+                   value: 1,
+                   classic: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 888. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22218-L22228` → after: `L19843-L19863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19843-L19863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19843-L19863) · [Before (L22218-L22228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22218-L22228)

```diff
-               classic_survivalGuns: {
-                 ...KI.c,
-                 title: "game:survivalGuns",
-                 description: "game:survivalGunsDescription",
-                 urlGameName: "survival-with-guns",
-                 smallPicture: "bloxd_survivalguns_thumbnail_small",
-                 largePicture: "bloxd_survivalguns_thumbnail_large",
-                 badges: [],
-                 thumbnailUseLongRatio: !1,
-                 cardEyebrow: WR,
-                 cardTitle: "game:survivalGunsCardTitle"
+               app_prompt_ingame_v1: {
+                 name: "Get the app, in the game",
+                 summary: "Phone and tablet browser players on bloxd.io are also asked to get the app inside a game.",
+                 arms: {
+                   in_game: {
+                     label: "Card in the game",
+                     description: "A small corner card at a calm moment after 10 minutes of play."
+                   },
+                   control: {
+                     label: "Homepage only (current)",
+                     description: "Only today's homepage pop-up."
+                   }
+                 },
+                 bucketWeights: {
+                   in_game: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 889. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22230-L22244` → after: `L19865-L19885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19865-L19885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19865-L19885) · [Before (L22230-L22244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22230-L22244)

```diff
-               survivalFactory: {
-                 ...KI.c,
-                 title: "game:survivalFactory",
-                 description: "game:survivalFactoryDescription",
-                 urlGameName: "build-a-factory",
-                 smallPicture: "bloxd_factory_thumbnail_small",
-                 largePicture: "bloxd_factory_thumbnail_large",
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2026-06-12T11:00:00Z")
-                 }],
-                 thumbnailUseLongRatio: !1,
-                 customLobbyCustomSchematicLimit: 0,
-                 lastVariationSelectedKey: "survivalFactory",
-                 listedVariations: ["classic_survivalFactory", "classic_survivalFactoryPersistent"]
+               daily_drop_ingame_v1: {
+                 name: "Daily chest ready, in the game",
+                 summary: "Players are told in the game when their Lucky Skin Block is ready.",
+                 arms: {
+                   toast: {
+                     label: "Card in the game",
+                     description: "A card at 3 minutes of play, once per chest, opening the Store over the game."
+                   },
+                   control: {
+                     label: "Homepage only (current)",
+                     description: "Only the homepage pointer and the Store."
+                   }
+                 },
+                 bucketWeights: {
+                   toast: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 890. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22246-L22259` → after: `L19887-L19907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19887-L19907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19887-L19907) · [Before (L22246-L22259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22246-L22259)

```diff
-               classic_survivalFactory: {
-                 ...KI.c,
-                 title: "game:survivalFactory",
-                 description: "game:survivalFactoryDescription",
-                 smallPicture: "bloxd_factory_thumbnail_small",
-                 largePicture: "bloxd_factory_thumbnail_large",
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2026-06-12T11:00:00Z")
-                 }],
-                 thumbnailUseLongRatio: !1,
-                 customLobbyCustomSchematicLimit: 0,
-                 lastVariationSelectedKey: "survivalFactory",
-                 listedVariations: ["classic_survivalFactory", "classic_survivalFactoryPersistent"]
+               ios_iphone_lowmem_v1: {
+                 name: "Lighter memory use on iPhones",
+                 summary: "On iPhone Safari, except models known to have 6 GB, whether using less memory cuts crashes.",
+                 arms: {
+                   lighter: {
+                     label: "Lighter memory",
+                     description: "When memory runs high, the game frees stored sounds and sheds load, such as render distance."
+                   },
+                   control: {
+                     label: "Usual memory (current)",
+                     description: "Memory is used as usual."
+                   }
+                 },
+                 bucketWeights: {
+                   lighter: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 891. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22261-L22275` → after: `L19909-L19929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19909-L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19909-L19929) · [Before (L22261-L22275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22261-L22275)

```diff
-               classic_survivalFactoryPersistent: {
-                 ...KI.c,
-                 title: "game:survivalFactory",
-                 description: "game:survivalFactoryPersistentDescription",
-                 smallPicture: "bloxd_factory_thumbnail_small",
-                 largePicture: "bloxd_factory_thumbnail_large",
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2026-06-12T11:00:00Z")
-                 }],
-                 thumbnailUseLongRatio: !1,
-                 customLobbyCustomSchematicLimit: 0,
-                 variationTitle: "game:survivalFactoryPersistentVariation",
-                 lastVariationSelectedKey: "survivalFactory",
-                 listedVariations: ["classic_survivalFactory", "classic_survivalFactoryPersistent"]
+               ios_mid_frames_v1: {
+                 name: "Extra frames on 120 Hz iPhones and iPads",
+                 summary: "On iPhones and iPads with 120 Hz screens, whether drawing an extra frame between the usual ones makes turning smoother.",
+                 arms: {
+                   mid_frames: {
+                     label: "Extra in-between frames",
+                     description: "Between its usual frames the game draws one more, turning the camera by the latest touch."
+                   },
+                   control: {
+                     label: "Usual frames (current)",
+                     description: "The game draws its frames as usual."
+                   }
+                 },
+                 bucketWeights: {
+                   mid_frames: 10,
+                   control: 90
+ ... (5 more added lines; see GitHub link above)
```

#### 892. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22277-L22287` → after: `L19931-L19956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19931-L19956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19931-L19956) · [Before (L22277-L22287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22277-L22287)

```diff
-               classic_survivalDayNight: {
-                 ...KI.c,
-                 title: "game:survivalDayNight",
-                 description: "game:survivalDayNightDescription",
-                 urlGameName: "day-night-survival",
-                 smallPicture: "bloxd_survivalDayNight_thumbnail_small",
-                 largePicture: "bloxd_survivalDayNight_thumbnail_large",
-                 badges: [],
-                 thumbnailUseLongRatio: !1,
-                 cardEyebrow: WR,
-                 cardTitle: "game:survivalDayNightCardTitle"
+               ios_banner_v1: {
+                 name: "Lighter banner ads on iOS",
+                 summary: "On bloxd.io in an iPhone or iPad browser, whether fewer or unloaded banner ads cut crashes.",
+                 arms: {
+                   clear: {
+                     label: "Unload hidden banners",
+                     description: "A banner ad seen for 3 s, then hidden for 30 s, is unloaded instead of kept in the background."
+                   },
+                   nobanner: {
+                     label: "No in-game banners",
+                     description: "No banner ads on the respawn screen, in-game menu or inventory, and hidden ones are unloaded."
+                   },
+                   control: {
+                     label: "Usual banners (current)",
+                     description: "Banner ads show and stay loaded as usual."
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 893. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22289-L22291` → after: `L19958-L19977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19958-L19977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19958-L19977) · [Before (L22289-L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22289-L22291)

```diff
-               testGym_empty: {
-                 ...MI.c,
-                 variationTitle: "Empty"
+               auto_pickup_v1: {
+                 bucketWeights: {
+                   on: 10,
+                   off: 90
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["game_name_with_variation"],
+                 primaryMetric: "day_play_minutes",
+                 name: "Drops fly to your inventory",
+                 summary: "Whether drops from broken blocks and killed mobs flying straight into the inventory keeps players playing longer.",
+                 arms: {
+                   on: {
+                     label: "Auto pickup",
+                     description: "Drops fly to the player and go into the inventory; full inventory leaves them on the ground."
+                   },
+                   off: {
+ ... (4 more added lines; see GitHub link above)
```

#### 894. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22293-L22295` → after: `L19979-L19998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R19979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L19979-L19998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L19979-L19998) · [Before (L22293-L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22293-L22295)

```diff
-               testGym_mobs: {
-                 ...MI.c,
-                 variationTitle: "Mobs"
+               safari27_lite_v1: {
+                 name: "WebGPU on iPadOS 27",
+                 summary: "On iPads on iPadOS 27 in the browser, whether the old JS client defaults to WebGPU.",
+                 arms: {
+                   lite_default: {
+                     label: "WebGPU",
+                     description: "WebGPU is the default on iPads."
+                   },
+                   webgl_default: {
+                     label: "WebGL2 (current)",
+                     description: "WebGL2 is the default on iPads."
+                   }
+                 },
+                 bucketWeights: {
+                   lite_default: 10,
+                   webgl_default: 90
+ ... (4 more added lines; see GitHub link above)
```

#### 895. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22297-L22299` → after: `L20000-L20025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20000-L20025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20000-L20025) · [Before (L22297-L22299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22297-L22299)

```diff
-               testGym_mobs_and_worldgen: {
-                 ...MI.c,
-                 variationTitle: "Mobs & Worldgen"
+               loading_character_v1: {
+                 bucketWeights: {
+                   immediate: 1,
+                   at_ready: 0,
+                   control: 0
+                 },
+                 recordCcuAnalytics: !0,
+                 ccuAnalyticsOtherLabels: ["site_used"],
+                 ccuFromExposure: !0,
+                 primaryMetric: "return_day_1",
+                 name: "Your character on the loading screen",
+                 summary: "Ended 12-03: every player's loading screen shows their character and party from the start.",
+                 arms: {
+                   immediate: {
+                     label: "From the start (current)",
+                     description: "Your character and party stand on the loading screen as soon as it shows."
+ ... (10 more added lines; see GitHub link above)
```

#### 896. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22301-L22303` → after: `L20027-L20047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20027-L20047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20027-L20047) · [Before (L22301-L22303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22301-L22303)

```diff
-               testGym_imported_mobs: {
-                 ...MI.c,
-                 variationTitle: "Imported Mobs"
+               enter_prompt_navy_v1: {
+                 name: "Plain prompt after leaving fullscreen",
+                 summary: "In game on Android and desktop browsers, whether a plain prompt after leaving fullscreen keeps players playing.",
+                 arms: {
+                   navy: {
+                     label: "Plain navy",
+                     description: "After leaving fullscreen, the Enter Bloxd prompt is plain navy with the game hidden behind it."
+                   },
+                   control: {
+                     label: "Blurred game (current)",
+                     description: "After leaving fullscreen, the Enter Bloxd prompt shows the blurred game behind it."
+                   }
+                 },
+                 bucketWeights: {
+                   navy: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 897. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22305-L22307` → after: `L20049-L20069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20049-L20069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20049-L20069) · [Before (L22305-L22307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22305-L22307)

```diff
-               testGym_schematic: {
-                 ...MI.c,
-                 variationTitle: "Schematic"
+               new_player_games_v1: {
+                 name: "Great First Games row for new players",
+                 summary: "New players on bloxd.io and the apps: does a first-week row of the player-made games new players return to bring more back?",
+                 arms: {
+                   row: {
+                     label: "Great First Games row",
+                     description: "A row below Top Games of player-made games new players come back from most."
+                   },
+                   control: {
+                     label: "No row (current)",
+                     description: "The homepage stays as it is."
+                   }
+                 },
+                 bucketWeights: {
+                   row: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 898. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22309-L22311` → after: `L20071-L20095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20071-L20095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20071-L20095) · [Before (L22309-L22311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22309-L22311)

```diff
-               testGym_enchant_fragment_shader: {
-                 ...MI.c,
-                 variationTitle: "Fragment Shader"
+               smp2_first_goal_v1: {
+                 name: "SMP first goal",
+                 summary: "For players new to the Bloxd SMP: today's one-step tutorial, a five-step Starter Path card, or the portal first.",
+                 bucketWeights: {
+                   starter_path: 0,
+                   portal_first: 0,
+                   control: 1
+                 },
+                 arms: {
+                   starter_path: {
+                     label: "Starter Path",
+                     description: "A card with five steps, from selling the starter dirt to a first wood pickaxe, then 100 gold."
+                   },
+                   portal_first: {
+                     label: "Portal first",
+                     description: "A card with two steps: jump into the portal, then chop 3 logs."
+ ... (9 more added lines; see GitHub link above)
```

#### 899. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22313-L22315` → after: `L20097-L20116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20097-L20116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20097-L20116) · [Before (L22313-L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22313-L22315)

```diff
-               testGym_enchant_item_drops: {
-                 ...MI.c,
-                 variationTitle: "Item Drops"
+               smp2_landing_v1: {
+                 name: "SMP safe first landings",
+                 summary: "For players new to the Bloxd SMP: where the portal drops them on their first three trips.",
+                 bucketWeights: {
+                   safe: 0,
+                   control: 1
+                 },
+                 arms: {
+                   safe: {
+                     label: "Safe landings",
+                     description: "The first three portal trips land in a forest at least 150 blocks from any protected base."
+                   },
+                   control: {
+                     label: "Anywhere (current)",
+                     description: "Each trip lands anywhere 100 to 9,999 blocks out."
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 900. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22317-L22319` → after: `L20118-L20137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20118-L20137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20118-L20137) · [Before (L22317-L22319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22317-L22319)

```diff
-               testGym_enchant_bot_armour: {
-                 ...MI.c,
-                 variationTitle: "Bot Armour"
+               smp2_starter_kit_v1: {
+                 name: "SMP starter kit",
+                 summary: "For players new to the Bloxd SMP: tools and food on their first portal landing.",
+                 bucketWeights: {
+                   kit: 0,
+                   control: 1
+                 },
+                 arms: {
+                   kit: {
+                     label: "Starter kit",
+                     description: "A wood pickaxe, a wood axe and 3 bread on the first landing."
+                   },
+                   control: {
+                     label: "No kit (current)",
+                     description: "Nothing extra."
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 901. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22321-L22323` → after: `L20139-L20158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20139-L20158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20139-L20158) · [Before (L22321-L22323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22321-L22323)

```diff
-               testGym_void: {
-                 ...MI.c,
-                 variationTitle: "Void"
+               smp2_return_gift_v1: {
+                 name: "SMP come-back gift",
+                 summary: "For players new to the Bloxd SMP: an Iron Pickaxe promised for coming back the next day.",
+                 bucketWeights: {
+                   tomorrow_gift: 0,
+                   control: 1
+                 },
+                 arms: {
+                   tomorrow_gift: {
+                     label: "Come-back gift",
+                     description: "A minute in, a card promises an Iron Pickaxe; a visit at least 12 hours later gives it."
+                   },
+                   control: {
+                     label: "No gift (current)",
+                     description: "Nothing promised."
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 902. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22325-L22327` → after: `L20160-L20180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20160-L20180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20160-L20180) · [Before (L22325-L22327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22325-L22327)

```diff
-               testGym_nametag_occlusion: {
-                 ...MI.c,
-                 variationTitle: "Nametag Occlusion"
+               ios_model_workers_v1: {
+                 name: "One model worker on iOS",
+                 summary: "On iPhones and iPads not known to have 6 GB or more, whether building 3D models on one worker, not two, cuts crashes.",
+                 arms: {
+                   one: {
+                     label: "One model worker",
+                     description: "3D models build on one background worker, to save memory."
+                   },
+                   control: {
+                     label: "Two model workers (current)",
+                     description: "3D models build on two background workers, as before."
+                   }
+                 },
+                 bucketWeights: {
+                   one: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 903. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22329-L22331` → after: `L20182-L20202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20182-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20182-L20202) · [Before (L22329-L22331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22329-L22331)

```diff
-               testGym_busy: {
-                 ...MI.c,
-                 variationTitle: "Busy"
+               gifting_system_v1: {
+                 name: "Gifting system",
+                 summary: "Gift senders: wraps, messages, gifter levels and gift openings, against today's gifts (accounts, split by the server).",
+                 arms: {
+                   gifting: {
+                     label: "Wraps, messages and levels",
+                     description: "Senders pick wraps and messages, earn gifter levels, and gifts open with a show."
+                   },
+                   control: {
+                     label: "Today's gifts (current)",
+                     description: "Gifts send and arrive as they do today."
+                   }
+                 },
+                 bucketWeights: {
+                   gifting: 1,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 904. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22333-L22335` → after: `L20204-L20223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20204-L20223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20204-L20223) · [Before (L22333-L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22333-L22335)

```diff
-               testGym_particles: {
-                 ...MI.c,
-                 variationTitle: "Particles"
+               post_match_screen_v1: {
+                 name: "Match results screen",
+                 summary: "After a session-mode match, whether players see a results screen or today's text line.",
+                 arms: {
+                   results: {
+                     label: "Results screen",
+                     description: "Victory or Defeat, the winners, every player's stats with Advanced stats, MVP and SVPs, and Play Again."
+                   },
+                   control: {
+                     label: "Text line (current)",
+                     description: 'The usual "team wins" text over the match.'
+                   }
+                 },
+                 bucketWeights: {
+                   results: 1,
+                   control: 1
+ ... (4 more added lines; see GitHub link above)
```

#### 905. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22337-L22339` → after: `L20225-L20255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20225-L20255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20225-L20255) · [Before (L22337-L22339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22337-L22339)

```diff
-               testGym_interest: {
-                 ...MI.c,
-                 variationTitle: "Interest"
+               cg_first_screen_v1: {
+                 name: "CrazyGames first screen",
+                 summary: "What a new CrazyGames player's first home page shows.",
+                 arms: {
+                   control: {
+                     label: "Current page",
+                     description: "Today's home page."
+                   },
+                   hero_bedwars: {
+                     label: "Big Bedwars card",
+                     description: "A big Play now card for Bedwars above Top Games, until they've started 3 games."
+                   },
+                   hero_factory: {
+                     label: "Big Factory card",
+                     description: "A big Play now card for Build a Factory 2 above Top Games, until 3 games."
+                   },
+ ... (15 more added lines; see GitHub link above)
```

#### 906. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22341-L22343` → after: `L20257-L20282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20257-L20282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20257-L20282) · [Before (L22341-L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22341-L22343)

```diff
-               testGym_options: {
-                 ...MI.c,
-                 variationTitle: "Options"
+               cg_save_progress_v1: {
+                 name: "CrazyGames save your progress",
+                 summary: "Whether CrazyGames guests back from 10+ minutes of play are asked to log in to save their progress.",
+                 arms: {
+                   control: {
+                     label: "Sign-in prompt only (current)",
+                     description: "Only the existing sign-in prompt."
+                   },
+                   home_card: {
+                     label: "Home page card",
+                     description: "A card above Top Games on each return home once they have played 10+ minutes that visit, until closed."
+                   },
+                   popup: {
+                     label: "Popup",
+                     description: "The same ask as a popup, once per device."
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 907. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22345-L22347` → after: `L20284-L20304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20284-L20304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20284-L20304) · [Before (L22345-L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22345-L22347)

```diff
-               testGym_cosmetic_studio: {
-                 ...MI.c,
-                 variationTitle: "Cosmetic Studio"
+               classic_home_v1: {
+                 name: "Old home page for new players",
+                 summary: "Whether new players do better on the home page from before September's redesign.",
+                 arms: {
+                   control: {
+                     label: "Current page",
+                     description: "Today's home page."
+                   },
+                   classic: {
+                     label: "Old home page",
+                     description: "The narrow friends strip, the header with its button row, a second page of Top Games and 8 games per row."
+                   }
+                 },
+                 bucketWeights: {
+                   control: 1,
+                   classic: 0
+ ... (5 more added lines; see GitHub link above)
```

#### 908. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22349-L22359` → after: `L20306-L20327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20306-L20327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20306-L20327) · [Before (L22349-L22359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22349-L22359)

```diff
-               infection: rI.b,
-               bingo: {
-                 type: "Survival",
-                 title: "game:bingo",
-                 description: "Craft Your Way to Bingo Glory!",
-                 smallPicture: "bloxd_bingo_thumbnail_small_1",
-                 largePicture: "bloxd_bingo_thumbnail_large_1",
-                 thumbnailUseLongRatio: !0,
-                 badges: [],
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: []
+               portrait_fov_v1: {
+                 name: "Wider view when upright",
+                 summary: "Whether upright screens (phones, tablets, tall windows) get a wider default field of view, for players with no view setting saved.",
+                 arms: {
+                   wide: {
+                     label: "Wider view",
+                     description: "Upright screens default to a wider view; sideways play is unchanged."
+                   },
+                   control: {
+                     label: "Current view (current)",
+                     description: "Upright screens keep today's default view setting (120)."
+                   }
+                 },
+                 bucketWeights: {
+                   wide: 1,
+                   control: 1
+ ... (6 more added lines; see GitHub link above)
```

#### 909. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22361-L22370` → after: `L20329-L20369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20329-L20369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20329-L20369) · [Before (L22361-L22370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22361-L22370)

```diff
-               paintball: dI.d,
-               naturalDisaster: jI.b,
-               ninetyNineNights: nI.b,
-               lastStand: ZI.e,
-               rocketParkour: {
-                 ...LI.c,
-                 badges: [{
-                   type: "newMap",
-                   dateAdded: new Date("2025-07-14T11:00:00Z")
-                 }]
+               interest_picker_v1: {
+                 name: "Ask new players what they like to play",
+                 summary: "New players on bloxd.io and the apps: does asking what they like to play, and showing those games first, bring more back?",
+                 arms: {
+                   strip_reorder: {
+                     label: "Strip, picks first",
+                     description: "A strip above Top Games asks what they like to play; the picked kinds of game move to the front."
+                   },
+                   strip_ask: {
+                     label: "Strip, nothing moves",
+                     description: "The same strip, but the homepage stays as it is: what asking alone does."
+                   },
+                   strip_row: {
+                     label: "Strip, Picked for you row",
+                     description: "The same strip; the picks fill a Picked for you row above Top Games instead."
+                   },
+ ... (25 more added lines; see GitHub link above)
```

#### 910. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22372-L22376` → after: `L20371-L20391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20371-L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20371-L20391) · [Before (L22372-L22376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22372-L22376)

```diff
-               rocketParkour_sheep: {
-                 ...LI.c,
-                 variationTitle: "game:rocketObby_sheep",
-                 variationThumbnailPicture: "rocketParkour_sheep",
-                 description: "game:rocketObby_sheep_desc"
+               rotate_prompt_v1: {
+                 name: "Turn your phone prompt",
+                 summary: "How a game that needs a sideways screen asks a phone held upright to turn.",
+                 arms: {
+                   turn_prompt: {
+                     label: "Turning phone",
+                     description: "A phone turning sideways on a loop, with a button to play upright instead."
+                   },
+                   control: {
+                     label: "Rotate Screen (current)",
+                     description: 'Today\'s rotate icon with "Rotate Screen" text and a Hide button.'
+                   }
+                 },
+                 bucketWeights: {
+                   turn_prompt: 90,
+                   control: 10
+ ... (5 more added lines; see GitHub link above)
```

#### 911. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22378-L22382` → after: `L20393-L20412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20393-L20412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20393-L20412) · [Before (L22378-L22382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22378-L22382)

```diff
-               rocketParkour_january: {
-                 ...LI.c,
-                 variationTitle: "game:rocketObby_january",
-                 variationThumbnailPicture: "rocketParkour_january",
-                 description: "game:rocketObby_january_desc"
+               khr_warm_links_v1: {
+                 name: "Older Intel Windows WebGL2 shader warm-up pacing",
+                 summary: "Ended 12-01: compiling warm-up shaders one at a time won and is now how older Intel Windows PCs run the new client's WebGL2.",
+                 arms: {
+                   capped: {
+                     label: "One at a time (current)",
+                     description: "Shaders prepared after the world first shows compile one at a time."
+                   },
+                   control: {
+                     label: "All at once",
+                     description: "Shaders prepared after the world first shows all compile at once."
+                   }
+                 },
+                 bucketWeights: {
+                   capped: 1,
+                   control: 0
+ ... (4 more added lines; see GitHub link above)
```

#### 912. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22384-L22394` → after: `L20414-L20434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20414-L20434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20414-L20434) · [Before (L22384-L22394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22384-L22394)

```diff
-               arcadeMode: eI.d,
-               bridgeBattle: CI.d,
-               tsunami: iI.b,
-               cooking: mI.d,
-               knockout: fI.b,
-               skyIslands: GI.e,
-               skyIslands_solo: {
-                 ...GI.e,
-                 badges: [],
-                 variationTitle: "Solo",
-                 description: "Explore floating islands, mine resources, and battle for diamonds and glory!"
+               firefox_check_on_page_v1: {
+                 name: "Firefox browser check on the page",
+                 summary: "In Firefox, whether running the browser check unseen on the page, not in a hidden popup, asks fewer players to click.",
+                 arms: {
+                   on_page: {
+                     label: "Unseen on the page",
+                     description: "The browser check runs on the page, unseen; its popup shows only if Cloudflare asks for a click."
+                   },
+                   control: {
+                     label: "In the hidden popup (current)",
+                     description: "The browser check runs inside the closed popup, which shows if Cloudflare asks for a click."
+                   }
+                 },
+                 bucketWeights: {
+                   on_page: 0,
+                   control: 1
+ ... (5 more added lines; see GitHub link above)
```

#### 913. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22396-L22400` → after: `L20436-L20461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20436-L20461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20436-L20461) · [Before (L22396-L22400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22396-L22400)

```diff
-               skyIslands_teams: {
-                 ...GI.e,
-                 badges: [],
-                 variationTitle: "Teams",
-                 description: "Explore floating islands, mine resources, and conquer the islands for your team!"
+               login_ask_v1: {
+                 name: "Ask guests with 20+ minutes to log in",
+                 summary: "Whether guests with 20+ minutes of account play are asked on the home page to log in, by a banner or a popup (not CrazyGames).",
+                 arms: {
+                   banner: {
+                     label: "Top banner",
+                     description: "A line at the top of the home page with Log in, until closed."
+                   },
+                   popup: {
+                     label: "Popup",
+                     description: "The login popup, titled Save your progress, once per device."
+                   },
+                   control: {
+                     label: "Sign-in prompt only (current)",
+                     description: "Only the existing sign-in prompt."
+                   }
+ ... (10 more added lines; see GitHub link above)
```

#### 914. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22402-L22409` → after: `L20463-L20483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20463-L20483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20463-L20483) · [Before (L22402-L22409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22402-L22409)

```diff
-               skyIslands_blitz: {
-                 ...GI.e,
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2026-04-18T09:00:00Z")
-                 }],
-                 variationTitle: "Blitz",
-                 description: "Fast-paced version of Sky Islands keeping you on your toes while you rush through the phases!"
+               ios_jsfloor_v1: {
+                 name: "iOS memory budget counts JS",
+                 summary: "On iOS Safari, whether a memory budget that counts the browser's JavaScript memory cuts crashes.",
+                 arms: {
+                   floor: {
+                     label: "Budget counts JS",
+                     description: "Fewer chunks kept from the start, and memory shed sooner, on lower-memory devices."
+                   },
+                   control: {
+                     label: "Usual budget (current)",
+                     description: "The memory budget as before."
+                   }
+                 },
+                 bucketWeights: {
+                   floor: 50,
+                   control: 50
+ ... (5 more added lines; see GitHub link above)
```

#### 915. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22411-L22418` → after: `L20485-L20505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20485-L20505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20485-L20505) · [Before (L22411-L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22411-L22418)

```diff
-               skyIslands_pve: {
-                 ...GI.e,
-                 badges: [{
-                   type: "updated",
-                   dateAdded: new Date("2026-04-19T09:00:00Z")
-                 }],
-                 variationTitle: "PvE",
-                 description: "No damage to other players, claim your island, fight mobs and explore the islands in this more peaceful mode"
+               android_prejoin_warm_v1: {
+                 name: "Shader warm-up before joining on Android",
+                 summary: "Android Chrome-engine pages on WebGPU: does preparing first-view shaders before joining load games faster? Load time decides.",
+                 arms: {
+                   on: {
+                     label: "Warm-up before join (current)",
+                     description: "The first view's shaders are prepared at home and while joining."
+                   },
+                   off: {
+                     label: "No warm-up",
+                     description: "The first view's shaders are prepared once the game starts drawing it."
+                   }
+                 },
+                 bucketWeights: {
+                   on: 90,
+                   off: 10
+ ... (5 more added lines; see GitHub link above)
```

#### 916. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22420-L22424` → after: `L20507-L20531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20507-L20531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20507-L20531) · [Before (L22420-L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22420-L22424)

```diff
-               pvpCiv: yI.e,
-               clutch: YI.e,
-               clutch_1v1: {
-                 ...YI.e,
-                 variationTitle: "1v1"
+               android_held_frames_v1: {
+                 name: "Frozen frames on Android browsers",
+                 summary: "On Android browsers playing the new client, two ways to stop the picture freezing for seconds while the graphics chip catches up.",
+                 arms: {
+                   flush: {
+                     label: "Send frames on at once",
+                     description: "Each finished frame is sent to the graphics chip straight away."
+                   },
+                   pause_compiles: {
+                     label: "Pause shader prep",
+                     description: "Shaders prepared in the background wait while frames are stuck, and go one at a time."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "Frames and background shader prep as before."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 917. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22426-L22428` → after: `L20533-L20554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20533-L20554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20533-L20554) · [Before (L22426-L22428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22426-L22428)

```diff
-               clutch_2v2: {
-                 ...YI.e,
-                 variationTitle: "2v2"
+               shader_pack_preset_v1: {
+                 name: "Shader pack on by default",
+                 summary: "Whether players who can run shader packs and have none get the Low preset by default.",
+                 arms: {
+                   low: {
+                     label: "Low preset",
+                     description: "The Low shader pack preset is on by default, from their first game."
+                   },
+                   control: {
+                     label: "No pack (current)",
+                     description: "No shader pack: Bloxd as it looks today."
+                   }
+                 },
+                 bucketWeights: {
+                   low: 1,
+                   control: 1
+ ... (6 more added lines; see GitHub link above)
```

#### 918. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22430-L22432` → after: `L20556-L20575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20556-L20575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20556-L20575) · [Before (L22430-L22432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22430-L22432)

```diff
-               clutch_3v3: {
-                 ...YI.e,
-                 variationTitle: "3v3"
+               containment_breach_tutorial_v1: {
+                 name: "Containment Breach tutorial",
+                 summary: "For players new to Containment Breach: the tutorial first, or straight into a Normal run.",
+                 bucketWeights: {
+                   control: 50,
+                   direct: 50
+                 },
+                 arms: {
+                   control: {
+                     label: "Tutorial (current)",
+                     description: "A first visit starts with the solo tutorial."
+                   },
+                   direct: {
+                     label: "Straight to Normal",
+                     description: "A first visit skips the tutorial and joins a Normal run, with the same starting rewards."
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 919. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22434-L22446` → after: `L20577-L20601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20577-L20601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20577-L20601) · [Before (L22434-L22446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22434-L22446)

```diff
-               customGames: {
-                 type: "Other",
-                 title: "Custom Games",
-                 description: "Check out games published by players!",
-                 smallPicture: "bloxd_custom_thumbnail_small",
-                 largePicture: "bloxd_custom_thumbnail_large",
-                 badges: [{
-                   type: "playerCrafted"
-                 }],
-                 thumbnailUseLongRatio: !0,
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: [],
-                 disableActiveUserAnalytics: !0
+               ios26_app_webgpu_hold_v1: {
+                 name: "WebGL2 in the iOS app on iOS 26",
+                 summary: "In the iOS app on iOS 26, whether holding it off WebGPU, or pausing shader packs alone, cuts freezes.",
+                 arms: {
+                   webgl_hold: {
+                     label: "WebGL2, packs paused",
+                     description: "The game draws with WebGL2; shader packs and the WebGPU setting are paused on the device."
+                   },
+                   webgpu_packs_paused: {
+                     label: "Packs paused",
+                     description: "Shader packs are paused on the device; the WebGPU setting works as before."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "Shader packs and the WebGPU setting work as before."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 920. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22448-L22458` → after: `L20603-L21632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R20603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L20603-L21632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L20603-L21632) · [Before (L22448-L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22448-L22458)

```diff
-               parkourPlace: {
-                 type: "Other",
-                 title: "Parkour Place",
-                 description: "Check out a curated list of parkour games!",
-                 smallPicture: "bloxd_parkour_place_thumbnail_small",
-                 largePicture: "bloxd_parkour_place_background",
-                 badges: [],
-                 thumbnailUseLongRatio: !1,
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: [],
-                 disableActiveUserAnalytics: !0
+               quality_probe_v1: {
+                 name: "Sharper picture on weak phones",
+                 summary: "On phones with weak graphics chips, whether the new client tries a sharper picture again only where it costs almost no frame rate.",
+                 arms: {
+                   step_up: {
+                     label: "Try sharper when cheap",
+                     description: "After a slowdown lowers the picture's sharpness, it goes back up only where that keeps 98% of the frame rate."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "The picture's sharpness steps down and back up as before."
+                   }
+                 },
+                 bucketWeights: {
+                   step_up: 0,
+                   control: 1
+ ... (1014 more added lines; see GitHub link above)
```

#### 921. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22460-L22472` → after: `L21634-L21846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21634-L21846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L21634-L21846) · [Before (L22460-L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22460-L22472)

```diff
-               holidayPlace: {
-                 type: "Other",
-                 title: "Holiday Place",
-                 description: "Play Bloxd's holiday games and the community's festive creations!",
-                 smallPicture: "bloxd_holiday_place_thumbnail_small",
-                 largePicture: "bloxd_holiday_place_background",
-                 badges: [{
-                   type: "limitedTimeGame"
-                 }],
-                 thumbnailUseLongRatio: !0,
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: [],
-                 disableActiveUserAnalytics: !0
+               inputs: null,
+               killsArm: null
+             };
+             const ds = (0, Bs.j)(),
+               xs = es(navigator.platform, navigator.maxTouchPoints, Gs.siteUsed, "gpu" in navigator),
+               Xs = function(ss, ds) {
+                 return is(ss, ps(ss, function(ss, ds) {
+                   return ds && ("iosWeb" === ss || "iosWebBefore26" === ss)
+                 }(ds, (0, Ls.b)())))
+               }(ds, xs),
+               rs = function(ss, ds, xs) {
+                 return null === xs && (0, qs.d)(ss, ds)
+               }(navigator.userAgent, navigator.platform, xs) ? function(ss) {
+                 return ss % 2 === 1 ? "stay" : "decline"
+               }(Xs) : null,
+               Ns = (0, fs.N)("wasm").filter((ss => !0 !== ss.unconfirmed)).length,
+ ... (197 more added lines; see GitHub link above)
```

#### 922. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22474-L22499` → after: `L21848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L21848) · [Before (L22474-L22499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22474-L22499)

```diff
-             };
-           for (const MR in QR) QR[MR].firebaseConfig && (QR[MR].firebaseConfig.authDomain = "bloxd-ee1aa.firebaseapp.com");
-           RR.c.localGameName && void 0 === QR[RR.c.localGameName] && (QR[RR.c.localGameName] = {
-             ...gI.d,
-             title: RR.c.localGameName
-           });
-           const TR = {
-             "PBIhIlqvK-D1VhspOCUNZ": {
-               title: "\ud83c\udf3eGrow & Farm",
-               smallPicture: "bloxd_simulator_thumbnail_small",
-               largePicture: "bloxd_simulator_thumbnail_large"
-             },
-             "EhfHqCzt4B0-y-MWhBfRj": {
-               title: "Dungeons",
-               smallPicture: "bloxd_dungeon_thumbnail_small",
-               largePicture: "bloxd_dungeon_thumbnail_large"
- ... (10 more removed lines; see GitHub link above)
+               Hs = [...Bj(), ...null === vs ? [] : [vs]]
```

#### 923. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22501` → after: `L21850-L21955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21850-L21955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L21850-L21955) · [Before (L22501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22501)

```diff
-           };
+             return Hs
+           }
+ 
+           function Qs() {
+             if (null !== Hs && null !== vs) {
+               const ss = vs;
+               Hs = Hs.filter((ds => ds !== ss)), vs = null
+             }
+           }
+ 
+           function ks(ss, ds) {
+             const xs = qj(ss.snapshot);
+             return {
+               at: ss.visible ? ss.beatAt : ds,
+               client: ss.client,
+               visible: ss.visible,
+ ... (90 more added lines; see GitHub link above)
```

#### 924. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22505` → after: `L21974-L22011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R21974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L21974-L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L21974-L22011) · [Before (L22505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22505)

```diff
-             return null !== (RI = (0, WI.c)(QR, II)) && void 0 !== RI ? RI : null
+             null === (ss = cs) || void 0 === ss || ss.close(), cs = null, Xs.m.removeItem(qs), Xs.i.removeItem(Ks)
+           }
+ 
+           function rj() {
+             const ss = gs;
+             if (null === ss || bs) return;
+             const ds = (0, rs.peekVisitSessionId)(),
+               xs = {
+                 v: 1,
+                 page: ps,
+                 client: ss.client,
+                 startedAt: ss.startedAt,
+                 beatAt: Date.now(),
+                 visible: "visible" === document.visibilityState,
+                 snapshot: {
+                   ...Lj(),
+ ... (22 more added lines; see GitHub link above)
```

#### 925. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22509-L22510` → after: `L22015-L22019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22015-L22019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22015-L22019) · [Before (L22509-L22510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22509-L22510)

```diff
-             var RI, sI;
-             return null !== (RI = null === (sI = eR(II)) || void 0 === sI ? void 0 : sI.shaderPackPolicy) && void 0 !== RI ? RI : "strict"
+             let {
+               renderDistance: ds,
+               renderDistanceVertical: xs
+             } = ss;
+             return "number" === typeof ds && "number" === typeof xs ? [ds, xs] : null
```

#### 926. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22512-L22535` → after: `L22021-L22059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22021-L22059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22021-L22059) · [Before (L22512-L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22512-L22535)

```diff
-         }, , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => WI
-           });
-           const WI = {
-             type: "Parkour",
-             title: "game:bloxdHop",
-             description: "game:bloxdHopDescription",
-             smallPicture: "bloxd_bloxdhop_thumbnail_small",
-             largePicture: "bloxd_bloxdhop_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
- ... (8 more removed lines; see GitHub link above)
+ 
+           function Nj() {
+             const ss = gs;
+             return null === ss ? {
+               client: null,
+               playedS: null,
+               snapshot: Lj()
+             } : {
+               client: ss.client,
+               playedS: Math.round((Date.now() - ss.startedAt) / 1e3),
+               snapshot: {
+                 ...Lj(),
+                 ...Kj(ss)
+               }
+             }
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 927. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22537-L22552` → after: `L22061-L22063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22061-L22063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22061-L22063) · [Before (L22537-L22552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22537-L22552)

```diff
-         }, , , , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => WI
-           });
-           const WI = {
-             type: "Simulator",
-             title: "Fishing",
-             description: "A relaxing fishing game, set on a string of unique islands. Explore, catch fish, and discover the secrets of this mysterious land.",
-             smallPicture: "bloxd_fishing_thumbnail_small_v2",
-             largePicture: "bloxd_fishing_thumbnail_large_v2",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19",
-             shaderPackPolicy: "allow"
+ 
+           function Vj(ss) {
+             return Math.round(ss / Os * 10) / 10
```

#### 928. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22554-L22571` → after: `L22065-L22077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22065-L22077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22065-L22077) · [Before (L22554-L22571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22554-L22571)

```diff
-         }, , , , (II, RI, sI) => {
-           sI.d(RI, {
-             d: () => WI
-           });
-           const WI = {
-             type: "Minigames",
-             title: "Minigames",
-             description: "Never-ending rapid-fire minigames! Who can get the highest win streak?",
-             smallPicture: "bloxd_arcadeMode_thumbnail_small_2",
-             largePicture: "bloxd_arcadeMode_thumbnail_large_2",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-02-03T13:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (2 more removed lines; see GitHub link above)
+ 
+           function Fj() {
+             if (null === cs && "undefined" !== typeof BroadcastChannel) try {
+               const ss = new BroadcastChannel(is);
+               ss.onmessage = ds => {
+                 var xs;
+                 (null === (xs = ds.data) || void 0 === xs ? void 0 : xs.ask) === ps && ss.postMessage({
+                   alive: ps
+                 })
+               }, cs = ss
+             } catch (ss) {
+               console.warn("Couldn't open the page kill channel", ss)
+             }
```

#### 929. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22573` → after: `L22079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22079) · [Before (L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22573)

```diff
-         }, , , , , , (II, RI, sI) => {
+         }, , , , , , , , (ss, ds, xs) => {
```

#### 930. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22575` → after: `L22081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22081) · [Before (L22575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22575)

```diff
-             d: () => WI
+             f: () => fs
```

#### 931. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22577-L22595` → after: `L22083-L22085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22083-L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22083-L22085) · [Before (L22577-L22595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22577-L22595)

```diff
-           const WI = {
-             type: "Other",
-             title: "Bloxd",
-             description: "An example game",
-             smallPicture: "bloxd_testGame_thumbnail_small",
-             largePicture: "bloxd_testGame_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-               projectId: "bloxd-ee1aa",
-               storageBucket: "bloxd-ee1aa.appspot.com",
-               messagingSenderId: "758847442742",
-               appId: "1:758847442742:web:c4da997feab243cbf02d97",
- ... (3 more removed lines; see GitHub link above)
+           let fs = function() {
+             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+             return crypto.getRandomValues(new Uint8Array(ss)).reduce(((ss, ds) => ss += (ds &= 63) < 36 ? ds.toString(36) : ds < 62 ? (ds - 26).toString(36).toUpperCase() : ds > 62 ? "-" : "_"), "")
```

#### 932. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22597-L22599` → after: `L22087-L22097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22087-L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22087-L22097) · [Before (L22597-L22599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22597-L22599)

```diff
-         }, , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             c: () => WI
+         }, , , , , , , , (ss, ds, xs) => {
+           xs.r(ds), xs.d(ds, {
+             CONNECTED_ACTIVITY_REFRESH_MS: () => Xs,
+             VISIT_SESSION_EXPIRY_MS: () => Ys,
+             getLastInputAtMs: () => us,
+             getVisitSessionId: () => Vs,
+             isVisitKeptByGameServer: () => Os,
+             onVisitSessionGameServerConnected: () => is,
+             onVisitStarted: () => Ls,
+             peekVisitSessionId: () => Fs,
+             setupVisitSessionTracking: () => gs
```

#### 933. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22601-L22621` → after: `L22099-L22118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22099-L22118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22099-L22118) · [Before (L22601-L22621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22601-L22621)

```diff
-           const WI = {
-             type: "Other",
-             title: "Test Gym",
-             description: "Test Gyms, for all your arbitrary testing needs!",
-             smallPicture: "bloxd_testGame_thumbnail_small_2",
-             largePicture: "bloxd_testGame_thumbnail_large_2",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             listedVariations: ["testGym_empty", "testGym_mobs", "testGym_mobs_and_worldgen", "testGym_imported_mobs", "testGym_schematic", "testGym_enchant_fragment_shader", "testGym_enchant_item_drops", "testGym_enchant_bot_armour", "testGym_void", "testGym_nametag_occlusion", " … [truncated]
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-               projectId: "bloxd-ee1aa",
-               storageBucket: "bloxd-ee1aa.appspot.com",
-               messagingSenderId: "758847442742",
- ... (5 more removed lines; see GitHub link above)
+           var fs = xs(1026),
+             Bs = xs(1037),
+             Gs = xs(31);
+           const Ys = 3e5,
+             Xs = 3e4,
+             rs = 3e4,
+             Es = {
+               idStorageKey: "visitSessionId",
+               lastActivityStorageKey: "visitSessionLastActivityMs",
+               expiryMs: Ys
+             };
+           let qs = null,
+             Ns = null,
+             Ks = !1;
+           const ws = [];
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 934. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22623-L22651` → after: `L22120-L22134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22120-L22134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22120-L22134) · [Before (L22623-L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22623-L22651)

```diff
-         }, , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             c: () => WI
-           });
-           const WI = {
-             type: "Shooting",
-             title: "game:cubeWarfare",
-             description: "game:cubeWarfareDescription",
-             smallPicture: "bloxd_warfare_thumbnail_small_gun",
-             largePicture: "bloxd_warfare_thumbnail_large_gun",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-05-06T12:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (13 more removed lines; see GitHub link above)
+ 
+           function Vs() {
+             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gs.m;
+             const ds = (0, Bs.d)(ss, Es),
+               xs = null !== ds && (0, Bs.h)(ss, Es),
+               Ys = xs ? ds : (0, fs.f)();
+             (0, Bs.m)(ss, Es, Ys);
+             const Xs = Ks ? "return" : "load";
+             if (Ks = !0, !xs)
+               for (const fs of ws) try {
+                 fs(Ys, Xs)
+               } catch (rs) {
+                 console.error("Visit started listener failed", rs)
+               }
+             return Ys
```

#### 935. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22653-L22675` → after: `L22136-L22140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22136-L22140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22136-L22140) · [Before (L22653-L22675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22653-L22675)

```diff
-         }, , , (II, RI, sI) => {
-           sI.d(RI, {
-             c: () => WI
-           });
-           const WI = {
-             type: "Tower",
-             title: "game:evilTower",
-             description: "game:evilTowerDescription",
-             smallPicture: "bloxd_eviltower_thumbnail_small",
-             largePicture: "bloxd_eviltower_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
- ... (7 more removed lines; see GitHub link above)
+ 
+           function Fs() {
+             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gs.m;
+             const ds = (0, Bs.d)(ss, Es);
+             return null !== ds && (0, Bs.h)(ss, Es) ? ds : null
```

#### 936. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22677-L22702` → after: `L22142-L22150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22142-L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22142-L22150) · [Before (L22677-L22702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22677-L22702)

```diff
-         }, , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             e: () => WI
-           });
-           const WI = {
-             type: "Survival",
-             title: "game:oneBlock",
-             description: "game:oneBlockDescription",
-             smallPicture: "bloxd_oneblock_thumbnail_small_1",
-             largePicture: "bloxd_oneblock_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-06-23T11:00:00Z")
-             }, {
-               type: "popular"
- ... (10 more removed lines; see GitHub link above)
+ 
+           function is(ss) {
+             let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gs.m;
+             ps(), (0, Bs.k)(ds, Es);
+             const xs = setInterval((() => {
+               ss() ? (0, Bs.h)(ds, Es) ? (0, Bs.k)(ds, Es) : Vs(ds) : qs === xs && ps()
+             }), Xs);
+             return qs = xs, () => {
+               qs === xs && ps()
```

#### 937. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22705` → after: `L22153-L22189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22153-L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22153-L22189) · [Before (L22705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22705)

```diff
-         }, , , , , , (II, RI, sI) => {
+ 
+           function Os() {
+             return null !== qs
+           }
+ 
+           function ps() {
+             null !== qs && (clearInterval(qs), qs = null)
+           }
+ 
+           function us() {
+             return Ns
+           }
+ 
+           function gs() {
+             Vs();
+             const ss = () => {
+ ... (21 more added lines; see GitHub link above)
```

#### 938. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22707` → after: `L22191-L22194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22191-L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22191-L22194) · [Before (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22707)

```diff
-             b: () => WI
+             d: () => Bs,
+             h: () => Gs,
+             k: () => Ys,
+             m: () => Xs
```

#### 939. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22709-L22722` → after: `L22196-L22225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22196-L22225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22196-L22225) · [Before (L22709-L22722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22709-L22722)

```diff
-           const WI = {
-             type: "Adventure",
-             title: "Skyblock",
-             description: "game:skyblockDescription",
-             smallPicture: "skyblock_thumbnail_small",
-             largePicture: "skyblock_thumbnail_large",
-             canCreateCustomLobbies: !1,
-             thumbnailUseLongRatio: !0,
-             useRejoinLastLobbyButton: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: sI(1077).f
-             }],
-             additionalMetaTags: []
+           var fs = xs(456);
+ 
+           function Bs(ss, ds) {
+             const xs = ss.getItem(ds.idStorageKey);
+             return "string" === typeof xs && (0, fs.kd)(xs) ? xs : null
+           }
+ 
+           function Gs(ss, ds) {
+             const xs = ss.getItem(ds.lastActivityStorageKey);
+             return !("number" !== typeof xs || !Number.isFinite(xs)) && Date.now() - xs <= ds.expiryMs
+           }
+ 
+           function Ys(ss, ds) {
+             ss.setItem(ds.lastActivityStorageKey, Date.now())
+           }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 940. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22728-L22763` → after: `L22230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22230) · [Before (L22728-L22763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22728-L22763)

```diff
-           });
-           const WI = new Date("2026-10-16T14:00:00Z"),
-             QI = new Date("2026-11-02T14:00:00Z");
-           new Date("2026-11-06T15:00:00Z")
-         }, , , (II, RI, sI) => {
-           sI.d(RI, {
-             c: () => WI
-           });
-           const WI = {
-             type: "Arena",
-             title: "game:skyWars",
-             description: "game:skyWarsDescription",
-             smallPicture: "bloxd_skywars_thumbnail_small",
-             largePicture: "bloxd_skywars_thumbnail_large",
-             videoPreview: "bloxd_skywars_preview_video",
-             thumbnailUseLongRatio: !1,
- ... (20 more removed lines; see GitHub link above)
+           })
```

#### 941. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22766` → after: `L22233-L22240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22233-L22240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22233-L22240) · [Before (L22766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22766)

```diff
-             c: () => WI
+             c: () => rs,
+             g: () => Gs,
+             j: () => Xs,
+             n: () => Bs,
+             p: () => Ys,
+             s: () => Ns,
+             w: () => qs,
+             y: () => Es
```

#### 942. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22768-L22779` → after: `L22242-L22248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22242-L22248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22242-L22248) · [Before (L22768-L22779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22768-L22779)

```diff
-           const WI = {
-             type: "Building",
-             title: "game:plots",
-             description: "game:plotsDescription",
-             smallPicture: "bloxd_plots_thumbnail_small_1",
-             largePicture: "bloxd_plots_thumbnail_large_1",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !0,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19",
-             shaderPackPolicy: "allow"
+           var fs = xs(750);
+ 
+           function Bs(ss) {
+             var ds, xs;
+             let Bs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xs();
+             const [Gs, rs] = null !== (ds = null === (xs = Ys(Bs, ss)) || void 0 === xs ? void 0 : xs.split(":")) && void 0 !== ds ? ds : [];
+             return Gs === String(fs.b) && void 0 !== rs ? rs : null
```

#### 943. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22781-L22798` → after: `L22250-L22255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22250-L22255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22250-L22255) · [Before (L22781-L22798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22781-L22798)

```diff
-         }, , , , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => WI
-           });
-           const WI = {
-             type: "Arena",
-             title: "game:pirates",
-             description: "game:piratesDescription",
-             smallPicture: "bloxd_pirates_thumbnail_small_2",
-             largePicture: "bloxd_pirates_thumbnail_large_2",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-07-01T09:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (2 more removed lines; see GitHub link above)
+ 
+           function Gs(ss, ds) {
+             let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xs();
+             try {
+               null === xs || void 0 === xs || xs.setItem(ss, `${String(fs.b)}:${ds}`)
+             } catch {}
```

#### 944. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22800` → after: `L22257-L22299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22257-L22299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22257-L22299) · [Before (L22800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22800)

```diff
-         }, , , , (II, RI, sI) => {
+ 
+           function Ys(ss, ds) {
+             try {
+               var xs;
+               return null !== (xs = null === ss || void 0 === ss ? void 0 : ss.getItem(ds)) && void 0 !== xs ? xs : null
+             } catch {
+               return null
+             }
+           }
+ 
+           function Xs() {
+             try {
+               return window.localStorage
+             } catch {
+               return null
+             }
+ ... (27 more added lines; see GitHub link above)
```

#### 945. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22802` → after: `L22301-L22310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22301-L22310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22301-L22310) · [Before (L22802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22802)

```diff
-             c: () => WI
+             C: () => ws,
+             e: () => us,
+             i: () => Os,
+             k: () => Fs,
+             l: () => is,
+             n: () => ps,
+             r: () => Ns,
+             v: () => qs,
+             w: () => Vs,
+             z: () => Ls
```

#### 946. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22804-L22823` → after: `L22312-L22368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22312-L22368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22312-L22368) · [Before (L22804-L22823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22804-L22823)

```diff
-           const WI = {
-             type: "Arena",
-             title: "game:rocketSpleef",
-             description: "Fire rockets and be the last one standing",
-             smallPicture: "bloxd_rocketspleef_thumbnail_small_1",
-             largePicture: "bloxd_rocketspleef_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             customLobbyCustomSchematicLimit: 10,
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-               projectId: "bloxd-ee1aa",
-               storageBucket: "bloxd-ee1aa.appspot.com",
-               messagingSenderId: "758847442742",
- ... (4 more removed lines; see GitHub link above)
+           var fs, Bs = xs(1058),
+             Gs = xs(1064),
+             Ys = xs(849),
+             Xs = xs(1045);
+           const rs = "bloxdDiagClaim";
+ 
+           function Es(ss, ds) {
+             if (null === ss) return null;
+             let xs;
+             try {
+               xs = JSON.parse(ss)
+             } catch {
+               return null
+             }
+             if ("object" !== typeof xs || null === xs) return null;
+             const {
+ ... (41 more added lines; see GitHub link above)
```

#### 947. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22825-L22840` → after: `L22370-L22374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22370-L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22370-L22374) · [Before (L22825-L22840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22825-L22840)

```diff
-         }, , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             c: () => WI
-           });
-           const WI = {
-             type: "Minigames",
-             title: "game:luckyTowers",
-             description: "Put the odds in your favour to be the last player standing!",
-             smallPicture: "bloxd_luckytowers_thumbnail_small_1",
-             largePicture: "bloxd_luckytowers_thumbnail_large_1",
-             videoPreview: "bloxd_luckytowers_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+ 
+           function is() {
+             var ss;
+             let ds = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks;
+             return null !== (ss = null === ds || void 0 === ds ? void 0 : ds.arm.renderer) && void 0 !== ss ? ss : null
```

#### 948. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22842-L22858` → after: `L22376-L22380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22376-L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22376-L22380) · [Before (L22842-L22858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22842-L22858)

```diff
-         }, , , , (II, RI, sI) => {
-           sI.d(RI, {
-             c: () => WI
-           });
-           const WI = {
-             type: "Lucky Block",
-             title: "game:luckyBattlegrounds",
-             description: "game:luckyBattlegroundsDescription",
-             smallPicture: "bloxd_luckybattlegrounds_thumbnail_small_2",
-             largePicture: "bloxd_luckybattlegrounds_thumbnail_large_2",
-             videoPreview: "bloxd_luckybattlegrounds_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "luckyblockbattle",
-             additionalMetaTags: [],
- ... (1 more removed lines; see GitHub link above)
+ 
+           function Os(ss) {
+             var ds;
+             let xs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ks;
+             return null !== (ds = null === xs || void 0 === xs ? void 0 : xs.arm.clientOptions[ss]) && void 0 !== ds ? ds : null
```

#### 949. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22860` → after: `L22382-L22400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22382-L22400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22382-L22400) · [Before (L22860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22860)

```diff
-         }, , , , , , , (II, RI, sI) => {
+ 
+           function ps() {
+             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ns;
+             return !0 === (null === ss || void 0 === ss ? void 0 : ss.arm.faro)
+           }
+ 
+           function us(ss) {
+             return null === ss ? [] : [{
+               abTestName: Ys.Gb.diagRule,
+               bucket: ss.ruleId.replace(/[.@]/g, "_")
+             }, {
+               abTestName: Ys.Gb.diagArm,
+               bucket: ss.arm.armId
+             }, {
+               abTestName: Ys.Gb.diagClaim,
+               bucket: ss.claimId
+ ... (3 more added lines; see GitHub link above)
```

#### 950. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22864-L22886` → after: `L22404-L22408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22404-L22408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22404-L22408) · [Before (L22864-L22886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22864-L22886)

```diff
-           const WI = {
-             type: "Minigames",
-             title: "game:doodleCube",
-             description: "game:doodleCubeDescription",
-             smallPicture: "bloxd_doodle_thumbnail_small",
-             largePicture: "bloxd_doodle_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             listedVariations: ["doodle_solo", "doodle_duo"],
-             variationThumbnailUseBigRatio: !0,
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-               projectId: "bloxd-ee1aa",
-               storageBucket: "bloxd-ee1aa.appspot.com",
- ... (7 more removed lines; see GitHub link above)
+           var fs = xs(842),
+             Bs = xs(846);
+ 
+           function Gs(ss) {
+             return "object" === typeof ss && null !== ss && !Array.isArray(ss)
```

#### 951. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22888-L22912` → after: `L22410-L22487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22410-L22487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22410-L22487) · [Before (L22888-L22912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22888-L22912)

```diff
-         }, , , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             c: () => WI
-           });
-           const WI = {
-             type: "Roleplay",
-             title: "game:greenville",
-             description: "game:greenvilleDescription",
-             smallPicture: "bloxd_greenville_thumbnail_small_1",
-             largePicture: "bloxd_greenville_thumbnail_large_1",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-11-27T16:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (9 more removed lines; see GitHub link above)
+ 
+           function Ys(ss, ds) {
+             return ss.includes(ds)
+           }
+           class Xs {
+             constructor(ss, ds, xs) {
+               this.fields = ss, this.where = ds, this.errors = xs
+             }
+             fail(ss) {
+               this.errors.push(`${this.where}${ss}`)
+             }
+             onlyKnown(ss) {
+               for (const ds of Object.keys(this.fields)) ss.includes(ds) || this.fail(`unknown field ${JSON.stringify(ds)}`)
+             }
+             has(ss) {
+               return void 0 !== this.fields[ss]
+ ... (62 more added lines; see GitHub link above)
```

#### 952. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22915-L22940` → after: `L22490-L22505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22490-L22505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22490-L22505) · [Before (L22915-L22940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22915-L22940)

```diff
-         }, , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => WI
-           });
-           const WI = {
-             type: "Arena",
-             title: "game:bedwars",
-             description: "",
-             smallPicture: "bloxd_bedwars_thumbnail_small_2",
-             largePicture: "bloxd_bedwars_thumbnail_large_2",
-             videoPreview: "bloxd_bedwars_preview_video_2",
-             thumbnailUseLongRatio: !0,
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             listedVariations: ["bedwars_4v4v4v4", "bedwars_trio", "bedwars_duo", "bedwars_solo", "bedwars_4v4", "bedwars_1v1"],
-             variationThumbnailUseBigRatio: !0,
- ... (10 more removed lines; see GitHub link above)
+           const rs = ["js", "wasm"];
+           Es = fs.l, Es.filter((ss => ss !== Bs.e));
+           var Es;
+           var qs = xs(1060);
+           const Ns = /^[a-z0-9][a-z0-9._@-]{0,63}$/,
+             Ks = /^[a-z0-9_-]{1,16}$/;
+ 
+           function ws(ss) {
+             const ds = Object.keys(qs.e);
+             ss.onlyKnown(ds);
+             const xs = {};
+             for (const fs of ds) {
+               const ds = ss.oneOf(fs, qs.e[fs].values);
+               null !== ds && (xs[fs] = ds)
+             }
+             return xs
```

#### 953. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22942-L22962` → after: `L22507-L22516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22507-L22516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22507-L22516) · [Before (L22942-L22962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22942-L22962)

```diff
-         }, , , (II, RI, sI) => {
-           sI.d(RI, {
-             c: () => WI
-           });
-           const WI = {
-             type: "Minigames",
-             title: "game:murderMystery",
-             description: "game:murderMysteryDescription",
-             smallPicture: "bloxd_mudermystery_thumbnail_small",
-             largePicture: "bloxd_mudermystery_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
- ... (5 more removed lines; see GitHub link above)
+ 
+           function Ls(ss, ds) {
+             var xs, fs;
+             return ss.onlyKnown(["armId", "faro", "topics", "client", "renderer", "clientOptions"]), {
+               armId: null !== ds && void 0 !== ds ? ds : ss.string("armId", Ks),
+               faro: null === (xs = ss.boolean("faro")) || void 0 === xs || xs,
+               topics: null !== (fs = ss.list("topics", qs.m, qs.m.length, 0)) && void 0 !== fs ? fs : [],
+               client: ss.oneOf("client", rs),
+               renderer: ss.oneOf("renderer", qs.p),
+               clientOptions: ws(ss.object("clientOptions"))
```

#### 954. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22965` → after: `L22519-L22536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22519-L22536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22519-L22536) · [Before (L22965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22965)

```diff
-         }, , , , , , , (II, RI, sI) => {
+ 
+           function Vs(ss) {
+             var ds;
+             if (!Gs(ss)) return null;
+             const xs = [],
+               fs = new Xs(ss, "", xs);
+             fs.onlyKnown(["claimId", "ruleId", "arm", "perClientLines", "iosCapOverride", "expMs"]);
+             const Bs = {
+               claimId: fs.string("claimId", qs.d),
+               ruleId: fs.string("ruleId", Ns),
+               arm: Ls(fs.object("arm"), null),
+               perClientLines: fs.whole("perClientLines", 1, qs.i),
+               iosCapOverride: null !== (ds = fs.boolean("iosCapOverride")) && void 0 !== ds && ds,
+               expMs: fs.whole("expMs", 0, Number.MAX_SAFE_INTEGER)
+             };
+             return xs.length > 0 ? null : Bs
+ ... (2 more added lines; see GitHub link above)
```

#### 955. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22967` → after: `L22538-L22542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22538-L22542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22538-L22542) · [Before (L22967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22967)

```diff
-             c: () => WI
+             d: () => Xs,
+             e: () => Gs,
+             i: () => Ys,
+             m: () => fs,
+             p: () => Bs
```

#### 956. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22969-L22981` → after: `L22544-L22582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22544-L22582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22544-L22582) · [Before (L22969-L22981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22969-L22981)

```diff
-           const WI = {
-             type: "Parkour",
-             title: "game:hideAndSeek",
-             description: "game:hideAndSeekDescription",
-             smallPicture: "bloxd_hideandseek_thumbnail_small",
-             largePicture: "bloxd_hideandseek_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
-           }
-         }, , , , , (II, RI, sI) => {
+           const fs = ["renderlite", "renderprobe", "frame", "webgpuloss", "scroll", "look", "memory", "leavecover", "boards", "menu"],
+             Bs = ["lite", "webgl2"],
+             Gs = {
+               terrainFetch: {
+                 renderer: "lite",
+                 values: ["texture", "storage"]
+               },
+               indirectDraws: {
+                 renderer: "lite",
+                 values: ["off", "on"]
+               },
+               sceneDepth: {
+                 renderer: "lite",
+                 values: ["off", "on"]
+               },
+               skyOrder: {
+ ... (23 more added lines; see GitHub link above)
```

#### 957. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L22985-L23021` → after: `L22587-L22588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22587-L22588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22587-L22588) · [Before (L22985-L23021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L22985-L23021)

```diff
-           const WI = {
-             type: "Survival",
-             title: "game:sandbox",
-             description: "",
-             smallPicture: "bloxd_peaceful_thumbnail_small",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !0,
-             additionalMetaTags: [],
-             variationThumbnailUseBigRatio: !0,
-             customLobbyCustomSchematicLimit: 1,
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-               projectId: "bloxd-ee1aa",
-               storageBucket: "bloxd-ee1aa.appspot.com",
-               messagingSenderId: "758847442742",
- ... (21 more removed lines; see GitHub link above)
+           const fs = "/index/diag/match",
+             Bs = ["webgpuLoss", "decline", "pageKill", "reloadOntoJs", "noTerrain"]
```

#### 958. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23024` → after: `L22591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22591) · [Before (L23024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23024)

```diff
-             d: () => WI
+             c: () => ws
```

#### 959. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23026-L23036` → after: `L22593-L22613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22593-L22613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22593-L22613) · [Before (L23026-L23036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23026-L23036)

```diff
-           const WI = {
-             type: "Shooting",
-             title: "game:paintball",
-             description: "Paint the town red... or whatever colour you'd like!",
-             smallPicture: "bloxd_painball_thumbnail_small_1",
-             largePicture: "bloxd_painball_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           var fs = xs(1060),
+             Bs = xs(1052);
+ 
+           function Gs(ss) {
+             return [...null === ss.client ? [] : [{
+               setting: "client",
+               value: ss.client
+             }], ...null === ss.renderer ? [] : [{
+               setting: "renderer",
+               value: ss.renderer
+             }], ...Object.entries(ss.clientOptions).map((ss => {
+               let [ds, xs] = ss;
+               return {
+                 setting: ds,
+                 value: xs
+               }
+ ... (5 more added lines; see GitHub link above)
```

#### 960. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23043-L23060` → after: `L22616-L22618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22616-L22618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22616-L22618) · [Before (L23043-L23060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23043-L23060)

```diff
-             type: "Minigames",
-             title: "Natural Disaster",
-             description: "Be the last player standing in the apocalypse!",
-             largePicture: "bloxd_naturaldisasters_thumbnail_large",
-             smallPicture: "bloxd_naturaldisasters_thumbnail_small",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2025-09-12T09:00:00Z")
-             }, {
-               type: "newMap",
-               dateAdded: new Date("2025-09-12T09:00:00Z")
-             }],
-             countdownInformation: {
-               type: "releaseCountdown",
-               previewText: "general:comingSoon",
- ... (2 more removed lines; see GitHub link above)
+               override: "renderer override",
+               setting: "saved WebGPU setting",
+               pack: "shader pack"
```

#### 961. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23062-L23064` → after: `L22620-L22623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22620-L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22620-L22623) · [Before (L23062-L23064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23062-L23064)

```diff
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: ""
+             rs = ["none", "not_requested", "compatibility_mode"];
+ 
+           function Es(ss) {
+             return "missing" in ss ? "no renderer runs" : `drew ${ss.backend}${rs.includes(ss.reason)?"":`: ${ss.reason}`}`
```

#### 962. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23066-L23082` → after: `L22625-L22647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22625-L22647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22625-L22647) · [Before (L23066-L23082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23066-L23082)

```diff
-         }, , , , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => WI
-           });
-           const WI = {
-             type: "Horror",
-             title: "game:ninetyNineNightsEscapeTheForest",
-             description: "game:ninetyNineNightsDescription",
-             smallPicture: "bloxd_99_nights_thumbnail_small_v4",
-             largePicture: "bloxd_99_nights_thumbnail_large_v4",
-             videoPreview: "bloxd_99_nights_preview_video_2",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "escape-the-forest",
-             additionalMetaTags: [],
- ... (1 more removed lines; see GitHub link above)
+ 
+           function qs(ss, ds, xs, Bs) {
+             return Gs(ss).map((ss => {
+               let Gs, {
+                 setting: rs,
+                 value: qs
+               } = ss;
+               return Gs = "client" === rs ? ds.client === qs ? null : `played ${ds.client}: ${ds.reason}` : "js" === ds.client ? "played js" : "renderer" === rs ? function(ss, ds) {
+                 if (null === ds) return "no renderer build";
+                 if (!("missing" in ds) && ds.backend === Ys(ss)) return null;
+                 const xs = "missing" in ds ? void 0 : Xs[ds.source];
+                 return void 0 === xs ? Es(ds) : `${xs}, ${Es(ds)}`
+               }(qs, xs) : function(ss, ds, xs, Bs) {
+                 if (null === xs) return "no renderer build";
+                 if ("missing" in xs || xs.backend !== Ys(fs.e[ss].renderer)) return Es(xs);
+                 const Gs = new URLSearchParams(Bs).get(ss);
+ ... (7 more added lines; see GitHub link above)
```

#### 963. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23084-L23101` → after: `L22649-L22660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22649-L22660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22649-L22660) · [Before (L23084-L23101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23084-L23101)

```diff
-         }, , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             e: () => WI
-           });
-           const WI = {
-             type: "PvE",
-             title: "Last Stand",
-             description: "Hold out for as long as possible against endless waves!",
-             smallPicture: "LastStandThumbnail1",
-             largePicture: "LastStandThumbnailLarge1",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2025-07-29T11:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (2 more removed lines; see GitHub link above)
+ 
+           function Ns(ss) {
+             if (0 === ss.length) return null;
+             const ds = [],
+               xs = [];
+             for (const {
+                 setting: fs,
+                 value: Bs,
+                 lost: Gs
+               }
+               of ss) null === Gs ? ds.push(`${fs} ${Bs}`) : xs.push(`${fs} ${Bs} (${Gs})`);
+             return 0 === xs.length ? `diag arm applied: ${ds.join(", ")}` : `diag arm not applied: ${xs.join(", ")}${0===ds.length?"":`; applied: ${ds.join(", ")}`}`
```

#### 964. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23103-L23121` → after: `L22662-L22664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22662-L22664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22662-L22664) · [Before (L23103-L23121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23103-L23121)

```diff
-         }, , (II, RI, sI) => {
-           sI.d(RI, {
-             c: () => WI
-           });
-           const WI = {
-             type: "Parkour",
-             title: "game:rocketObby",
-             description: "Use rocket jumps to beat challenging maps!",
-             smallPicture: "bloxd_rocketobby_thumbnail_small_1",
-             largePicture: "bloxd_rocketobby_thumbnail_large_1",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             customLobbyCustomSchematicLimit: 1,
-             listedVariations: ["rocketParkour_sheep", "rocketParkour_january"],
- ... (3 more removed lines; see GitHub link above)
+ 
+           function Ks(ss, ds, xs, fs) {
+             return Ns(qs(ss, ds, xs, fs))
```

#### 965. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23124-L23139` → after: `L22711-L22712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22711-L22712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22711-L22712) · [Before (L23124-L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23124-L23139)

```diff
-           sI.d(RI, {
-             d: () => WI
-           });
-           const WI = {
-             type: "Arena",
-             title: "Bridge Battle",
-             description: "Build your team's bridge the fastest! Sabotage the other team with RPGs",
-             smallPicture: "bloxd_bridgeBattle_thumbnail_small_2",
-             largePicture: "bloxd_bridgeBattle_thumbnail_large_2",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-01-29T10:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
+           function fs(ss) {
+             return ss.includes("Android") && ss.includes("; wv)") && ss.includes("Chrome/")
```

#### 966. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23141-L23161` → after: `L22714-L22716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22714-L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22714-L22716) · [Before (L23141-L23161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23141-L23161)

```diff
-         }, , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             d: () => WI
-           });
-           const WI = {
-             type: "Duels",
-             title: "game:1v1Fights",
-             description: "",
-             smallPicture: "bloxd_ranked_pvp_thumbnail_small",
-             largePicture: "bloxd_ranked_pvp_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "ranked"
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
- ... (5 more removed lines; see GitHub link above)
+ 
+           function Bs(ss, ds) {
+             return /Android/.test(ss) || "Linux armv81" === ds
```

#### 967. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23165` → after: `L22724-L22729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22724-L22729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22724-L22729) · [Before (L23165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23165)

```diff
-             b: () => WI
+             c: () => Gs,
+             e: () => fs,
+             i: () => Bs,
+             m: () => rs,
+             p: () => Ks,
+             q: () => Es
```

#### 968. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23167-L23180` → after: `L22731-L22738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22731-L22738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22731-L22738) · [Before (L23167-L23180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23167-L23180)

```diff
-           const WI = {
-             type: "Tycoon",
-             title: "Tsunami Steal Brainrots",
-             description: "Get the best brainrots while avoiding the waves!",
-             smallPicture: "bloxd_tsunami_sixseven_thumbnail_small",
-             largePicture: "bloxd_tsunami_sixseven_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-03-24T12:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             shaderPackPolicy: "allow"
+           const fs = "___Secure-3PSIDMC",
+             Bs = "___Secure-3PSIDMCPT",
+             Gs = "guestTokenBackup",
+             Ys = `bloxd-${Gs}`;
+           let Xs = null;
+ 
+           function rs() {
+             return Xs
```

#### 969. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23182-L23196` → after: `L22740-L22742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22740-L22742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22740-L22742) · [Before (L23182-L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23182-L23196)

```diff
-         }, , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             d: () => WI
-           });
-           const WI = {
-             type: "Simulator",
-             title: "Work at a Restaurant",
-             description: "Work at a restaurant, serving customers and cooking food!",
-             smallPicture: "bloxd_cooking_thumbnail_small",
-             largePicture: "bloxd_cooking_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             shaderPackPolicy: "allow"
+ 
+           function Es(ss) {
+             Xs = ss
```

#### 970. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23198-L23216` → after: `L22744-L22760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22744-L22760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22744-L22760) · [Before (L23198-L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23198-L23216)

```diff
-         }, , , , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => WI
-           });
-           const WI = {
-             type: "PvE",
-             title: "DimensionZ",
-             description: " Deploy into intense PvPvE matches and loot valuable gear \u2014 but if you die, you lose it all. Extract safely to grow your base, stock up at the shop, and gear up for the next run.",
-             smallPicture: "extraction_thumbnail_small",
-             largePicture: "extraction_thumbnail_large",
-             canCreateCustomLobbies: !1,
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-04-10T11:00:00Z")
-             }],
- ... (3 more removed lines; see GitHub link above)
+ 
+           function qs(ss) {
+             if ("undefined" === typeof document) return null;
+             try {
+               for (const ds of document.cookie.split("; ")) {
+                 const xs = ds.indexOf("=");
+                 if (xs > 0 && ds.slice(0, xs) === ss) {
+                   const ss = ds.slice(xs + 1);
+                   try {
+                     return decodeURIComponent(ss)
+                   } catch {
+                     return ss
+                   }
+                 }
+               }
+             } catch {}
+ ... (1 more added lines; see GitHub link above)
```

#### 971. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23218-L23237` → after: `L22762-L22764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22762-L22764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22762-L22764) · [Before (L23218-L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23218-L23237)

```diff
-         }, , , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => WI
-           });
-           const WI = {
-             type: "Minigames",
-             title: "Snowball Forts",
-             description: "Team Ice vs Team Snow! Freeze the other team with snowballs to push the line, build snow walls and thaw your friends.",
-             smallPicture: "snowball_forts_thumbnail_small",
-             largePicture: "snowball_forts_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "limitedTimeGame"
-             }],
-             visibleBetweenDates: {
-               startDate: new Date("2026-12-17T12:00:00Z"),
- ... (4 more removed lines; see GitHub link above)
+ 
+           function Ns(ss) {
+             return "string" === typeof ss && "" !== ss && "undefined" !== ss ? ss : null
```

#### 972. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23239-L23253` → after: `L22766-L22788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22766-L22788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22766-L22788) · [Before (L23239-L23253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23239-L23253)

```diff
-         }, , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             d: () => WI
-           });
-           const WI = {
-             type: "Minigames",
-             title: "Car Dash",
-             description: "Weave through traffic, grab coins and power-ups, and see how far you can drive! Unlock new cars and beat the campaign.",
-             smallPicture: "bloxd_carDash_thumbnail_small",
-             largePicture: "bloxd_carDash_thumbnail_large",
-             urlGameNameWithoutVariation: "car-dash",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
+ 
+           function Ks(ss) {
+             var ds;
+             const xs = null !== (ds = Ns(qs(fs))) && void 0 !== ds ? ds : Ns(qs(Bs));
+             if (null !== xs) return xs;
+             try {
+               var Gs;
+               const ds = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.getItem(Ys)) && void 0 !== Gs ? Gs : null;
+               if (null === ds) return null;
+               try {
+                 return Ns(JSON.parse(ds))
+               } catch {
+                 return Ns(ds)
+               }
+             } catch {
+               return null
+ ... (7 more added lines; see GitHub link above)
```

#### 973. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23257` → after: `L22795-L22797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22795-L22797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22795-L22797) · [Before (L23257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23257)

```diff
-             d: () => WI
+             c: () => Xs,
+             e: () => Bs,
+             g: () => Ys
```

#### 974. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23259-L23268` → after: `L22799-L22828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22799-L22828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22799-L22828) · [Before (L23259-L23268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23259-L23268)

```diff
-           const WI = {
-             type: "Minigames",
-             title: "Simon Says",
-             description: "A simple Simon Says game.",
-             smallPicture: "bloxd_simon_says_thumbnail_small",
-             largePicture: "bloxd_simon_says_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
+           const fs = "wqMm7LRJ1jI9sp9B6bWKtsw3fJ7j";
+ 
+           function Bs(ss) {
+             let ds = "";
+             return ds += ss[26], ds += fs[9], ds += ss[10], ds += fs[24], ds += ss[15], ds += fs[23], ds += fs[19], ds += fs[16], ds += fs[7], ds += ss[4], ds += ss[12], ds += fs[11], ds += fs[3], ds += ss[31], ds += ss[27], ds += ss[9], ds += ss[29], ds += ss[7], ds += ss[16], d … [truncated]
+           }
+           const Gs = "-OUv0hdWLNE4_EvgagxGBAuuxA5zKtG_kc2KXpv-DupjG-OugR56GFbhNcz0WCQx3Mg7hm-4xA45nErR8275n2PDPQcDclD9mRRgyIAAigWD6xHFj3pSSJwo5XkPpRg3Fg9vEoD7KdcfwXva0SM6CspiVn4IzwFv_PrHcZS7LVXuNSBgC58QHGKxUAS";
+ 
+           function Ys(ss, ds, xs) {
+             let fs = "";
+             return fs += Gs[30], fs += ds[17], fs += Gs[12], fs += Gs[129], fs += Gs[11], fs += Gs[132], fs += Gs[6], fs += Gs[176], fs += xs[19], fs += ds[16], fs += Gs[65], fs += Gs[45], fs += Gs[67], fs += ds[4], fs += Gs[86], fs += ds[0], fs += ss[1], fs += Gs[146], fs += Gs[ … [truncated]
+           }
+ 
+           function Xs(ss) {
+             if (!ss || 250 !== ss.length) return null;
+             let ds = "";
+ ... (14 more added lines; see GitHub link above)
```

#### 975. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23272` → after: `L22831-L22833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22831-L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22831-L22833) · [Before (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23272)

```diff
-             b: () => WI
+             d: () => Bs,
+             h: () => fs,
+             j: () => Gs
```

#### 976. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23274-L23284` → after: `L22835-L22841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22835-L22841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22835-L22841) · [Before (L23274-L23284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23274-L23284)

```diff
-           const WI = {
-             type: "Minigames",
-             title: "game:knockout",
-             description: "game:knockoutDescription",
-             smallPicture: "bloxd_knockout_thumbnail_small",
-             largePicture: "bloxd_knockout_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           const Bs = 26;
+ 
+           function Gs(ss) {
+             var ds, xs, Gs;
+             const Ys = null !== (ds = null !== (xs = fs(ss)) && void 0 !== xs ? xs : null === (Gs = /\bVersion\/(\d+)/.exec(ss)) || void 0 === Gs ? void 0 : Gs[1]) && void 0 !== ds ? ds : null,
+               Xs = null === Ys ? NaN : parseInt(Ys, 10);
+             return Number.isNaN(Xs) || Xs < Bs ? null : Xs
```

#### 977. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23286` → after: `L22843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22843) · [Before (L23286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23286)

```diff
-         }, , , , , , , , (II, RI, sI) => {
+         }, , , , , (ss, ds, xs) => {
```

#### 978. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23288` → after: `L22845-L22850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22845-L22850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22845-L22850) · [Before (L23288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23288)

```diff
-             e: () => WI
+             e: () => qs,
+             f: () => Ls,
+             g: () => Fs,
+             k: () => Vs,
+             l: () => Ks,
+             m: () => is
```

#### 979. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23290-L23306` → after: `L22852-L22861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22852-L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22852-L22861) · [Before (L23290-L23306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23290-L23306)

```diff
-           const WI = {
-             type: "Shooting",
-             title: "game:clutch",
-             description: "game:clutchDescription",
-             smallPicture: "bloxd_clutch_thumbnail_small",
-             largePicture: "bloxd_clutch_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-04-22T12:00:00Z")
-             }, {
-               type: "updated",
-               dateAdded: new Date("2026-04-29T12:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
- ... (1 more removed lines; see GitHub link above)
+           var fs = xs(910),
+             Bs = xs(117),
+             Gs = xs(1103),
+             Ys = xs(1110);
+           const Xs = 27,
+             rs = 26;
+ 
+           function Es(ss) {
+             const ds = null === ss ? NaN : parseInt(ss, 10);
+             return Number.isNaN(ds) ? null : ds
```

#### 980. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23308-L23322` → after: `L22863-L22871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22863-L22871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22863-L22871) · [Before (L23308-L23322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23308-L23322)

```diff
-         }, , , (II, RI, sI) => {
-           sI.d(RI, {
-             d: () => WI
-           });
-           const WI = {
-             type: "Roleplay",
-             title: "Dress Up",
-             description: "Express yourself! Dress up your character to match the theme, then strut the catwalk and get voted on by other players.",
-             smallPicture: "bloxd_dress_up_thumbnail_small",
-             largePicture: "bloxd_dress_up_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19",
-             shaderPackPolicy: "allow"
+ 
+           function qs(ss, ds, xs, fs) {
+             if ("ios" !== ss) return !1;
+             if (xs) return function(ss) {
+               const ds = Es(ss);
+               return null === ds || ds >= Xs
+             }(fs);
+             const Bs = (0, Gs.j)(ds);
+             return null === Bs || Bs >= Xs
```

#### 981. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23324-L23342` → after: `L22873-L22875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22873-L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22873-L22875) · [Before (L23324-L23342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23324-L23342)

```diff
-         }, , , (II, RI, sI) => {
-           sI.d(RI, {
-             e: () => WI
-           });
-           const WI = {
-             type: "Arena",
-             title: "Sky Islands",
-             urlGameNameWithoutVariation: "sky-islands",
-             description: "Explore floating islands, mine resources, and battle for diamonds and glory!",
-             smallPicture: "bloxd_sky_islands_thumbnail_small",
-             largePicture: "bloxd_sky_islands_thumbnail_large",
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-05-08T12:00:00Z")
-             }],
-             thumbnailUseLongRatio: !1,
- ... (3 more removed lines; see GitHub link above)
+ 
+           function Ns(ss, ds, xs) {
+             return "ios" === ss && ds && Es(xs) === rs
```

#### 982. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23344` → after: `L22877-L22910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22877-L22910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22877-L22910) · [Before (L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23344)

```diff
-         }, , , , , , , (II, RI, sI) => {
+ 
+           function Ks() {
+             return (0, Bs.isMobileApp)() || void 0 !== window.ReactNativeWebView
+           }
+ 
+           function ws() {
+             return "undefined" !== typeof navigator && "gpu" in navigator
+           }
+ 
+           function Ls() {
+             try {
+               return ws() && (ss = (0, Bs.getOperatingSystem)(), ds = navigator.userAgent, xs = Ks(), Gs = Ys.c, Xs = fs.d.ios26_app_webgpu_hold_v1, qs(ss, ds, xs, Gs) || "webgl_hold" === Xs && Ns(ss, xs, Gs))
+             } catch {
+               return !1
+             }
+             var ss, ds, xs, Gs, Xs
+ ... (18 more added lines; see GitHub link above)
```

#### 983. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23346` → after: `L22912-L22914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22912-L22914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22912-L22914) · [Before (L23346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23346)

```diff
-             d: () => WI
+             b: () => Fs,
+             c: () => is,
+             f: () => us
```

#### 984. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23348-L23360` → after: `L22916-L22964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22916-L22964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22916-L22964) · [Before (L23348-L23360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23348-L23360)

```diff
-           const WI = {
-             type: "Simulator",
-             title: "Football",
-             description: "Two teams battle it out on the pitch!",
-             smallPicture: "bloxd_goalRush_thumbnail_small",
-             largePicture: "bloxd_goalRush_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             useRejoinLastLobbyButton: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-04-27T13:00:00Z")
-             }],
-             additionalMetaTags: []
+           var fs = xs(849),
+             Bs = xs(117),
+             Gs = xs(803),
+             Ys = xs(131),
+             Xs = xs(31);
+           const rs = "deviceId",
+             Es = "deviceInstalledAt",
+             qs = "iosVersion",
+             Ns = "mobileAppInstall",
+             Ks = "mobileAppIosVersion",
+             ws = /^\d+(\.\d+){0,2}$/;
+ 
+           function Ls(ss) {
+             const {
+               deviceId: ds,
+               installedAtMs: xs
+ ... (33 more added lines; see GitHub link above)
```

#### 985. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23364` → after: `L22968-L22971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22968-L22971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22968-L22971) · [Before (L23364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23364)

```diff
-             e: () => WI
+             b: () => Fs,
+             d: () => is,
+             e: () => Os,
+             g: () => Vs
```

#### 986. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23366-L23376` → after: `L22973-L22984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22973-L22984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22973-L22984) · [Before (L23366-L23376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23366-L23376)

```diff
-           const WI = {
-             type: "Simulator",
-             title: "Heroes vs Brainrots",
-             description: "Fight as heroes or brainrots in this free-for-all PvP arena.",
-             smallPicture: "bloxd_heroesvbrainrots_thumbnail_small",
-             largePicture: "bloxd_heroesvbrainrots_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           var fs = xs(447),
+             Bs = xs(1124),
+             Gs = xs(31),
+             Ys = xs(1128);
+           const Xs = "ios27WebGpuPause",
+             rs = "ios26AppPackPause",
+             Es = "shaderPackPauseNoticed",
+             qs = ["packNoticeDue", "webGpuNoticeDue", "bothNoticeDue", "paused"];
+ 
+           function Ns(ss, ds, xs, fs) {
+             return ss ? (Bs = ds, qs.includes(Bs) ? ds : xs ? fs ? "bothNoticeDue" : "packNoticeDue" : fs ? "webGpuNoticeDue" : null) : null;
+             var Bs
```

#### 987. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23378-L23395` → after: `L22986-L23016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R22986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L22986-L23016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L22986-L23016) · [Before (L23378-L23395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23378-L23395)

```diff
-         }, , , , (II, RI, sI) => {
-           sI.d(RI, {
-             c: () => WI
-           });
-           const WI = {
-             type: "PvE",
-             title: "Core Defenders",
-             description: "Mine for resources, build turrets, and jump into the heat of battle to defend the core from waves of enemies!",
-             smallPicture: "bloxd_core_defenders_thumbnail_small",
-             largePicture: "bloxd_core_defenders_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-05-20T14:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (2 more removed lines; see GitHub link above)
+           let Ks = null,
+             ws = null;
+ 
+           function Ls(ss) {
+             return "packsOnly" === ss ? rs : Xs
+           }
+ 
+           function Vs(ss) {
+             ws = ss;
+             try {
+               const ds = Ls(ss),
+                 xs = Gs.i.getItem(ds),
+                 Xs = "guard" === ss && (!0 === Gs.i.getItem(fs.Kc) || !0 === Gs.i.getItem(Ys.b)),
+                 rs = !(!0 === Gs.i.getItem(Es)) && !0 === Gs.i.getItem(Bs.b);
+               Ks = Ns(null !== ss, xs, rs, Xs), null !== Ks && Ks !== xs && ("guard" === ss && (Gs.i.removeItem(fs.Kc), Gs.i.removeItem(Ys.b)), Gs.i.setItem(ds, Ks))
+             } catch (ds) {
+ ... (15 more added lines; see GitHub link above)
```

#### 988. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23397` → after: `L23018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23018) · [Before (L23397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23397)

```diff
-         }, , (II, RI, sI) => {
+         }, , , , , , , , , (ss, ds, xs) => {
```

#### 989. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23401-L23414` → after: `L23022-L23023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23022-L23023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23022-L23023) · [Before (L23401-L23414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23401-L23414)

```diff
-           const WI = {
-             type: "Horror",
-             title: "game:containmentBreach",
-             description: "game:containmentBreachDescription",
-             smallPicture: "bloxd_containment_breach_thumbnail_small_red_eyes",
-             largePicture: "bloxd_containment_breach_thumbnail_large_red_eyes",
-             videoPreview: "bloxd_containment_breach_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "scpContainmentBreach",
-             additionalMetaTags: []
-           }
-         }, , (II, RI, sI) => {
+           const fs = "shaderPackActive"
+         }, , , , (ss, ds, xs) => {
```

#### 990. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23416` → after: `L23025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23025) · [Before (L23416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23416)

```diff
-             e: () => WI
+             b: () => fs
```

#### 991. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23418-L23429` → after: `L23027-L23037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23027-L23037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23027-L23037) · [Before (L23418-L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23418-L23429)

```diff
-           const WI = {
-             type: "Arena",
-             title: "PvP Civilisation",
-             description: "Climb the tier ladder by killing other players, become a PVP Pro and challenge the PVP God!",
-             smallPicture: "bloxd_pvp_civ_thumbnail_small",
-             largePicture: "bloxd_pvp_civ_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "pvp-civilization",
-             additionalMetaTags: [],
-             canCreateCustomLobbies: !1
+           const fs = "useWebGpu"
+         }, , , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => Bs
+           });
+           var fs = xs(1143);
+           const Bs = "undefined" !== typeof navigator && (Gs = navigator.userAgent, (0, fs.c)(Gs));
+           var Gs
+         }, , , , , , , (ss, ds, xs) => {
+           function fs(ss) {
+             return ss.includes("Firefox/")
```

#### 992. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23433` → after: `L23053-L23056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23053-L23056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23053-L23056) · [Before (L23433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23433)

```diff
-             e: () => WI
+             c: () => Ys,
+             e: () => fs,
+             g: () => Gs,
+             i: () => Bs
```

#### 993. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23435-L23444` → after: `L23058-L23078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23058-L23078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23058-L23078) · [Before (L23435-L23444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23435-L23444)

```diff
-           const WI = {
-             type: "Simulator",
-             title: "Eat To Grow",
-             description: "Eat blocks and players to become the biggest in the lobby!",
-             smallPicture: "eat_to_grow_thumbnail_small",
-             largePicture: "eat_to_grow_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
+           const fs = 30,
+             Bs = 10,
+             Gs = 120,
+             Ys = 5
+         }, , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             e: () => Ns,
+             i: () => Vs,
+             k: () => Fs,
+             l: () => Ls
+           });
+           var fs = xs(447),
+             Bs = xs(1163),
+             Gs = xs(1183),
+             Ys = xs(910),
+             Xs = xs(31),
+ ... (5 more added lines; see GitHub link above)
```

#### 994. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23446` → after: `L23080-L23121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23080-L23121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23080-L23121) · [Before (L23446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23446)

```diff
-         }, , , (II, RI, sI) => {
+ 
+           function qs() {
+             return {
+               cameraFOV: Gs.c,
+               cameraFOVPortrait: (0, rs.p)(),
+               joystickMode: "floating",
+               touchSpeedCurve: !0,
+               touchActionButtons: Es(),
+               autorun: !1,
+               jumpLock: !0,
+               touchEdgeGuard: "off" !== Ys.d.mobile_edge_guard_v1
+             }
+           }
+ 
+           function Ns() {
+             return "long" === Ys.d.mobile_edge_guard_v1
+ ... (26 more added lines; see GitHub link above)
```

#### 995. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23448` → after: `L23123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23123) · [Before (L23448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23448)

```diff
-             e: () => WI
+             c: () => Ns
```

#### 996. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23450-L23460` → after: `L23125-L23141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23125-L23141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23125-L23141) · [Before (L23450-L23460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23450-L23460)

```diff
-           const WI = {
-             type: "Horror",
-             title: "Backrooms",
-             description: "Delve into the endless yellow halls together and see how far you can get! You are not alone.",
-             smallPicture: "bloxd_backrooms_thumbnail_small",
-             largePicture: "bloxd_backrooms_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "backrooms",
-             additionalMetaTags: []
+           var fs = xs(912),
+             Bs = xs(117),
+             Gs = xs(31),
+             Ys = xs(1168);
+           const Xs = "mobile_action_buttons_v2_cohort",
+             rs = "ab_p_mobile_action_buttons_v1";
+           let Es = null;
+ 
+           function qs(ss) {
+             const ds = function() {
+               const ss = parseFloat(Gs.i.getItem(rs));
+               return ss >= 0 && ss < 1 ? (0, fs.b)({
+                 on: 1,
+                 off: 1
+               }, ss, "mobile_action_buttons_v1") : null
+             }();
+ ... (1 more added lines; see GitHub link above)
```

#### 997. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23462` → after: `L23143-L23159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23143-L23159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23143-L23159) · [Before (L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23462)

```diff
-         }, , , , , , , , , (II, RI, sI) => {
+ 
+           function Ns() {
+             if (null === Es) {
+               const ds = Gs.i.getItem(Xs);
+               "new" === (ss = ds) || "kept_on" === ss || "kept_off" === ss || "excluded" === ss ? Es = ds : (Es = qs(Ys.A), "new" !== Es || function() {
+                 const ss = Gs.i.setItem(Xs, "new");
+                 return Gs.i.removeItem(Xs), ss
+               }() || (Es = "excluded"), Ys.l.then(Ks))
+             }
+             var ss;
+             return Es
+           }
+ 
+           function Ks(ss) {
+             Es = qs(ss), Gs.i.setItem(Xs, Es) || "new" !== Es || (Es = "excluded")
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 998. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23464` → after: `L23161-L23171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23161-L23171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23161-L23171) · [Before (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23464)

```diff
-             e: () => WI
+             d: () => Zs,
+             f: () => us,
+             i: () => es,
+             l: () => zs,
+             o: () => Rs,
+             q: () => vs,
+             u: () => Us,
+             w: () => ls,
+             A: () => Cs,
+             E: () => cs,
+             H: () => os
```

#### 999. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23466-L23479` → after: `L23173-L23214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23173-L23214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23173-L23214) · [Before (L23466-L23479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23466-L23479)

```diff
-           const WI = {
-             title: "Escape the Forest",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["ninetyNineNights"]
-                 ]
-               ]
-             },
-             homeRowSize: 1.5,
-             y8AppId: "634d5cecb4439c4ae71e9d1f",
-             gameConfigOverrides: {
-               ninetyNineNights: {
-                 smallPicture: "bloxd_99_nights_thumbnail_large_v3"
+           var fs = xs(1094),
+             Bs = xs(1026),
+             Gs = xs(809),
+             Ys = xs(823),
+             Xs = xs(31),
+             rs = xs(1176);
+           const Es = "guestBackupUnreadGuest";
+           var qs = xs(117),
+             Ns = xs(935),
+             Ks = xs(1086);
+           const ws = "recoveredGuestId",
+             Ls = "recoveredGuestIdPT",
+             Vs = {
+               partitioned: !0
+             };
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 1000. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23483-L23503` → after: `L23275-L23413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23275-L23413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23275-L23413) · [Before (L23483-L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23483-L23503)

```diff
-         }, , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             d: () => WI
-           });
-           const WI = {
-             title: "bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["classic", "classic_creative", "plots", "greenville", "oneBlock", "eviltower", "doodle", "parkour", "hideseek"]
-                 ]
-               ]
-             },
-             homeRowSize: 6,
-             y8AppId: "634d5cecb4439c4ae71e9d1f",
-             gameConfigOverrides: {
- ... (5 more removed lines; see GitHub link above)
+ 
+           function vs(ss) {
+             var ds, xs;
+             const fs = null !== (ds = null === (xs = ps()) || void 0 === xs ? void 0 : xs.recoveredGuestId) && void 0 !== ds ? ds : null;
+             return null !== fs && es(ss) === fs ? fs : null
+           }
+ 
+           function Us() {
+             return (0, Ks.q)(null), Xs.c.removeItem(Ks.e), Xs.c.removeItem(ws), Xs.c.removeItem(Ks.i, Vs), Xs.c.removeItem(Ls, Vs), Xs.i.removeItem(Ks.c), Xs.i.removeItem(ws), Zs.keep(null)
+           }
+           const Ts = "undefined" !== typeof window,
+             ys = Ts ? (0, Gs.c)() : null,
+             Zs = new class {
+               constructor(ss, ds, xs, fs, Bs) {
+                 this.loadBridge = ss, this.page = ds, this.appHello = xs, this.repliesWithHello = fs, this.read = !1, this.conflicting = null, this.er = void 0, this.wanted = void 0, this.lastStore = Promise.resolve(), this.listeners = new Set, this.markReplied = () => {}, this.r … [truncated]
+                   this.markReplied = ss
+ ... (123 more added lines; see GitHub link above)
```

#### 1001. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23505-L23509` → after: `L23415-L23420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23415-L23420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23415-L23420) · [Before (L23505-L23509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23505-L23509)

```diff
-               classic_creative: {
-                 thumbnailUseLongRatio: !0,
-                 badges: [{
-                   type: "popular"
-                 }]
+               restore: ss => {
+                 let {
+                   token: ds,
+                   fromRecovery: xs
+                 } = ss;
+                 Ws(ds, xs)
```

#### 1002. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23511-L23530` → after: `L23422-L23429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23422-L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23422-L23429) · [Before (L23511-L23530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23511-L23530)

```diff
-               greenville: {
-                 thumbnailUseLongRatio: !0
-               }
-             }
-           }
-         }, , , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             d: () => QI
-           });
-           const WI = new Set(["schematicTester", "testGym"]);
-           const QI = {
-             title: "bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   [...WI]
- ... (4 more removed lines; see GitHub link above)
+               idOf: es
+             }, ys, Ts && null === ys && (0, Gs.f)(), Ts ? (0, Gs.i)() : void 0),
+             Cs = null === us(),
+             As = Cs && "unread" === Zs.state() ? Zs.waitForReply() : Promise.resolve(!1),
+             zs = As.then((ss => Cs && !ss));
+ 
+           function as(ss) {
+             return (0, qs.isMobileApp)() && Zs.startedGuest(es(ss)), ss
```

#### 1003. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23532-L23548` → after: `L23431-L23433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23431-L23433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23431-L23433) · [Before (L23532-L23548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23532-L23548)

```diff
-         }, , , , (II, RI, sI) => {
-           sI.d(RI, {
-             b: () => WI
-           });
-           const WI = {
-             title: "staging.bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["classic_survival", "classic_smp2", "secretSanta", "luckyBedwars", "oneBlock", "bedwars"],
-                   ["classic", "classic_creative", "classic_survivalDayNight", "buildAFactory2", "skyblock", "skywars", "shooting", "pirates", "luckyBattlegrounds"],
-                   ["ninetyNineNights", "skyIslands", "plots", "classic_survivalGuns", "infection", "greenville", "frontline", "containmentBreach", "customGames"]
-                 ]
-               ],
-               categoryGroup: ["snowballForts", "carDash", "cooking", "goalRush", "knockout", "heroesvbrainrots", "hideseek", "clutch", "arcadeMode", "coreDefenders", "simonSays", "bridgeBattle", "eatToGrow", "doodle", "luckyTowers", "fishing", "bingo", "rocketParkour", "dressUp", … [truncated]
-             },
- ... (1 more removed lines; see GitHub link above)
+           async function ls() {
+             var ss;
+             return await As, null !== (ss = us()) && void 0 !== ss ? ss : as(Rs())
```

#### 1004. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23550-L23567` → after: `L23435-L23440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23435-L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23435-L23440) · [Before (L23550-L23567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23550-L23567)

```diff
-         }, , , , , , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             d: () => WI
-           });
-           const WI = {
-             title: "bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["classic_survival", "classic_smp2", "secretSanta", "luckyBedwars", "oneBlock", "bedwars"],
-                   ["classic", "classic_creative", "classic_survivalDayNight", "buildAFactory2", "skyblock", "skywars", "shooting", "pirates", "luckyBattlegrounds"],
-                   ["ninetyNineNights", "skyIslands", "plots", "classic_survivalGuns", "infection", "greenville", "frontline", "containmentBreach", "customGames"]
-                 ]
-               ],
-               categoryGroup: ["cooking", "goalRush", "knockout", "heroesvbrainrots", "hideseek", "clutch", "arcadeMode", "coreDefenders", "simonSays", "bridgeBattle", "eatToGrow", "doodle", "luckyTowers", "fishing", "bingo", "rocketParkour", "dressUp", "ranked", "lastStand", "bac … [truncated]
-             },
- ... (2 more removed lines; see GitHub link above)
+ 
+           function os() {
+             const ss = as(gs());
+             return cs(ss, {
+               fromRecovery: !1
+             }), ss
```

#### 1005. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23572-L23573` → after: `L23446-L23448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23446-L23448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23446-L23448) · [Before (L23572-L23573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23572-L23573)

```diff
-             f: () => lI,
-             i: () => AI
+             e: () => Bs,
+             h: () => fs,
+             j: () => Ys
```

#### 1006. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23575-L23588` → after: `L23450-L23458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23450-L23458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23450-L23458) · [Before (L23575-L23588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23575-L23588)

```diff
-           var WI = sI(1326),
-             QI = sI(1339),
-             TI = sI(1344),
-             eI = sI(1333),
-             gI = sI(1012);
-           const MI = new Set([...TI.g, eI.h]);
-           const OI = function() {
-             const II = [],
-               RI = new Set;
-             for (const sI of Object.keys(gI.b)) {
-               const TI = sI;
-               if (!MI.has(sI) || (0, WI.k)(TI)) continue;
-               const eI = (0, QI.f)(TI, !0);
-               RI.add(eI), eI === sI && II.push(TI)
+ 
+           function fs() {
+             return "undefined" !== typeof document && document.hidden
+           }
+           class Bs extends Error {}
+           class Gs {
+             constructor(ss, ds) {
+               let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fs;
+               this.ms = ss, this.onExpired = ds, this.hidden = xs, this.left = 0, this.last = 0, this.visible = !0, this.timer = null, this.restart()
```

#### 1007. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23590-L23593` → after: `L23460-L23475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23460-L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23460-L23475) · [Before (L23590-L23593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23590-L23593)

```diff
-             if (RI.size !== II.length) {
-               const sI = new Set(II),
-                 WI = [...RI].filter((II => !sI.has(II)));
-               console.warn("Creator Studio is omitting first-party games whose analytics group has no base config", WI)
+             restart() {
+               this.stop(), this.left = this.ms, this.last = performance.now(), this.visible = !this.hidden(), this.timer = setInterval((() => {
+                 this.zE()
+               }), 250)
+             }
+             elapsedMs() {
+               const ss = null !== this.timer && this.visible && !this.hidden() ? Math.min(performance.now() - this.last, 1e3) : 0;
+               return this.ms - this.left + ss
+             }
+             stop() {
+               null !== this.timer && (clearInterval(this.timer), this.timer = null)
+             }
+             zE() {
+               const ss = performance.now(),
+                 ds = this.visible;
+               this.visible = !this.hidden(), ds && this.visible && (this.left -= Math.min(ss - this.last, 1e3)), this.last = ss, this.left <= 0 && (this.stop(), this.onExpired())
```

#### 1008. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23603-L23609` → after: `L23479-L23492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23479-L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23479-L23492) · [Before (L23603-L23609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23603-L23609)

```diff
-           function AI(II) {
-             const RI = new Set;
-             for (const sI of II) {
-               const II = lI(sI);
-               II && RI.add(II)
-             }
-             return [...RI].sort()
+           function Ys(ss, ds, xs) {
+             let Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
+               Xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fs;
+             return new Promise(((fs, rs) => {
+               let Es = !1;
+               const qs = new Gs(ds, (() => {
+                 Es = !0, rs(new Bs(xs))
+               }), Xs);
+               ss.then((ss => {
+                 qs.stop(), Es ? Ys(ss) : (Es = !0, fs(ss))
+               }), (ss => {
+                 qs.stop(), Es || (Es = !0, rs(ss))
+               }))
+             }))
```

#### 1009. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23611` → after: `L23494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23494) · [Before (L23611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23611)

```diff
-         }, , , (II, RI, sI) => {
+         }, , , , , , , (ss, ds, xs) => {
```

#### 1010. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23613-L23614` → after: `L23496-L23500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23496-L23500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23496-L23500) · [Before (L23613-L23614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23613-L23614)

```diff
-             d: () => cI,
-             e: () => TI,
+             C: () => Hs,
+             G: () => Ts,
+             H: () => ys,
+             K: () => Rs,
+             c: () => Ys,
```

#### 1011. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23616-L23618` → after: `L23502-L23505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23502-L23505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23502-L23505) · [Before (L23616-L23618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23616-L23618)

```diff
-             k: () => gI,
-             l: () => qI,
-             o: () => lI,
+             h: () => Xs,
+             j: () => Gs,
+             m: () => Bs,
+             p: () => es,
```

#### 1012. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23620` → after: `L23507-L23509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23507-L23509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23507-L23509) · [Before (L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23620)

```diff
-             w: () => zI
+             u: () => vs,
+             x: () => Ns,
+             y: () => gs
```

#### 1013. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23622-L23625` → after: `L23511-L23517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23511-L23517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23511-L23517) · [Before (L23622-L23625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23622-L23625)

```diff
-           var WI = sI(1333),
-             QI = sI(421);
-           const TI = "default",
-             eI = /^[A-Za-z0-9_-]{1,32}$/;
+           var fs = xs(1192);
+           const Bs = 1.2,
+             Gs = Math.PI - .1,
+             Ys = 120,
+             Xs = 50,
+             rs = 160;
+           let Es = null;
```

#### 1014. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23627-L23628` → after: `L23519-L23520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23519-L23520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23519-L23520) · [Before (L23627-L23628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23627-L23628)

```diff
-           function gI(II) {
-             return MI((0, QI.bc)(II))
+           function qs() {
+             return "undefined" !== typeof window && "function" === typeof window.addEventListener && "undefined" !== typeof document && !!document.documentElement
```

#### 1015. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23631-L23633` → after: `L23523-L23524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23523-L23524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23523-L23524) · [Before (L23631-L23633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23631-L23633)

```diff
-           function MI(II) {
-             var RI;
-             return null !== (RI = null === II || void 0 === II ? void 0 : II.startsWith(WI.d)) && void 0 !== RI && RI
+           function Ns(ss, ds) {
+             return ss > 0 && ds >= ss
```

#### 1016. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23636-L23637` → after: `L23527-L23528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23527-L23528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23527-L23528) · [Before (L23636-L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23636-L23637)

```diff
-           function OI(II) {
-             return II && MI(II) ? II.split("|")[1] : null
+           function Ks() {
+             return qs() && (0, fs.e)(Ns)
```

#### 1017. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23641-L23645` → after: `L23533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23533) · [Before (L23641-L23645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23641-L23645)

```diff
-             return OI((0, QI.bc)(II))
-           }
- 
-           function AI(II, RI) {
-             return RI && RI !== TI ? `${WI.d}|${II}|${RI}` : `${WI.d}|${II}`
+             return "undefined" !== typeof HTMLElement && ss instanceof HTMLElement && (!(!ss.isContentEditable && "TEXTAREA" !== ss.tagName) || "INPUT" === ss.tagName && !ws.has(ss.type))
```

#### 1018. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23648-L23649` → after: `L23539-L23546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23539-L23546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23539-L23546) · [Before (L23648-L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23648-L23649)

```diff
-           function cI(II, RI) {
-             return `classic_${AI(II,RI)}`
+           function Os() {
+             Fs = document.documentElement.clientWidth,
+               function(ss) {
+                 if (ss !== Es) {
+                   Es = ss;
+                   for (const ds of [...is]) ds(ss)
+                 }
+               }(Ks())
```

#### 1019. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23652-L23653` → after: `L23549-L23550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23549-L23550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23549-L23550) · [Before (L23652-L23653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23652-L23653)

```diff
-           function zI(II) {
-             return cI(II)
+           function ps() {
+             document.documentElement.clientWidth === Fs && Ls(document.activeElement) || Os()
```

#### 1020. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23657` → after: `L23554-L23556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23554-L23556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23554-L23556) · [Before (L23657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23657)

```diff
-             return "string" === typeof II && eI.test(II)
+             Ls(ss.relatedTarget) || setTimeout((() => {
+               Ls(document.activeElement) || Os()
+             }), Vs)
```

#### 1021. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23660-L23665` → after: `L23559-L23562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23559-L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23559-L23562) · [Before (L23660-L23665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23660-L23665)

```diff
-           function qI(II) {
-             let RI = II;
-             if (II.startsWith("classic_")) {
-               const sI = (0, QI.bc)(II);
-               if (!sI) return null;
-               RI = sI
+           function gs() {
+             if (null === Es) {
+               if (!qs()) return Es = !1, !1;
+               Fs = document.documentElement.clientWidth, Es = Ks(), (0, fs.q)(ps), window.addEventListener("focusout", us)
```

#### 1022. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23667-L23675` → after: `L23564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23564) · [Before (L23667-L23675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23667-L23675)

```diff
-             if (!MI(RI)) return null;
-             const sI = RI.split("|");
-             if (sI.length < 3) return null;
-             const WI = sI[2];
-             return WI && WI !== TI ? WI : null
-           }
- 
-           function XI(II, RI, sI) {
-             return `${II}|${RI&&RI!==TI?RI:TI}|${sI}`
+             return Es
```

#### 1023. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23701-L23702` → after: `L23567-L23569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23567-L23569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23567-L23569) · [Before (L23701-L23702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23701-L23702)

```diff
-           function gI(II, RI) {
-             return (0, WI.k)(II) ? MI((0, WI.o)(II)) : II !== TI.g || RI ? eI.includes(II) ? "classic_survivalFactory" : "classic" === (0, QI.gc)(II) ? II : (0, QI.gc)(II) : "classic_worlds"
+           function es(ss) {
+             var ds;
+             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gs()) && null !== (ds = ss.cameraFOVPortrait) && void 0 !== ds ? ds : ss.cameraFOV
```

#### 1024. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23706` → after: `L23573-L23575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23573-L23575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23573-L23575) · [Before (L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23706)

```diff
-             return (0, WI.w)(II)
+             return gs(), is.add(ss), () => {
+               is.delete(ss)
+             }
```

#### 1025. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23709-L23711` → after: `L23582-L23599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23582-L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23582-L23599) · [Before (L23709-L23711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23709-L23711)

```diff
-           function OI(II) {
-             const RI = (0, WI.o)(II);
-             return RI && (0, QI.cd)(RI) ? RI : null
+           function Hs(ss, ds, xs, fs, Bs) {
+             const Gs = ds + fs,
+               Ys = Gs + bs;
+             if (!Number.isFinite(ss) || !Number.isFinite(xs) || !Number.isFinite(ds) || !Number.isFinite(Ys)) return 1 / 0;
+             const Xs = Math.floor(ss),
+               rs = Math.floor(xs),
+               Es = Math.floor(ss - Ws),
+               qs = Math.floor(ss + Ws),
+               Ns = Math.floor(xs - Ws),
+               Ks = Math.floor(xs + Ws),
+               ws = Math.floor(Gs - Ws),
+               Ls = Math.floor(ds),
+               Vs = Math.min(Math.floor(Ys), Ls + cs);
+             for (let Fs = Ls + 1; Fs <= Vs; Fs++)
+               for (let ss = Es; ss <= qs; ss++)
+                 for (let xs = Ns; xs <= Ks; xs++)
+ ... (2 more added lines; see GitHub link above)
```

#### 1026. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23713-L23729` → after: `L23601-L23605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23601-L23605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23601-L23605) · [Before (L23713-L23729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23713-L23729)

```diff
-         }, , , , , (II, RI, sI) => {
-           sI.d(RI, {
-             e: () => QI,
-             g: () => WI
-           });
-           const WI = ["arcadeMode", "backrooms", "bedwars", "bedwars_1v1", "bedwars_4v4", "bedwars_4v4v4v4", "bedwars_duo", "bedwars_solo", "bedwars_trio", "bingo", "bridge", "bridgeBattle", "buildAFactory2", "carDash", "classic", "classic_2d", "classic_anarchy", "classic_creativ … [truncated]
-             QI = ["ranked", "customGames", "survivalFactory", "parkourPlace", "holidayPlace"]
-         }, , , , , , , , (II, RI, sI) => {
-           function WI(II) {
-             const RI = [],
-               sI = II => {
-                 if (Array.isArray(II))
-                   for (const RI of II) sI(RI);
-                 else RI.push(II)
-               };
-             for (const WI of Object.values(II.availableGameNamesWithVariation)) WI && sI(WI);
- ... (1 more removed lines; see GitHub link above)
+ 
+           function vs(ss, ds, xs, fs) {
+             const Bs = Math.tan(xs / 2),
+               Gs = ds * Math.sqrt(1 + Bs * Bs * (1 + fs * fs));
+             return Math.max(ss - Gs - Ss, ss / 2)
```

#### 1027. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23745` → after: `L23609-L23611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23609-L23611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23609-L23611) · [Before (L23745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23745)

```diff
-             return WI.includes(II)
+             const ds = ss.getRenderWidth(),
+               xs = ss.getRenderHeight();
+             return ds > 0 && xs > 0 ? ds / xs : 1
```

#### 1028. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23814` → after: `L23615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23615) · [Before (L23814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23814)

```diff
-             return II.flatMap((II => gI[II].flatMap((II => II.selectedGames))))
+             return Math.min(Bs * ss / 100, Gs)
```

#### 1029. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23817-L23818` → after: `L23618-L23620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23618-L23620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23618-L23620) · [Before (L23817-L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23817-L23818)

```diff
-           function OI(II, RI) {
-             return II.filter((II => TI[II] === RI))
+           function ys(ss) {
+             const ds = Ts(es(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gs()));
+             return ss.touchscreenSensitivity * Math.tan(ds / 2) / Math.tan(Ts(Ys) / 2)
```

#### 1030. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L23820-L24156` → after: `L23622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23622) · [Before (L23820-L24156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L23820-L24156)

```diff
-         }, , , , , , , , , (II, RI) => {
-           var sI;
-           ! function() {
-             var WI = {}.hasOwnProperty;
- 
-             function QI() {
-               for (var II = [], RI = 0; RI < arguments.length; RI++) {
-                 var sI = arguments[RI];
-                 if (sI) {
-                   var TI = typeof sI;
-                   if ("string" === TI || "number" === TI) II.push(sI);
-                   else if (Array.isArray(sI)) {
-                     if (sI.length) {
-                       var eI = QI.apply(null, sI);
-                       eI && II.push(eI)
-                     }
- ... (321 more removed lines; see GitHub link above)
+         }, , , , , , , , , (ss, ds, xs) => {
```

#### 1031. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24160` → after: `L23626-L23629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23626-L23629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23626-L23629) · [Before (L24160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24160)

```diff
-             g: () => eI
+             h: () => Ls,
+             j: () => Vs,
+             m: () => gs,
+             q: () => us
```

#### 1032. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24162` → after: `L23631-L23641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23631-L23641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23631-L23641) · [Before (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24162)

```diff
-           var WI = sI(944);
+           var fs = xs(66),
+             Bs = xs(88),
+             Gs = xs(1201);
+           const Ys = 100,
+             Xs = new Set;
+           let rs = null,
+             Es = !1,
+             qs = 0,
+             Ns = !1,
+             Ks = !1,
+             ws = null;
```

#### 1033. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24165` → after: `L23644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23644) · [Before (L24165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24165)

```diff
-             return RI >= II
+             return ds > ss
```

#### 1034. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24168-L24169` → after: `L23647-L23648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23647-L23648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23647-L23648) · [Before (L24168-L24169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24168-L24169)

```diff
-           function TI(II, RI) {
-             return RI >= II && II <= 600
+           function Vs() {
+             return 0 === Xs.size ? ps(Ls) : Es
```

#### 1035. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24173` → after: `L23652-L23692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23652-L23692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23652-L23692) · [Before (L24173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24173)

```diff
-             return (0, WI.m)(WI.h)
+             rs = null, Es = ps(Ls), (0, Bs.unstable_batchedUpdates)((() => {
+               for (const ss of Xs) ss()
+             }))
+           }
+ 
+           function is() {
+             if (null !== rs && (clearTimeout(rs), rs = null), Ns) return void(Ks = !0);
+             const ss = performance.now();
+             ps(Ls) !== Es && (qs = ss + Ys), ss < qs ? Fs() : rs = setTimeout(Fs, Ys)
+           }
+ 
+           function Os(ss) {
+             Ns = ss, ss && null !== rs && (clearTimeout(rs), rs = null, Ks = !0), !ss && Ks && (Ks = !1, Fs())
+           }
+ 
+           function ps(ss) {
+ ... (25 more added lines; see GitHub link above)
```

#### 1036. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24177` → after: `L23696-L23698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23696-L23698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23696-L23698) · [Before (L24177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24177)

```diff
-             b: () => zI
+             e: () => Bs,
+             g: () => Ys,
+             h: () => Gs
```

#### 1037. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24179-L24190` → after: `L23700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23700) · [Before (L24179-L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24179-L24190)

```diff
-           var WI = sI(73),
-             QI = sI(95),
-             TI = sI(35),
-             eI = sI(1394);
-           let gI = {
-             userContext: eI.NULL_USER_CONTEXT,
-             isUserContextUpdating: !0
-           };
-           const MI = new Set;
-           let OI = !1,
-             lI = 0,
-             AI = null;
+           var fs = xs(66);
```

#### 1038. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24193-L24195` → after: `L23703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23703) · [Before (L24193-L24195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24193-L24195)

```diff
-             gI = II, (0, QI.unstable_batchedUpdates)((() => {
-               for (const RI of MI) RI(II)
-             }))
+             return "undefined" !== typeof window && window.matchMedia(ss).matches
```

#### 1039. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24198-L24224` → after: `L23706-L23713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23706-L23713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23706-L23713) · [Before (L24198-L24224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24198-L24224)

```diff
-           function zI() {
-             const [II, RI] = (0, WI.useState)(gI);
-             return (0, WI.useEffect)((() => (OI || (OI = !0, TI.m.subscribe("userContextUpdated", (II => {
-               lI++, cI({
-                 userContext: II,
-                 isUserContextUpdating: II === eI.NULL_USER_CONTEXT
-               })
-             })), TI.m.subscribe("userContextIsUpdating", (() => {
-               lI++, gI.isUserContextUpdating || cI({
-                 ...gI,
-                 isUserContextUpdating: !0
-               })
-             }))), MI.add(RI), RI(gI), (gI.isUserContextUpdating || gI.userContext.hasExpired()) && function() {
-               const II = lI;
-               AI !== II && (AI = II, eI.userContextManager.getCurrentUserContext().then((RI => {
-                 lI !== II || RI === gI.userContext && !gI.isUserContextUpdating || cI({
- ... (11 more removed lines; see GitHub link above)
+           function Gs(ss, ds) {
+             const xs = window.matchMedia(ss),
+               fs = () => {
+                 ds(xs.matches)
+               };
+             return xs.addEventListener("change", fs), () => {
+               xs.removeEventListener("change", fs)
+             }
```

#### 1040. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24226-L24246` → after: `L23715-L23728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23715-L23728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23715-L23728) · [Before (L24226-L24246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24226-L24246)

```diff
-         }, , , , , , (II, RI, sI) => {
-           sI.r(RI), sI.d(RI, {
-             HttpPayloadType: () => Ns,
-             NULL_USER_CONTEXT: () => As,
-             SetUserContextOp: () => ss,
-             discordLoginCancelledErrorName: () => ns,
-             externalAuthProviderSignOutCallback: () => ws,
-             fetchAnonymousUserContext: () => ds,
-             gameAccountLogin: () => xs,
-             holdLoginFailedPopups: () => Ls,
-             isBloxdUpdateRequired: () => vs,
-             postBinaryWithMetricsCookiesAndCustomResponse: () => ys,
-             postCustomWithMetricsCookiesAndCustomResponse: () => as,
-             postJsonWithMetricsCookiesAndCustomResponse: () => Ps,
-             postJsonWithMetricsCookiesAndJsonResponse: () => os,
-             refuseGuestInDiscordClient: () => Ys,
- ... (5 more removed lines; see GitHub link above)
+ 
+           function Ys(ss) {
+             const [ds, xs] = (0, fs.useState)((() => Bs(ss)));
+             return (0, fs.useEffect)((() => (xs(Bs(ss)), Gs(ss, xs))), [ss]), ds
+           }
+         }, , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             c: () => qs,
+             f: () => Ns,
+             j: () => Ls,
+             m: () => Vs,
+             p: () => Es,
+             q: () => ws,
+             s: () => Fs
```

#### 1041. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24248-L24257` → after: `L23730-L23735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23730-L23735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23730-L23735) · [Before (L24248-L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24248-L24257)

```diff
-           var WI = sI(866),
-             QI = sI(1402),
-             TI = sI.n(QI),
-             eI = sI(197),
-             gI = sI(747),
-             MI = sI(1458),
-             OI = sI(2376),
-             lI = sI(724),
-             AI = sI(267),
-             cI = sI(1333);
+           var fs = xs(1183),
+             Bs = xs(910),
+             Gs = xs(31);
+           const Ys = 160,
+             Xs = "cameraFOVPortraitFollowsDefault",
+             rs = "portraitFovCohort";
```

#### 1042. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24259-L24260` → after: `L23737-L23738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23737-L23738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23737-L23738) · [Before (L24259-L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24259-L24260)

```diff
-           function zI(II, RI) {
-             return "bloxd" === II.type && "bloxd" === RI.type ? II.gameNameWithVariation === RI.gameNameWithVariation : "custom" === II.type && "custom" === RI.type && II.schematicId === RI.schematicId
+           function Es() {
+             return "wide" === Bs.d.portrait_fov_v1 ? Ys : fs.c
```

#### 1043. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24266` → after: `L23741-L23763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23741-L23763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23741-L23763) · [Before (L24266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24266)

```diff
-           function wI(II, RI, sI) {
+           function qs() {
+             return null !== Gs.i.getItem("cameraFOV")
+           }
+ 
+           function Ns() {
+             return null !== Gs.i.getItem("cameraFOVPortrait")
+           }
+ 
+           function Ks() {
+             const ss = Gs.i.getItem("cameraFOV");
+             return null !== ss && !0 !== Gs.i.getItem(Xs) ? ss : Es()
+           }
+ 
+           function ws() {
+             const ss = Gs.i.getItem(rs);
+             return "eligible" === ss || "saved" === ss ? ss : qs() || Ns() ? "saved" : "eligible"
+ ... (7 more added lines; see GitHub link above)
```

#### 1044. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24268-L24307` → after: `L23765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23765) · [Before (L24268-L24307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24268-L24307)

```diff
-             const QI = null === (WI = JI.b[RI]) || void 0 === WI ? void 0 : WI.recentlyPlayedAs;
-             let TI;
-             TI = (0, qI.k)(RI) ? {
-               type: "custom",
-               name: "",
-               schematicId: (0, qI.o)(RI),
-               recentLobbies: []
-             } : "classic" === RI && sI && !(0, XI.L)(sI) ? {
-               type: "bloxd",
-               gameNameWithVariation: "classic_worlds",
-               recentLobbies: []
-             } : {
-               type: "bloxd",
-               gameNameWithVariation: null !== QI && void 0 !== QI ? QI : RI,
-               recentLobbies: []
-             };
- ... (24 more removed lines; see GitHub link above)
+             return null !== (ss = Gs.i.getItem("cameraFOVPortrait")) && void 0 !== ss ? ss : Ks()
```

#### 1045. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24309-L24314` → after: `L23767-L23772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23767-L23772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23767-L23772) · [Before (L24309-L24314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24309-L24314)

```diff
-           var EI = sI(35),
-             kI = sI(1404);
-           class bI extends Error {
-             constructor(II) {
-               super(II), this.name = "TimeoutError"
-             }
+ 
+           function Fs(ss, ds, xs, fs) {
+             const Bs = ss.cameraFOV !== ds.cameraFOV;
+             (Bs || ss.cameraFOVPortrait !== ds.cameraFOVPortrait) && Gs.i.setItem(rs, fs);
+             const Ys = !Ns() && Bs;
+             Ys && !xs && Gs.i.setItem(Xs, !0), (ss.cameraFOVPortrait !== ds.cameraFOVPortrait || Ys) && (ss.cameraFOVPortrait === Ks() ? Gs.i.removeItem("cameraFOVPortrait") : Gs.i.setItem("cameraFOVPortrait", ss.cameraFOVPortrait))
```

#### 1046. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24316-L24318` → after: `L23774-L23833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23774-L23833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23774-L23833) · [Before (L24316-L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24316-L24318)

```diff
-           class xI extends Error {
-             constructor(II) {
-               super(), this.name = "AbortError", this.message = II
+         }, , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => Gs,
+             g: () => Ys
+           });
+           var fs = xs(31);
+           const Bs = "purchaseProtectionPending";
+ 
+           function Gs() {
+             return fs.i.getItem(Bs)
+           }
+ 
+           function Ys(ss) {
+             null === ss ? fs.i.removeItem(Bs) : fs.i.setItem(Bs, ss)
+           }
+         }, , , (ss, ds, xs) => {
+ ... (44 more added lines; see GitHub link above)
```

#### 1047. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24321-L24324` → after: `L23836-L23894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23836-L23894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23836-L23894) · [Before (L24321-L24324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24321-L24324)

```diff
-           const SI = II => void 0 === globalThis.DOMException ? new xI(II) : new DOMException(II),
-             HI = II => {
-               const RI = void 0 === II.reason ? SI("This operation was aborted.") : II.reason;
-               return RI instanceof Error ? RI : SI(RI)
+         }, , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => ps,
+             f: () => As,
+             j: () => as,
+             l: () => zs,
+             o: () => Cs,
+             r: () => Us,
+             s: () => Ts,
+             t: () => ys,
+             u: () => ls
+           });
+           var fs = xs(1304),
+             Bs = xs(136),
+             Gs = xs(1269),
+             Ys = xs(1271),
+ ... (43 more added lines; see GitHub link above)
```

#### 1048. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L24326-L24515` → after: `L23896-L23941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R23896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L23896-L23941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/main.js#L23896-L23941) · [Before (L24326-L24515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/main.js#L24326-L24515)

```diff
-           class pI {
-             #II = [];
-             enqueue(II, RI) {
-               const sI = {
-                 priority: (RI = {
-                   priority: 0,
-                   ...RI
-                 }).priority,
-                 run: II
-               };
-               if (this.size && this.#II[this.size - 1].priority >= RI.priority) return void this.#II.push(sI);
-               const WI = function(II, RI, sI) {
-                 let WI = 0,
-                   QI = II.length;
-                 for (; QI > 0;) {
-                   const TI = Math.trunc(QI / 2);
- ... (174 more removed lines; see GitHub link above)
+             for (const fs in ds)
+               if (window.location.href.includes(fs) || Ks.siteUsed === fs || Ks.subsiteUsed === fs) {
+                 ss = fs;
+                 break
+               } if (console.log(`Aggregator is ${ss}`), "bloxd.io" === ss && Os.f) return Hs = !0,
+               function(ss) {
+                 const {
+                   topGameGroup: ds
+                 } = ss.availableGameNamesWithVariation, xs = ds[0];
+                 if (!xs || 0 === xs.length) return ss;
+                 const fs = new Set(ds.flat(2)),
+                   Gs = ss => !fs.has(ss) && !(0, Ls.P)(Bs.d[ss]) && (fs.add(ss), !0),
+                   Ys = xs.map((() => []));
+                 es.forEach(((ss, ds) => {
+                   Ys[Math.min(ds, xs.length - 1)].push(...ss.filter(Gs))
+                 }));
+ ... (30 more added lines; see GitHub link above)
```
