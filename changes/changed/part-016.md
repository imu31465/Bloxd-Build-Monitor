# Changed — Bundle Modifications Report (Part 016 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `16 / 102` (**431** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 015](part-015.md) · [Part 017 →](part-017.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (2831 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 2654. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30180-L30208` → after: `L30402-L30414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30402-L30414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30402-L30414) · [Before (L30180-L30208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30180-L30208)

```diff
-                         }), [ww, Pw, Uw, jw]), {
-                           approvalInfo: Dw,
-                           reloadApprovalInfo: (0, Fw.useCallback)((() => {
-                             pw((ww => ww + 1))
-                           }), [])
-                         }
-                       }(gw.schematicId, uw, (Dw || tw) && gw.gamePublished), sw = {
-                         ...Pw,
-                         ...gw,
-                         ...Ew
-                       }, aw = function(ww, Pw) {
-                         return {
-                           gameAnalyticsId: (0, pw.d)(ww.schematicId),
-                           name: ww.name,
-                           ...wF(vO(ww, Pw), ww),
-                           gameUpdatedAt: ww.gameUpdatedAt,
- ... (13 more removed lines; see GitHub link above)
+                         }(RO, HO),
+                         eO = {
+                           ...jO,
+                           genre: "Other" === RO.gameCategory ? null : (0, aO.zb)(RO.gameCategory),
+                           description: RO.description
+                         },
+                         YO = (0, gO.A)((0, QO.A)(wO.schematicId), wO),
+                         WO = MO ? (0, yO.jsx)(sO.d, {
+                           editor: kO,
+                           publishRefusal: null !== DO.takedown ? IO("creatorModeration:publishRefused") : null
+                         }) : (0, yO.jsx)(JB, {
+                           playUrl: YO
+                         });
```

#### 2655. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30237` → after: `L30443-L30444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30443-L30444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30443-L30444) · [Before (L30237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30237)

```diff
-                           gameAnalyticsId: (0, pw.d)(Pw.schematicId),
+                           monetiseTabShown: zO,
+                           gameAnalyticsId: (0, uO.e)(DO.schematicId),
```

#### 2656. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30259` → after: `L30473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30473) · [Before (L30259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30259)

```diff
-                                 }), (0, fw.jsx)(lw.g, {
+                                 }), (0, yO.jsx)(UO.c, {
```

#### 2657. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30262` → after: `L30476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30476) · [Before (L30262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30262)

```diff
-                               }), (0, fw.jsx)(lw.e, {
+                               }), (0, yO.jsx)(UO.b, {
```

#### 2658. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30274` → after: `L30488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30488) · [Before (L30274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30274)

```diff
-                       } = (0, hw.F)(), {
+                       } = (0, EO.E)(), {
```

#### 2659. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30276` → after: `L30490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30490) · [Before (L30276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30276)

```diff
-                       } = (0, Dw.A)(), Uw = (0, zw.useNavigatePreserveSearch)(), {
+                       } = (0, SO.z)(), MO = (0, YO.useNavigatePreserveSearch)(), {
```

#### 2660. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30279` → after: `L30493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30493) · [Before (L30279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30279)

```diff
-                       } = (0, Ew.b)();
+                       } = (0, PO.d)();
```

#### 2661. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30281` → after: `L30495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30495) · [Before (L30281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30281)

```diff
-                       const ow = (0, Sw.k)(),
+                       const kO = (0, fO.j)(),
```

#### 2662. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30286-L30287` → after: `L30500-L30501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30500-L30501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30500-L30501) · [Before (L30286-L30287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30286-L30287)

```diff
-                           const [ww, Pw] = (0, Yw.o)();
-                           return [(Uw = ww.get(EO.u), "manage" === Uw || "customEvents" === Uw ? Uw : iO), function(ww) {
+                           const [OO, DO] = (0, WO.j)();
+                           return [(MO = OO.get(uB.y), "manage" === MO || "customEvents" === MO ? MO : NB), function(OO) {
```

#### 2663. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30289` → after: `L30503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30503) · [Before (L30289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30289)

```diff
-                               (0, Yw.h)(Pw, EO.u, ww === iO ? null : ww)
+                               (0, WO.g)(DO, uB.y, OO === NB ? null : OO)
```

#### 2664. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30296` → after: `L30510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30510) · [Before (L30296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30296)

```diff
-                         lw = "manage" === ew ? iO : ew;
+                         UO = "manage" === gO ? NB : gO;
```

#### 2665. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30302` → after: `L30516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30516) · [Before (L30302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30302)

```diff
-                         const ww = (0, pw.g)(Pw);
+                         const OO = (0, uO.m)(DO);
```

#### 2666. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30304-L30305` → after: `L30518-L30519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30518-L30519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30518-L30519) · [Before (L30304-L30305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30304-L30305)

```diff
-                           const ww = (0, Qw.h)(Pw);
-                           if (!ww) return (0, tw.Ic)(Pw) ? void Uw((0, EO.p)((0, pw.d)(Pw)), {
+                           const OO = (0, zO.f)(DO);
+                           if (!OO) return (0, LO.Pc)(DO) ? void MO((0, uB.r)((0, uO.e)(DO)), {
```

#### 2667. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30322-L30323` → after: `L30536-L30537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30536-L30537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30536-L30537) · [Before (L30322-L30323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30322-L30323)

```diff
-                           const Dw = (0, pw.f)(ww, !0);
-                           return Zw.e.getGamesByAnalyticsIds(uw, [Dw]).then((ww => {
+                           const SO = (0, uO.i)(OO, !0);
+                           return xO.d.getGamesByAnalyticsIds(HO, [SO]).then((OO => {
```

#### 2668. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30326` → after: `L30540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30540) · [Before (L30326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30326)

```diff
-                               return "loaded" !== Pw.status || "firstPartyGame" !== Pw.game.type ? Pw : {
+                               return "loaded" !== DO.status || "firstPartyGame" !== DO.game.type ? DO : {
```

#### 2669. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30330` → after: `L30544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30544) · [Before (L30330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30330)

```diff
-                                   rankFields: null !== (Uw = ww[Dw]) && void 0 !== Uw ? Uw : {}
+                                   rankFields: null !== (MO = OO[SO]) && void 0 !== MO ? MO : {}
```

#### 2670. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30344` → after: `L30558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30558) · [Before (L30344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30344)

```diff
-                         }), Zw.e.getGame(uw, ww, !0).then((ww => {
+                         }), xO.d.getGame(HO, OO, !0).then((OO => {
```

#### 2671. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30369` → after: `L30583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30583) · [Before (L30369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30369)

```diff
-                           children: (0, fw.jsx)(aw.d, {})
+                           children: (0, yO.jsx)(ZO.c, {})
```

#### 2672. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30391` → after: `L30605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30605) · [Before (L30391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30391)

```diff
-                             title: (0, EO.m)(dw.game, ww),
+                             title: (0, uB.q)(sO.game, OO),
```

#### 2673. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30394` → after: `L30608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30608) · [Before (L30394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30394)

```diff
-                               src: (0, EO.j)(dw.game),
+                               src: (0, uB.n)(sO.game),
```

#### 2674. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30397-L30398` → after: `L30611-L30612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30611-L30612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30611-L30612) · [Before (L30397-L30398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30397-L30398)

```diff
-                             playUrl: (0, EO.i)(dw.game),
-                             category: (0, EO.h)(dw.game),
+                             playUrl: (0, uB.j)(sO.game),
+                             category: (0, uB.g)(sO.game),
```

#### 2675. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30428` → after: `L30642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30642) · [Before (L30428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30428)

```diff
-                             }, `${dw.game}|${null===dw.rankFields}`),
+                             }, `${sO.game}|${null===sO.rankFields}`),
```

#### 2676. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30434` → after: `L30648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30648) · [Before (L30434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30434)

```diff
-                   }, 7915: (ww, Pw, Uw) => {
+                   }, 7853: (OO, DO, MO) => {
```

#### 2677. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30436-L30437` → after: `L30650-L30651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30650-L30651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30650-L30651) · [Before (L30436-L30437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30436-L30437)

```diff
-                       b: () => jw,
-                       d: () => uw
+                       e: () => IO,
+                       i: () => HO
```

#### 2678. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30439-L30440` → after: `L30653-L30654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30653-L30654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30653-L30654) · [Before (L30439-L30440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30439-L30440)

```diff
-                     var Fw = Uw(2047),
-                       Dw = Uw(1428);
+                     var TO = MO(2028),
+                       SO = MO(1386);
```

#### 2679. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30465` → after: `L30679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30679) · [Before (L30465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30465)

```diff
-                         src: (0, Fw.j)(Pw),
+                         src: (0, TO.n)(DO),
```

#### 2680. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30469` → after: `L30683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30683) · [Before (L30469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30469)

```diff
-                   }, 9453: (ww, Pw, Uw) => {
+                   }, 9496: (OO, DO, MO) => {
```

#### 2681. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30471` → after: `L30685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30685) · [Before (L30471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30471)

```diff
-                       D: () => Yw,
+                       B: () => WO,
```

#### 2682. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30476` → after: `L30689-L30690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30689-L30690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30689-L30690) · [Before (L30476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30476)

```diff
-                       M: () => Ww,
+                       N: () => gO,
+                       O: () => pO,
```

#### 2683. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30479-L30480` → after: `L30695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30695) · [Before (L30479-L30480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30479-L30480)

```diff
-                       h: () => Aw,
-                       j: () => Ew,
+                       i: () => RO,
```

#### 2684. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30483-L30487` → after: `L30698-L30701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30698-L30701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30698-L30701) · [Before (L30483-L30487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30483-L30487)

```diff
-                       q: () => Hw,
-                       t: () => Sw,
-                       w: () => iw,
-                       y: () => fw,
-                       z: () => mw
+                       r: () => fO,
+                       u: () => NO,
+                       x: () => yO,
+                       y: () => eO
```

#### 2685. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30489-L30492` → after: `L30703-L30706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30703-L30706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30703-L30706) · [Before (L30489-L30492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30489-L30492)

```diff
-                     var Fw = Uw(9457),
-                       Dw = Uw(5631),
-                       uw = Uw(776),
-                       jw = Uw(9460);
+                     var TO = MO(9499),
+                       SO = MO(5573),
+                       HO = MO(662),
+                       IO = MO(9502);
```

#### 2686. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30509-L30510` → after: `L30723-L30724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30723-L30724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30723-L30724) · [Before (L30509-L30510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30509-L30510)

```diff
-                     const Lw = (0, Fw.p)("game_playable"),
-                       Kw = (0, Fw.p)("first_move"),
+                     const aO = (0, TO.r)("game_playable"),
+                       QO = (0, TO.r)("first_move"),
```

#### 2687. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30513` → after: `L30727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30727) · [Before (L30513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30513)

```diff
-                         quickQuits: ww => ww.inGameDurationMs < Dw.s,
+                         quickQuits: OO => OO.inGameDurationMs < SO.q,
```

#### 2688. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30517` → after: `L30731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30731) · [Before (L30517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30517)

```diff
-                             return (0, Fw.p)("string" === typeof Pw ? Pw : void 0)
+                             return (0, TO.r)("string" === typeof DO ? DO : void 0)
```

#### 2689. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30536` → after: `L30750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30750) · [Before (L30536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30536)

```diff
-                       const Uw = new Set(null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.split(",")) && void 0 !== Pw ? Pw : []);
+                       const MO = new Set(null !== (DO = null === OO || void 0 === OO ? void 0 : OO.split(",")) && void 0 !== DO ? DO : []);
```

#### 2690. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30555` → after: `L30769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30769) · [Before (L30555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30555)

```diff
-                       return null === Uw || Pw.some((ww => ww.recordingId === Uw)) ? Pw : ww.filter((ww => ww.recordingId === Uw || Pw.includes(ww)))
+                       return null === MO || DO.some((OO => OO.recordingId === MO)) ? DO : OO.filter((OO => OO.recordingId === MO || DO.includes(OO)))
```

#### 2691. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30574` → after: `L30788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30788) · [Before (L30574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30574)

```diff
-                       return null === ww ? null : `${ww.minute}${ww.orLonger?"+":""}`
+                       return null === OO ? null : `${OO.minute}${OO.orLonger?"+":""}`
```

#### 2692. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30605` → after: `L30819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30819) · [Before (L30605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30605)

```diff
-                       return ww instanceof uw.d && null !== ww.errorMessageForUser ? ww.errorMessageForUser : Pw
+                       return OO instanceof HO.b && null !== OO.errorMessageForUser ? OO.errorMessageForUser : DO
```

#### 2693. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30609-L30610` → after: `L30823-L30824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30823-L30824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30823-L30824) · [Before (L30609-L30610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30609-L30610)

```diff
-                       if (!Pw.ok) throw new Error(`HTTP ${Pw.status}`);
-                       return (0, jw.c)(await Pw.arrayBuffer())
+                       if (!DO.ok) throw new Error(`HTTP ${DO.status}`);
+                       return (0, IO.g)(await DO.arrayBuffer())
```

#### 2694. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30614` → after: `L30828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30828) · [Before (L30614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30614)

```diff
-                       if (!Pw.ok) throw new Error(`HTTP ${Pw.status}`);
+                       if (!DO.ok) throw new Error(`HTTP ${DO.status}`);
```

#### 2695. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30628` → after: `L30842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30842) · [Before (L30628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30628)

```diff
-                       const Uw = null !== (Pw = ww.now) && void 0 !== Pw ? Pw : Date.now;
+                       const MO = null !== (DO = OO.now) && void 0 !== DO ? DO : Date.now;
```

#### 2696. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30697` → after: `L30911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30911) · [Before (L30697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30697)

```diff
-                   }, 9315: (ww, Pw, Uw) => {
+                   }, 9380: (OO, DO, MO) => {
```

#### 2697. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30702-L30704` → after: `L30916-L30918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30916-L30918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30916-L30918) · [Before (L30702-L30704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30702-L30704)

```diff
-                       1: Uw(9320),
-                       2: Uw(9327),
-                       3: Uw(9333)
+                       1: MO(9385),
+                       2: MO(9387),
+                       3: MO(9395)
```

#### 2698. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30706` → after: `L30920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30920) · [Before (L30706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30706)

```diff
-                   }, 9360: (ww, Pw, Uw) => {
+                   }, 9420: (OO, DO, MO) => {
```

#### 2699. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30708` → after: `L30922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30922) · [Before (L30708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30708)

```diff
-                       c: () => ew,
+                       d: () => gO,
```

#### 2700. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30711-L30715` → after: `L30925-L30929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30925-L30929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30925-L30929) · [Before (L30711-L30715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30711-L30715)

```diff
-                     var Fw = Uw(76),
-                       Dw = Uw(9368),
-                       uw = Uw(958),
-                       jw = Uw(9380),
-                       pw = Uw(2597);
+                     var TO = MO(63),
+                       SO = MO(9422),
+                       HO = MO(861),
+                       IO = MO(9430),
+                       uO = MO(2573);
```

#### 2701. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30723` → after: `L30937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30937) · [Before (L30723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30723)

```diff
-                       return null !== (Uw = null === (Fw = pw.A[ww]) || void 0 === Fw ? void 0 : Fw.includes(Pw)) && void 0 !== Uw && Uw
+                       return null !== (MO = null === (TO = uO.w[OO]) || void 0 === TO ? void 0 : TO.includes(DO)) && void 0 !== MO && MO
```

#### 2702. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30728` → after: `L30942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30942) · [Before (L30728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30728)

```diff
-                       return Lw.has(ww) || Pw.has(ww) ? null : null !== (Uw = ow.find((Pw => ew(Pw, ww)))) && void 0 !== Uw ? Uw : null
+                       return aO.has(OO) || DO.has(OO) ? null : null !== (MO = kO.find((DO => gO(DO, OO)))) && void 0 !== MO ? MO : null
```

#### 2703. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30735` → after: `L30949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30949) · [Before (L30735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30735)

```diff
-                         Hh: pw,
+                         UE: uO,
```

#### 2704. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30743` → after: `L30957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30957) · [Before (L30743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30743)

```diff
-                         flyAccel: new Dw.b,
+                         flyAccel: new SO.e,
```

#### 2705. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30768` → after: `L30982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30982) · [Before (L30768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30768)

```diff
-                         const Ww = (0, Dw.e)(pw, Qw, Zw, gw, Uw * uw.h.clientTicksPerSecond);
+                         const pO = (0, SO.h)(uO, zO, xO, XO, MO * HO.g.clientTicksPerSecond);
```

#### 2706. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30770` → after: `L30984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R30984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L30984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L30984) · [Before (L30770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30770)

```diff
-                         const nw = (Pw.isRunning ? jw.c.runningSpeed : jw.c.walkingSpeed) * (1 + pw.MD),
+                         const wO = (DO.isRunning ? IO.d.runningSpeed : IO.d.walkingSpeed) * (1 + uO.nT),
```

#### 2707. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30802` → after: `L31016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31016) · [Before (L30802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30802)

```diff
-                   }, 8027: (ww, Pw, Uw) => {
+                   }, 9398: (OO, DO, MO) => {
```

#### 2708. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30804` → after: `L31018-L31067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31018-L31067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31018-L31067) · [Before (L30804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30804)

```diff
-                       c: () => Lw
+                       b: () => IO,
+                       f: () => HO,
+                       h: () => SO
+                     });
+                     var TO = MO(63);
+ 
+                     function SO(OO, DO, MO, SO) {
+                       let {
+                         keepOnReload: HO
+                       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+                       const [IO, uO] = (0, TO.useState)({
+                         status: "loading"
+                       });
+                       (0, TO.useEffect)((() => {
+                         if (!MO) return;
+                         let DO = !1;
+ ... (34 more added lines; see GitHub link above)
```

#### 2709. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30806-L30808` → after: `L31069-L31071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31069-L31071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31069-L31071) · [Before (L30806-L30808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30806-L30808)

```diff
-                     var Fw = Uw(8033),
-                       Dw = Uw(1538),
-                       uw = Uw(1462);
+                     var TO = MO(7971),
+                       SO = MO(1501),
+                       HO = MO(1415);
```

#### 2710. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L30822` → after: `L31085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31085) · [Before (L30822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L30822)

```diff
-                         return await (0, uw.postJsonWithMetricsCookiesAndJsonResponse)(`${Dw.clientSideServerUrls.indexUrl}${ww}`, Uw, Fw, Pw.getMetricsCookies())
+                         return await (0, HO.postJsonWithMetricsCookiesAndJsonResponse)(`${SO.clientSideServerUrls.indexUrl}${OO}`, MO, TO, DO.getMetricsCookies())
```

#### 2711. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31001` → after: `L31264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31264) · [Before (L31001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31001)

```diff
-                   }, 9421: (ww, Pw, Uw) => {
+                   }, 9463: (OO, DO, MO) => {
```

#### 2712. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31003-L31004` → after: `L31266-L31267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31266-L31267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31266-L31267) · [Before (L31003-L31004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31003-L31004)

```diff
-                       e: () => Kw,
-                       g: () => Qw
+                       b: () => QO,
+                       d: () => zO
```

#### 2713. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31006-L31012` → after: `L31269-L31275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31269-L31275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31269-L31275) · [Before (L31006-L31012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31006-L31012)

```diff
-                     var Fw = Uw(9426),
-                       Dw = Uw(36),
-                       uw = Uw(868),
-                       jw = Uw(1555),
-                       pw = Uw(2506),
-                       ow = Uw(9423),
-                       Lw = Uw(2441);
+                     var TO = MO(9481),
+                       SO = MO(27),
+                       HO = MO(761),
+                       IO = MO(1520),
+                       uO = MO(2476),
+                       kO = MO(9472),
+                       aO = MO(2420);
```

#### 2714. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31018` → after: `L31281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31281) · [Before (L31018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31018)

```diff
-                         return 403 === ww.status && Pw === Fw.d ? "ipv6Refused" : "other"
+                         return 403 === OO.status && DO === TO.e ? "ipv6Refused" : "other"
```

#### 2715. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31028` → after: `L31291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31291) · [Before (L31028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31028)

```diff
-                         return (0, Fw.n)(ww) && this.holdsAlias() ? (0, Fw.h)(ww) : ww
+                         return (0, TO.k)(OO) && this.holdsAlias() ? (0, TO.h)(OO) : OO
```

#### 2716. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31034` → after: `L31297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31297) · [Before (L31034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31034)

```diff
-                         return (0, Fw.m)(Dw) ? await this.afterAliasJoinFailed(Dw, Pw, Uw) : void 0 !== Pw.gameServerUnreachable && this.checksJoinsTo(Dw) && this.settle(await this.check(Dw)) ? "reroute" : null
+                         return (0, TO.j)(SO) ? await this.afterAliasJoinFailed(SO, DO, MO) : void 0 !== DO.gameServerUnreachable && this.checksJoinsTo(SO) && this.settle(await this.check(SO)) ? "reroute" : null
```

#### 2717. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31053` → after: `L31316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31316) · [Before (L31053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31053)

```diff
-                         this.deps.enabled && this.deps.Wt("game_server_route", "cf_retry_joined", ww)
+                         this.deps.enabled && this.deps.xL("game_server_route", "cf_retry_joined", OO)
```

#### 2718. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31057` → after: `L31320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31320) · [Before (L31057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31057)

```diff
-                         if (null === ww) return void this.deps.Wt("game_server_route", "cf_retry_failed:matchmake", 0);
+                         if (null === OO) return void this.deps.xL("game_server_route", "cf_retry_failed:matchmake", 0);
```

#### 2719. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31061` → after: `L31324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31324) · [Before (L31061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31061)

```diff
-                         void 0 === Pw ? this.deps.Wt("game_server_route", "cf_retry_failed:other", 0) : "refused" === Pw.at ? this.deps.Wt("game_server_route", "cf_retry_failed:refused", Pw.code) : this.deps.Wt("game_server_route", `cf_retry_failed:${Pw.at}`, Pw.code)
+                         void 0 === DO ? this.deps.xL("game_server_route", "cf_retry_failed:other", 0) : "refused" === DO.at ? this.deps.xL("game_server_route", "cf_retry_failed:refused", DO.code) : this.deps.xL("game_server_route", `cf_retry_failed:${DO.at}`, DO.code)
```

#### 2720. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31065-L31066` → after: `L31328-L31329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31328-L31329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31328-L31329) · [Before (L31065-L31066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31065-L31066)

```diff
-                         const Pw = (0, Fw.m)(new URL(ww).hostname);
-                         this.deps.Wt("game_server_route", Pw ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
+                         const DO = (0, TO.j)(new URL(OO).hostname);
+                         this.deps.xL("game_server_route", DO ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 2721. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31076` → after: `L31339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31339) · [Before (L31076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31076)

```diff
-                         this.deps.enabled && this.deps.Wt("game_server_route", "cf_join_left", ww)
+                         this.deps.enabled && this.deps.xL("game_server_route", "cf_join_left", OO)
```

#### 2722. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31082-L31084` → after: `L31345-L31347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31345-L31347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31345-L31347) · [Before (L31082-L31084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31082-L31084)

```diff
-                           Uw = (0, Fw.m)(Pw);
-                         if (Uw) this.deps.Wt("game_server_route", "cf_join", 0);
-                         else if (!(0, Fw.n)(Pw) || this.deps.random() >= .01) return;
+                           MO = (0, TO.j)(DO);
+                         if (MO) this.deps.xL("game_server_route", "cf_join", 0);
+                         else if (!(0, TO.k)(DO) || this.deps.random() >= .01) return;
```

#### 2723. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31096` → after: `L31359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31359) · [Before (L31096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31096)

```diff
-                         return void 0 === uw ? null : "refused" === uw.at ? (this.deps.Wt("game_server_route", "cf_join_refused", uw.code), null) : (this.deps.Wt("game_server_route", `cf_join_failed:${uw.at}`, uw.code), null !== Uw && this.deps.Wt("game_server_route", "cf_failed_ … [truncated]
+                         return void 0 === HO ? null : "refused" === HO.at ? (this.deps.xL("game_server_route", "cf_join_refused", HO.code), null) : (this.deps.xL("game_server_route", `cf_join_failed:${HO.at}`, HO.code), null !== MO && this.deps.xL("game_server_route", "cf_failed_ … [truncated]
```

#### 2724. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31102` → after: `L31365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31365) · [Before (L31102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31102)

```diff
-                         return (0, Fw.n)(ww) && "direct" !== this.heldRoute()
+                         return (0, TO.k)(OO) && "direct" !== this.heldRoute()
```

#### 2725. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31109` → after: `L31372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31372) · [Before (L31109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31109)

```diff
-                         return this.deps.Wt("game_server_route", Pw, Uw), "blocked" === Pw && (this.store({
+                         return this.deps.xL("game_server_route", DO, MO), "blocked" === DO && (this.store({
```

#### 2726. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31137` → after: `L31400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31400) · [Before (L31137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31137)

```diff
-                         "ours" === (null === Fw || void 0 === Fw ? void 0 : Fw.answer) ? this.deps.Wt("game_server_rtt", Pw, Fw.ms): this.deps.Wt("game_server_rtt", Uw, 0)
+                         "ours" === (null === TO || void 0 === TO ? void 0 : TO.answer) ? this.deps.xL("game_server_rtt", DO, TO.ms): this.deps.xL("game_server_rtt", MO, 0)
```

#### 2727. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31140` → after: `L31403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31403) · [Before (L31140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31140)

```diff
-                         return this.deps.probe(`https://${ww}/version`, 8e3)
+                         return this.deps.probe(`https://${OO}/version`, 8e3)
```

#### 2728. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31163` → after: `L31426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31426) · [Before (L31163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31163)

```diff
-                       storage: Dw.h,
+                       storage: SO.g,
```

#### 2729. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31166` → after: `L31429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31429) · [Before (L31166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31166)

```diff
-                           Fw = await (0, jw.n)(ww, {
+                           TO = await (0, IO.r)(OO, {
```

#### 2730. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31175` → after: `L31438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31438) · [Before (L31175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31175)

```diff
-                         return null !== Fw && void 0 !== Fw ? Fw : {
+                         return null !== TO && void 0 !== TO ? TO : {
```

#### 2731. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31180` → after: `L31443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31443) · [Before (L31180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31180)

```diff
-                       Wt: Lw.z,
+                       xL: aO.F,
```

#### 2732. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31190` → after: `L31453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31453) · [Before (L31190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31190)

```diff
-                   }, 9423: (ww, Pw, Uw) => {
+                   }, 9472: (OO, DO, MO) => {
```

#### 2733. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31192` → after: `L31455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31455) · [Before (L31192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31192)

```diff
-                       c: () => jw,
+                       e: () => IO,
```

#### 2734. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31196` → after: `L31459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31459) · [Before (L31196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31196)

```diff
-                     var Fw = Uw(1161);
+                     var TO = MO(1093);
```

#### 2735. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31232` → after: `L31495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31495) · [Before (L31232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31232)

```diff
-                         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new Fw.e(45e3, ww), this.slow = new Fw.e(8e3, (() => {
+                         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new TO.c(45e3, OO), this.slow = new TO.c(8e3, (() => {
```

#### 2736. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31252` → after: `L31515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31515) · [Before (L31252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31252)

```diff
-                   }, 9342: (ww, Pw, Uw) => {
+                   }, 9405: (OO, DO, MO) => {
```

#### 2737. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31254` → after: `L31517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31517) · [Before (L31254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31254)

```diff
-                       d: () => Dw
+                       c: () => SO
```

#### 2738. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31268` → after: `L31531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31531) · [Before (L31268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31268)

```diff
-                   }, 8017: (ww, Pw, Uw) => {
+                   }, 7954: (OO, DO, MO) => {
```

#### 2739. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31280-L31283` → after: `L31543-L31546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31543-L31546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31543-L31546) · [Before (L31280-L31283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31280-L31283)

```diff
-                         textureOverrides: null !== (Pw = ww.textureOverrides) && void 0 !== Pw ? Pw : {},
-                         modelOverrides: null !== (Uw = ww.modelOverrides) && void 0 !== Uw ? Uw : {},
-                         skyBoxes: null !== (Fw = ww.skyBoxes) && void 0 !== Fw ? Fw : {},
-                         customCss: null !== (Dw = ww.customCss) && void 0 !== Dw ? Dw : {
+                         textureOverrides: null !== (DO = OO.textureOverrides) && void 0 !== DO ? DO : {},
+                         modelOverrides: null !== (MO = OO.modelOverrides) && void 0 !== MO ? MO : {},
+                         skyBoxes: null !== (TO = OO.skyBoxes) && void 0 !== TO ? TO : {},
+                         customCss: null !== (SO = OO.customCss) && void 0 !== SO ? SO : {
```

#### 2740. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31287` → after: `L31550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31550) · [Before (L31287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31287)

```diff
-                         animations: null !== (uw = ww.animations) && void 0 !== uw ? uw : {}
+                         animations: null !== (HO = OO.animations) && void 0 !== HO ? HO : {}
```

#### 2741. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31308-L31309` → after: `L31571-L31572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31571-L31572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31571-L31572) · [Before (L31308-L31309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31308-L31309)

```diff
-                     var Fw = Uw(3040),
-                       Dw = Uw(8017);
+                     var TO = MO(2988),
+                       SO = MO(7954);
```

#### 2742. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31314` → after: `L31577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31577) · [Before (L31314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31314)

```diff
-                         pack: ww.metaData.id === Fw.c ? null : ww
+                         pack: OO.metaData.id === TO.d ? null : OO
```

#### 2743. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31319` → after: `L31582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31582) · [Before (L31319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31319)

```diff
-                       return !(null === uw || !(0, Dw.f)(uw.pack, ww)) && (uw = null, !0)
+                       return !(null === HO || !(0, SO.h)(HO.pack, OO)) && (HO = null, !0)
```

#### 2744. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31321` → after: `L31584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31584) · [Before (L31321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31321)

```diff
-                   }, 7736: (ww, Pw, Uw) => {
+                   }, 7694: (OO, DO, MO) => {
```

#### 2745. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31323` → after: `L31586-L31587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31586-L31587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31586-L31587) · [Before (L31323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31323)

```diff
-                       e: () => Fw,
+                       d: () => LO,
+                       f: () => TO,
```

#### 2746. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31325-L31327` → after: `L31589-L31590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31589-L31590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31589-L31590) · [Before (L31325-L31327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31325-L31327)

```diff
-                       j: () => Zw,
-                       l: () => Ew,
-                       m: () => pw,
+                       i: () => XO,
+                       k: () => xO,
```

#### 2747. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31329-L31330` → after: `L31592-L31593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31592-L31593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31592-L31593) · [Before (L31329-L31330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31329-L31330)

```diff
-                       q: () => uw,
-                       t: () => hw,
+                       r: () => SO,
+                       s: () => HO,
```

#### 2748. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31332` → after: `L31595-L31596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31595-L31596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31595-L31596) · [Before (L31332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31332)

```diff
-                       w: () => ew
+                       w: () => EO,
+                       z: () => zO
```

#### 2749. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31347` → after: `L31611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31611) · [Before (L31347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31347)

```diff
-                     const jw = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Fw.source}`, "g");
+                     const IO = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${TO.source}`, "g");
```

#### 2750. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31359` → after: `L31623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31623) · [Before (L31359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31359)

```diff
-                       for (const Uw of ww.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Pw.length > 0 && Pw[Pw.length - 1].endsWith("\\") ? Pw[Pw.length - 1] += `|${Uw}` : Pw.push(Uw);
+                       for (const MO of OO.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) DO.length > 0 && DO[DO.length - 1].endsWith("\\") ? DO[DO.length - 1] += `|${MO}` : DO.push(MO);
```

#### 2751. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31362` → after: `L31626-L31627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31626-L31627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31626-L31627) · [Before (L31362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31362)

```diff
-                     const Kw = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;
+                     const QO = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/,
+                       LO = /^[ \t]*!\[([^\]]+)\]\((\/[^)\s]+|https:\/\/[^)\s]+)\)[ \t]*$/;
```

#### 2752. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31374` → after: `L31639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31639) · [Before (L31374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31374)

```diff
-                           Fw && (Fw.text += ` ${Dw.trim()}`);
+                           TO && (TO.text += ` ${SO.trim()}`);
```

#### 2753. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31460` → after: `L31734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31734) · [Before (L31460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31460)

```diff
-                         for (; Fw < Pw.length && !ow(Pw[Fw]) && !/^\s*```/.test(Pw[Fw]) && !/^#{1,6}\s/.test(Pw[Fw]) && !Pw[Fw].startsWith(">") && !Kw.test(Pw[Fw]) && (!Pw[Fw].trim().startsWith("|") || 0 !== pw.length);) pw.push(Pw[Fw].trim()), Fw++;
+                         for (; TO < DO.length && !kO(DO[TO]) && !/^\s*```/.test(DO[TO]) && !/^#{1,6}\s/.test(DO[TO]) && !DO[TO].startsWith(">") && !QO.test(DO[TO]) && !LO.test(DO[TO]) && (!DO[TO].trim().startsWith("|") || 0 !== EO.length);) EO.push(DO[TO].trim()), TO++;
```

#### 2754. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31479-L31480` → after: `L31753-L31754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31753-L31754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31753-L31754) · [Before (L31479-L31480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31479-L31480)

```diff
-                           const ww = (null !== (pw = jw.get(Lw.anchor)) && void 0 !== pw ? pw : 0) + 1;
-                           jw.set(Lw.anchor, ww), ww > 1 && (Lw.anchor = `${Lw.anchor}-${ww}`)
+                           const OO = (null !== (uO = IO.get(aO.anchor)) && void 0 !== uO ? uO : 0) + 1;
+                           IO.set(aO.anchor, OO), OO > 1 && (aO.anchor = `${aO.anchor}-${OO}`)
```

#### 2755. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31536` → after: `L31810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31810) · [Before (L31536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31536)

```diff
-                           const Pw = ww => ww.map((ww => `${ww.text} ${Pw(ww.children)}`)).join(" ");
+                           const DO = OO => OO.map((OO => `${OO.text} ${DO(OO.children)}`)).join(" ");
```

#### 2756. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31545` → after: `L31821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31821) · [Before (L31545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31545)

```diff
-                   }, 9426: (ww, Pw, Uw) => {
+                   }, 9481: (OO, DO, MO) => {
```

#### 2757. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31547` → after: `L31823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31823) · [Before (L31547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31547)

```diff
-                       d: () => ow,
+                       e: () => kO,
```

#### 2758. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31550-L31551` → after: `L31826-L31827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31826-L31827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31826-L31827) · [Before (L31550-L31551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31550-L31551)

```diff
-                       m: () => jw,
-                       n: () => pw
+                       j: () => IO,
+                       k: () => uO
```

#### 2759. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31556` → after: `L31832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31832) · [Before (L31556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31556)

```diff
-                       return `${Fw}${ww}`
+                       return `${TO}${OO}`
```

#### 2760. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31571` → after: `L31847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31847) · [Before (L31571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31571)

```diff
-                   }, 9368: (ww, Pw, Uw) => {
+                   }, 9422: (OO, DO, MO) => {
```

#### 2761. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31573-L31575` → after: `L31849-L31851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31849-L31851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31849-L31851) · [Before (L31573-L31575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31573-L31575)

```diff
-                       b: () => tw,
-                       d: () => Dw,
-                       e: () => ew
+                       e: () => LO,
+                       g: () => SO,
+                       h: () => gO
```

#### 2762. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31577` → after: `L31853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31853) · [Before (L31577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31577)

```diff
-                     var Fw = Uw(9371);
+                     var TO = MO(9426);
```

#### 2763. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31580` → after: `L31856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31856) · [Before (L31580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31580)

```diff
-                       return ww && Pw === Fw.k.DEFAULT
+                       return OO && DO === TO.q.DEFAULT
```

#### 2764. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31590` → after: `L31866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31866) · [Before (L31590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31590)

```diff
-                         this.MD = 0, this.mD = 0, this.yVelocity = 0
+                         this.nT = 0, this.OS = 0, this.yVelocity = 0
```

#### 2765. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31593` → after: `L31869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31869) · [Before (L31593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31593)

```diff
-                         this.MD = 0, this.mD = 0, this.yVelocity = 0
+                         this.nT = 0, this.OS = 0, this.yVelocity = 0
```

#### 2766. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31599-L31600` → after: `L31875-L31876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31875-L31876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31875-L31876) · [Before (L31599-L31600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31599-L31600)

```diff
-                       ww.MD = Pw ? Math.min(ww.MD + jw / uw * Dw, jw) : 0, 0 === Uw ? ww.mD = 0 : Fw ? ww.mD = Dw : ww.mD += Dw;
-                       const tw = Math.min(ww.mD, uw) / uw,
+                       OO.nT = DO ? Math.min(OO.nT + IO / HO * SO, IO) : 0, 0 === MO ? OO.OS = 0 : TO ? OO.OS = SO : OO.OS += SO;
+                       const LO = Math.min(OO.OS, HO) / HO,
```

#### 2767. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31604` → after: `L31880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31880) · [Before (L31604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31604)

```diff
-                   }, 7866: (ww, Pw, Uw) => {
+                   }, 7812: (OO, DO, MO) => {
```

#### 2768. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31611-L31613` → after: `L31887-L31891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31887-L31891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31887-L31891) · [Before (L31611-L31613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31611-L31613)

```diff
-                       b: () => ow,
-                       e: () => Lw,
-                       i: () => pw,
+                       c: () => kO,
+                       d: () => aO,
+                       h: () => uO,
+                       k: () => TO,
+                       l: () => SO,
```

#### 2769. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31618-L31619` → after: `L31895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31895) · [Before (L31618-L31619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31618-L31619)

```diff
-                       v: () => Kw,
-                       w: () => tw
+                       s: () => LO
```

#### 2770. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31633` → after: `L31909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31909) · [Before (L31633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31633)

```diff
-                       return ww.index > 0 && new RegExp(`[${Pw}]`).test(ww.input[ww.index - 1])
+                       return OO.index > 0 && new RegExp(`[${DO}]`).test(OO.input[OO.index - 1])
```

#### 2771. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31641` → after: `L31917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31917) · [Before (L31641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31641)

```diff
-                           Dw = new RegExp(`[^${Uw}](?:${Pw.source})`, `${Fw}g`),
+                           SO = new RegExp(`[^${MO}](?:${DO.source})`, `${TO}g`),
```

#### 2772. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31647` → after: `L31923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31923) · [Before (L31647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31647)

```diff
-                           pw = new RegExp(`(?:${Pw.source})`, `${Fw}y`).exec(ww);
+                           uO = new RegExp(`(?:${DO.source})`, `${TO}y`).exec(OO);
```

#### 2773. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31659` → after: `L31935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31935) · [Before (L31659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31659)

```diff
-                         const Fw = new RegExp(Pw.source, `${Pw.flags.replace(/[gy]/g,"")}g`),
+                         const TO = new RegExp(DO.source, `${DO.flags.replace(/[gy]/g,"")}g`),
```

#### 2774. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31686` → after: `L31962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31962) · [Before (L31686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31686)

```diff
-                       return Uw + (Pw.unicode && (null !== (Fw = ww.codePointAt(Uw)) && void 0 !== Fw ? Fw : 0) > 65535 ? 2 : 1)
+                       return MO + (DO.unicode && (null !== (TO = OO.codePointAt(MO)) && void 0 !== TO ? TO : 0) > 65535 ? 2 : 1)
```

#### 2775. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31688` → after: `L31964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31964) · [Before (L31688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31688)

```diff
-                   }, 9457: (ww, Pw, Uw) => {
+                   }, 9499: (OO, DO, MO) => {
```

#### 2776. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31691-L31692` → after: `L31967-L31968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31967-L31968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31967-L31968) · [Before (L31691-L31692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31691-L31692)

```diff
-                       i: () => uw,
-                       j: () => Dw,
+                       g: () => HO,
+                       h: () => SO,
```

#### 2777. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31694-L31695` → after: `L31970-L31971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31970-L31971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31970-L31971) · [Before (L31694-L31695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31694-L31695)

```diff
-                       l: () => ow,
-                       p: () => pw
+                       o: () => kO,
+                       r: () => uO
```

#### 2778. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31707` → after: `L31983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31983) · [Before (L31707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31707)

```diff
-                       return pw(Pw) > pw(ww) ? Pw : ww
+                       return uO(DO) > uO(OO) ? DO : OO
```

#### 2779. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31709` → after: `L31985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31985) · [Before (L31709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31709)

```diff
-                   }, 9469: (ww, Pw, Uw) => {
+                   }, 9505: (OO, DO, MO) => {
```

#### 2780. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31711` → after: `L31987-L31988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31987-L31988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31987-L31988) · [Before (L31711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31711)

```diff
-                       e: () => Fw,
+                       b: () => TO,
+                       f: () => HO,
```

#### 2781. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31713-L31714` → after: `L31990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31990) · [Before (L31713-L31714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31713-L31714)

```diff
-                       k: () => pw,
-                       m: () => Lw
+                       j: () => aO
```

#### 2782. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31716` → after: `L31992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31992) · [Before (L31716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31716)

```diff
-                     const Fw = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((ww => `Key${ww}`)), ...Array.from({
+                     const TO = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((OO => `Key${OO}`)), ...Array.from({
```

#### 2783. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31718` → after: `L31994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31994) · [Before (L31718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31718)

```diff
-                       }, ((ww, Pw) => `Digit${Pw}`)), ...Array.from({
+                       }, ((OO, DO) => `Digit${DO}`)), ...Array.from({
```

#### 2784. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31720` → after: `L31996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31996) · [Before (L31720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31720)

```diff
-                       }, ((ww, Pw) => `F${Pw+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "Arro … [truncated]
+                       }, ((OO, DO) => `F${DO+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "Arro … [truncated]
```

#### 2785. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31722` → after: `L31998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R31998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L31998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L31998) · [Before (L31722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31722)

```diff
-                       }, ((ww, Pw) => `Numpad${Pw}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+                       }, ((OO, DO) => `Numpad${DO}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
```

#### 2786. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31727` → after: `L32003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32003) · [Before (L31727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31727)

```diff
-                       return null !== (Pw = Dw.get(ww)) && void 0 !== Pw ? Pw : 0
+                       return null !== (DO = SO.get(OO)) && void 0 !== DO ? DO : 0
```

#### 2787. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31739` → after: `L32015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32015) · [Before (L31739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31739)

```diff
-                   }, 8033: (ww, Pw, Uw) => {
+                   }, 7971: (OO, DO, MO) => {
```

#### 2788. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31741` → after: `L32017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32017) · [Before (L31741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31741)

```diff
-                       c: () => Dw,
+                       b: () => SO,
```

#### 2789. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31743` → after: `L32019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32019) · [Before (L31743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31743)

```diff
-                       e: () => uw
+                       g: () => HO
```

#### 2790. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31748` → after: `L32024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32024) · [Before (L31748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31748)

```diff
-                   }, 9460: (ww, Pw, Uw) => {
+                   }, 9502: (OO, DO, MO) => {
```

#### 2791. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31750-L31751` → after: `L32026-L32027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32026-L32027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32026-L32027) · [Before (L31750-L31751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31750-L31751)

```diff
-                       b: () => qw,
-                       c: () => Mw
+                       d: () => RO,
+                       g: () => jO
```

#### 2792. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31753` → after: `L32029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32029) · [Before (L31753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31753)

```diff
-                     var Fw = Uw(9469);
+                     var TO = MO(9505);
```

#### 2793. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31799` → after: `L32075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32075) · [Before (L31799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31799)

```diff
-                         Uw.setUint8(Fw, Lw), Uw.setUint32(Fw + 1, this.timeUnits(ww), !0), Uw.setUint16(Fw + 5, Hw(Pw.backingWidth), !0), Uw.setUint16(Fw + 7, Hw(Pw.backingHeight), !0), Uw.setUint16(Fw + 9, Hw(Pw.cssWidth), !0), Uw.setUint16(Fw + 11, Hw(Pw.cssHeight), !0), Uw.set … [truncated]
+                         MO.setUint8(TO, aO), MO.setUint32(TO + 1, this.timeUnits(OO), !0), MO.setUint16(TO + 5, AO(DO.backingWidth), !0), MO.setUint16(TO + 7, AO(DO.backingHeight), !0), MO.setUint16(TO + 9, AO(DO.cssWidth), !0), MO.setUint16(TO + 11, AO(DO.cssHeight), !0), MO.set … [truncated]
```

#### 2794. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31814` → after: `L32090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32090) · [Before (L31814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31814)

```diff
-                         this.view.setUint8(uw, ew), this.view.setUint32(uw + 1, this.timeUnits(ww), !0), this.view.setUint8(uw + 5, Pw), this.view.setUint8(uw + 6, (Uw ? Ww : 0) | (Fw ? nw : 0) | (Dw ? sw : 0)), this.length += gw
+                         this.view.setUint8(HO, gO), this.view.setUint32(HO + 1, this.timeUnits(OO), !0), this.view.setUint8(HO + 5, DO), this.view.setUint8(HO + 6, (MO ? pO : 0) | (TO ? wO : 0) | (SO ? CO : 0)), this.length += XO
```

#### 2795. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31836` → after: `L32112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32112) · [Before (L31836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31836)

```diff
-                       if (Uw < jw || Uw > uw || Pw.getUint32(0, !0) !== Dw) throw new Error(`Not a version ${jw}-${uw} replay telemetry chunk`);
+                       if (MO < IO || MO > HO || DO.getUint32(0, !0) !== SO) throw new Error(`Not a version ${IO}-${HO} replay telemetry chunk`);
```

#### 2796. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31866` → after: `L32142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32142) · [Before (L31866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31866)

```diff
-                             renderer: null !== (fw = lw[Pw.getUint8(mw + 15)]) && void 0 !== fw ? fw : "unknown",
+                             renderer: null !== (yO = UO[DO.getUint8(eO + 15)]) && void 0 !== yO ? yO : "unknown",
```

#### 2797. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31875` → after: `L32151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32151) · [Before (L31875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31875)

```diff
-                             event: null !== (Bw = dw[Pw.getUint8(mw + 5)]) && void 0 !== Bw ? Bw : "none"
+                             event: null !== (iO = sO[DO.getUint8(eO + 5)]) && void 0 !== iO ? iO : "none"
```

#### 2798. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31882` → after: `L32158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32158) · [Before (L31882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31882)

```diff
-                           if (ww !== ew || !qw.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ww} at byte ${mw}`);
+                           if (OO !== gO || !RO.inputRecorded) throw new Error(`Unknown replay telemetry record type ${OO} at byte ${eO}`);
```

#### 2799. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31888` → after: `L32164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32164) · [Before (L31888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31888)

```diff
-                               code: null !== (zw = Fw.e[Pw.getUint8(mw + 5)]) && void 0 !== zw ? zw : Fw.e[0],
+                               code: null !== (YO = TO.b[DO.getUint8(eO + 5)]) && void 0 !== YO ? YO : TO.b[0],
```

#### 2800. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31898` → after: `L32174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32174) · [Before (L31898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31898)

```diff
-                   }, 9351: (ww, Pw, Uw) => {
+                   }, 9411: (OO, DO, MO) => {
```

#### 2801. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31907-L31908` → after: `L32183-L32184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32183-L32184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32183-L32184) · [Before (L31907-L31908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31907-L31908)

```diff
-                               pw = null !== (Uw = Pw[ww]) && void 0 !== Uw ? Uw : Pw[ww] = {},
-                               ow = (null !== (Fw = pw[Dw]) && void 0 !== Fw ? Fw : 0) + jw;
+                               uO = null !== (MO = DO[OO]) && void 0 !== MO ? MO : DO[OO] = {},
+                               kO = (null !== (TO = uO[SO]) && void 0 !== TO ? TO : 0) + IO;
```

#### 2802. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31921-L31922` → after: `L32197-L32200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32197-L32200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32197-L32200) · [Before (L31921-L31922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31921-L31922)

```diff
-                       C: () => ow,
-                       G: () => Qw,
+                       A: () => gO,
+                       B: () => KO,
+                       D: () => kO,
+                       F: () => zO,
```

#### 2803. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31924` → after: `L32202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32202) · [Before (L31924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31924)

```diff
-                       K: () => Zw,
+                       L: () => xO,
```

#### 2804. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31931-L31932` → after: `L32210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32210) · [Before (L31931-L31932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31931-L31932)

```diff
-                       l: () => mw,
-                       o: () => qw,
+                       n: () => RO,
```

#### 2805. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31935-L31938` → after: `L32214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32214) · [Before (L31935-L31938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31935-L31938)

```diff
-                       v: () => fw,
-                       w: () => lw,
-                       x: () => ew,
-                       y: () => Aw
+                       x: () => UO
```

#### 2806. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31960` → after: `L32236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32236) · [Before (L31960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31960)

```diff
-                           jw[Fw] = Math.min(jw[Fw], uw), pw[Fw] = Math.max(pw[Fw], uw), ow[Fw].set(uw, (null !== (tw = ow[Fw].get(uw)) && void 0 !== tw ? tw : 0) + Pw[Dw]);
+                           IO[TO] = Math.min(IO[TO], HO), uO[TO] = Math.max(uO[TO], HO), kO[TO].set(HO, (null !== (LO = kO[TO].get(HO)) && void 0 !== LO ? LO : 0) + DO[SO]);
```

#### 2807. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31973` → after: `L32249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32249) · [Before (L31973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31973)

```diff
-                               const Uw = null !== (hw = ow[ww].get(Pw ? jw[ww] : pw[ww])) && void 0 !== hw ? hw : 0,
+                               const MO = null !== (EO = kO[OO].get(DO ? IO[OO] : uO[OO])) && void 0 !== EO ? EO : 0,
```

#### 2808. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L31986` → after: `L32262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32262) · [Before (L31986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L31986)

```diff
-                         for (const Fw of null !== (Ew = Lw[uw].get(Zw)) && void 0 !== Ew ? Ew : []) {
+                         for (const TO of null !== (PO = aO[HO].get(xO)) && void 0 !== PO ? PO : []) {
```

#### 2809. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32095` → after: `L32371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32371) · [Before (L32095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32095)

```diff
-                       Zw = `rgb(${Ew.join(", ")})`;
+                       xO = `rgb(${PO.join(", ")})`;
```

#### 2810. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32136` → after: `L32412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32412) · [Before (L32136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32136)

```diff
-                       return `linear-gradient(to right, ${Array.from({length:Mw},((Uw,Fw)=>{var Dw;return`
+                       return `linear-gradient(to right, ${Array.from({length:jO},((MO,TO)=>{var SO;return`
```

#### 2811. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32147` → after: `L32423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32423) · [Before (L32147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32147)

```diff
-                       return `linear-gradient(to right, ${hw.map(((ww,Pw)=>`rgb(${ww[0]}, ${ww[1]}, ${ww[2]}) ${Pw/(hw.length-1)*100}%`)).join(", ")})`
+                       return `linear-gradient(to right, ${EO.map(((OO,DO)=>`rgb(${OO[0]}, ${OO[1]}, ${OO[2]}) ${DO/(EO.length-1)*100}%`)).join(", ")})`
```

#### 2812. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32149` → after: `L32425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32425) · [Before (L32149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32149)

```diff
-                   }, 8041: (ww, Pw, Uw) => {
+                   }, 7974: (OO, DO, MO) => {
```

#### 2813. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32151-L32152` → after: `L32427-L32429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32427-L32429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32427-L32429) · [Before (L32151-L32152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32151-L32152)

```diff
-                       B: () => mw,
-                       F: () => sw,
+                       A: () => YO,
+                       D: () => xO,
+                       G: () => PO,
```

#### 2814. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32154-L32155` → after: `L32431-L32432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32431-L32432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32431-L32432) · [Before (L32154-L32155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32154-L32155)

```diff
-                       K: () => Zw,
-                       N: () => Ew,
+                       M: () => iO,
+                       P: () => QO,
```

#### 2815. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32157-L32158` → after: `L32434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32434) · [Before (L32157-L32158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32157-L32158)

```diff
-                       S: () => Bw,
-                       V: () => Kw,
+                       T: () => ZO,
```

#### 2816. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32160-L32163` → after: `L32436-L32437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32436-L32437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32436-L32437) · [Before (L32160-L32163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32160-L32163)

```diff
-                       _: () => aw,
-                       ab: () => jw,
-                       c: () => Lw,
-                       g: () => lw,
+                       e: () => aO,
+                       h: () => UO,
```

#### 2817. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32167-L32169` → after: `L32442-L32445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32442-L32445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32442-L32445) · [Before (L32167-L32169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32167-L32169)

```diff
-                       s: () => Mw,
-                       w: () => qw,
-                       z: () => Yw
+                       q: () => RO,
+                       t: () => WO,
+                       v: () => eO,
+                       w: () => CO
```

#### 2818. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32180` → after: `L32456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32456) · [Before (L32180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32180)

```diff
-                         Uw = Date.parse(`${ww.endDay}T00:00:00Z`);
+                         MO = Date.parse(`${OO.endDay}T00:00:00Z`);
```

#### 2819. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32231` → after: `L32507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32507) · [Before (L32231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32231)

```diff
-                         const jw = Math.max(null !== (Uw = Pw.value) && void 0 !== Uw ? Uw : 0, null !== (Fw = Pw.comparisonValue) && void 0 !== Fw ? Fw : 0, null !== (Dw = null === (uw = Pw.comparisonBand) || void 0 === uw ? void 0 : uw[1]) && void 0 !== Dw ? Dw : 0);
+                         const IO = Math.max(null !== (MO = DO.value) && void 0 !== MO ? MO : 0, null !== (TO = DO.comparisonValue) && void 0 !== TO ? TO : 0, null !== (SO = null === (HO = DO.comparisonBand) || void 0 === HO ? void 0 : HO[1]) && void 0 !== SO ? SO : 0);
```

#### 2820. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32237` → after: `L32513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32513) · [Before (L32237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32237)

```diff
-                           jw = Uw ? ww : Math.round(ww);
+                           IO = MO ? OO : Math.round(OO);
```

#### 2821. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32256` → after: `L32532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32532) · [Before (L32256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32256)

```diff
-                         Fw = Pw ? Uw : Math.max(1, Uw);
+                         TO = DO ? MO : Math.max(1, MO);
```

#### 2822. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32301` → after: `L32577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32577) · [Before (L32301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32301)

```diff
-                       return null !== (Uw = null === (Fw = ww[Pw]) || void 0 === Fw ? void 0 : Fw.percent) && void 0 !== Uw ? Uw : null
+                       return null !== (MO = null === (TO = OO[DO]) || void 0 === TO ? void 0 : TO.percent) && void 0 !== MO ? MO : null
```

#### 2823. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32314` → after: `L32590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32590) · [Before (L32314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32314)

```diff
-                       return `${Math.round(ww)}%`
+                       return `${Math.round(OO)}%`
```

#### 2824. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32318` → after: `L32594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32594) · [Before (L32318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32318)

```diff
-                       return `${ww.toFixed(1)}%`
+                       return `${OO.toFixed(1)}%`
```

#### 2825. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32322` → after: `L32598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32598) · [Before (L32322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32322)

```diff
-                       return ww >= Pw ? `${ww}m+` : `${ww}m`
+                       return OO >= DO ? `${OO}m+` : `${OO}m`
```

#### 2826. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32351` → after: `L32627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32627) · [Before (L32351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32351)

```diff
-                       if (Pw < 60) return `${Pw}s`;
+                       if (DO < 60) return `${DO}s`;
```

#### 2827. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32353-L32354` → after: `L32629-L32630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32629-L32630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32629-L32630) · [Before (L32353-L32354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32353-L32354)

```diff
-                       if (Uw < 60) return `${Uw}m ${Pw%60}s`;
-                       return `${Math.floor(Uw/60)}h ${Uw%60}m`
+                       if (MO < 60) return `${MO}m ${DO%60}s`;
+                       return `${Math.floor(MO/60)}h ${MO%60}m`
```

#### 2828. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32356` → after: `L32632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32632) · [Before (L32356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32356)

```diff
-                   }, 9435: (ww, Pw, Uw) => {
+                   }, 9489: (OO, DO, MO) => {
```

#### 2829. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32402` → after: `L32678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32678) · [Before (L32402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32402)

```diff
-                   }, 9353: () => {}, 9410: () => {}, 9320: ww => {
+                   }, 9414: () => {}, 9512: () => {}, 9455: () => {}, 7846: () => {}, 9385: OO => {
```

#### 2830. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32404` → after: `L32680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32680) · [Before (L32404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32404)

```diff
-                   }, 9327: ww => {
+                   }, 9387: OO => {
```

#### 2831. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L32406` → after: `L32682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R32682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L32682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/122.js#L32682) · [Before (L32406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/122.js#L32406)

```diff
-                   }, 9333: ww => {
+                   }, 9395: OO => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/123.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/123.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496)

#### 1. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/123.js#L4)

```diff
-   7743: (ww, Pw, Uw) => {
+   7698: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4002` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/123.js#L4080) · [Before (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/123.js#L4002)

```diff
- export type UserCallbacks = "tick" | "onClose" | "onPlayerJoin" | "onPlayerLeave" | "onPlayerJump" | "onRespawnRequest" | "playerCommand" | "onPlayerChat" | "onPlayerAttemptChangeBlock" | "onPlayerChangeBlock" | "onBlockStand" | "onBlockStandStart" | "onBlockStandStop" | "onPlaye … [truncated]
+ export type UserCallbacks = "tick" | "onClose" | "onPlayerJoin" | "onPlayerLeave" | "onPlayerJump" | "onRespawnRequest" | "playerCommand" | "onPlayerChat" | "onPlayerAttemptChangeBlock" | "onPlayerChangeBlock" | "onBlockStand" | "onBlockStandStart" | "onBlockStandStop" | "onPlaye … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/123.js` (Changed code · before: `L4585` → after: `L4669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496R4669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-ad0bb4e655a74d749b136b4b7513ae19696c784d907763721a977c49a21a3496) · [After (L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/123.js#L4669) · [Before (L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/123.js#L4585)

```diff
- 		colorInLobbyLeaderboard: string
+ 		colorInLobbyLeaderboard: ColourOrGradient
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/124.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/124.js` (97 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c)

#### 1. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L4)

```diff
-   7824: (ww, Pw, Uw) => {
+   7774: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L9)

```diff
-     var Fw = Uw(1390),
+     var TO = MO(1348),
```

#### 3. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L11-L17` → after: `L11-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L11-L17) · [Before (L11-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L11-L17)

```diff
-       uw = Uw(76),
-       jw = Uw(1527),
-       pw = Uw(7832),
-       ow = Uw(2581),
-       Lw = Uw(4325),
-       Kw = Uw(7836),
-       tw = Uw(1428);
+       HO = MO(63),
+       IO = MO(1489),
+       uO = MO(7778),
+       kO = MO(2558),
+       aO = MO(4238),
+       QO = MO(7782),
+       LO = MO(1386);
```

#### 4. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L35)

```diff
-           "--word-delay": `${Pw.delayMs}ms`
+           "--word-delay": `${DO.delayMs}ms`
```

#### 5. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L37-L38) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L37-L38)

```diff
-         children: (0, tw.jsx)(pw.d, {
-           text: "icon" === Pw.kind ? `[[${Pw.icon}]]` : Pw.text
+         children: (0, LO.jsx)(uO.e, {
+           text: "icon" === DO.kind ? `[[${DO.icon}]]` : DO.text
```

#### 6. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L49)

```diff
-       } = (0, jw.F)(), Fw = (0, uw.useMemo)((() => (0, Kw.b)((0, Kw.f)(Pw).plan.pieces)), [Pw, Uw.code]);
+       } = (0, IO.E)(), TO = (0, HO.useMemo)((() => (0, QO.b)((0, QO.f)(DO).plan.pieces)), [DO, MO.code]);
```

#### 7. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L69)

```diff
-       const ww = (0, Lw.n)("dialogue");
+       const OO = (0, aO.i)("dialogue");
```

#### 8. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L82)

```diff
-   7832: (ww, Pw, Uw) => {
+   7778: (OO, DO, MO) => {
```

#### 9. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L84)

```diff
-       d: () => pw
+       e: () => uO
```

#### 10. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L86-L89` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L86-L89) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L86-L89)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(459),
-       uw = Uw(2780),
-       jw = Uw(1428);
+     var TO = MO(63),
+       SO = MO(383),
+       HO = MO(2743),
+       IO = MO(1386);
```

#### 11. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L97-L98` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L97-L98) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L97-L98)

```diff
-       return (0, Dw.xc)(Pw).forEach(((ww, Pw) => {
-         if ("string" === typeof ww || !(0, uw.i)(ww.icon)) return void(pw += "string" === typeof ww ? ww : ww.icon);
+       return (0, SO.zc)(DO).forEach(((OO, DO) => {
+         if ("string" === typeof OO || !(0, HO.i)(OO.icon)) return void(uO += "string" === typeof OO ? OO : OO.icon);
```

#### 12. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L119)

```diff
-   7745: (ww, Pw, Uw) => {
+   7705: (OO, DO, MO) => {
```

#### 13. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L121)

```diff
-       g: () => Ww,
+       e: () => pO,
```

#### 14. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L124-L128` → after: `L124-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L124-L128) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L124-L128)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1938),
-       uw = Uw(2581),
-       jw = Uw(7748),
-       pw = Uw(1428);
+     var TO = MO(63),
+       SO = MO(1926),
+       HO = MO(2558),
+       IO = MO(7714),
+       uO = MO(1386);
```

#### 15. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L138)

```diff
-         tw = Pw.NU,
+         LO = DO.kM,
```

#### 16. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L142-L143` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L142-L143) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L142-L143)

```diff
-         } = null !== Pw && void 0 !== Pw ? Pw : {},
-         hw = (0, jw.g)();
+         } = null !== DO && void 0 !== DO ? DO : {},
+         EO = (0, IO.h)();
```

#### 17. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L168)

```diff
-               "--rotation": `${Qw}deg`
+               "--rotation": `${zO}deg`
```

#### 18. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L193)

```diff
-     var Lw = Uw(1390),
+     var aO = MO(1348),
```

#### 19. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L205)

```diff
-           Qw = Pw.PF,
+           zO = DO.LM,
```

#### 20. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L209-L211` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L209-L211) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L209-L211)

```diff
-             UF: Zw
-           } = null !== Pw && void 0 !== Pw ? Pw : {},
-           gw = (0, jw.g)();
+             gM: xO
+           } = null !== DO && void 0 !== DO ? DO : {},
+           XO = (0, IO.h)();
```

#### 21. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L218-L219` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L218-L219) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L218-L219)

```diff
-               jw = null !== (ww = uw.timeRemaining) && void 0 !== ww ? ww : 0,
-               pw = null !== (Pw = uw.wF) && void 0 !== Pw ? Pw : 1,
+               IO = null !== (OO = HO.timeRemaining) && void 0 !== OO ? OO : 0,
+               uO = null !== (DO = HO.QM) && void 0 !== DO ? DO : 1,
```

#### 22. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L221)

```diff
-             Dw.current.style.strokeDashoffset = `${Lw}`, Uw.current && (Uw.current.style.opacity = jw > 0 ? "1" : "0"), ow.current && Qw && (ow.current.textContent = `${(jw/1e3).toFixed(1)}s`)
+             SO.current.style.strokeDashoffset = `${aO}`, MO.current && (MO.current.style.opacity = IO > 0 ? "1" : "0"), kO.current && zO && (kO.current.textContent = `${(IO/1e3).toFixed(1)}s`)
```

#### 23. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L234)

```diff
-               "--rotation": `${Ew}deg`
+               "--rotation": `${PO}deg`
```

#### 24. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L293)

```diff
-           ew = (0, jw.g)();
+           gO = (0, IO.h)();
```

#### 25. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L300-L301` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L300-L301) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L300-L301)

```diff
-               const ww = 100 * (Pw.catchZonePosition - Pw.DF / 2);
-               Uw.current.style.left = `${ww}%`, Uw.current.style.width = 100 * Pw.DF + "%", Pw.isCatching !== Lw.current && (Lw.current = Pw.isCatching, Pw.isCatching ? Uw.current.classList.add("catching") : Uw.current.classList.remove("catching"))
+               const OO = 100 * (DO.catchZonePosition - DO.EM / 2);
+               MO.current.style.left = `${OO}%`, MO.current.style.width = 100 * DO.EM + "%", DO.isCatching !== aO.current && (aO.current = DO.isCatching, DO.isCatching ? MO.current.classList.add("catching") : MO.current.classList.remove("catching"))
```

#### 26. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L341)

```diff
-     var hw = Uw(797);
+     var EO = MO(675);
```

#### 27. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L348` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L348) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L348)

```diff
-           ow = Pw.tF,
+           kO = DO.ZM,
```

#### 28. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L353) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L353)

```diff
-           } = null !== Pw && void 0 !== Pw ? Pw : {},
+           } = null !== DO && void 0 !== DO ? DO : {},
```

#### 29. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L356)

```diff
-           Ew = (0, jw.g)();
+           PO = (0, IO.h)();
```

#### 30. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L370` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L370) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L370)

```diff
-             ...!(0, hw.C)(Kw) && {
+             ...!(0, EO.B)(QO) && {
```

#### 31. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L373-L374` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L373-L374) · [Before (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L373-L374)

```diff
-             ...!(0, hw.C)(tw) && {
-               "--rotation": `${tw}deg`
+             ...!(0, EO.B)(LO) && {
+               "--rotation": `${LO}deg`
```

#### 32. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L387-L388` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L387-L388) · [Before (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L387-L388)

```diff
-                 left: `${ew}%`,
-                 width: `${Qw}%`
+                 left: `${gO}%`,
+                 width: `${zO}%`
```

#### 33. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L407)

```diff
-           [Dw, ow] = (0, Fw.useState)((() => new Array(Pw.QF).fill("pending"))),
+           [SO, kO] = (0, TO.useState)((() => new Array(DO.UM).fill("pending"))),
```

#### 34. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L409-L410` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L409-L410) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L409-L410)

```diff
-             const ww = Pw.ZF;
-             return (0, hw.C)(ww) || ww <= 0 ? [] : new Array(ww).fill("pending")
+             const OO = DO.RM;
+             return (0, EO.B)(OO) || OO <= 0 ? [] : new Array(OO).fill("pending")
```

#### 35. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L419)

```diff
-           gw = (0, jw.g)();
+           XO = (0, IO.h)();
```

#### 36. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L443)

```diff
-               for (let Fw = 0; Fw < Pw.QF; Fw++) Uw[Fw] = Fw < Pw.successes ? "success" : "pending";
+               for (let TO = 0; TO < DO.UM; TO++) MO[TO] = TO < DO.successes ? "success" : "pending";
```

#### 37. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L540` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L540) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L540)

```diff
-       return (0, Dw.i)("qteStateUpdated", (ww => {
+       return (0, SO.f)("qteStateUpdated", (OO => {
```

#### 38. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L551` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L551) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L551)

```diff
-   7748: (ww, Pw, Uw) => {
+   7714: (OO, DO, MO) => {
```

#### 39. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L554)

```diff
-       g: () => ow
+       h: () => kO
```

#### 40. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L556-L558` → after: `L556-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L556-L558) · [Before (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L556-L558)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1644),
-       uw = Uw(7755);
+     var TO = MO(63),
+       SO = MO(1624),
+       HO = MO(7722);
```

#### 41. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L560-L561` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L560-L561) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L560-L561)

```diff
-         getState: () => uw.c.getCurrentState(),
-         onFrame: Dw.T
+         getState: () => HO.b.getCurrentState(),
+         onFrame: SO.U
```

#### 42. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L569) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L569)

```diff
-   7836: (ww, Pw, Uw) => {
+   7782: (OO, DO, MO) => {
```

#### 43. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L574-L575` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L574-L575) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L574-L575)

```diff
-     var Fw = Uw(7845),
-       Dw = Uw(459);
+     var TO = MO(7786),
+       SO = MO(383);
```

#### 44. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L586-L588` → after: `L586-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L586-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L586-L588) · [Before (L586-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L586-L588)

```diff
-       Ew = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${hw}$`),
-       Zw = new RegExp(`[?\uff1f]${hw}$`),
-       gw = new RegExp(`[!\uff01]${hw}$`),
+       PO = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${EO}$`),
+       xO = new RegExp(`[?\uff1f]${EO}$`),
+       XO = new RegExp(`[!\uff01]${EO}$`),
```

#### 45. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L591-L592) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L591-L592)

```diff
-       sw = new RegExp(`[${nw}]`),
-       aw = new RegExp(`[${nw}]|[^${nw}]+`, "g"),
+       CO = new RegExp(`[${wO}]`),
+       ZO = new RegExp(`[${wO}]|[^${wO}]+`, "g"),
```

#### 46. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L607) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L607)

```diff
-       const Dw = null !== (Pw = Uw.match(Aw)) && void 0 !== Pw ? Pw : [];
+       const SO = null !== (DO = MO.match(KO)) && void 0 !== DO ? DO : [];
```

#### 47. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L610) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L610)

```diff
-         const ww = null !== (uw = null === (jw = Uw.match(/\p{L}/gu)) || void 0 === jw ? void 0 : jw.length) && void 0 !== uw ? uw : 0;
+         const OO = null !== (HO = null === (IO = MO.match(/\p{L}/gu)) || void 0 === IO ? void 0 : IO.length) && void 0 !== HO ? HO : 0;
```

#### 48. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L630` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L630) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L630)

```diff
-         hw = null !== (Uw = null === Qw || void 0 === Qw ? void 0 : Qw.syllableMs) && void 0 !== Uw ? Uw : Fw.b,
+         EO = null !== (MO = null === zO || void 0 === zO ? void 0 : zO.syllableMs) && void 0 !== MO ? MO : TO.d,
```

#### 49. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L633)

```diff
-           for (const Fw of (0, Dw.xc)(ww))
+           for (const TO of (0, SO.zc)(OO))
```

#### 50. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L653` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L653) · [Before (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L653)

```diff
-                 for (const Dw of null !== (Uw = ww.match(aw)) && void 0 !== Uw ? Uw : []) {
+                 for (const SO of null !== (MO = OO.match(ZO)) && void 0 !== MO ? MO : []) {
```

#### 51. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L680)

```diff
-         const ww = null !== (Bw = null === (zw = Fw.at(-1)) || void 0 === zw ? void 0 : zw.text) && void 0 !== Bw ? Bw : "",
+         const OO = null !== (iO = null === (YO = TO.at(-1)) || void 0 === YO ? void 0 : YO.text) && void 0 !== iO ? iO : "",
```

#### 52. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L694)

```diff
-             jw += lw(`${Hw(gw.text)}|${Dw}`) * uw.variationSemitones;
+             IO += UO(`${AO(XO.text)}|${SO}`) * HO.variationSemitones;
```

#### 53. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L706) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L706)

```diff
-           fw += Fw * hw + (Ew.test(gw.text) ? jw : Ww.test(gw.text) ? uw : 0)
+           yO += TO * EO + (PO.test(XO.text) ? IO : pO.test(XO.text) ? HO : 0)
```

#### 54. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L710)

```diff
-         pieces: nw.map((ww => "space" === ww.kind ? ww : "icon" === ww.kind ? {
+         pieces: wO.map((OO => "space" === OO.kind ? OO : "icon" === OO.kind ? {
```

#### 55. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L722-L724` → after: `L722-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L722-L724) · [Before (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L722-L724)

```diff
-     var mw = Uw(1527),
-       fw = Uw(1577),
-       Bw = Uw(2634);
+     var eO = MO(1489),
+       yO = MO(1540),
+       iO = MO(2605);
```

#### 56. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L728-L729` → after: `L728-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L728-L729) · [Before (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L728-L729)

```diff
-       const Pw = fw.i.get().getCurrentLanguageCode();
-       return (0, mw.v)(Pw, ww.translationKey, (0, mw.u)(ww.params, Bw.b.shown))
+       const DO = yO.d.get().getCurrentLanguageCode();
+       return (0, eO.s)(DO, OO.translationKey, (0, eO.r)(OO.params, iO.d.shown))
```

#### 57. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L733` → after: `L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L733) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L733)

```diff
-       const Pw = void 0 === ww.voice ? null : (0, Fw.m)(ww.voice),
+       const DO = void 0 === OO.voice ? null : (0, TO.k)(OO.voice),
```

#### 58. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L751)

```diff
-   7755: (ww, Pw, Uw) => {
+   7722: (OO, DO, MO) => {
```

#### 59. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L753` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L753) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L753)

```diff
-       c: () => sw,
+       b: () => CO,
```

#### 60. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L756-L763` → after: `L756-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L756-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L756-L763) · [Before (L756-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L756-L763)

```diff
-     var Fw = Uw(1759),
-       Dw = Uw(25);
-     var uw = Uw(472);
-     var jw = Uw(797);
-     var pw = Uw(4302),
-       ow = Uw(7761),
-       Lw = Uw(7791),
-       Kw = Uw(7651);
+     var TO = MO(1765),
+       SO = MO(18);
+     var HO = MO(390);
+     var IO = MO(675);
+     var uO = MO(4205),
+       kO = MO(7725),
+       aO = MO(7744),
+       QO = MO(7615);
```

#### 61. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L774` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L774) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L774)

```diff
-         if (!jw) throw console.error(`No QTE implementation registered for type: ${Pw}`), new Error(`No QTE implementation registered for type: ${Pw}`);
+         if (!IO) throw console.error(`No QTE implementation registered for type: ${DO}`), new Error(`No QTE implementation registered for type: ${DO}`);
```

#### 62. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L780` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L780) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L780)

```diff
-         this.mouseSub = Dw.l.subscribe("QTEMouseState", (ww => {
+         this.mouseSub = SO.k.subscribe("QTEMouseState", (OO => {
```

#### 63. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L785-L787` → after: `L785-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L785-L787) · [Before (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L785-L787)

```diff
-         })), this.stopInputActions = (0, Lw.i)((ww => {
-           this.isCompleted || !ew.has(ww.action) && !(0, Lw.f)(ww) || this.implementation.handleMouseInput(ww.down)
-         })), this.tickSub = Dw.l.subscribe("noaTick", (ww => {
+         })), this.stopInputActions = (0, aO.g)((OO => {
+           this.isCompleted || !gO.has(OO.action) && !(0, aO.e)(OO) || this.implementation.handleMouseInput(OO.down)
+         })), this.tickSub = SO.k.subscribe("noaTick", (OO => {
```

#### 64. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L791-L792` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L791-L792) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L791-L792)

```diff
-         })), this.stopShellTicks = (0, ow.s)((() => {
-           this.isCompleted || this.implementation.handleTick(pw.u / 1e3)
+         })), this.stopShellTicks = (0, kO.r)((() => {
+           this.isCompleted || this.implementation.handleTick(uO.s / 1e3)
```

#### 65. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L797` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L797) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L797)

```diff
-         this.mouseSub && (Dw.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ww = this.stopInputActions) || void 0 === ww || ww.call(this), this.stopInputActions = null, null === (Pw = this.stopShellTicks) || void 0 === Pw || Pw.call(this), this.stopShellTicks = nu … [truncated]
+         this.mouseSub && (SO.k.unsubscribe(this.mouseSub), this.mouseSub = null), null === (OO = this.stopInputActions) || void 0 === OO || OO.call(this), this.stopInputActions = null, null === (DO = this.stopShellTicks) || void 0 === DO || DO.call(this), this.stopShellTicks = nu … [truncated]
```

#### 66. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L809)

```diff
-     const hw = new Fw.d,
+     const EO = new TO.b,
```

#### 67. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L816` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L816) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L816)

```diff
-           this.resolveRequest = Pw, this.tearDownNotification = Uw, this.progress = 0, this.rU = void 0, this.IU = void 0, this.XU = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           this.resolveRequest = DO, this.tearDownNotification = MO, this.progress = 0, this.HM = void 0, this.IM = void 0, this.uM = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
```

#### 68. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L818) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L818)

```diff
-           this.rU = null !== (Fw = pw.rU) && void 0 !== Fw ? Fw : .075, this.IU = null !== (Dw = pw.IU) && void 0 !== Dw ? Dw : 1, this.progress = null !== (uw = pw.VU) && void 0 !== uw ? uw : 30, this.XU = null !== (jw = pw.XU) && void 0 !== jw && jw, this.parameters = pw
+           this.HM = null !== (TO = uO.HM) && void 0 !== TO ? TO : .075, this.IM = null !== (SO = uO.IM) && void 0 !== SO ? SO : 1, this.progress = null !== (HO = uO.SM) && void 0 !== HO ? HO : 30, this.uM = null !== (IO = uO.uM) && void 0 !== IO && IO, this.parameters = uO
```

#### 69. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L821)

```diff
-           ww && !this.isCompleted && (this.clickCount++, this.progress += this.IU, this.progress >= 100 && this.complete(!0))
+           OO && !this.isCompleted && (this.clickCount++, this.progress += this.IM, this.progress >= 100 && this.complete(!0))
```

#### 70. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L825` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L825) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L825)

```diff
-             if (this.progress -= this.rU, this.XU && this.progress <= 0) this.complete(!1);
+             if (this.progress -= this.HM, this.uM && this.progress <= 0) this.complete(!1);
```

#### 71. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L850)

```diff
-           this.resolveRequest = Pw, this.tearDownNotification = Uw, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = ww, this.timeWindowMs = null !== (Fw = this.parameters.wF) && void … [truncated]
+           this.resolveRequest = DO, this.tearDownNotification = MO, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = OO, this.timeWindowMs = null !== (TO = this.parameters.QM) && void … [truncated]
```

#### 72. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L871)

```diff
-               wF: this.timeWindowMs
+               QM: this.timeWindowMs
```

#### 73. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L887-L888` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L887-L888) · [Before (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L887-L888)

```diff
-             DF: uw.c.clamp(Dw.DF, .05, 1)
-           }, this.progress = null !== (Fw = Dw.VU) && void 0 !== Fw ? Fw : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+             EM: HO.e.clamp(SO.EM, .05, 1)
+           }, this.progress = null !== (TO = SO.SM) && void 0 !== TO ? TO : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
```

#### 74. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L899` → after: `L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L899) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L899)

```diff
-           this.moverPosition += ww * this.parameters.uF * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
+           this.moverPosition += OO * this.parameters.PM * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
```

#### 75. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L905)

```diff
-           const ww = uw.c.clamp(1 - .7 * this.parameters.jF, 0, 1.4);
+           const OO = HO.e.clamp(1 - .7 * this.parameters.xM, 0, 1.4);
```

#### 76. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L909-L910` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L909-L910) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L909-L910)

```diff
-           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.pF : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = uw.c.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
-           const ww = this.parameters.DF / 2,
+           this.isMouseDown ? this.catchZoneVelocity += .001 * this.parameters.XM : this.catchZoneVelocity -= .001 * this.parameters.gravity, this.catchZoneVelocity *= .92, this.catchZoneVelocity = HO.e.clampAbs(this.catchZoneVelocity, .03), this.catchZonePosition += this.catchZon … [truncated]
+           const OO = this.parameters.EM / 2,
```

#### 77. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L916) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L916)

```diff
-           const ww = this.parameters.DF / 2;
+           const OO = this.parameters.EM / 2;
```

#### 78. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L920) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L920)

```diff
-           this.isMoverInCatchZone() ? this.progress += this.parameters.oF * ww : this.progress -= this.parameters.LF * ww, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.XU && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
+           this.isMoverInCatchZone() ? this.progress += this.parameters.pM * OO : this.progress -= this.parameters.wM * OO, this.progress >= 100 ? (this.progress = 100, this.complete(!0)) : this.parameters.uM && this.progress <= 0 ? (this.progress = 0, this.complete(!1)) : this.pr … [truncated]
```

#### 79. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L931) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L931)

```diff
-               DF: this.parameters.DF,
+               EM: this.parameters.EM,
```

#### 80. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L946)

```diff
-           this.resolveRequest = Pw, this.tearDownNotification = Uw, this.startTime = void 0, this.speed = void 0, this.tF = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           this.resolveRequest = DO, this.tearDownNotification = MO, this.startTime = void 0, this.speed = void 0, this.ZM = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
```

#### 81. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L950-L952` → after: `L950-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L950-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L950-L952) · [Before (L950-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L950-L952)

```diff
-             speed: null !== (Fw = Lw.speed) && void 0 !== Fw ? Fw : .5,
-             tF: uw.c.clamp(Lw.tF, .05, 1),
-             label: null !== (Dw = Lw.label) && void 0 !== Dw ? Dw : [{
+             speed: null !== (TO = aO.speed) && void 0 !== TO ? TO : .5,
+             ZM: HO.e.clamp(aO.ZM, .05, 1),
+             label: null !== (SO = aO.label) && void 0 !== SO ? SO : [{
```

#### 82. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L955-L958` → after: `L955-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L955-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L955-L958) · [Before (L955-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L955-L958)

```diff
-             icon: null !== (jw = Lw.icon) && void 0 !== jw ? jw : null,
-             scale: null !== (pw = Lw.scale) && void 0 !== pw ? pw : 1,
-             rotation: null !== (ow = Lw.rotation) && void 0 !== ow ? ow : 0
-           }, this.speed = this.parameters.speed, this.tF = this.parameters.tF, this.startTime = Date.now()
+             icon: null !== (IO = aO.icon) && void 0 !== IO ? IO : null,
+             scale: null !== (uO = aO.scale) && void 0 !== uO ? uO : 1,
+             rotation: null !== (kO = aO.rotation) && void 0 !== kO ? kO : 0
+           }, this.speed = this.parameters.speed, this.ZM = this.parameters.ZM, this.startTime = Date.now()
```

#### 83. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L963` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L963) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L963)

```diff
-             const ww = Math.abs(this.markerPosition - .5) <= this.tF / 2;
+             const OO = Math.abs(this.markerPosition - .5) <= this.ZM / 2;
```

#### 84. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L972)

```diff
-           this.markerPosition = ww <= .5 ? 2 * ww : 2 - 2 * ww
+           this.markerPosition = OO <= .5 ? 2 * OO : 2 - 2 * OO
```

#### 85. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L998-L999` → after: `L998-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L998-L999) · [Before (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L998-L999)

```diff
-           if (Pw <= this.parameters.EF && Pw >= -this.parameters.EF) {
-             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.QF) return void this.complete(!0)
+           if (DO <= this.parameters.AM && DO >= -this.parameters.AM) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.UM) return void this.complete(!0)
```

#### 86. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1004` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1004) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1004)

```diff
-           this.misses++, this.lastClickResult = !1, !(0, jw.C)(this.parameters.ZF) && this.misses > this.parameters.ZF ? this.complete(!1) : this.shrinkStartTime = Date.now()
+           this.misses++, this.lastClickResult = !1, !(0, IO.B)(this.parameters.RM) && this.misses > this.parameters.RM ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 87. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1008` → after: `L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1008) · [Before (L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1008)

```diff
-           this.getOuterCircleProgress() < -this.parameters.EF && this.handleMiss()
+           this.getOuterCircleProgress() < -this.parameters.AM && this.handleMiss()
```

#### 88. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1011` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1011) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1011)

```diff
-           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.hF
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.sM
```

#### 89. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1023` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1023) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1023)

```diff
-               QF: this.parameters.QF,
+               UM: this.parameters.UM,
```

#### 90. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1037` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1037) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1037)

```diff
-       (0, Kw.f)(pw.z.Qte, Zw ? pw.z.Qte : 0), Zw ? Dw.l.Kt("qteStateUpdated", Zw.getState()) : Dw.l.Kt("qteStateUpdated", {
+       (0, QO.k)(uO.w.Qte, xO ? uO.w.Qte : 0), xO ? SO.k.kL("qteStateUpdated", xO.getState()) : SO.k.kL("qteStateUpdated", {
```

#### 91. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1104` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1104) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1104)

```diff
-   7811: (ww, Pw, Uw) => {
+   7765: (OO, DO, MO) => {
```

#### 92. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1106` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1106) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1106)

```diff
-       return `#${[0,1,2].map((Pw=>Math.round(Math.min(255,Math.max(0,ww[Pw]))).toString(16).padStart(2,"0"))).join("")}`
+       return `#${[0,1,2].map((DO=>Math.round(Math.min(255,Math.max(0,OO[DO]))).toString(16).padStart(2,"0"))).join("")}`
```

#### 93. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1113-L1114` → after: `L1113-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1113-L1114) · [Before (L1113-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1113-L1114)

```diff
-       e: () => Dw,
-       h: () => Fw
+       b: () => SO,
+       d: () => TO
```

#### 94. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1117` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1117) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1117)

```diff
-   7845: (ww, Pw, Uw) => {
+   7786: (OO, DO, MO) => {
```

#### 95. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1121` → after: `L1120-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1120-L1121) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1121)

```diff
-       h: () => uw,
+       f: () => TO,
+       g: () => HO,
```

#### 96. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1123) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1123)

```diff
-       m: () => jw
+       k: () => IO
```

#### 97. `bundles/bloxd.io/chunks/js/124.js` (Changed code · before: `L1267` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462cR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-a43a3d6166eb7a0559ea92ed8852b97546ac366a1709c764d07b598a474f462c) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/124.js#L1267) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/124.js#L1267)

```diff
-       return "string" !== typeof ww ? ww : Object.hasOwn(uw, ww) ? uw[ww] : null
+       return "string" !== typeof OO ? OO : Object.hasOwn(HO, OO) ? HO[OO] : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/125.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/125.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c)

#### 1. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L4)

```diff
-   7782: (ww, Pw, Uw) => {
+   7740: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L7-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L8-L9) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L7-L9)

```diff
-       A: () => dw,
-       B: () => jw,
-       Bb: () => kw,
+       D: () => uO,
+       Db: () => dO,
```

#### 3. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L14-L16` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L13-L15) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L14-L16)

```diff
-       Hb: () => Rw,
-       Ib: () => xw,
-       J: () => uw,
+       K: () => HO,
+       Kb: () => XO,
+       L: () => KO,
```

#### 4. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L17-L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L18)

```diff
-       Mb: () => Cw,
+       Nb: () => pO,
+       O: () => gO,
```

#### 5. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L23-L24` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L22-L25) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L23-L24)

```diff
-       T: () => Qw,
-       Tb: () => Ww,
+       U: () => LO,
+       Ub: () => hO,
+       W: () => QO,
+       Wb: () => tO,
```

#### 6. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L26` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L27) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L26)

```diff
-       Xb: () => Bw,
+       Z: () => UO,
```

#### 7. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L30-L33` → after: `L35-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L35-L39) · [Before (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L30-L33)

```diff
-       d: () => sw,
-       eb: () => lw,
-       fc: () => Vw,
-       g: () => nw,
+       dc: () => vO,
+       ec: () => SO,
+       f: () => wO,
+       fb: () => YO,
+       h: () => GO,
```

#### 8. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L37` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L44) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L37)

```diff
-       kc: () => Ow,
+       kb: () => NO,
```

#### 9. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L55` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L54-L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L55)

```diff
-       xc: () => wP
+       z: () => IO,
+       zb: () => JO
```

#### 10. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L600)

```diff
-   7773: (ww, Pw, Uw) => {
+   7734: (OO, DO, MO) => {
```

#### 11. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L602-L610` → after: `L602-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L602-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L602-L607) · [Before (L602-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L602-L610)

```diff
-       $b: () => Bw,
-       $c: () => Fw.ic,
-       $d: () => nP,
-       Ac: () => Fw.xb,
-       Bd: () => tP,
-       Be: () => hw,
-       C: () => gP,
-       Db: () => uP,
-       Dc: () => Fw.Bb,
+       $: () => TO.D,
+       $b: () => TO.Z,
+       Ab: () => TO.O,
+       Ad: () => XO,
+       D: () => xD,
+       Dc: () => TO.zb,
```

#### 12. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L612-L613` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L609) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L612-L613)

```diff
-       Eb: () => Fw.T,
-       Ec: () => Fw.Hb,
+       Eb: () => MD,
```

#### 13. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L615-L618` → after: `L611-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L611-L612) · [Before (L615-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L615-L618)

```diff
-       Gc: () => WP,
-       Gd: () => Rw,
-       H: () => Fw.o,
-       Hb: () => QP,
+       Fd: () => rO,
+       Gb: () => SD,
```

#### 14. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L620-L630` → after: `L614-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L614-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L614-L625) · [Before (L620-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L620-L630)

```diff
-       Id: () => vw,
-       J: () => Lw,
-       Kc: () => pP,
-       Lb: () => Fw.bb,
-       Ld: () => Jw,
-       N: () => Fw.r,
-       Nc: () => Fw.Ib,
-       Oc: () => Fw.Mb,
-       P: () => PP,
-       Pb: () => Dw.h,
-       Qc: () => Fw.Ob,
+       I: () => TO.j,
+       Ib: () => TO.S,
+       Jd: () => JO,
+       K: () => aO,
+       Kb: () => gD,
+       Lc: () => zD,
+       Mc: () => ID,
+       Md: () => hO,
+       N: () => TO.m,
+       Nb: () => TO.X,
+       Ob: () => SO.f,
+       Pc: () => TO.Db,
```

#### 15. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L632-L639` → after: `L627-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L627-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L627-L635) · [Before (L632-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L632-L639)

```diff
-       R: () => Fw.t,
-       Sc: () => wP,
-       Sd: () => rw,
-       T: () => Xw,
-       Tb: () => Hw,
-       U: () => Fw.A,
-       W: () => Fw.B,
-       Wc: () => Fw.Xb,
+       R: () => OD,
+       S: () => TO.n,
+       Sb: () => AO,
+       Tc: () => TO.Eb,
+       Vc: () => TO.Gb,
+       Vd: () => BO,
+       W: () => VO,
+       Wb: () => qO,
+       Wc: () => nO,
```

#### 16. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L642-L647` → after: `L638-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L638-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L638-L646) · [Before (L642-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L642-L647)

```diff
-       Xc: () => Fw.$b,
-       Y: () => Fw.F,
-       Yc: () => Fw.cc,
-       _: () => tw,
-       _d: () => KP,
-       ad: () => Fw.kc,
+       Y: () => TO.w,
+       Z: () => TO.z,
+       Zb: () => eO,
+       Zc: () => TO.Ob,
+       Zd: () => tO,
+       _c: () => TO.Qb,
+       ab: () => LO,
+       ad: () => TO.Ub,
+       ae: () => aD,
```

#### 17. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L650)

```diff
-       cc: () => Fw.eb,
+       ce: () => ZO,
```

#### 18. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L656` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L655) · [Before (L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L656)

```diff
-       ed: () => Fw.nc,
+       ed: () => TO._b,
```

#### 19. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L658` → after: `L657-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L657-L659) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L658)

```diff
-       gc: () => LP,
+       fc: () => CO,
+       fe: () => vO,
+       gb: () => TO.K,
```

#### 20. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L660-L669` → after: `L661-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L661-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L661-L668) · [Before (L660-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L660-L669)

```diff
-       hb: () => Fw.J,
-       ic: () => sw,
-       id: () => ew,
-       ie: () => kw,
-       j: () => Ew,
-       jb: () => yw,
-       k: () => eP,
-       kc: () => EP,
-       lc: () => Dw.m,
-       le: () => iw,
+       h: () => PO,
+       hc: () => ED,
+       ic: () => SO.k,
+       id: () => TO.$b,
+       jd: () => TO.ac,
+       kb: () => cO,
+       ke: () => NO,
+       l: () => LD,
```

#### 21. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L672` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L671) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L672)

```diff
-       md: () => Mw,
+       mc: () => pO,
```

#### 22. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L674-L676` → after: `L673-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L673-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L673-L675) · [Before (L674-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L674-L676)

```diff
-       nd: () => Fw.pc,
-       oc: () => jP,
-       p: () => dw,
+       nd: () => gO,
+       ne: () => fO,
+       o: () => sO,
```

#### 23. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L679-L685` → after: `L679-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L679-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L679-L684) · [Before (L679-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L679-L685)

```diff
-       q: () => Fw.j,
-       qb: () => Fw.M,
-       qd: () => Fw.qc,
-       rd: () => Fw.vc,
-       sc: () => Fw.pb,
-       te: () => ow,
-       u: () => ZP,
+       qd: () => jO,
+       r: () => TO.h,
+       rb: () => TO.L,
+       re: () => dO,
+       sd: () => TO.bc,
+       tc: () => TO.hb,
```

#### 24. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L689-L690` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L690-L691) · [Before (L689-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L689-L690)

```diff
-       vc: () => Fw.tb,
-       vd: () => uw,
+       vc: () => TO.lb,
+       vd: () => TO.cc,
```

#### 25. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L692-L697` → after: `L693-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L693-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L693-L696) · [Before (L692-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L692-L697)

```diff
-       wb: () => Nw,
-       wc: () => Fw.wb,
-       we: () => xw,
-       xe: () => sP,
-       yb: () => Fw.S,
-       yd: () => gw,
+       y: () => IO,
+       yb: () => bO,
+       yd: () => TO.ec,
+       ye: () => EO,
```

#### 26. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L699` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L698-L699) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L699)

```diff
-       zb: () => FP
+       zc: () => TO.pb,
+       zd: () => HO
```

#### 27. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L701-L703` → after: `L701-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L701-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L701-L703) · [Before (L701-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L701-L703)

```diff
-     var Fw = Uw(7782),
-       Dw = Uw(4302);
-     const uw = Math.round(1e3 / Fw.vc),
+     var TO = MO(7740),
+       SO = MO(4205);
+     const HO = Math.round(1e3 / TO.ec),
```

#### 28. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L958) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L958)

```diff
-       for (const [Pw, Uw] of Object.entries(Fw.o))
+       for (const [DO, MO] of Object.entries(TO.j))
```

#### 29. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L960` → after: `L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L960) · [Before (L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L960)

```diff
-       return `Unknown${ww}`
+       return `Unknown${OO}`
```

#### 30. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L965-L973` → after: `L965-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L965-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L965-L973) · [Before (L965-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L965-L973)

```diff
-         status: ww[Fw.J.Status],
-         lastError: ww[Fw.J.LastError],
-         lastErrorDetail: ww[Fw.J.LastErrorDetail],
-         errorCount: ww[Fw.J.ErrorCount],
-         frameIndex: ww[Fw.J.FrameIndex],
-         tickIndex: ww[Fw.J.TickIndex],
-         renderPending: ww[Fw.J.RenderPending],
-         firstView: ww[Fw.J.FirstView],
-         chunksCancelled: ww[Fw.J.ChunksCancelled]
+         status: OO[TO.K.Status],
+         lastError: OO[TO.K.LastError],
+         lastErrorDetail: OO[TO.K.LastErrorDetail],
+         errorCount: OO[TO.K.ErrorCount],
+         frameIndex: OO[TO.K.FrameIndex],
+         tickIndex: OO[TO.K.TickIndex],
+         renderPending: OO[TO.K.RenderPending],
+         firstView: OO[TO.K.FirstView],
+         chunksCancelled: OO[TO.K.ChunksCancelled]
```

#### 31. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L977` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L977) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L977)

```diff
-   7767: (ww, Pw, Uw) => {
+   7729: (OO, DO, MO) => {
```

#### 32. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L980-L981` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L981) · [Before (L980-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L980-L981)

```diff
-       g: () => uw,
-       k: () => Dw
+       h: () => SO
```

#### 33. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L983) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L983)

```diff
-     var Fw = Uw(7773);
+     var TO = MO(7734);
```

#### 34. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L992) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L992)

```diff
-         case Fw.Y.Drawn:
+         case TO.$.Drawn:
```

#### 35. `bundles/bloxd.io/chunks/js/125.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203cR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-7058768b01a3ddffbf5b947469787b92ba19ca3d2bf1f92ce6c80c431b85203c) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/125.js#L994) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/125.js#L994)

```diff
-         case Fw.Y.Paced:
+         case TO.$.Paced:
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 1. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/126.js#L4)

```diff
-   7782: (ww, Pw, Uw) => {
+   7740: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L7-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/126.js#L8-L9) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/126.js#L7-L9)

```diff
-       A: () => dw,
-       B: () => jw,
-       Bb: () => kw,
+       D: () => uO,
+       Db: () => dO,
```

#### 3. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L14-L16` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/126.js#L13-L15) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/126.js#L14-L16)

```diff
-       Hb: () => Rw,
-       Ib: () => xw,
-       J: () => uw,
+       K: () => HO,
+       Kb: () => XO,
+       L: () => KO,
```

#### 4. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L18` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/126.js#L17-L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/126.js#L18)

```diff
-       Mb: () => Cw,
+       Nb: () => pO,
+       O: () => gO,
```

#### 5. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L23-L24` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/126.js#L22-L25) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/126.js#L23-L24)

```diff
-       T: () => Qw,
-       Tb: () => Ww,
+       U: () => LO,
+       Ub: () => hO,
+       W: () => QO,
+       Wb: () => tO,
```

#### 6. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L26` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/126.js#L27) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/126.js#L26)

```diff
-       Xb: () => Bw,
+       Z: () => UO,
```

#### 7. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L30-L33` → after: `L35-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/126.js#L35-L39) · [Before (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/126.js#L30-L33)

```diff
-       d: () => sw,
-       eb: () => lw,
-       fc: () => Vw,
-       g: () => nw,
+       dc: () => vO,
+       ec: () => SO,
+       f: () => wO,
+       fb: () => YO,
+       h: () => GO,
```

#### 8. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L37` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/126.js#L44) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/126.js#L37)

```diff
-       kc: () => Ow,
+       kb: () => NO,
```

#### 9. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L55` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/126.js#L54-L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/126.js#L55)

```diff
-       xc: () => wP
+       z: () => IO,
+       zb: () => JO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (2871 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L4-L529) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L4)

```diff
-   45397: (ww, Pw, Uw) => {
+   44802: (OO, DO, MO) => {
+     var TO = {
+       "./67/67_Atlas.png": 30981,
+       "./67/67_Model.glb": 37472,
+       "./67/67_Reconstructed.glb": 37478,
+       "./67/variations/0_67_default.png": 30986,
+       "./Armour Collector/Armour Collector_Atlas.png": 30992,
+       "./Armour Collector/Armour Collector_Model.glb": 37481,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 37490,
+       "./Armour Collector/variations/0_armour collector_default.png": 30996,
+       "./Bear/BearSaddle_Atlas.png": 30998,
+       "./Bear/Bear_Atlas.png": 31007,
+       "./Bear/Bear_Model.glb": 37492,
+       "./Bear/variations/0_bear_default.png": 31016,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 31022,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 37497,
+ ... (510 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L533) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L8)

```diff
-     var Fw = Uw(45406),
+     var TO = MO(45477),
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L20` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L545) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L20)

```diff
-           if (ww.kFw) return Pw.kFw ? function(ww, Pw) {
+           if (OO.jTO) return DO.jTO ? function(OO, DO) {
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L28` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L553) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L28)

```diff
-           if (Pw.kFw) return jw(Fw, Uw);
+           if (DO.jTO) return IO(TO, MO);
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L31-L35` → after: `L556-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L556-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L556-L560) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L31-L35)

```diff
-           var Fw = Pw.hDw,
-             Dw = Uw.hDw;
-           Pw.kR & Uw.iR && Pw.callback && Pw.callback(Dw);
-           Uw.kR & Pw.iR && Uw.callback && Uw.callback(Fw);
-           ww.vY.fDw(Fw, Dw)
+           var TO = DO.gSO,
+             SO = MO.gSO;
+           DO.mN & MO.JN && DO.callback && DO.callback(SO);
+           MO.mN & DO.JN && MO.callback && MO.callback(TO);
+           OO.pU.ASO(TO, SO)
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L42-L44` → after: `L567-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L567-L569) · [Before (L42-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L42-L44)

```diff
-           kFw: !1,
-           iR: 1,
-           kR: 1,
+           jTO: !1,
+           JN: 1,
+           mN: 1,
```

#### 7. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L46-L47` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L571-L572) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L46-L47)

```diff
-           gR: 0,
-           lR: 0
+           dN: 0,
+           qN: 0
```

#### 8. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L49-L50` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L574-L575) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L49-L50)

```diff
-         EY: null,
-         mG: null,
+         GK: null,
+         pY: null,
```

#### 9. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L52-L57` → after: `L577-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L577-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L577-L582) · [Before (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L52-L57)

```diff
-           for (var ow = ww.vY, Lw = 0; Lw < pw.length; Lw++) {
-             var Kw = pw[Lw].hDw,
-               tw = ow.qN(Kw),
-               ew = pw[Lw].gR / 2,
-               Qw = pw[Lw].lR / 2,
-               hw = tw.mDw,
+           for (var kO = OO.pU, aO = 0; aO < uO.length; aO++) {
+             var QO = uO[aO].gSO,
+               LO = kO.tV(QO),
+               gO = uO[aO].dN / 2,
+               zO = uO[aO].qN / 2,
+               EO = LO.sSO,
```

#### 10. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L80` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L605) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L80)

```diff
-         return ww < Pw ? Pw : ww > Uw ? Uw : ww
+         return OO < DO ? DO : OO > MO ? MO : OO
```

#### 11. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L84` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L609) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L84)

```diff
-   45464: (ww, Pw, Uw) => {
+   45537: (OO, DO, MO) => {
```

#### 12. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L92` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L617) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L92)

```diff
-         EY: function(Pw, Uw) {
+         GK: function(DO, MO) {
```

#### 13. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L94-L95` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L619-L620) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L94-L95)

```diff
-           Fw.BDw(Pw) && (Fw.zDw(Pw).body.Ah = function(Uw) {
-             var Fw = ww.vY.YDw(Pw).callback;
+           TO.RSO(DO) && (TO.jSO(DO).body.ZE = function(MO) {
+             var TO = OO.pU.eSO(DO).callback;
```

#### 14. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L99` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L624) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L99)

```diff
-         mG: function(Pw, Uw) {
+         pY: function(DO, MO) {
```

#### 15. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L101` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L626) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L101)

```diff
-           Fw.BDw(Pw) && (Fw.zDw(Pw).body.Ah = null)
+           TO.RSO(DO) && (TO.jSO(DO).body.ZE = null)
```

#### 16. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L109` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L634) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L109)

```diff
-   45488: (ww, Pw, Uw) => {
+   45553: (OO, DO, MO) => {
```

#### 17. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L112` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L637) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L112)

```diff
-         name: "SDw",
+         name: "ySO",
```

#### 18. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L115` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L640) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L115)

```diff
-           nH: 1.5
+           eC: 1.5
```

#### 19. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L117-L118` → after: `L642-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L642-L643) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L117-L118)

```diff
-         EY: null,
-         mG: null,
+         GK: null,
+         pY: null,
```

#### 20. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L120` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L645) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L120)

```diff
-           for (var Fw = ww.camera.oN, uw = 0; uw < Uw.length; uw++) Dw(Uw[uw], Fw, ww)
+           for (var TO = OO.camera.rV, HO = 0; HO < MO.length; HO++) SO(MO[HO], TO, OO)
```

#### 21. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L126-L127` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L651-L652) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L126-L127)

```diff
-       if (Uw.vY.iDw(ww.hDw)) {
-         var Fw = Uw.vY.o4(ww.hDw).mesh;
+       if (MO.pU.iSO(OO.gSO)) {
+         var TO = MO.pU.wG(OO.gSO).mesh;
```

#### 22. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L129-L130` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L654-L655) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L129-L130)

```diff
-           var Dw = Pw < ww.nH;
-           Uw.vt.eFw(Fw, !Dw)
+           var SO = DO < OO.eC;
+           MO.YL.MTO(TO, !SO)
```

#### 23. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L138` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L663) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L138)

```diff
-   45473: (ww, Pw, Uw) => {
+   45546: (OO, DO, MO) => {
```

#### 24. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L142` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L667) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L142)

```diff
-     var Fw = Uw(478),
+     var TO = MO(398),
```

#### 25. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L151-L153` → after: `L676-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L676-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L676-L678) · [Before (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L151-L153)

```diff
-         if (jw.kDw === Pw) return;
-         jw.kDw = Pw;
-         const ow = ww.vY.xDw(jw.te);
+         if (IO.YSO === DO) return;
+         IO.YSO = DO;
+         const kO = OO.pU.WSO(IO.Dg);
```

#### 26. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L155-L156` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L680-L681) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L155-L156)

```diff
-         const Lw = ww.vY.qN(jw.hDw),
-           Kw = ww.vY.qN(jw.te);
+         const aO = OO.pU.tV(IO.gSO),
+           QO = OO.pU.tV(IO.Dg);
```

#### 27. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L158` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L683) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L158)

```diff
-           if (jw.CFw ? jw.CFw(Uw, pw, jw.offset) : Dw().copy(Uw, jw.offset), pw) Dw().add(Lw.zN, Kw.zN, Uw);
+           if (IO.WTO ? IO.WTO(MO, uO, IO.offset) : SO().copy(MO, IO.offset), uO) SO().add(aO.GV, QO.GV, MO);
```

#### 28. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L160` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L685) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L160)

```diff
-             const Pw = Lw.Sh || ww.Sh;
+             const DO = aO.YE || OO.YE;
```

#### 29. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L162` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L687) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L162)

```diff
-             ww.vY.CDw(jw.hDw, Fw)
+             OO.pU.lSO(IO.gSO, TO)
```

#### 30. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L164` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L689) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L164)

```diff
-         else jw.GDw || (jw.vDw && jw.vDw(jw.hDw), ww.vY.eDw(jw.hDw, ww.vY.names.Cz))
+         else IO.fSO || (IO.NSO && IO.NSO(IO.gSO), OO.pU.aSO(IO.gSO, OO.pU.names.hK))
```

#### 31. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L167` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L692) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L167)

```diff
-         name: "Cz",
+         name: "hK",
```

#### 32. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L170` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L695) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L170)

```diff
-           te: 0,
+           Dg: 0,
```

#### 33. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L172-L176` → after: `L697-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L697-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L697-L701) · [Before (L172-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L172-L176)

```diff
-           CFw: null,
-           yDw: !0,
-           vDw: null,
-           GDw: !1,
-           kDw: 0
+           WTO: null,
+           dSO: !0,
+           NSO: null,
+           fSO: !1,
+           YSO: 0
```

#### 34. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L178` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L703) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L178)

```diff
-         EY: function(Uw, Fw) {
+         GK: function(MO, TO) {
```

#### 35. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L180-L181` → after: `L705-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L705-L706) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L180-L181)

```diff
-           const jw = ww.vY.pDw(Uw);
-           jw && (jw.oDw = !1, Dw().set(jw.jZ, 0, 0, 0), Dw().set(jw.RDw, 0, 0, 0), Dw().set(jw.ODw, 0, 0, 0)), Pw++, uw(Fw, !1), Pw++, uw(Fw, !0)
+           const IO = OO.pU.DSO(MO);
+           IO && (IO.SSO = !1, SO().set(IO.Tx, 0, 0, 0), SO().set(IO.qSO, 0, 0, 0), SO().set(IO.hSO, 0, 0, 0)), DO++, HO(TO, !1), DO++, HO(TO, !0)
```

#### 36. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L183-L185` → after: `L708-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L708-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L708-L710) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L183-L185)

```diff
-         mG: function(Pw) {
-           const Uw = ww.vY.pDw(Pw);
-           Uw && (Uw.oDw = !0, Dw().set(Uw.jZ, 0, 0, 0), Dw().set(Uw.RDw, 0, 0, 0), Dw().set(Uw.ODw, 0, 0, 0))
+         pY: function(DO) {
+           const MO = OO.pU.DSO(DO);
+           MO && (MO.SSO = !0, SO().set(MO.Tx, 0, 0, 0), SO().set(MO.qSO, 0, 0, 0), SO().set(MO.hSO, 0, 0, 0))
```

#### 37. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L191` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L716) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L191)

```diff
-         RY: function(ww, Uw) {
+         KU: function(OO, MO) {
```

#### 38. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L198` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L723) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L198)

```diff
-   45492: (ww, Pw, Uw) => {
+   45558: (OO, DO, MO) => {
```

#### 39. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L202` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L727) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L202)

```diff
-     var Fw = Uw(478),
+     var TO = MO(398),
```

#### 40. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L204-L208` → after: `L729-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L729-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L729-L733) · [Before (L204-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L204-L208)

```diff
-       uw = Uw(45006),
-       jw = Uw(44892),
-       pw = Uw(45009),
-       ow = Uw(44918),
-       Lw = Uw(45342);
+       HO = MO(45046),
+       IO = MO(44861),
+       uO = MO(45048),
+       kO = MO(44966),
+       aO = MO(45402);
```

#### 41. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L232-L234` → after: `L757-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L757-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L757-L759) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L232-L234)

```diff
-       Pw.frame = (0, ow.i)();
-       const Fw = (0, Lw.f)();
-       Pw.version === Fw && Pw.x === Uw[0] && Pw.y === Uw[1] && Pw.z === Uw[2] || (Pw.levels.set((0, uw.h)(ww, Uw)), Pw.x = Uw[0], Pw.y = Uw[1], Pw.z = Uw[2], Pw.version = Fw)
+       DO.frame = (0, kO.k)();
+       const TO = (0, aO.d)();
+       DO.version === TO && DO.x === MO[0] && DO.y === MO[1] && DO.z === MO[2] || (DO.levels.set((0, HO.j)(OO, MO)), DO.x = MO[0], DO.y = MO[1], DO.z = MO[2], DO.version = TO)
```

#### 42. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L239` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L764) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L239)

```diff
-       if (Uw.frame !== (0, ow.i)()) {
+       if (MO.frame !== (0, kO.k)()) {
```

#### 43. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L241-L242` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L766-L767) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L241-L242)

```diff
-         const Dw = ww.vY.pH(Pw),
-           uw = null === (Fw = ww.vY.o4(Pw)) || void 0 === Fw ? void 0 : Fw.offset;
+         const SO = OO.pU.gC(DO),
+           HO = null === (TO = OO.pU.wG(DO)) || void 0 === TO ? void 0 : TO.offset;
```

#### 44. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L247` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L772) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L247)

```diff
-     var Zw = Uw(45018);
+     var xO = MO(45069);
```

#### 45. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L250-L251` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L775-L776) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L250-L251)

```diff
-       const Uw = Pw.MUw || Pw;
-       void 0 === Uw.IFw?.aLightLevels && (Uw.PDw("aLightLevels", 4), Uw.IFw.aLightLevels = (0, uw.l)());
+       const MO = DO.XMO || DO;
+       void 0 === MO.JTO?.aLightLevels && (MO.tTO("aLightLevels", 4), MO.JTO.aLightLevels = (0, HO.o)());
```

#### 46. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L253` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L778) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L253)

```diff
-         IFw: Fw
+         JTO: TO
```

#### 47. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L255` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L780) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L255)

```diff
-       !Fw || void 0 !== Fw.aLightLevels && null !== Fw.aLightLevels && Fw.aLightLevels !== Uw.IFw?.aLightLevels || (Fw.aLightLevels = (0, uw.l)()), ww.vt.JDw && Uw.material && ww.vt.JDw(Uw.material)
+       !TO || void 0 !== TO.aLightLevels && null !== TO.aLightLevels && TO.aLightLevels !== MO.JTO?.aLightLevels || (TO.aLightLevels = (0, HO.o)()), OO.YL.BSO && MO.material && OO.YL.BSO(MO.material)
```

#### 48. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L269-L270` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L794-L795) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L269-L270)

```diff
-           GV: null,
-           rV: null,
+           kF: null,
+           dF: null,
```

#### 49. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L273-L279` → after: `L798-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L798-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L798-L804) · [Before (L273-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L273-L279)

```diff
-           NDw: null,
-           Sy: !1,
-           bDw: !0,
-           w6: !0,
-           wuw: null,
-           Puw: null,
-           Uuw: -1
+           oSO: null,
+           dW: !1,
+           vSO: !0,
+           JG: !0,
+           VSO: null,
+           bSO: null,
+           GSO: -1
```

#### 50. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L281-L283` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L806-L808) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L281-L283)

```diff
-         EY: function(Pw, Uw) {
-           var Fw = ww.vY.qN(Pw);
-           const uw = null !== Uw.GV;
+         GK: function(DO, MO) {
+           var TO = OO.pU.tV(DO);
+           const HO = null !== MO.kF;
```

#### 51. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L285-L287` → after: `L810-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L810-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L810-L812) · [Before (L285-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L285-L287)

```diff
-           !uw && Uw.bDw && ww.vt.VUw(Uw.mesh, !1, Fw.position, Uw.Sy), Uw.offset || (Uw.offset = Dw().create()), uw && (Uw.rV = ww.vt.yV.Qy(Uw.GV, 0));
-           const jw = Fw.zN;
-           uw ? ww.vt.yV.setPosition(Uw.GV, jw[0] + Uw.offset[0], jw[1] + Uw.offset[1], jw[2] + Uw.offset[2]) : (0, Zw.e)(Uw.mesh, jw[0] + Uw.offset[0], jw[1] + Uw.offset[1], jw[2] + Uw.offset[2], null, null)
+           !HO && MO.vSO && OO.YL.dMO(MO.mesh, !1, TO.position, MO.dW), MO.offset || (MO.offset = SO().create()), HO && (MO.dF = OO.YL.jF.fW(MO.kF, 0));
+           const IO = TO.GV;
+           HO ? OO.YL.jF.setPosition(MO.kF, IO[0] + MO.offset[0], IO[1] + MO.offset[1], IO[2] + MO.offset[2]) : (0, xO.c)(MO.mesh, IO[0] + MO.offset[0], IO[1] + MO.offset[1], IO[2] + MO.offset[2], null, null)
```

#### 52. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L289` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L814) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L289)

```diff
-         mG: function(Pw, Uw) {
+         pY: function(DO, MO) {
```

#### 53. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L291` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L816) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L291)

```diff
-           null !== Uw.GV ? ww.vt.yV.delete(Uw.GV) : Uw.mesh && Uw.mesh.dispose(), Fw = Pw, Kw.delete(Fw)
+           null !== MO.kF ? OO.YL.jF.delete(MO.kF) : MO.mesh && MO.mesh.dispose(), TO = DO, QO.delete(TO)
```

#### 54. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L293` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L818) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L293)

```diff
-         RY: function(Pw, Uw) {
+         KU: function(DO, MO) {
```

#### 55. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L297` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L822) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L297)

```diff
-               rV: Pw
+               dF: DO
```

#### 56. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L299-L302` → after: `L824-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L824-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L824-L827) · [Before (L299-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L299-L302)

```diff
-             if (!(Pw?.XDw ?? Dw.mesh?.isEnabled())) continue;
-             var pw = Dw.hDw;
-             Dw.NDw && Dw.NDw(Dw.offset);
-             const ow = ww.vY.qN(pw).zN,
+             if (!(DO?.tSO ?? SO.mesh?.isEnabled())) continue;
+             var uO = SO.gSO;
+             SO.oSO && SO.oSO(SO.offset);
+             const kO = OO.pU.tV(uO).GV,
```

#### 57. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L306` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L831) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L306)

```diff
-             if (Pw ? Pw.position.VFw(Lw, Kw, tw) || ww.vt.yV.setPosition(Dw.GV, Lw, Kw, tw) : (0, Zw.e)(Dw.mesh, Lw, Kw, tw, null, null), ww.vt.Lk && Dw.w6) {
+             if (DO ? DO.position.hTO(aO, QO, LO) || OO.YL.jF.setPosition(SO.kF, aO, QO, LO) : (0, xO.c)(SO.mesh, aO, QO, LO, null, null), OO.YL.jR && SO.JG) {
```

#### 58. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L309-L314` → after: `L834-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L834-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L834-L839) · [Before (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L309-L314)

```diff
-                 const Pw = ww.vt.yV;
-                 let Fw = Dw.Puw;
-                 const uw = null === Fw || (0, jw.O)(Fw[0], Fw[1], Fw[2], Fw[3], Uw);
-                 uw && (null === Fw && (Fw = new Float32Array(4), Dw.Puw = Fw), Fw.set(Uw), Pw.set(Dw.GV, "aLightLevels", Uw));
-                 const pw = Pw.Duw(Dw.GV);
-                 (uw || Dw.Uuw !== pw || Pw.uuw(Dw.GV)) && (Dw.Uuw = pw, Pw.H6(Dw.GV, "aLightLevels", Fw))
+                 const DO = OO.YL.jF;
+                 let TO = SO.bSO;
+                 const HO = null === TO || (0, IO.K)(TO[0], TO[1], TO[2], TO[3], MO);
+                 HO && (null === TO && (TO = new Float32Array(4), SO.bSO = TO), TO.set(MO), DO.set(SO.kF, "aLightLevels", MO));
+                 const uO = DO.OHO(SO.kF);
+                 (HO || SO.GSO !== uO || DO.DHO(SO.kF)) && (SO.GSO = uO, DO.vG(SO.kF, "aLightLevels", TO))
```

#### 59. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L316-L317` → after: `L841-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L841-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L841-L842) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L316-L317)

```diff
-                 Dw.wuw?.length || (Dw.wuw = Ww(ww, Dw.mesh));
-                 for (const ww of Dw.wuw)(0, uw.m)(ww, Uw)
+                 SO.VSO?.length || (SO.VSO = pO(OO, SO.mesh));
+                 for (const OO of SO.VSO)(0, HO.r)(OO, MO)
```

#### 60. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L325` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L850) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L325)

```diff
-   45388: (ww, Pw, Uw) => {
+   45459: (OO, DO, MO) => {
```

#### 61. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L330-L331` → after: `L855-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L855-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L855-L856) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L330-L331)

```diff
-       puw: () => ow,
-       ouw: () => Kw
+       THO: () => kO,
+       SHO: () => QO
```

#### 62. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L333` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L858) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L333)

```diff
-     var Fw = Uw(478),
+     var TO = MO(398),
```

#### 63. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L337` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L862) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L337)

```diff
-         this.body = null, this.jP = null, this.ye = null
+         this.body = null, this.rO = null, this.yg = null
```

#### 64. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L346-L347` → after: `L871-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L871-L872) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L346-L347)

```diff
-         EY: function(Pw, Uw) {
-           Uw.ye = ww, Uw.jP = null, Uw.body = ww.physics.mh(), ow(Uw, ww.vY.qN(Uw.hDw))
+         GK: function(DO, MO) {
+           MO.yg = OO, MO.rO = null, MO.body = OO.physics.RE(), kO(MO, OO.pU.tV(MO.gSO))
```

#### 65. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L349-L351` → after: `L874-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L874-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L874-L876) · [Before (L349-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L349-L351)

```diff
-         mG: function(Pw, Uw) {
-           if (ww.vY.hasPosition(Uw.hDw)) {
-             var Fw = ww.vY.qN(Uw.hDw);
+         pY: function(DO, MO) {
+           if (OO.pU.hasPosition(MO.gSO)) {
+             var TO = OO.pU.tV(MO.gSO);
```

#### 66. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L354` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L879) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L354)

```diff
-           ww.physics.fh(Uw.body)
+           OO.physics.jE(MO.body)
```

#### 67. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L359` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L884) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L359)

```diff
-             Kw(Dw, ww.vY.qN(Dw.hDw))
+             QO(SO, OO.pU.tV(SO.gSO))
```

#### 68. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L362-L363` → after: `L887-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L887-L888) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L362-L363)

```diff
-         RY: function(Pw, Uw) {
-           for (var Fw = ww.Luw, Dw = 1e3 / ww.container.bY.he, uw = Fw * (Dw *= ww.aT), jw = Math.min((uw - Dw) / 1e3, 0), pw = 0; pw < Uw.length; pw++) {
+         KU: function(DO, MO) {
+           for (var TO = OO.HHO, SO = 1e3 / OO.container.gR.Sg, HO = TO * (SO *= OO.oq), IO = Math.min((HO - SO) / 1e3, 0), uO = 0; uO < MO.length; uO++) {
```

#### 69. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L365-L366` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L890-L891) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L365-L366)

```diff
-               Lw = ow.hDw;
-             tw(ow, ww.vY.qN(Lw), jw, ww.vY.Kuw(Lw))
+               aO = kO.gSO;
+             LO(kO, OO.pU.tV(aO), IO, OO.pU.IHO(aO))
```

#### 70. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L374-L376` → after: `L899-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L899-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L899-L901) · [Before (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L374-L376)

```diff
-       var Uw = ww.body.oh,
-         Fw = Pw.mDw;
-       Dw().copy(Uw.base, Fw), Dw().set(Uw.vec, Pw.width, Pw.height, Pw.width), Dw().add(Uw.max, Uw.base, Uw.vec), Lw(ww, Pw, ww.jP)
+       var MO = OO.body.aE,
+         TO = DO.sSO;
+       SO().copy(MO.base, TO), SO().set(MO.vec, DO.width, DO.height, DO.width), SO().add(MO.max, MO.base, MO.vec), aO(OO, DO, OO.rO)
```

#### 71. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L380-L382` → after: `L905-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L905-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L905-L907) · [Before (L380-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L380-L382)

```diff
-       ww.jP = Uw;
-       const Fw = Pw.Sh ?? ww.ye.Sh;
-       ww.body.tuw = null !== Uw ? Uw - Fw[1] : null
+       OO.rO = MO;
+       const TO = DO.YE ?? OO.yg.YE;
+       OO.body.uHO = null !== MO ? MO - TO[1] : null
```

#### 72. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L386` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L911) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L386)

```diff
-       var Uw = ww.body.oh.base,
+       var MO = OO.body.aE.base,
```

#### 73. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L388` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L913) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L388)

```diff
-         Dw = Pw.nDw;
+         SO = DO.XSO;
```

#### 74. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L393-L394` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L918-L919) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L393-L394)

```diff
-       var uw = ww.body.jZ;
-       Dw().QQ(pw, Pw.nDw, uw, Uw), Fw && Dw().lerp(pw, Pw.zN, pw, .3), Dw().copy(Pw.zN, pw)
+       var HO = OO.body.Tx;
+       SO().Dz(uO, DO.XSO, HO, MO), TO && SO().lerp(uO, DO.GV, uO, .3), SO().copy(DO.GV, uO)
```

#### 75. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L397` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L922) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L397)

```diff
-   45384: (ww, Pw, Uw) => {
+   45453: (OO, DO, MO) => {
```

#### 76. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L401` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L926) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L401)

```diff
-       euw: () => jw
+       kHO: () => IO
```

#### 77. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L403` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L928) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L403)

```diff
-     const Fw = Uw(478);
+     const TO = MO(398);
```

#### 78. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L406` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L931) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L406)

```diff
-         this.position = null, this.width = .8, this.height = .8, this.nDw = null, this.zN = null, this.mDw = null, this.Sh = null
+         this.position = null, this.width = .8, this.height = .8, this.XSO = null, this.GV = null, this.sSO = null, this.YE = null
```

#### 79. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L415` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L940) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L415)

```diff
-         EY: function(Pw, Uw) {
+         GK: function(DO, MO) {
```

#### 80. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L417` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L942) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L417)

```diff
-           Uw.position && Fw.copy(Dw, Uw.position), Uw.position = Dw, Uw.nDw = Fw.create(), Uw.zN = Fw.create(), Uw.mDw = new Float32Array(6), ww.FFw(Uw.position, null, Uw.nDw), Fw.copy(Uw.zN, Uw.nDw), jw(Uw)
+           MO.position && TO.copy(SO, MO.position), MO.position = SO, MO.XSO = TO.create(), MO.GV = TO.create(), MO.sSO = new Float32Array(6), OO.tMO(MO.position, null, MO.XSO), TO.copy(MO.GV, MO.XSO), IO(MO)
```

#### 81. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L419` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L944) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L419)

```diff
-         mG: null,
+         pY: null,
```

#### 82. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L423` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L948) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L423)

```diff
-               uw = Dw.Sh ?? ww.Sh,
+               HO = SO.YE ?? OO.YE,
```

#### 83. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L425` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L950) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L425)

```diff
-               ow = Dw.nDw;
+               kO = SO.XSO;
```

#### 84. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L434-L435` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L959-L960) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L434-L435)

```diff
-         Uw = ww.nDw,
-         Fw = ww.mDw;
+         MO = OO.XSO,
+         TO = OO.sSO;
```

#### 85. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L439` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L964) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L439)

```diff
-   45393: (ww, Pw, Uw) => {
+   45463: (OO, DO, MO) => {
```

#### 86. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L441` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L966) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L441)

```diff
-       var Pw = "Quw";
+       var DO = "aHO";
```

#### 87. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L448-L449` → after: `L973-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L973-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L973-L974) · [Before (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L448-L449)

```diff
-         EY: null,
-         mG: null,
+         GK: null,
+         pY: null,
```

#### 88. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L453` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L978) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L453)

```diff
-             uw.time -= Uw, uw.time < 0 && ww.vY.eDw(uw.hDw, Pw)
+             HO.time -= MO, HO.time < 0 && OO.pU.aSO(HO.gSO, DO)
```

#### 89. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L462` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L987) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L462)

```diff
-   44991: (ww, Pw, Uw) => {
+   45029: (OO, DO, MO) => {
```

#### 90. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L464` → after: `L989-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L989-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L989-L990) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L464)

```diff
-       e: () => wP,
+       b: () => nO,
+       c: () => vO,
```

#### 91. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L467` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L993) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L467)

```diff
-       k: () => rw,
+       j: () => bO,
```

#### 92. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L469-L471` → after: `L995-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L995-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L995-L996) · [Before (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L469-L471)

```diff
-       q: () => tP,
-       u: () => bw,
-       w: () => PP
+       p: () => GO,
+       r: () => OD
```

#### 93. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L473-L481` → after: `L998-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L998-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L998-L1006) · [Before (L473-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L473-L481)

```diff
-     Uw(478), Uw(44998);
-     var Fw = Uw(45e3),
-       Dw = Uw(43508),
-       uw = Uw(45003),
-       jw = Uw(45006),
-       pw = Uw(44925),
-       ow = Uw(44982),
-       Lw = Uw(44952),
-       Kw = Uw(45012);
+     MO(398), MO(45033);
+     var TO = MO(45038),
+       SO = MO(43627),
+       HO = MO(45044),
+       IO = MO(45046),
+       uO = MO(44973),
+       kO = MO(45025),
+       aO = MO(45001),
+       QO = MO(45056);
```

#### 94. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L524` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1049) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L524)

```diff
-       uw.fY >= 2 ? (Ew(uw, Dw, Pw, Uw, Fw), Zw(uw)) : ww.updateDirectly(Pw.subarray(Uw, Fw), Uw)
+       HO.PU >= 2 ? (PO(HO, SO, DO, MO, TO), xO(HO)) : OO.updateDirectly(DO.subarray(MO, TO), MO)
```

#### 95. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L540` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1065) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L540)

```diff
-         if (!(Pw.fY >= 2) || !Ww.test(Pw.getGlInfo().renderer)) return null;
+         if (!(DO.PU >= 2) || !pO.test(DO.getGlInfo().renderer)) return null;
```

#### 96. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L545` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1070) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L545)

```diff
-           const Dw = ww.fUw.add((() => {
+           const SO = OO.wMO.add((() => {
```

#### 97. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L548-L549` → after: `L1073-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1073-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1073-L1074) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L548-L549)

```diff
-           ww.u6.addOnce((() => {
-             ww.fUw.remove(Dw), Fw.dispose(), nw.delete(ww)
+           OO.mG.addOnce((() => {
+             OO.wMO.remove(SO), TO.dispose(), wO.delete(OO)
```

#### 98. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L594` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1119) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L594)

```diff
-         if (Pw < 0 || Pw + (Dw - Fw) > ww.size) throw new Error(`ThinInstanceArena: write of ${Dw-Fw} floats at ${Pw} overruns a ${ww.size}-float slot`);
+         if (DO < 0 || DO + (SO - TO) > OO.size) throw new Error(`ThinInstanceArena: write of ${SO-TO} floats at ${DO} overruns a ${OO.size}-float slot`);
```

#### 99. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L600` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1125) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L600)

```diff
-         this.engine = ww, this.data = void 0, this.buffer = void 0, this.free = void 0, this.runs = [], this.sorted = [], this.data = new Float32Array(Pw), this.free = [0, Pw], this.buffer = new((0, Kw.d)().ArenaBuffer)(ww, this.data, !1, 0, !1, !0)
+         this.engine = OO, this.data = void 0, this.buffer = void 0, this.free = void 0, this.runs = [], this.sorted = [], this.data = new Float32Array(DO), this.free = [0, DO], this.buffer = new((0, QO.e)().ArenaBuffer)(OO, this.data, !1, 0, !1, !0)
```

#### 100. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L657-L658` → after: `L1182-L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1182-L1183) · [Before (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L657-L658)

```diff
-         this.callbacks = Pw, this.initialCapacity = Uw, this.capacityIsConst = Fw, this.strides = Dw, this.flushQueue = uw, this.nextId = 0, this.pickable = void 0, this.arena = void 0, this.idToMetadata = {}, this.meshVariations = {}, this.bounds = void 0, this.tempBuffers = {}, … [truncated]
-         const pw = ww.W4(),
+         this.callbacks = DO, this.initialCapacity = MO, this.capacityIsConst = TO, this.strides = SO, this.flushQueue = HO, this.nextId = 0, this.pickable = void 0, this.arena = void 0, this.idToMetadata = {}, this.meshVariations = {}, this.bounds = void 0, this.tempBuffers = {}, … [truncated]
+         const uO = OO.YG(),
```

#### 101. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L664` → after: `L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1189) · [Before (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L664)

```diff
-           }, ww.Gy = !0, ww.Sy = !1, ww.DDw = !0, ww.RUw = !0, ww.XM(!1), this.setPickable(!1), Uw < 1 || !Number.isInteger(Uw)) throw new Error(`Capacity must be a positive integer, not ${Uw}`);
+           }, OO.FW = !0, OO.dW = !1, OO.bTO = !0, OO.YMO = !0, OO.eZ(!1), this.setPickable(!1), MO < 1 || !Number.isInteger(MO)) throw new Error(`Capacity must be a positive integer, not ${MO}`);
```

#### 102. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L667` → after: `L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1192) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L667)

```diff
-           if (ww < 1 || ww > 16 || !Number.isInteger(ww)) throw new Error(`Invalid stride for ${Lw}, expected a positive integer <= 16, not ${ww}`);
+           if (OO < 1 || OO > 16 || !Number.isInteger(OO)) throw new Error(`Invalid stride for ${aO}, expected a positive integer <= 16, not ${OO}`);
```

#### 103. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L684` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1209) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L684)

```diff
-           if (void 0 === ww) throw new Error(`ThinInstanceMesh.remove: ${Fw} not found`);
+           if (void 0 === OO) throw new Error(`ThinInstanceMesh.remove: ${TO} not found`);
```

#### 104. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L709` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1234) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L709)

```diff
-         if ("boolean" !== typeof Pw) throw new Error(`ThinInstanceMesh.setEnabled: ${ww} given ${Pw}, not a boolean`);
+         if ("boolean" !== typeof DO) throw new Error(`ThinInstanceMesh.setEnabled: ${OO} given ${DO}, not a boolean`);
```

#### 105. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L711` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1236) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L711)

```diff
-         if (void 0 === Uw) throw new Error(`ThinInstanceMesh.setEnabled: ${ww} not found`);
+         if (void 0 === MO) throw new Error(`ThinInstanceMesh.setEnabled: ${OO} not found`);
```

#### 106. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L715` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1240) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L715)

```diff
-         Fw.XM(ww, Pw)
+         TO.eZ(OO, DO)
```

#### 107. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L718` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1243) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L718)

```diff
-         if (this.hasMeshVariationBeenConfigured(ww)) throw new Error(`Failed to configure mesh variation ${ww} since it is already configured`);
+         if (this.hasMeshVariationBeenConfigured(OO)) throw new Error(`Failed to configure mesh variation ${OO} since it is already configured`);
```

#### 108. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L720-L721` → after: `L1245-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1245-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1245-L1246) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L720-L721)

```diff
-           Fw = Uw.clone(`${Uw.name}_${ww}`, null, !0);
-         Fw.makeGeometryUnique(), Fw.metadata = {}, Fw.parent = null, Fw.XM(!1), this.callbacks.Zuw(Fw), Pw(Fw), this.meshVariations[ww] = new dw(Fw, this.initialCapacity, this.capacityIsConst, this.strides, this.flushQueue, this.arena)
+           TO = MO.clone(`${MO.name}_${OO}`, null, !0);
+         TO.makeGeometryUnique(), TO.metadata = {}, TO.parent = null, TO.eZ(!1), this.callbacks.gHO(TO), DO(TO), this.meshVariations[OO] = new sO(TO, this.initialCapacity, this.capacityIsConst, this.strides, this.flushQueue, this.arena)
```

#### 109. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L724` → after: `L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/127.js#L1249) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/127.js#L724)

```diff
-         if (!this.hasMeshVariationBeenConfigured(Pw)) throw new Error(`Failed to set ${ww} to mesh variation ${Pw} since it is not configured`);
+         if (!this.hasMeshVariationBeenConfigured(DO)) throw new Error(`Failed to set ${OO} to mesh variation ${DO} since it is not configured`);
```
