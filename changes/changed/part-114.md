# Changed — Bundle Modifications Report (Part 114 / 145)

- **Updated at**: `2026-12-18T04:27 JST`
- **Part**: `114 / 145` (**417** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 113](part-113.md) · [Part 115 →](part-115.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/errorLogging.js` (kq0h7.48001e13 → a7xjci.ad8fa6df · continued)

- **File**: `bundles/bloxd.io/chunks/js/errorLogging.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50)

#### 9. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L434-L435` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L434-L435) · [Before (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L434-L435)

```diff
-         lastActivity: null !== MO && void 0 !== MO ? MO : IO,
-         started: null !== DO && void 0 !== DO ? DO : IO,
+         lastActivity: null !== eU && void 0 !== eU ? eU : pU,
+         started: null !== jU && void 0 !== jU ? jU : pU,
```

#### 10. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L466)

```diff
-         if (kO = Math.min(gO + SO, (null !== (QO = null === PO || void 0 === PO ? void 0 : PO.started) && void 0 !== QO ? QO : gO) + HO, (null !== (LO = null === PO || void 0 === PO ? void 0 : PO.lastActivity) && void 0 !== LO ? LO : gO) + IO), !1 === OO && eD(PO)) {
+         if (TU = Math.min(AU + FU, (null !== (qU = null === WU || void 0 === WU ? void 0 : WU.started) && void 0 !== qU ? qU : AU) + OU, (null !== (uU = null === WU || void 0 === WU ? void 0 : WU.lastActivity) && void 0 !== uU ? uU : AU) + pU), !1 === UU && oj(WU)) {
```

#### 11. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L478)

```diff
-           kO = gO + SO, MO(OO), null === (XO = uO.api) || void 0 === XO || XO.setSession(OO.sessionMeta), null === zO || void 0 === zO || null === (pO = zO.onSessionChange) || void 0 === pO || pO.call(zO, null !== (wO = null === PO || void 0 === PO ? void 0 : PO.sessionMeta) && v … [truncated]
+           TU = AU + FU, eU(UU), null === (zU = KU.api) || void 0 === zU || zU.setSession(UU.sessionMeta), null === lU || void 0 === lU || null === (fU = lU.onSessionChange) || void 0 === fU || fU.call(lU, null !== (tU = null === WU || void 0 === WU ? void 0 : WU.sessionMeta) && v … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L507)

```diff
-             attributes: fD(QD(QD(QD({}, null === (TO = MO.config.sessionTracking) || void 0 === TO || null === (TO = TO.session) || void 0 === TO ? void 0 : TO.attributes), null !== (SO = null === (HO = MO.metas.value.session) || void 0 === HO ? void 0 : HO.attributes) && void 0  … [truncated]
+             attributes: Yj(qj(qj(qj({}, null === (nU = eU.config.sessionTracking) || void 0 === nU || null === (nU = nU.session) || void 0 === nU ? void 0 : nU.attributes), null !== (FU = null === (OU = eU.metas.value.session) || void 0 === OU ? void 0 : OU.attributes) && void 0  … [truncated]
```

#### 13. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L512` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L512) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L512)

```diff
-         QO = null !== (IO = null === (uO = MO.metas.value.session) || void 0 === uO ? void 0 : uO.overrides) && void 0 !== IO ? IO : null === DO || void 0 === DO || null === (kO = DO.sessionMeta) || void 0 === kO ? void 0 : kO.overrides;
+         qU = null !== (pU = null === (KU = eU.metas.value.session) || void 0 === KU ? void 0 : KU.overrides) && void 0 !== pU ? pU : null === jU || void 0 === jU || null === (TU = jU.sessionMeta) || void 0 === TU ? void 0 : TU.overrides;
```

#### 14. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L537)

```diff
-             DO = YD(OO ? IO : jD({
+             jU = Zj(UU ? pU : Xj({
```

#### 15. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L549)

```diff
-                 kO = null !== (SO = null !== (HO = TO.serviceName) && void 0 !== HO ? HO : null === (IO = OO.metas.value.app) || void 0 === IO ? void 0 : IO.name) && void 0 !== SO ? SO : "";
+                 TU = null !== (FU = null !== (OU = nU.serviceName) && void 0 !== OU ? OU : null === (pU = UU.metas.value.app) || void 0 === pU ? void 0 : pU.name) && void 0 !== FU ? FU : "";
```

#### 16. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L575` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L575) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L575)

```diff
-       return JSON.stringify(null !== OO && void 0 !== OO ? OO : {}, function() {
+       return JSON.stringify(null !== UU && void 0 !== UU ? UU : {}, function() {
```

#### 17. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L741` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L741) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L741)

```diff
-             aO = null !== (DO = null === uO || void 0 === uO ? void 0 : uO.overrides) && void 0 !== DO ? DO : null === SO || void 0 === SO ? void 0 : SO.session.overrides;
+             wU = null !== (jU = null === KU || void 0 === KU ? void 0 : KU.overrides) && void 0 !== jU ? jU : null === FU || void 0 === FU ? void 0 : FU.session.overrides;
```

#### 18. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L766` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L766) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L766)

```diff
-       return (null === OO || void 0 === OO ? void 0 : OO.persistent) ? dD : qD
+       return (null === UU || void 0 === UU ? void 0 : UU.persistent) ? hj : Vj
```

#### 19. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L801` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L801) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L801)

```diff
-       return "symbol" == oD(DO) ? DO : DO + ""
+       return "symbol" == bj(jU) ? jU : jU + ""
```

#### 20. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L892) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L892)

```diff
-             sessionId: (null === MO || void 0 === MO ? void 0 : MO.reset) ? void 0 : null !== (kO = null === TO || void 0 === TO ? void 0 : TO.id) && void 0 !== kO ? kO : null === (aO = DO.session) || void 0 === aO ? void 0 : aO.id,
+             sessionId: (null === eU || void 0 === eU ? void 0 : eU.reset) ? void 0 : null !== (TU = null === nU || void 0 === nU ? void 0 : nU.id) && void 0 !== TU ? TU : null === (wU = jU.session) || void 0 === wU ? void 0 : wU.id,
```

#### 21. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L931` → after: `L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L931) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L931)

```diff
-           Object.keys(OO).length > 0 ? HO.sessionMeta.overrides = OO : delete HO.sessionMeta.overrides
+           Object.keys(UU).length > 0 ? OU.sessionMeta.overrides = UU : delete OU.sessionMeta.overrides
```

#### 22. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L950)

```diff
-             if (null === MO || void 0 === MO || delete MO.isSampled, 0 === Object.keys(null !== MO && void 0 !== MO ? MO : {}).length) null === (uO = OO.meta.session) || void 0 === uO || delete uO.attributes;
+             if (null === eU || void 0 === eU || delete eU.isSampled, 0 === Object.keys(null !== eU && void 0 !== eU ? eU : {}).length) null === (KU = UU.meta.session) || void 0 === KU || delete KU.attributes;
```

#### 23. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1016` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1016) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1016)

```diff
-       return MO || TO ? [(null === OO || void 0 === OO ? void 0 : OO.includes("@")) ? OO.split("@")[0] : OO, MO ? `${aM}:${DO}` : `${QM}:${DO}`] : [OO, DO]
+       return eU || nU ? [(null === UU || void 0 === UU ? void 0 : UU.includes("@")) ? UU.split("@")[0] : UU, eU ? `${we}:${jU}` : `${qe}:${jU}`] : [UU, jU]
```

#### 24. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1135-L1136` → after: `L1135-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1135-L1136) · [Before (L1135-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1135-L1136)

```diff
-         MO = null !== SO && void 0 !== SO ? SO : TO ? "DOMError" : "DOMException", DO = HO ? `${MO}: ${HO}` : MO
-       } else dO(OO) ? (MO = OO.name, DO = OO.message, HO = EM(OO)) : (jO(OO) || (SO = NO(OO))) && (MO = SO ? OO.constructor.name : void 0, DO = `Non-Error exception captured with keys: ${Object.keys(OO)}`);
+         eU = null !== FU && void 0 !== FU ? FU : nU ? "DOMError" : "DOMException", jU = OU ? `${eU}: ${OU}` : eU
+       } else hU(UU) ? (eU = UU.name, jU = UU.message, OU = Je(UU)) : (XU(UU) || (FU = IU(UU))) && (eU = FU ? UU.constructor.name : void 0, jU = `Non-Error exception captured with keys: ${Object.keys(UU)}`);
```

#### 25. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1145` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1145) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1145)

```diff
-       return HO || !aO ? ([IO, uO, kO] = jM(null !== HO && void 0 !== HO ? HO : DO), 0 === kO.length && (kO = [QO])) : aO && ([IO, uO] = function(OO) {
+       return OU || !wU ? ([pU, KU, TU] = Xe(null !== OU && void 0 !== OU ? OU : jU), 0 === TU.length && (TU = [qU])) : wU && ([pU, KU] = function(UU) {
```

#### 26. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1148-L1149` → after: `L1148-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1148-L1149) · [Before (L1148-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1148-L1149)

```diff
-           SO = null !== (DO = null === TO || void 0 === TO ? void 0 : TO[1]) && void 0 !== DO ? DO : AM;
-         return [null !== (MO = null === TO || void 0 === TO ? void 0 : TO[2]) && void 0 !== MO ? MO : OO, SO]
+           FU = null !== (jU = null === nU || void 0 === nU ? void 0 : nU[1]) && void 0 !== jU ? jU : ce;
+         return [null !== (eU = null === nU || void 0 === nU ? void 0 : nU[2]) && void 0 !== eU ? eU : UU, FU]
```

#### 27. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1177-L1178` → after: `L1177-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1177-L1178) · [Before (L1177-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1177-L1178)

```diff
-         this.errorSerializer = SO ? null !== (DO = null === TO || void 0 === TO ? void 0 : TO.errorSerializer) && void 0 !== DO ? DO : RM : iM;
-         const HO = null !== (MO = null === TO || void 0 === TO ? void 0 : TO.disabledLevels) && void 0 !== MO ? MO : OO.defaultDisabledLevels,
+         this.errorSerializer = FU ? null !== (jU = null === nU || void 0 === nU ? void 0 : nU.errorSerializer) && void 0 !== jU ? jU : Ne : Be;
+         const OU = null !== (eU = null === nU || void 0 === nU ? void 0 : nU.disabledLevels) && void 0 !== eU ? eU : UU.defaultDisabledLevels,
```

#### 28. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1181` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1181) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1181)

```diff
-               const DO = null !== OO && void 0 !== OO ? OO : nD;
+               const jU = null !== UU && void 0 !== UU ? UU : dj;
```

#### 29. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1211-L1212` → after: `L1211-L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1211-L1212) · [Before (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1211-L1212)

```diff
-                     value: null !== DO && void 0 !== DO ? DO : "",
-                     type: null !== TO && void 0 !== TO ? TO : "",
+                     value: null !== jU && void 0 !== jU ? jU : "",
+                     type: null !== nU && void 0 !== nU ? nU : "",
```

#### 30. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1281` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1281) · [Before (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1281)

```diff
-               WO(HO) ? (TO = `Non-Error promise rejection captured with value: ${String(HO)}`, SO = "UnhandledRejection") : [TO, SO, uO] = jM(HO), TO && OO.pushError(new Error(TO), {
+               rU(OU) ? (nU = `Non-Error promise rejection captured with value: ${String(OU)}`, FU = "UnhandledRejection") : [nU, FU, KU] = Xe(OU), nU && UU.pushError(new Error(nU), {
```

#### 31. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1299` → after: `L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1299) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1299)

```diff
-             const OO = null !== (TO = null === (SO = this.notifiedView) || void 0 === SO ? void 0 : SO.name) && void 0 !== TO ? TO : NM;
+             const UU = null !== (nU = null === (FU = this.notifiedView) || void 0 === FU ? void 0 : FU.name) && void 0 !== nU ? nU : Ie;
```

#### 32. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1302` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1302) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1302)

```diff
-               toView: null !== (HO = MO.name) && void 0 !== HO ? HO : NM
+               toView: null !== (OU = eU.name) && void 0 !== OU ? OU : Ie
```

#### 33. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1358` → after: `L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1358) · [Before (L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1358)

```diff
-             if (DO = DO ? TO + ">" + DO : TO, MO.id) break;
+             if (jU = jU ? nU + ">" + jU : nU, eU.id) break;
```

#### 34. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1426` → after: `L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1426) · [Before (L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1426)

```diff
-         return MO ? aO = MO : FM() >= 0 ? aO = "back-forward-cache" : uO && (document.prerendering || VM() > 0 ? aO = "prerender" : document.wasDiscarded ? aO = "restore" : uO.type && (aO = uO.type.replace(/_/g, "-"))), {
+         return eU ? wU = eU : ke() >= 0 ? wU = "back-forward-cache" : KU && (document.prerendering || xe() > 0 ? wU = "prerender" : document.wasDiscarded ? wU = "restore" : KU.type && (wU = KU.type.replace(/_/g, "-"))), {
```

#### 35. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1512` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1512) · [Before (L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1512)

```diff
-     const pT = () => XT ? zT : performance.interactionCount ?? 0;
+     const tn = () => fn ? Jn : performance.interactionCount ?? 0;
```

#### 36. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1828` → after: `L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1828) · [Before (L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1828)

```diff
-                     const MO = OO.entries.reduce(((OO, DO) => OO.value > DO.value ? OO : DO));
+                     const eU = UU.entries.reduce(((UU, jU) => UU.value > jU.value ? UU : jU));
```

#### 37. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L1954` → after: `L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L1954) · [Before (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L1954)

```diff
-                 } else OO.id && TO.set(OO, `#${OO.id}`)
+                 } else UU.id && nU.set(UU, `#${UU.id}`)
```

#### 38. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2043-L2044` → after: `L2043-L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2043-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2043-L2044) · [Before (L2043-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2043-L2044)

```diff
-                         TO = Math.max(MO, IO ? (IO.requestStart || IO.startTime) - kO : 0),
-                         SO = Math.min(OO.value, Math.max(TO, IO ? IO.responseEnd - kO : 0));
+                         nU = Math.max(eU, pU ? (pU.requestStart || pU.startTime) - TU : 0),
+                         FU = Math.min(UU.value, Math.max(nU, pU ? pU.responseEnd - TU : 0));
```

#### 39. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2153` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2153) · [Before (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2153)

```diff
-           const MO = null !== (DO = OD("com.grafana.faro.lastNavigationId", bO)) && void 0 !== DO ? DO : NM;
+           const eU = null !== (jU = Uj("com.grafana.faro.lastNavigationId", vU)) && void 0 !== jU ? jU : Ie;
```

#### 40. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2257` → after: `L2257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2257) · [Before (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2257)

```diff
-         serviceWorkerTime: cT(ZO > 0 ? kO - ZO : 0),
+         serviceWorkerTime: mn(DU > 0 ? TU - DU : 0),
```

#### 41. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2292` → after: `L2292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2292) · [Before (L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2292)

```diff
-         documentParsingTime: cT(LO ? HO - LO : null),
+         documentParsingTime: mn(uU ? OU - uU : null),
```

#### 42. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2296` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2296) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2296)

```diff
-         ttfb: cT(Math.max(aO - (null !== DO && void 0 !== DO ? DO : 0), 0)),
+         ttfb: mn(Math.max(wU - (null !== jU && void 0 !== jU ? jU : 0), 0)),
```

#### 43. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2310` → after: `L2310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2310) · [Before (L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2310)

```diff
-       return null == OO ? NM : "number" === typeof OO ? Math.round(OO > 0 ? OO : 0).toString() : OO.toString()
+       return null == UU ? Ie : "number" === typeof UU ? Math.round(UU > 0 ? UU : 0).toString() : UU.toString()
```

#### 44. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2378` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2378) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2378)

```diff
-                   const uO = null !== (TO = OD("com.grafana.faro.lastNavigationId", bO)) && void 0 !== TO ? TO : NM,
+                   const KU = null !== (nU = Uj("com.grafana.faro.lastNavigationId", vU)) && void 0 !== nU ? nU : Ie,
```

#### 45. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2438` → after: `L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2438) · [Before (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2438)

```diff
-       return `data-${(OO.startsWith("data-")?OO.slice(5):OO).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
+       return `data-${(UU.startsWith("data-")?UU.slice(5):UU).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
```

#### 46. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2449` → after: `L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2449) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2449)

```diff
-       return !Number.isFinite(TO) || TO <= 0 ? (MO(`initialActivityTimeout must be a finite number greater than zero; using ${DO} ms`), DO) : TO > 1e3 ? (MO(`initialActivityTimeout cannot exceed ${VT} ms; clamping to the maximum`), VT) : TO
+       return !Number.isFinite(nU) || nU <= 0 ? (eU(`initialActivityTimeout must be a finite number greater than zero; using ${jU} ms`), jU) : nU > 1e3 ? (eU(`initialActivityTimeout cannot exceed ${dn} ms; clamping to the maximum`), dn) : nU
```

#### 47. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2503` → after: `L2503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2503) · [Before (L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2503)

```diff
-           const SO = null !== (OO = VO(arguments[0])) && void 0 !== OO ? OO : "",
+           const FU = null !== (UU = xU(arguments[0])) && void 0 !== UU ? UU : "",
```

#### 48. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2505` → after: `L2505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2505) · [Before (L2505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2505)

```diff
-             IO = (null !== (TO = arguments[1]) && void 0 !== TO ? TO : {}).method,
+             pU = (null !== (nU = arguments[1]) && void 0 !== nU ? nU : {}).method,
```

#### 49. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2636` → after: `L2636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2636) · [Before (L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2636)

```diff
-           const HO = null !== (DO = null === (MO = SO.userActionsInstrumentation) || void 0 === MO ? void 0 : MO.dataAttributeName) && void 0 !== DO ? DO : oT,
+           const OU = null !== (jU = null === (eU = FU.userActionsInstrumentation) || void 0 === eU ? void 0 : eU.dataAttributeName) && void 0 !== jU ? jU : vn,
```

#### 50. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2660) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2660)

```diff
-               return DO.endsWith("-name") ? `${DO.slice(0,-5)}-timeout` : `${DO}-timeout`
+               return jU.endsWith("-name") ? `${jU.slice(0,-5)}-timeout` : `${jU}-timeout`
```

#### 51. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2709` → after: `L2709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2709) · [Before (L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2709)

```diff
-           super(), this.name = DO, this.attributes = HO, this.id = XD(), this.trigger = TO, this.parentId = null !== MO && void 0 !== MO ? MO : this.id, this.trackUserActionsExcludeItem = IO, this.importance = uO, this._pushEvent = kO, this._itemBuffer = new wS, this._transports  … [truncated]
+           super(), this.name = jU, this.attributes = OU, this.id = zj(), this.trigger = nU, this.parentId = null !== eU && void 0 !== eU ? eU : this.id, this.trackUserActionsExcludeItem = pU, this.importance = KU, this._pushEvent = TU, this._itemBuffer = new RF, this._transports  … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2823-L2826` → after: `L2823-L2826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2823-L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2823-L2826) · [Before (L2823-L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2823-L2826)

```diff
-           inactivityMs: null !== (MO = null === DO || void 0 === DO ? void 0 : DO.inactivityMs) && void 0 !== MO ? MO : 100,
-           drainTimeoutMs: null !== (TO = null === DO || void 0 === DO ? void 0 : DO.drainTimeoutMs) && void 0 !== TO ? TO : 1e4,
-           isOperationStart: null !== (SO = null === DO || void 0 === DO ? void 0 : DO.isOperationStart) && void 0 !== SO ? SO : () => {},
-           isOperationEnd: null !== (HO = null === DO || void 0 === DO ? void 0 : DO.isOperationEnd) && void 0 !== HO ? HO : () => {}
+           inactivityMs: null !== (eU = null === jU || void 0 === jU ? void 0 : jU.inactivityMs) && void 0 !== eU ? eU : 100,
+           drainTimeoutMs: null !== (nU = null === jU || void 0 === jU ? void 0 : jU.drainTimeoutMs) && void 0 !== nU ? nU : 1e4,
+           isOperationStart: null !== (FU = null === jU || void 0 === jU ? void 0 : jU.isOperationStart) && void 0 !== FU ? FU : () => {},
+           isOperationEnd: null !== (OU = null === jU || void 0 === jU ? void 0 : jU.isOperationEnd) && void 0 !== OU ? OU : () => {}
```

#### 53. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2891` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2891) · [Before (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2891)

```diff
-               const MO = null !== DO && void 0 !== DO ? DO : location.href;
+               const eU = null !== jU && void 0 !== jU ? jU : location.href;
```

#### 54. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2972` → after: `L2972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2972) · [Before (L2972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2972)

```diff
-     var JS = MO(10163);
+     var kF = eU(10488);
```

#### 55. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L2996-L3000` → after: `L2996-L3000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L2996-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L2996-L3000) · [Before (L2996-L3000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L2996-L3000)

```diff
-             name: null !== TO && void 0 !== TO ? TO : NM,
-             version: null !== SO && void 0 !== SO ? SO : NM,
-             os: `${null!==HO&&void 0!==HO?HO:NM} ${null!==IO&&void 0!==IO?IO:NM}`,
-             userAgent: null !== MO && void 0 !== MO ? MO : NM,
-             language: null !== uO && void 0 !== uO ? uO : NM,
+             name: null !== nU && void 0 !== nU ? nU : Ie,
+             version: null !== FU && void 0 !== FU ? FU : Ie,
+             os: `${null!==OU&&void 0!==OU?OU:Ie} ${null!==pU&&void 0!==pU?pU:Ie}`,
+             userAgent: null !== eU && void 0 !== eU ? eU : Ie,
+             language: null !== KU && void 0 !== KU ? KU : Ie,
```

#### 56. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3002` → after: `L3002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3002) · [Before (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3002)

```diff
-             brands: null !== aO && void 0 !== aO ? aO : NM,
+             brands: null !== wU && void 0 !== wU ? wU : Ie,
```

#### 57. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3023` → after: `L3023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3023) · [Before (L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3023)

```diff
-         id: null !== (DO = null === (MO = PO.config) || void 0 === MO || null === (MO = MO.sessionTracking) || void 0 === MO || null === (TO = MO.generateSessionId) || void 0 === TO ? void 0 : TO.call(MO)) && void 0 !== DO ? DO : XD(),
+         id: null !== (jU = null === (eU = WU.config) || void 0 === eU || null === (eU = eU.sessionTracking) || void 0 === eU || null === (nU = eU.generateSessionId) || void 0 === nU ? void 0 : nU.call(eU)) && void 0 !== jU ? jU : zj(),
```

#### 58. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3100` → after: `L3100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3100) · [Before (L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3100)

```diff
-         return this.unpatchedConsole[null !== (DO = this.options.level) && void 0 !== DO ? DO : wM.DEBUG]("New event", DH([OO]))
+         return this.unpatchedConsole[null !== (jU = this.options.level) && void 0 !== jU ? jU : te.DEBUG]("New event", FO([UU]))
```

#### 59. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3169` → after: `L3169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3169) · [Before (L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3169)

```diff
-                 const LO = Math.min(null !== (IO = QO.retryAfterMs) && void 0 !== IO ? IO : OO.options.retry.initialBackoffMs * Math.pow(OO.options.retry.backoffMultiplier, HO - 1), OO.options.retry.maxBackoffMs);
+                 const uU = Math.min(null !== (pU = qU.retryAfterMs) && void 0 !== pU ? pU : UU.options.retry.initialBackoffMs * Math.pow(UU.options.retry.backoffMultiplier, OU - 1), UU.options.retry.maxBackoffMs);
```

#### 60. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3319-L3321` → after: `L3319-L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3319-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3319-L3321) · [Before (L3319-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3319-L3321)

```diff
-         super(), this.options = OO, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = MM, this.pendingCustomSends = 0, this.getNow = null !== (DO = OO.getNow) && void 0 !== DO ? DO : Date.now, this.requestTimeoutMs = null !== (MO = OO.requestTimeoutMs) && void 0 … [truncated]
-           bufferSize: null !== (SO = OO.bufferSize) && void 0 !== SO ? SO : 30,
-           concurrency: null !== (HO = OO.concurrency) && void 0 !== HO ? HO : 5,
+         super(), this.options = UU, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = ee, this.pendingCustomSends = 0, this.getNow = null !== (jU = UU.getNow) && void 0 !== jU ? jU : Date.now, this.requestTimeoutMs = null !== (eU = UU.requestTimeoutMs) && void 0 … [truncated]
+           bufferSize: null !== (FU = UU.bufferSize) && void 0 !== FU ? FU : 30,
+           concurrency: null !== (OU = UU.concurrency) && void 0 !== OU ? OU : 5,
```

#### 61. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3323-L3326` → after: `L3323-L3326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3323-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3323-L3326) · [Before (L3323-L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3323-L3326)

```diff
-             maxAttempts: null !== (IO = null === (uO = OO.retry) || void 0 === uO ? void 0 : uO.maxAttempts) && void 0 !== IO ? IO : 3,
-             initialBackoffMs: null !== (kO = null !== (aO = null === (QO = OO.retry) || void 0 === QO ? void 0 : QO.initialBackoffMs) && void 0 !== aO ? aO : OO.defaultRateLimitBackoffMs) && void 0 !== kO ? kO : 1e3,
-             maxBackoffMs: null !== (LO = null === (gO = OO.retry) || void 0 === gO ? void 0 : gO.maxBackoffMs) && void 0 !== LO ? LO : 3e4,
-             backoffMultiplier: null !== (zO = null === (EO = OO.retry) || void 0 === EO ? void 0 : EO.backoffMultiplier) && void 0 !== zO ? zO : 2
+             maxAttempts: null !== (pU = null === (KU = UU.retry) || void 0 === KU ? void 0 : KU.maxAttempts) && void 0 !== pU ? pU : 3,
+             initialBackoffMs: null !== (TU = null !== (wU = null === (qU = UU.retry) || void 0 === qU ? void 0 : qU.initialBackoffMs) && void 0 !== wU ? wU : UU.defaultRateLimitBackoffMs) && void 0 !== TU ? TU : 1e3,
+             maxBackoffMs: null !== (uU = null === (AU = UU.retry) || void 0 === AU ? void 0 : AU.maxBackoffMs) && void 0 !== uU ? uU : 3e4,
+             backoffMultiplier: null !== (lU = null === (JU = UU.retry) || void 0 === JU ? void 0 : JU.backoffMultiplier) && void 0 !== lU ? lU : 2
```

#### 62. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3329` → after: `L3329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3329) · [Before (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3329)

```diff
-           getRandom: null !== (PO = OO.getRandom) && void 0 !== PO ? PO : Math.random,
+           getRandom: null !== (WU = UU.getRandom) && void 0 !== WU ? WU : Math.random,
```

#### 63. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3331` → after: `L3331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3331) · [Before (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3331)

```diff
-             this.logDebug(`Retrying failed request after ${OO}ms. Attempt ${DO}.`)
+             this.logDebug(`Retrying failed request after ${UU}ms. Attempt ${jU}.`)
```

#### 64. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3334-L3335` → after: `L3334-L3335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3334-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3334-L3335) · [Before (L3334-L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3334-L3335)

```diff
-           size: null !== (xO = OO.bufferSize) && void 0 !== xO ? xO : 30,
-           concurrency: null !== (XO = OO.concurrency) && void 0 !== XO ? XO : 5
+           size: null !== (aU = UU.bufferSize) && void 0 !== aU ? aU : 30,
+           concurrency: null !== (zU = UU.concurrency) && void 0 !== zU ? zU : 5
```

#### 65. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3410` → after: `L3410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3410) · [Before (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3410)

```diff
-         return [this.options.url].concat(null !== (OO = this.config.ignoreUrls) && void 0 !== OO ? OO : [])
+         return [this.options.url].concat(null !== (UU = this.config.ignoreUrls) && void 0 !== UU ? UU : [])
```

#### 66. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3422` → after: `L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3422) · [Before (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3422)

```diff
-             uO = null !== (TO = DO.options.requestOptions) && void 0 !== TO ? TO : {},
+             KU = null !== (nU = jU.options.requestOptions) && void 0 !== nU ? nU : {},
```

#### 67. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3566` → after: `L3566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3566) · [Before (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3566)

```diff
-           return Number.isFinite(OO) ? OO : Number.POSITIVE_INFINITY
+           return Number.isFinite(UU) ? UU : Number.POSITIVE_INFINITY
```

#### 68. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3623` → after: `L3623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3623) · [Before (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3623)

```diff
-               day: Number(null !== aO && void 0 !== aO ? aO : QO),
+               day: Number(null !== wU && void 0 !== wU ? wU : qU),
```

#### 69. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3722` → after: `L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3722) · [Before (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3722)

```diff
-         OO.error(`${MO.prefix}\n`, ...TO)
+         UU.error(`${eU.prefix}\n`, ...nU)
```

#### 70. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3725` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3725) · [Before (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3725)

```diff
-         OO.warn(`${MO.prefix}\n`, ...TO)
+         UU.warn(`${eU.prefix}\n`, ...nU)
```

#### 71. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3728` → after: `L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3728) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3728)

```diff
-         OO.info(`${MO.prefix}\n`, ...TO)
+         UU.info(`${eU.prefix}\n`, ...nU)
```

#### 72. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3731` → after: `L3731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3731) · [Before (L3731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3731)

```diff
-         OO.debug(`${MO.prefix}\n`, ...TO)
+         UU.debug(`${eU.prefix}\n`, ...nU)
```

#### 73. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3766` → after: `L3766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3766) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3766)

```diff
-         dataAttributeName: bT(null !== (MO = null === (SO = OO.userActionsInstrumentation) || void 0 === SO ? void 0 : SO.dataAttributeName) && void 0 !== MO ? MO : oT),
+         dataAttributeName: UF(null !== (eU = null === (FU = UU.userActionsInstrumentation) || void 0 === FU ? void 0 : FU.dataAttributeName) && void 0 !== eU ? eU : vn),
```

#### 74. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3785` → after: `L3785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3785) · [Before (L3785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3785)

```diff
-         ignoreUrls: [...null !== (uO = OO.ignoreUrls) && void 0 !== uO ? uO : [], ...KO ? [KO] : [], /\/collect(?:\/[\w]*)?$/],
+         ignoreUrls: [...null !== (KU = UU.ignoreUrls) && void 0 !== KU ? KU : [], ...RU ? [RU] : [], /\/collect(?:\/[\w]*)?$/],
```

#### 75. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3811` → after: `L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3811) · [Before (L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3811)

```diff
-       } = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.pageTracking) && void 0 !== DO ? DO : {}, IO = [tS, oS, sH({
+       } = null !== (jU = null === UU || void 0 === UU ? void 0 : UU.pageTracking) && void 0 !== jU ? jU : {}, pU = [xF, vF, XO({
```

#### 76. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3814` → after: `L3814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3814) · [Before (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3814)

```diff
-       }), ...null !== (MO = OO.metas) && void 0 !== MO ? MO : [], VS];
+       }), ...null !== (eU = UU.metas) && void 0 !== eU ? eU : [], dF];
```

#### 77. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3826` → after: `L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3826) · [Before (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3826)

```diff
-         session: QD(QD({}, null !== (TO = null === MO || void 0 === MO ? void 0 : MO.session) && void 0 !== TO ? TO : {}), {}, {
+         session: qj(qj({}, null !== (nU = null === eU || void 0 === eU ? void 0 : eU.session) && void 0 !== nU ? nU : {}), {}, {
```

#### 78. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3844` → after: `L3844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3844) · [Before (L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3844)

```diff
-       const DO = `__faroBundleId_${OO}`,
+       const jU = `__faroBundleId_${UU}`,
```

#### 79. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3848` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3848) · [Before (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3848)

```diff
-       return "string" === typeof TO && "" !== TO ? TO : void 0
+       return "string" === typeof nU && "" !== nU ? nU : void 0
```

#### 80. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3855` → after: `L3855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3855) · [Before (L3855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3855)

```diff
-           return null === QO || void 0 === QO ? void 0 : QO[`__faroGitHash_${OO}`]
+           return null === qU || void 0 === qU ? void 0 : qU[`__faroGitHash_${UU}`]
```

#### 81. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3869` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3869) · [Before (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3869)

```diff
-       IO && OO.api.setSession(IO), OO.config.app && (HO.app = GD(GD({}, OO.config.app), HO.app)), OO.config.user && (HO.user = OO.config.user), OO.config.view && (HO.view = OO.config.view), OO.metas.add(HO, ...null !== (MO = OO.config.metas) && void 0 !== MO ? MO : [])
+       pU && UU.api.setSession(pU), UU.config.app && (OU.app = Pj(Pj({}, UU.config.app), OU.app)), UU.config.user && (OU.user = UU.config.user), UU.config.view && (OU.view = UU.config.view), UU.metas.add(OU, ...null !== (eU = UU.config.metas) && void 0 !== eU ? eU : [])
```

#### 82. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3874` → after: `L3874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3874) · [Before (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3874)

```diff
-         this.signalBuffer = [], this.itemLimit = null !== (MO = null === DO || void 0 === DO ? void 0 : DO.itemLimit) && void 0 !== MO ? MO : 50, this.sendTimeout = null !== (TO = null === DO || void 0 === DO ? void 0 : DO.sendTimeout) && void 0 !== TO ? TO : 250, this.paused = ( … [truncated]
+         this.signalBuffer = [], this.itemLimit = null !== (eU = null === jU || void 0 === jU ? void 0 : jU.itemLimit) && void 0 !== eU ? eU : 50, this.sendTimeout = null !== (nU = null === jU || void 0 === jU ? void 0 : jU.sendTimeout) && void 0 !== nU ? nU : 250, this.paused = ( … [truncated]
```

#### 83. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3928` → after: `L3928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3928) · [Before (L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3928)

```diff
-           for (const TO of HO) DO.debug(`Transporting item using ${TO.name}\n`, MO), TO.isBatched() && TO.send(MO)
+           for (const nU of OU) jU.debug(`Transporting item using ${nU.name}\n`, eU), nU.isBatched() && nU.send(eU)
```

#### 84. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3939` → after: `L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3939) · [Before (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3939)

```diff
-             DO.debug(`Adding "${SO.name}" transport`), HO.some((OO => OO === SO)) ? DO.warn(`Transport ${SO.name} is already added`) : (SO.unpatchedConsole = OO, SO.internalLogger = DO, SO.config = MO, SO.metas = TO, HO.push(SO))
+             jU.debug(`Adding "${FU.name}" transport`), OU.some((UU => UU === FU)) ? jU.warn(`Transport ${FU.name} is already added`) : (FU.unpatchedConsole = UU, FU.internalLogger = jU, FU.config = eU, FU.metas = nU, OU.push(FU))
```

#### 85. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3971` → after: `L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3971) · [Before (L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3971)

```diff
-                   DO.debug(`Transporting item using ${uO.name}\n`, SO), uO.isBatched() ? (null === (IO = MO.batching) || void 0 === IO ? void 0 : IO.enabled) || uO.send([SO]) : uO.send(SO)
+                   jU.debug(`Transporting item using ${KU.name}\n`, FU), KU.isBatched() ? (null === (pU = eU.batching) || void 0 === pU ? void 0 : pU.enabled) || KU.send([FU]) : KU.send(FU)
```

#### 86. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L3984-L3985` → after: `L3984-L3985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L3984-L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L3984-L3985) · [Before (L3984-L3985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L3984-L3985)

```diff
-             DO.debug(`Removing "${OO.name}" transport`);
-             const MO = HO.indexOf(OO); - 1 !== MO ? HO.splice(MO, 1) : DO.warn(`Transport "${OO.name}" is not added`)
+             jU.debug(`Removing "${UU.name}" transport`);
+             const eU = OU.indexOf(UU); - 1 !== eU ? OU.splice(eU, 1) : jU.warn(`Transport "${UU.name}" is not added`)
```

#### 87. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4010` → after: `L4010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4010) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4010)

```diff
-       return JH = null !== (DO = OO.unpatchedConsole) && void 0 !== DO ? DO : JH, JH
+       return kO = null !== (jU = UU.unpatchedConsole) && void 0 !== jU ? jU : kO, kO
```

#### 88. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4030` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4030) · [Before (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4030)

```diff
-       mH = null !== (uO = MO.parseStacktrace) && void 0 !== uO ? uO : mH;
+       bO = null !== (KU = eU.parseStacktrace) && void 0 !== KU ? KU : bO;
```

#### 89. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4032` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4032) · [Before (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4032)

```diff
-           DO.debug("Changing stacktrace parser"), mH = null !== OO && void 0 !== OO ? OO : mH
+           jU.debug("Changing stacktrace parser"), bO = null !== UU && void 0 !== UU ? UU : bO
```

#### 90. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4061` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4061) · [Before (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4061)

```diff
-             }(QO, null !== xO && void 0 !== xO ? xO : OO)) try {
+             }(qU, null !== aU && void 0 !== aU ? aU : UU)) try {
```

#### 91. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4070` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4070) · [Before (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4070)

```diff
-               }(null !== xO && void 0 !== xO ? xO : OO)), null !== zO && void 0 !== zO ? zO : {})),
+               }(null !== aU && void 0 !== aU ? aU : UU)), null !== lU && void 0 !== lU ? lU : {})),
```

#### 92. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4088` → after: `L4088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4088) · [Before (L4088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4088)

```diff
-             aO = null !== (wO = aO) && void 0 !== wO ? wO : OO.stack ? null === mH || void 0 === mH ? void 0 : mH(OO).frames : void 0, (null === aO || void 0 === aO ? void 0 : aO.length) && (KO.stacktrace = {
+             wU = null !== (tU = wU) && void 0 !== tU ? tU : UU.stack ? null === bO || void 0 === bO ? void 0 : bO(UU).frames : void 0, (null === wU || void 0 === wU ? void 0 : wU.length) && (RU.stacktrace = {
```

#### 93. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4232` → after: `L4232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4232) · [Before (L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4232)

```diff
-                     domain: null !== aO && void 0 !== aO ? aO : MO.eventDomain,
+                     domain: null !== wU && void 0 !== wU ? wU : eU.eventDomain,
```

#### 94. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4314` → after: `L4314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4314) · [Before (L4314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4314)

```diff
-             const MO = KO(OO) ? GD(GD({}, null !== (DO = null === SO || void 0 === SO ? void 0 : SO.page) && void 0 !== DO ? DO : LO()), {}, {
+             const eU = RU(UU) ? Pj(Pj({}, null !== (jU = null === FU || void 0 === FU ? void 0 : FU.page) && void 0 !== jU ? jU : uU()), {}, {
```

#### 95. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4335` → after: `L4335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4335) · [Before (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4335)

```diff
-         const aO = null !== (uO = MO.logArgsSerializer) && void 0 !== uO ? uO : iM;
+         const wU = null !== (KU = eU.logArgsSerializer) && void 0 !== KU ? KU : Be;
```

#### 96. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4350` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4350) · [Before (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4350)

```diff
-                   level: null !== QO && void 0 !== QO ? QO : "log",
+                   level: null !== qU && void 0 !== qU ? qU : "log",
```

#### 97. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4469` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4469) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4469)

```diff
-                 SO = null !== (DO = MO) && void 0 !== DO ? DO : HO;
+                 FU = null !== (jU = eU) && void 0 !== jU ? jU : OU;
```

#### 98. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4503` → after: `L4503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4503) · [Before (L4503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4503)

```diff
-                 DO.debug(`Adding "${uO.name}" instrumentation`), IO.some((OO => OO.name === uO.name)) ? DO.warn(`Instrumentation ${uO.name} is already added`) : (uO.unpatchedConsole = OO, uO.internalLogger = DO, uO.config = MO, uO.metas = TO, uO.transports = SO, uO.api = HO, IO.p … [truncated]
+                 jU.debug(`Adding "${KU.name}" instrumentation`), pU.some((UU => UU.name === KU.name)) ? jU.warn(`Instrumentation ${KU.name} is already added`) : (KU.unpatchedConsole = UU, KU.internalLogger = jU, KU.config = eU, KU.metas = nU, KU.transports = FU, KU.api = OU, pU.p … [truncated]
```

#### 99. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4514-L4516` → after: `L4514-L4516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4514-L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4514-L4516) · [Before (L4514-L4516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4514-L4516)

```diff
-                 DO.debug(`Removing "${OO.name}" instrumentation`);
-                 const SO = IO.reduce(((DO, MO, TO) => null === DO && MO.name === OO.name ? TO : null), null);
-                 null !== SO ? (null === (MO = (TO = IO[SO]).destroy) || void 0 === MO || MO.call(TO), IO.splice(SO, 1)) : DO.warn(`Instrumentation "${OO.name}" is not added`)
+                 jU.debug(`Removing "${UU.name}" instrumentation`);
+                 const FU = pU.reduce(((jU, eU, nU) => null === jU && eU.name === UU.name ? nU : null), null);
+                 null !== FU ? (null === (eU = (nU = pU[FU]).destroy) || void 0 === eU || eU.call(nU), pU.splice(FU, 1)) : jU.warn(`Instrumentation "${UU.name}" is not added`)
```

#### 100. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4536` → after: `L4536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4536) · [Before (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4536)

```diff
-   10163: function(OO, DO, MO) {
+   10488: function(UU, jU, eU) {
```

#### 101. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4593` → after: `L4593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4593) · [Before (L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4593)

```diff
-           if (typeof OO === aO) return OO = OO.replace(/^\s\s*/, ""), typeof DO === uO ? OO : OO.substring(0, 500)
+           if (typeof UU === wU) return UU = UU.replace(/^\s\s*/, ""), typeof jU === KU ? UU : UU.substring(0, 500)
```

#### 102. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4601` → after: `L4601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4601) · [Before (L4601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4601)

```diff
-                 for (SO = 0; SO < zO.length; SO++) QO = aO[++TO], typeof(uO = zO[SO]) === kO && uO.length > 0 ? 2 === uO.length ? typeof uO[1] == IO ? this[uO[0]] = uO[1].call(this, QO) : this[uO[0]] = uO[1] : 3 === uO.length ? typeof uO[1] !== IO || uO[1].exec && uO[1].test ? th … [truncated]
+                 for (FU = 0; FU < lU.length; FU++) qU = wU[++nU], typeof(KU = lU[FU]) === TU && KU.length > 0 ? 2 === KU.length ? typeof KU[1] == pU ? this[KU[0]] = KU[1].call(this, qU) : this[KU[0]] = KU[1] : 3 === KU.length ? typeof KU[1] !== pU || KU[1].exec && KU[1].test ? th … [truncated]
```

#### 103. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L4609-L4610` → after: `L4609-L4610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R4609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L4609-L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L4609-L4610) · [Before (L4609-L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L4609-L4610)

```diff
-                 if (GO(DO[MO][TO], OO)) return "?" === MO ? HO : MO
-             } else if (GO(DO[MO], OO)) return "?" === MO ? HO : MO;
+                 if (PU(jU[eU][nU], UU)) return "?" === eU ? OU : eU
+             } else if (PU(jU[eU], UU)) return "?" === eU ? OU : eU;
```

#### 104. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L5339` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L5339) · [Before (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L5339)

```diff
-           }, this.Dp = function() {
+           }, this.ZH = function() {
```

#### 105. `bundles/bloxd.io/chunks/js/errorLogging.js` (Changed code · before: `L5349` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50R5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-ecaa53b29d6d322ad2efd2bd0821b459970e3a17755aca047bd735a1cca24b50) · [After (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/errorLogging.js#L5349) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/errorLogging.js#L5349)

```diff
-               engine: this.Dp(),
+               engine: this.ZH(),
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/fa-renderer.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/fa-renderer.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741)

#### 1. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L1)

```diff
- /*! For license information please see kq0h7.fa-renderer.eb0c0544.chunk.js.LICENSE.txt */
+ /*! For license information please see a7xjci.fa-renderer.4dab6d06.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L5` → after: `L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L5) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L5)

```diff
-   10253: (OO, DO, MO) => {
+   10590: (UU, jU, eU) => {
```

#### 3. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L9-L10)

```diff
-     var TO = MO(10249),
-       SO = MO(7908),
+     var nU = eU(10585),
+       FU = eU(8179),
```

#### 4. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L12)

```diff
-       IO = MO(63);
+       pU = eU(70);
```

#### 5. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L32)

```diff
-         return "symbol" == typeof DO ? DO : DO + ""
+         return "symbol" == typeof jU ? jU : jU + ""
```

#### 6. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L122) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L122)

```diff
-       var xO = MO(10259);
+       var aU = eU(10593);
```

#### 7. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L193)

```diff
-         return RO[OO] ? OO : null
+         return NU[UU] ? UU : null
```

#### 8. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L200` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L200) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L200)

```diff
-       return DO = OO, (DO -= 0) === DO ? OO : (OO = OO.replace(/[\-_\s]+(.)?/g, (function(OO, DO) {
+       return jU = UU, (jU -= 0) === jU ? UU : (UU = UU.replace(/[\-_\s]+(.)?/g, (function(UU, jU) {
```

#### 9. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L212)

```diff
-       return OO && "object" === zO(OO) && OO.prefix && OO.iconName && OO.icon ? OO : TO.parse.icon ? TO.parse.icon(OO) : null === OO ? null : OO && "object" === zO(OO) && OO.prefix && OO.iconName ? OO : Array.isArray(OO) && 2 === OO.length ? {
+       return UU && "object" === lU(UU) && UU.prefix && UU.iconName && UU.icon ? UU : nU.parse.icon ? nU.parse.icon(UU) : null === UU ? null : UU && "object" === lU(UU) && UU.prefix && UU.iconName ? UU : Array.isArray(UU) && 2 === UU.length ? {
```

#### 10. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L337)

```diff
-                 return SO.startsWith("webkit") ? OO[(MO = SO, MO.charAt(0).toUpperCase() + MO.slice(1))] = HO : OO[SO] = HO, OO
+                 return FU.startsWith("webkit") ? UU[(eU = FU, eU.charAt(0).toUpperCase() + eU.slice(1))] = OU : UU[FU] = OU, UU
```

#### 11. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L341)

```diff
-               0 === DO.indexOf("aria-") || 0 === DO.indexOf("data-") ? OO.attrs[DO.toLowerCase()] = TO : OO.attrs[pO(DO)] = TO
+               0 === jU.indexOf("aria-") || 0 === jU.indexOf("data-") ? UU.attrs[jU.toLowerCase()] = nU : UU.attrs[fU(jU)] = nU
```

#### 12. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L369-L370` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L369-L370) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L369-L370)

```diff
-   7911: (OO, DO, MO) => {
-     var TO = MO(7919);
+   8181: (UU, jU, eU) => {
+     var nU = eU(8187);
```

#### 13. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L413-L414` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L413-L414) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L413-L414)

```diff
-   7908: (OO, DO, MO) => {
-     OO.exports = MO(7911)()
+   8179: (UU, jU, eU) => {
+     UU.exports = eU(8181)()
```

#### 14. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L416)

```diff
-   7919: OO => {
+   8187: UU => {
```

#### 15. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L419)

```diff
-   10249: (OO, DO, MO) => {
+   10585: (UU, jU, eU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L565)

```diff
-       return "symbol" == typeof DO ? DO : DO + ""
+       return "symbol" == typeof jU ? jU : jU + ""
```

#### 17. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L1586)

```diff
-         MO = void 0 === DO ? YO : DO,
+         eU = void 0 === jU ? ZU : jU,
```

#### 18. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1590` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L1590) · [Before (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L1590)

```diff
-         HO = OO in SM.styles ? OO : null;
+         OU = UU in Fe.styles ? UU : null;
```

#### 19. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L1631)

```diff
-             TO ? MO = TO : OO && DO.push(OO)
+             nU ? eU = nU : UU && jU.push(UU)
```

#### 20. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1834` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L1834) · [Before (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L1834)

```diff
-           DO = void 0 === OO ? sO : OO;
+           jU = void 0 === UU ? SU : UU;
```

#### 21. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L1871` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L1871) · [Before (L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L1871)

```diff
-         zO = TO.found ? TO : MO,
+         lU = nU.found ? nU : eU,
```

#### 22. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2056) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2056)

```diff
-       IT = JD.measurePerformance && RO && RO.mark && RO.measure ? RO : {
+       pn = Qj.measurePerformance && NU && NU.mark && NU.measure ? NU : {
```

#### 23. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2086` → after: `L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2086) · [Before (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2086)

```diff
-         MO = void 0 === DO ? "svg" === OO.tag ? gT : zT : DO;
+         eU = void 0 === jU ? "svg" === UU.tag ? An : Jn : jU;
```

#### 24. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2137` → after: `L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2137) · [Before (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2137)

```diff
-       var MO = "function" === typeof DO ? DO : QT;
+       var eU = "function" === typeof jU ? jU : qn;
```

#### 25. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2162` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2162) · [Before (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2162)

```diff
-           MO = void 0 === DO ? QT : DO,
+           eU = void 0 === jU ? qn : jU,
```

#### 26. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2164` → after: `L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2164) · [Before (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2164)

```diff
-           SO = void 0 === TO ? QT : TO,
+           FU = void 0 === nU ? qn : nU,
```

#### 27. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2166` → after: `L2166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2166) · [Before (L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2166)

```diff
-           IO = void 0 === HO ? QT : HO,
+           pU = void 0 === OU ? qn : OU,
```

#### 28. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2168` → after: `L2168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2168) · [Before (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2168)

```diff
-           kO = void 0 === uO ? sO : uO;
+           TU = void 0 === KU ? SU : KU;
```

#### 29. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2307` → after: `L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2307) · [Before (L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2307)

```diff
-           TO = void 0 === MO ? FD : MO,
+           nU = void 0 === eU ? kj : eU,
```

#### 30. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2359` → after: `L2359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2359) · [Before (L2359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2359)

```diff
-                 TO = (DO || {}).icon ? DO : tM(DO || {}),
+                 nU = (jU || {}).icon ? jU : se(jU || {}),
```

#### 31. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2361` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2361) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2361)

```diff
-               return SO && (SO = (SO || {}).icon ? SO : tM(SO || {})), OO(TO, kO(kO({}, MO), {}, {
+               return FU && (FU = (FU || {}).icon ? FU : se(FU || {})), UU(nU, TU(TU({}, eU), {}, {
```

#### 32. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2378` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2378) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2378)

```diff
-               MO = void 0 === DO ? sO : DO,
+               eU = void 0 === jU ? SU : jU,
```

#### 33. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2518` → after: `L2518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2518) · [Before (L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2518)

```diff
-                 TO = void 0 === MO ? FD : MO,
+                 nU = void 0 === eU ? kj : eU,
```

#### 34. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2821` → after: `L2821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2821) · [Before (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2821)

```diff
-           return OO.includes("(") ? OO : OO.split(",").map((function(OO) {
+           return UU.includes("(") ? UU : UU.split(",").map((function(UU) {
```

#### 35. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L2914` → after: `L2914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R2914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L2914) · [Before (L2914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L2914)

```diff
-               MO = void 0 === DO ? sO : DO;
+               eU = void 0 === jU ? SU : jU;
```

#### 36. `bundles/bloxd.io/chunks/js/fa-renderer.js` (Changed code · before: `L3280` → after: `L3280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741R3280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-31be1cbb7d5065e95a5026c9c4e100ac8a5def5ae87f3b2342af927a1b3c6741) · [After (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/fa-renderer.js#L3280) · [Before (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/fa-renderer.js#L3280)

```diff
-   10259: OO => {
+   10593: UU => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365)

#### 1. `bundles/bloxd.io/chunks/js/figurePictureWorker.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-83550bf6cf8c3acae39114dce7ded75930eeedc2d979a6e02f63322477561365) · [After (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L57) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/figurePictureWorker.js#L57)

```diff
-                 MO(null !== (OO = TO.error) && void 0 !== OO ? OO : new Error("the picture did not encode"))
+                 eU(null !== (UU = nU.error) && void 0 !== UU ? UU : new Error("the picture did not encode"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/frameDebug.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/frameDebug.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084)

#### 1. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L4)

```diff
-   38667: (OO, DO, MO) => {
+   39101: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L6-L7)

```diff
-       c: () => kO,
-       d: () => gO,
+       b: () => TU,
```

#### 3. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L9-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L8-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L9-L11)

```diff
-       h: () => uO,
-       i: () => LO,
-       j: () => IO
+       g: () => qU,
+       k: () => KU,
+       o: () => uU,
+       s: () => pU
```

#### 4. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L13)

```diff
-     var TO = MO(2341);
+     var nU = eU(2427);
```

#### 5. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L46)

```diff
-   12702: (OO, DO, MO) => {
+   13028: (UU, jU, eU) => {
```

#### 6. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L55-L56` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L55-L56) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L55-L56)

```diff
-       d: () => SO,
-       f: () => TO
+       c: () => FU,
+       d: () => nU
```

#### 7. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L59)

```diff
-   38645: (OO, DO, MO) => {
+   39080: (UU, jU, eU) => {
```

#### 8. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L70-L79` → after: `L70-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L70-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L70-L79) · [Before (L70-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L70-L79)

```diff
-     var TO = MO(7740),
-       SO = MO(7729),
-       HO = MO(12702),
-       IO = MO(1687),
-       uO = MO(7604),
-       kO = MO(1372),
-       aO = MO(1357),
-       QO = MO(1707),
-       LO = MO(18),
-       gO = MO(38651);
+     var nU = eU(7970),
+       FU = eU(7955),
+       OU = eU(13028),
+       pU = eU(1731),
+       KU = eU(7835),
+       TU = eU(1424),
+       wU = eU(1414),
+       qU = eU(1747),
+       uU = eU(22),
+       AU = eU(39088);
```

#### 9. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L96)

```diff
-         return `${OO.slice(0,DO)}...${OO.slice(OO.length-(67-DO))}`
+         return `${UU.slice(0,jU)}...${UU.slice(UU.length-(67-jU))}`
```

#### 10. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L102-L103)

```diff
-         source: (0, QO.z)(OO.sourceURL, 1 / 0),
-         invoker: (0, QO.p)(OO.invoker, OO.invokerType, 1 / 0)
+         source: (0, qU.t)(UU.sourceURL, 1 / 0),
+         invoker: (0, qU.n)(UU.invoker, UU.invokerType, 1 / 0)
```

#### 11. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L112-L114` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L112-L114) · [Before (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L112-L114)

```diff
-       MO !== DO && TO.push(xO(MO)), TO.push(`src ${""===DO?"-":xO(DO)}`), OO.sourceCharPosition >= 0 && TO.push(`@${OO.sourceCharPosition}`);
-       const SO = (0, QO.l)(OO.sourceFunctionName).slice(0, 70);
-       return "" !== SO && TO.push(`fn ${SO}`), TO.join(" ")
+       eU !== jU && nU.push(aU(eU)), nU.push(`src ${""===jU?"-":aU(jU)}`), UU.sourceCharPosition >= 0 && nU.push(`@${UU.sourceCharPosition}`);
+       const FU = (0, qU.k)(UU.sourceFunctionName).slice(0, 70);
+       return "" !== FU && nU.push(`fn ${FU}`), nU.join(" ")
```

#### 12. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L140)

```diff
-         }, this.marks = null !== (DO = OO.marks) && void 0 !== DO ? DO : PO, this.afterNextFrame = null !== (MO = OO.afterNextFrame) && void 0 !== MO ? MO : EO
+         }, this.marks = null !== (jU = UU.marks) && void 0 !== jU ? jU : WU, this.afterNextFrame = null !== (eU = UU.afterNextFrame) && void 0 !== eU ? eU : JU
```

#### 13. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L147-L148` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L147-L148) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L147-L148)

```diff
-         if (null !== TO && CO(TO, OO) ? this.addToWindow(TO, OO) : null !== MO && CO(MO, OO) ? this.addToWindow(MO, OO) : null !== SO && CO(SO, OO) && SO.lateFrames < 3 && (SO.lateFrames++, this.logLateFrame(SO, OO)), Math.max(OO.blockingDuration, (0, QO.w)(OO)) < 1e3) return;
-         const HO = this.marks(gO.g)[0];
+         if (null !== nU && HU(nU, UU) ? this.addToWindow(nU, UU) : null !== eU && HU(eU, UU) ? this.addToWindow(eU, UU) : null !== FU && HU(FU, UU) && FU.lateFrames < 3 && (FU.lateFrames++, this.logLateFrame(FU, UU)), Math.max(UU.blockingDuration, (0, qU.s)(UU)) < 1e3) return;
+         const OU = this.marks(AU.c)[0];
```

#### 14. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L156)

```diff
-         const MO = null !== (DO = this.marks(gO.g).at(-1)) && void 0 !== DO ? DO : OO;
+         const eU = null !== (jU = this.marks(AU.c).at(-1)) && void 0 !== jU ? jU : UU;
```

#### 15. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L164)

```diff
-         const MO = this.marks(gO.c).at(-1);
+         const eU = this.marks(AU.b).at(-1);
```

#### 16. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L174)

```diff
-         const DO = this.marks(gO.g).at(-1);
+         const jU = this.marks(AU.c).at(-1);
```

#### 17. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L177)

```diff
-           TO = this.marks(gO.c).at(-1);
+           nU = this.marks(AU.b).at(-1);
```

#### 18. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L213)

```diff
-         OO.frames++, OO.durationMs += DO.duration, OO.blockingMs += DO.blockingDuration, OO.scriptMs += (0, QO.w)(DO);
+         UU.frames++, UU.durationMs += jU.duration, UU.blockingMs += jU.blockingDuration, UU.scriptMs += (0, qU.s)(jU);
```

#### 19. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L230) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L230)

```diff
-         this.deps.log(`join late frame (window from ${Math.round(OO.joinMs)} ms): ${Math.round(DO.duration)} ms at ${Math.round(DO.startTime)} ms, blocking ${Math.round(DO.blockingDuration)}, script ${Math.round((0,QO.w)(DO))}`);
+         this.deps.log(`join late frame (window from ${Math.round(UU.joinMs)} ms): ${Math.round(jU.duration)} ms at ${Math.round(jU.startTime)} ms, blocking ${Math.round(jU.blockingDuration)}, script ${Math.round((0,qU.s)(jU))}`);
```

#### 20. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L232)

```diff
-         void 0 !== MO && this.deps.log(`join late s1 ${Math.round(MO.duration)} ms ${pO(MO)}`)
+         void 0 !== eU && this.deps.log(`join late s1 ${Math.round(eU.duration)} ms ${fU(eU)}`)
```

#### 21. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L236-L238` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L236-L238) · [Before (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L236-L238)

```diff
-         const TO = null !== (MO = OO.endedAtMs) && void 0 !== MO ? MO : performance.now(),
-           SO = [null === OO.firstView ? "no first view yet" : `first view +${((OO.firstView.atMs-OO.joinMs)/1e3).toFixed(1)} s (${OO.firstView.anchor})`, `window ${((TO-OO.joinMs)/1e3).toFixed(1)} s`, `${OO.frames} frames ${Math.round(OO.durationMs)} ms, blocking ${Math.round(OO. … [truncated]
-         null !== DO && SO.push(DO), this.deps.log(`join loafs${OO.lateStart?" (late start)":""}: ${SO.join(", ")}`);
+         const nU = null !== (eU = UU.endedAtMs) && void 0 !== eU ? eU : performance.now(),
+           FU = [null === UU.firstView ? "no first view yet" : `first view +${((UU.firstView.atMs-UU.joinMs)/1e3).toFixed(1)} s (${UU.firstView.anchor})`, `window ${((nU-UU.joinMs)/1e3).toFixed(1)} s`, `${UU.frames} frames ${Math.round(UU.durationMs)} ms, blocking ${Math.round(UU. … [truncated]
+         null !== jU && FU.push(jU), this.deps.log(`join loafs${UU.lateStart?" (late start)":""}: ${FU.join(", ")}`);
```

#### 22. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L240)

```diff
-           this.deps.log(`join s${DO+1} ${Math.round(OO.ms)} ms x${OO.count} ${OO.names}`)
+           this.deps.log(`join s${jU+1} ${Math.round(UU.ms)} ms x${UU.count} ${UU.names}`)
```

#### 23. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L247)

```diff
-         this.deps.log(`loaf ${Math.round(OO.duration)} ms at ${Math.round(OO.startTime)} ms: blocking ${Math.round(OO.blockingDuration)}, script ${Math.round((0,QO.w)(OO))}, render ${Math.round(MO)}, style/layout ${Math.round(TO)}, ${OO.scripts.length} scripts, menus ${this.deps. … [truncated]
+         this.deps.log(`loaf ${Math.round(UU.duration)} ms at ${Math.round(UU.startTime)} ms: blocking ${Math.round(UU.blockingDuration)}, script ${Math.round((0,qU.s)(UU))}, render ${Math.round(eU)}, style/layout ${Math.round(nU)}, ${UU.scripts.length} scripts, menus ${this.deps. … [truncated]
```

#### 24. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L249` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L249) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L249)

```diff
-           this.deps.log(`loaf s${DO+1} ${Math.round(OO.duration)} ms forced ${Math.round(OO.forcedStyleAndLayoutDuration)} ${pO(OO)}`)
+           this.deps.log(`loaf s${jU+1} ${Math.round(UU.duration)} ms forced ${Math.round(UU.forcedStyleAndLayoutDuration)} ${fU(UU)}`)
```

#### 25. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L253)

```diff
-     var KO = MO(1709);
+     var RU = eU(1752);
```

#### 26. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L259)

```diff
-           this.add(MO.startTime, MO.duration, MO.blockingDuration, (0, QO.w)(MO)), null === (DO = this.listener) || void 0 === DO || DO.call(this, MO)
+           this.add(eU.startTime, eU.duration, eU.blockingDuration, (0, qU.s)(eU)), null === (jU = this.listener) || void 0 === jU || jU.call(this, eU)
```

#### 27. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L262)

```diff
-         }, this.loafObserver = (0, KO.c)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, KO.c)("longtask", this.onLongTask) ? "longtask" : null
+         }, this.loafObserver = (0, RU.e)("long-animation-frame", this.onLongFrame), null !== this.loafObserver ? this.kind = "loaf" : this.kind = null !== (0, RU.e)("longtask", this.onLongTask) ? "longtask" : null
```

#### 28. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L285-L286` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L285-L286) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L285-L286)

```diff
-         const IO = "loaf" === this.kind && MO > 0 ? ` (blocking ${SO.toFixed(0)}, script ${HO.toFixed(0)})` : "";
-         return `${MO} ${this.kind} ${TO.toFixed(0)} ms${IO}`
+         const pU = "loaf" === this.kind && eU > 0 ? ` (blocking ${FU.toFixed(0)}, script ${OU.toFixed(0)})` : "";
+         return `${eU} ${this.kind} ${nU.toFixed(0)} ms${pU}`
```

#### 29. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L289)

```diff
-     var sO = MO(38658);
+     var SU = eU(39093);
```

#### 30. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L297)

```diff
-       return OO < 0 ? "not yet" : OO < DO ? "before the join" : `+${((OO-DO)/1e3).toFixed(1)} s`
+       return UU < 0 ? "not yet" : UU < jU ? "before the join" : `+${((UU-jU)/1e3).toFixed(1)} s`
```

#### 31. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L303)

```diff
-       (0, IO.f)("frame", function(OO, DO, MO, TO, SO) {
+       (0, pU.h)("frame", function(UU, jU, eU, nU, FU) {
```

#### 32. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L310-L311` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L310-L311) · [Before (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L310-L311)

```diff
-         return `icons ${OO} (${jO(SO,TO)}): page ${aO+QO} drawn (models ${QO}), ${RO(HO+IO+uO+kO)} ms main thread (textures ${RO(HO)}, raster ${RO(IO)}, encode ${RO(uO)}, models ${RO(kO)}), longest piece ${RO(MO.maxMs)} ms; worker ${MO.workerDraws-DO.workerDraws} drawn, asked ${j … [truncated]
-       }(OO, DO, (0, sO.b)(), MO, performance.now()))
+         return `icons ${UU} (${XU(FU,nU)}): page ${wU+qU} drawn (models ${qU}), ${NU(OU+pU+KU+TU)} ms main thread (textures ${NU(OU)}, raster ${NU(pU)}, encode ${NU(KU)}, models ${NU(TU)}), longest piece ${NU(eU.maxMs)} ms; worker ${eU.workerDraws-jU.workerDraws} drawn, asked ${X … [truncated]
+       }(UU, jU, (0, SU.d)(), eU, performance.now()))
```

#### 33. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L313-L314` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L313-L314) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L313-L314)

```diff
-     var YO = MO(12691),
-       WO = MO(38667);
+     var ZU = eU(13018),
+       rU = eU(39101);
```

#### 34. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L324)

```diff
-         DO >= OO || (DO++, (0, IO.f)("frame", `${MO}${DO===OO?" (last of these lines)":""}`))
+         jU >= UU || (jU++, (0, pU.h)("frame", `${eU}${jU===UU?" (last of these lines)":""}`))
```

#### 35. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L343)

```diff
-         null !== QO && (clearTimeout(QO), QO = null), 0 !== kO && (MO(`chat keys ${kO} in ${(0,HO.d)(performance.now()-aO)} ms from ${(0,HO.d)(aO)} ms`), kO = 0, uO++)
+         null !== qU && (clearTimeout(qU), qU = null), 0 !== TU && (eU(`chat keys ${TU} in ${(0,OU.c)(performance.now()-wU)} ms from ${(0,OU.c)(wU)} ms`), TU = 0, KU++)
```

#### 36. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L348-L350` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L348-L350) · [Before (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L348-L350)

```diff
-         TO = performance.now(), SO = !1, IO = 0, uO = 0, OO(`chat ${DO?"already open":"opened"} at ${(0,HO.d)(TO)} ms`)
-       }(0, WO.h)((() => {
-         (0, WO.c)() ? gO(): function() {
+         nU = performance.now(), FU = !1, pU = 0, KU = 0, UU(`chat ${jU?"already open":"opened"} at ${(0,OU.c)(nU)} ms`)
+       }(0, rU.k)((() => {
+         (0, rU.b)() ? AU(): function() {
```

#### 37. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L353) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L353)

```diff
-           DO(`chat closed (${SO?"sent":"not sent"}) at ${(0,HO.d)(OO)} ms: open ${(0,HO.d)(OO-TO)} ms, ${IO} keys in ${uO} batches`)
+           jU(`chat closed (${FU?"sent":"not sent"}) at ${(0,OU.c)(UU)} ms: open ${(0,OU.c)(UU-nU)} ms, ${pU} keys in ${KU} batches`)
```

#### 38. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L355-L356` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L355-L356) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L355-L356)

```diff
-       })), (0, WO.i)((() => {
-         (0, WO.c)() && (SO = !0)
+       })), (0, rU.o)((() => {
+         (0, rU.b)() && (FU = !0)
```

#### 39. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L358)

```diff
-         (0, WO.c)() && OO.target instanceof HTMLElement && OO.target.classList.contains(dO) && (IO++, 0 === kO && (aO = performance.now(), QO = setTimeout(LO, fO)), kO++)
+         (0, rU.b)() && UU.target instanceof HTMLElement && UU.target.classList.contains(hU) && (pU++, 0 === TU && (wU = performance.now(), qU = setTimeout(uU, YU)), TU++)
```

#### 40. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L362)

```diff
-       }), (0, WO.c)() && gO(!0)
+       }), (0, rU.b)() && AU(!0)
```

#### 41. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L364)

```diff
-     var cO = MO(38675);
+     var gU = eU(39104);
```

#### 42. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L367)

```diff
-       return DO < 0 || OO < DO ? OO : OO - DO
+       return jU < 0 || UU < jU ? UU : UU - jU
```

#### 43. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L389)

```diff
-         }, this.lastMs = 0, this.hidden = new cO.c, this.hiddenBefore = {
+         }, this.lastMs = 0, this.hidden = new gU.d, this.hiddenBefore = {
```

#### 44. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L414-L417` → after: `L414-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L414-L417) · [Before (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L414-L417)

```diff
-             const MO = [`chunks +${JO(OO.chunksReceived,DO.chunksReceived)} got`, `+${JO(OO.chunksCancelled,DO.chunksCancelled)} cancelled`];
-             OO.chunksStored >= 0 && MO.push(`${OO.chunksStored} stored`);
-             const TO = `jobs +${JO(OO.jobsSent,DO.jobsSent)} sent, +${JO(OO.jobsDone,DO.jobsDone)} done, ${OO.jobsInFlight} in flight`;
-             return `${MO.join(", ")}; ${TO}; workers ${OO.workersLive} live, ${OO.workersRetired} retired`
+             const eU = [`chunks +${QU(UU.chunksReceived,jU.chunksReceived)} got`, `+${QU(UU.chunksCancelled,jU.chunksCancelled)} cancelled`];
+             UU.chunksStored >= 0 && eU.push(`${UU.chunksStored} stored`);
+             const nU = `jobs +${QU(UU.jobsSent,jU.jobsSent)} sent, +${QU(UU.jobsDone,jU.jobsDone)} done, ${UU.jobsInFlight} in flight`;
+             return `${eU.join(", ")}; ${nU}; workers ${UU.workersLive} live, ${UU.workersRetired} retired`
```

#### 45. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L430)

```diff
-         const kO = `load ${Math.round((OO-this.lastMs)/1e3)}s: ${MO.join("; ")}`;
+         const TU = `load ${Math.round((UU-this.lastMs)/1e3)}s: ${eU.join("; ")}`;
```

#### 46. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L447)

```diff
-         return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${OO} other, longest ${this.longest} in ${(0,HO.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
+         return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${UU} other, longest ${this.longest} in ${(0,OU.c)(this.longestMs)} ms at ${this.longestAhead} ahead`
```

#### 47. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L479-L480` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L479-L480) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L479-L480)

```diff
-       const MO = aO.i.stack();
-       return [null !== (OO = null === (DO = (0, uO.i)(MO)) || void 0 === DO ? void 0 : DO.toLowerCase()) && void 0 !== OO ? OO : null, (0, kO.p)(MO)].filter((OO => null !== OO)).join("+") || "none"
+       const eU = wU.d.stack();
+       return [null !== (UU = null === (jU = (0, KU.f)(eU)) || void 0 === jU ? void 0 : jU.toLowerCase()) && void 0 !== UU ? UU : null, (0, TU.n)(eU)].filter((UU => null !== UU)).join("+") || "none"
```

#### 48. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L488)

```diff
-               (0, IO.f)("frame", OO)
+               (0, pU.h)("frame", UU)
```

#### 49. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L496)

```diff
-           })), LO.k.subscribe("gameJoined", (() => {
+           })), uU.m.subscribe("gameJoined", (() => {
```

#### 50. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L498) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L498)

```diff
-           })), LO.k.subscribe("gamePlayable", (() => {
+           })), uU.m.subscribe("gamePlayable", (() => {
```

#### 51. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L510` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L510) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L510)

```diff
-           this.ahead = OO.headerWord(TO.K.Pacing) & TO._.AheadMask, this.frame(DO, MO, SO, HO, OO.headerWord(TO.K.RenderUs) / 1e3, OO.headerWord(TO.K.TicksRun), IO, OO.headerWord(TO.K.RenderPending))
+           this.ahead = UU.headerWord(nU.N.Pacing) & nU.bb.AheadMask, this.frame(jU, eU, FU, OU, UU.headerWord(nU.N.RenderUs) / 1e3, UU.headerWord(nU.N.TicksRun), pU, UU.headerWord(nU.N.RenderPending))
```

#### 52. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L527-L528` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L527-L528) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L527-L528)

```diff
-             const TO = [`long frame ${(0,HO.d)(MO.intervalMs)} ms ending at ${(0,HO.d)(MO.endMs)} ms: main ${(0,HO.d)(MO.mainMs)} (render ${(0,HO.d)(MO.renderMs)}, ${MO.ticks} ticks ${(0,HO.d)(MO.tickMs)}), outside ${(0,HO.d)(MO.intervalMs-MO.mainMs)}`, `${MO.rafs} rafs`];
-             MO.pendingBefore >= 0 && TO.push(`pending ${MO.pendingBefore} -> ${MO.pendingAfter} (max ${MO.pendingMax})`), TO.push(this.longTasks.describe(MO.endMs - MO.intervalMs, MO.endMs)), (0, IO.f)("frame", TO.join("; "))
+             const nU = [`long frame ${(0,OU.c)(eU.intervalMs)} ms ending at ${(0,OU.c)(eU.endMs)} ms: main ${(0,OU.c)(eU.mainMs)} (render ${(0,OU.c)(eU.renderMs)}, ${eU.ticks} ticks ${(0,OU.c)(eU.tickMs)}), outside ${(0,OU.c)(eU.intervalMs-eU.mainMs)}`, `${eU.rafs} rafs`];
+             eU.pendingBefore >= 0 && nU.push(`pending ${eU.pendingBefore} -> ${eU.pendingAfter} (max ${eU.pendingMax})`), nU.push(this.longTasks.describe(eU.endMs - eU.intervalMs, eU.endMs)), (0, pU.h)("frame", nU.join("; "))
```

#### 53. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L538` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L538) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L538)

```diff
-             null !== DO && (0, IO.f)("frame", DO)
+             null !== jU && (0, pU.h)("frame", jU)
```

#### 54. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L545)

```diff
-         this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, IO.f)("frame", `start: ${OO} client, ${DO}, dpr ${window.devicePixelRatio}, long tasks ${null!==(MO=this.longTasks.kind)&& … [truncated]
+         this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, pU.h)("frame", `start: ${UU} client, ${jU}, dpr ${window.devicePixelRatio}, long tasks ${null!==(eU=this.longTasks.kind)&& … [truncated]
```

#### 55. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L559)

```diff
-         this.flushTimer = setTimeout(this.flush, OO ? tO : FO)
+         this.flushTimer = setTimeout(this.flush, UU ? sU : kU)
```

#### 56. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L569) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L569)

```diff
-         MO.frames < GO && (MO.intervals[MO.frames] = OO), MO.frames++, MO.maxMs = Math.max(MO.maxMs, OO), (0, YO.v)(OO);
+         eU.frames < PU && (eU.intervals[eU.frames] = UU), eU.frames++, eU.maxMs = Math.max(eU.maxMs, UU), (0, ZU.x)(UU);
```

#### 57. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L585)

```diff
-         if (0 === DO.frames) return DO.undrawn.count > 0 && (0, IO.f)("frame", `${OO}s: no frames drawn, ${DO.undrawn.describe()}; pending max ${MO.pendingMax}`), DO.undrawn.count > 0;
+         if (0 === jU.frames) return jU.undrawn.count > 0 && (0, pU.h)("frame", `${UU}s: no frames drawn, ${jU.undrawn.describe()}; pending max ${eU.pendingMax}`), jU.undrawn.count > 0;
```

#### 58. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L587-L588` → after: `L587-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L587-L588) · [Before (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L587-L588)

```diff
-           SO = [`${DO.frames} frames, median ${(0,HO.d)((0,HO.f)(TO,.5))} p95 ${(0,HO.d)((0,HO.f)(TO,.95))} max ${(0,HO.d)(DO.maxMs)} ms, ${DO.slow} over 50, ${DO.shown+DO.dropped} over ${vO}`, `${MO.rafs} rafs, ${DO.undrawn.describe()}`, `main ${(0,HO.d)(MO.mainMs)} ms (render $ … [truncated]
-         return MO.pendingMax >= 0 && SO.push(`pending max ${MO.pendingMax}`), this.ahead >= 0 && SO.push(`${this.ahead} frames ahead`), SO.push(`outliers ${DO.shown} logged, ${DO.dropped} dropped`), this.loafScripts.dropped > 0 && SO.push(`loaf lines dropped ${this.loafScripts.dr … [truncated]
+           FU = [`${jU.frames} frames, median ${(0,OU.c)((0,OU.d)(nU,.5))} p95 ${(0,OU.c)((0,OU.d)(nU,.95))} max ${(0,OU.c)(jU.maxMs)} ms, ${jU.slow} over 50, ${jU.shown+jU.dropped} over ${MU}`, `${eU.rafs} rafs, ${jU.undrawn.describe()}`, `main ${(0,OU.c)(eU.mainMs)} ms (render $ … [truncated]
+         return eU.pendingMax >= 0 && FU.push(`pending max ${eU.pendingMax}`), this.ahead >= 0 && FU.push(`${this.ahead} frames ahead`), FU.push(`outliers ${jU.shown} logged, ${jU.dropped} dropped`), this.loafScripts.dropped > 0 && FU.push(`loaf lines dropped ${this.loafScripts.dr … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L594)

```diff
-       return SD ??= new TD, (0, YO.F)(DO.split(",", 1)[0]), eO || (eO = !0, LO.k.subscribe("gameJoined", (() => {
+       return Fj ??= new nj, (0, ZU.J)(jU.split(",", 1)[0]), oU || (oU = !0, uU.m.subscribe("gameJoined", (() => {
```

#### 60. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L596` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L596) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L596)

```diff
-       })), LO.k.subscribe("gamePlayable", (() => {
+       })), uU.m.subscribe("gamePlayable", (() => {
```

#### 61. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L600-L601` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L600-L601) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L600-L601)

```diff
-         }), AO)) : (0, IO.f)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
-       }))), (0, YO.J)(), rO(), SD.start(OO, DO), SD
+         }), cU)) : (0, pU.h)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
+       }))), (0, ZU.L)(), iU(), Fj.start(UU, jU), Fj
```

#### 62. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L604) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L604)

```diff
-   12691: (OO, DO, MO) => {
+   13018: (UU, jU, eU) => {
```

#### 63. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L606-L608` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L606-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L606-L607) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L606-L608)

```diff
-       A: () => wO,
-       E: () => EO,
-       F: () => yO,
+       D: () => tU,
+       G: () => JU,
```

#### 64. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L610-L613` → after: `L609-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L609-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L609-L611) · [Before (L610-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L610-L613)

```diff
-       b: () => xO,
-       c: () => PO,
-       g: () => CO,
-       k: () => NO,
+       L: () => lU,
+       e: () => aU,
+       i: () => WU,
```

#### 65. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L618` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L617-L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L618)

```diff
-       y: () => pO
+       x: () => SU,
+       z: () => fU
```

#### 66. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L620-L623` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L620-L623) · [Before (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L620-L623)

```diff
-     var TO = MO(18),
-       SO = MO(12694),
-       HO = MO(12702),
-       IO = MO(1687);
+     var nU = eU(22),
+       FU = eU(13024),
+       OU = eU(13028),
+       pU = eU(1731);
```

#### 67. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L633)

```diff
-         OO >= uO || (OO++, (0, IO.f)("frame", `${DO} at ${(0,HO.d)(performance.now())} ms${OO===uO?" (last of these lines)":""}`))
+         UU >= KU || (UU++, (0, pU.h)("frame", `${jU} at ${(0,OU.c)(performance.now())} ms${UU===KU?" (last of these lines)":""}`))
```

#### 68. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L643-L644` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L643-L644) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L643-L644)

```diff
-       TO.k.subscribe("cameraZoomSet", (DO => {
-         0 === LO && DO > 0 ? OO(`zoom left first person (to ${DO.toFixed(1)})`) : LO > 0 && 0 === DO && OO("zoom back to first person"), LO = DO
+       nU.m.subscribe("cameraZoomSet", (jU => {
+         0 === uU && jU > 0 ? UU(`zoom left first person (to ${jU.toFixed(1)})`) : uU > 0 && 0 === jU && UU("zoom back to first person"), uU = jU
```

#### 69. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L653-L654` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L653-L654) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L653-L654)

```diff
-       for (const [SO, HO] of Object.entries(MO)) TO.k.subscribe(SO, (() => {
-         DO(`emote wheel asked for (${HO})`)
+       for (const [FU, OU] of Object.entries(eU)) nU.m.subscribe(FU, (() => {
+         jU(`emote wheel asked for (${OU})`)
```

#### 70. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L659) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L659)

```diff
-       (0, IO.k)("frame") && (0, IO.f)("frame", `${OO} prewarm ${DO} after ${Math.round(MO)} ms, at ${(0,HO.d)(performance.now())} ms`)
+       (0, pU.k)("frame") && (0, pU.h)("frame", `${UU} prewarm ${jU} after ${Math.round(eU)} ms, at ${(0,OU.c)(performance.now())} ms`)
```

#### 71. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L663)

```diff
-       (0, IO.k)("frame") && (0, IO.f)("frame", `chat effect prewarm scope ${OO}, worn in the room: [${DO.join(", ")}], at ${(0,HO.d)(performance.now())} ms`)
+       (0, pU.k)("frame") && (0, pU.h)("frame", `chat effect prewarm scope ${UU}, worn in the room: [${jU.join(", ")}], at ${(0,OU.c)(performance.now())} ms`)
```

#### 72. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L669` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L669) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L669)

```diff
-         (0, IO.f)("frame", `chat effect prewarm drew ${OO} ${TO} after ${Math.round(DO)} ms, at ${(0,HO.d)(performance.now())} ms`)
+         (0, pU.h)("frame", `chat effect prewarm drew ${UU} ${nU} after ${Math.round(jU)} ms, at ${(0,OU.c)(performance.now())} ms`)
```

#### 73. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L674) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L674)

```diff
-       (0, IO.k)("frame") && (0, IO.f)("frame", `emote wheel drawn closed (opacity ${MO}) ${OO} after ${Math.round(DO)} ms, at ${(0,HO.d)(performance.now())} ms`)
+       (0, pU.k)("frame") && (0, pU.h)("frame", `emote wheel drawn closed (opacity ${eU}) ${UU} after ${Math.round(jU)} ms, at ${(0,OU.c)(performance.now())} ms`)
```

#### 74. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L678)

```diff
-       (0, IO.k)("frame") && (0, IO.f)("frame", `join wait prewarm ${OO} ${DO} after ${Math.round(MO)} ms, at ${(0,HO.d)(performance.now())} ms`)
+       (0, pU.k)("frame") && (0, pU.h)("frame", `join wait prewarm ${UU} ${jU} after ${Math.round(eU)} ms, at ${(0,OU.c)(performance.now())} ms`)
```

#### 75. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L682)

```diff
-       (0, IO.k)("frame") && (0, IO.f)("frame", `join wait prewarm off (${OO}), at ${(0,HO.d)(performance.now())} ms`)
+       (0, pU.k)("frame") && (0, pU.h)("frame", `join wait prewarm off (${UU}), at ${(0,OU.c)(performance.now())} ms`)
```

#### 76. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L686) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L686)

```diff
-       (0, IO.k)("frame") && (0, IO.f)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,HO.d)(performance.now())} ms`)
+       (0, pU.k)("frame") && (0, pU.h)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,OU.c)(performance.now())} ms`)
```

#### 77. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L732-L735` → after: `L732-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L732-L735) · [Before (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L732-L735)

```diff
-         kO = null !== (OO = DO.closedMs) && void 0 !== OO ? OO : SO,
-         aO = `to ${Math.round(SO-kO)} ms after its close ${Math.round(kO-DO.openedMs)} ms in`,
-         QO = 0 === TO ? "no drawn frames counted" : `longest frame ${(0,HO.d)(MO)} ms of ${TO}`;
-       eO++, (0, IO.f)("frame", `${DO.text}; ${QO} ${aO}${eO===uO?" (last of these lines)":""}`)
+         TU = null !== (UU = jU.closedMs) && void 0 !== UU ? UU : FU,
+         wU = `to ${Math.round(FU-TU)} ms after its close ${Math.round(TU-jU.openedMs)} ms in`,
+         qU = 0 === nU ? "no drawn frames counted" : `longest frame ${(0,OU.c)(eU)} ms of ${nU}`;
+       oU++, (0, pU.h)("frame", `${jU.text}; ${qU} ${wU}${oU===KU?" (last of these lines)":""}`)
```

#### 78. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L742-L746` → after: `L742-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L742-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L742-L746) · [Before (L742-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L742-L746)

```diff
-         kO = (0, SO.c)(),
-         LO = [`emote wheel opened (${OO}) at ${(0,HO.d)(TO)} ms`];
-       null === RO ? LO.push("never drawn before", null === kO ? "no render loss" : "a render loss before") : LO.push(`last drawn ${Math.round(TO-RO.atMs)} ms before (${RO.by})`, RO.slots === iO(DO) ? "slots same" : "slots changed", null !== kO && kO >= RO.atMs ? "a render loss si … [truncated]
-         return null === aO ? "page not hidden since the frame topic started" : null === QO ? `page hidden ${Math.round(OO-aO)} ms before, not shown since` : `page last hidden ${Math.round(OO-aO)} ms before (for ${Math.round(QO-aO)} ms)`
-       }(TO), `backend ${AO}`), jO = {
+         TU = (0, FU.b)(),
+         uU = [`emote wheel opened (${UU}) at ${(0,OU.c)(nU)} ms`];
+       null === NU ? uU.push("never drawn before", null === TU ? "no render loss" : "a render loss before") : uU.push(`last drawn ${Math.round(nU-NU.atMs)} ms before (${NU.by})`, NU.slots === BU(jU) ? "slots same" : "slots changed", null !== TU && TU >= NU.atMs ? "a render loss si … [truncated]
+         return null === wU ? "page not hidden since the frame topic started" : null === qU ? `page hidden ${Math.round(UU-wU)} ms before, not shown since` : `page last hidden ${Math.round(UU-wU)} ms before (for ${Math.round(qU-wU)} ms)`
+       }(nU), `backend ${cU}`), XU = {
```

#### 79. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L763)

```diff
-   7604: (OO, DO, MO) => {
+   7835: (UU, jU, eU) => {
```

#### 80. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L765-L767` → after: `L765-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L765-L767) · [Before (L765-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L765-L767)

```diff
-       e: () => gO,
-       i: () => aO,
-       m: () => zO
+       c: () => AU,
+       f: () => wU,
+       j: () => lU
```

#### 81. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L769-L770` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L769-L770) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L769-L770)

```diff
-     var TO = MO(2345),
-       SO = MO(1372);
+     var nU = eU(2436),
+       FU = eU(1424);
```

#### 82. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L778)

```diff
-       return void 0 === DO ? null : (0, SO.o)(DO)
+       return void 0 === jU ? null : (0, FU.m)(jU)
```

#### 83. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L782` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L782) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L782)

```diff
-       const DO = (null !== OO && void 0 !== OO ? OO : "").trim().replace(/[\s=,:]+/g, ".").slice(0, kO);
+       const jU = (null !== UU && void 0 !== UU ? UU : "").trim().replace(/[\s=,:]+/g, ".").slice(0, TU);
```

#### 84. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L802` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L802) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L802)

```diff
-               if (MO === HO) return gO = !0, void OO.log(`menu line cap reached: ${HO} lines logged this page load`);
+               if (eU === OU) return AU = !0, void UU.log(`menu line cap reached: ${OU} lines logged this page load`);
```

#### 85. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L805) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L805)

```diff
-           })(`${TO} ${function(OO,DO){const MO=[...OO].filter((OO=>{let[,MO]=OO;return DO-MO<=IO})).sort(((OO,DO)=>DO[1]-OO[1])).map((OO=>{let[MO,TO]=OO;return`
+           })(`${nU} ${function(UU,jU){const eU=[...UU].filter((UU=>{let[,eU]=UU;return jU-eU<=pU})).sort(((UU,jU)=>jU[1]-UU[1])).map((UU=>{let[eU,nU]=UU;return`
```

#### 86. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L811) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L811)

```diff
-             `}));return MO.length>0?`
+             `}));return eU.length>0?`
```

#### 87. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L815)

```diff
-             `:"via=programmatic"}(DO,OO.now())} ${(()=>{const DO=OO.page();return`locked=${LO(DO.locked)} hidden=${LO(DO.hidden)} focus=${LO(DO.focused)}`})()}`)
+             `:"via=programmatic"}(jU,UU.now())} ${(()=>{const jU=UU.page();return`locked=${uU(jU.locked)} hidden=${uU(jU.hidden)} focus=${uU(jU.focused)}`})()}`)
```

#### 88. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L824) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L824)

```diff
-           TO = OO, null === DO && null !== OO ? zO(`menu open name=${QO(OO)}`) : null !== DO && null === OO && zO(`menu close name=${QO(DO)}`)
+           nU = UU, null === jU && null !== UU ? lU(`menu open name=${qU(UU)}`) : null !== jU && null === UU && lU(`menu close name=${qU(jU)}`)
```

#### 89. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L830)

```diff
-           kO = !1, TO && zO(`chest close to=${QO(DO)} menu=${QO(OO.everythingMenu())} alive=${LO(OO.alive())}`)
+           TU = !1, nU && lU(`chest close to=${qU(jU)} menu=${qU(UU.everythingMenu())} alive=${uU(UU.alive())}`)
```

#### 90. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L835) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L835)

```diff
-           zO(`chest open again=${LO("inventory"===SO)}`)
+           lU(`chest open again=${uU("inventory"===FU)}`)
```

#### 91. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L841)

```diff
-       return "Escape" === OO.key ? "escape" : (0, TO.d)(OO.target) ? null : "Tab" === OO.key ? "tab" : "key"
+       return "Escape" === UU.key ? "escape" : (0, nU.g)(UU.target) ? null : "Tab" === UU.key ? "tab" : "key"
```

#### 92. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L844) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L844)

```diff
-   38675: (OO, DO, MO) => {
+   39104: (UU, jU, eU) => {
```

#### 93. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L846) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L846)

```diff
-       return `hidden ${OO.changes} changes, ${Math.round(OO.hiddenMs)} ms`
+       return `hidden ${UU.changes} changes, ${Math.round(UU.hiddenMs)} ms`
```

#### 94. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L849` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L849) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L849)

```diff
-       c: () => SO,
+       d: () => FU,
```

#### 95. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L857` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L857) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L857)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = OO : this.hiddenSinceMs >= 0 && (this.hiddenMs += OO - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = UU : this.hiddenSinceMs >= 0 && (this.hiddenMs += UU - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 96. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L867)

```diff
-   38658: (OO, DO, MO) => {
+   39093: (UU, jU, eU) => {
```

#### 97. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L869) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L869)

```diff
-       b: () => EO,
+       d: () => JU,
```

#### 98. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L871-L872` → after: `L871-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L871-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L871-L873) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L871-L872)

```diff
-       h: () => QO,
-       i: () => LO,
+       g: () => qU,
+       j: () => uU,
+       l: () => TU,
```

#### 99. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L877-L878` → after: `L877-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L877-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L877-L878) · [Before (L877-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L877-L878)

```diff
-     var TO = MO(1687),
-       SO = MO(18);
+     var nU = eU(1731),
+       FU = eU(22);
```

#### 100. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L933)

```diff
-     SO.k.subscribe("gameJoined", (() => {
+     FU.m.subscribe("gameJoined", (() => {
```

#### 101. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L940` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L940) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L940)

```diff
-   12694: (OO, DO, MO) => {
+   13024: (UU, jU, eU) => {
```

#### 102. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L942-L943` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L942-L943) · [Before (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L942-L943)

```diff
-       c: () => HO,
-       f: () => SO
+       b: () => OU,
+       c: () => FU
```

#### 103. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L955) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L955)

```diff
-   38651: (OO, DO, MO) => {
+   39088: (UU, jU, eU) => {
```

#### 104. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L957-L958` → after: `L957-L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/frameDebug.js#L957-L958) · [Before (L957-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/frameDebug.js#L957-L958)

```diff
-       c: () => SO,
-       g: () => TO
+       b: () => FU,
+       c: () => nU
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/glLookClassic.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/glLookClassic.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-e8f30977ad92d7e7808040e123749dbf707f3a20b4e9ed683e94f76fd2c3be6e)

#### 1. `bundles/bloxd.io/chunks/js/glLookClassic.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-e8f30977ad92d7e7808040e123749dbf707f3a20b4e9ed683e94f76fd2c3be6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-e8f30977ad92d7e7808040e123749dbf707f3a20b4e9ed683e94f76fd2c3be6e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/glLookClassic.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/glLookClassic.js#L4)

```diff
-   46393: OO => {
+   46688: UU => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/glLookLow.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/glLookLow.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c1b3ae3412e3ed9a444e6143be27da817a2d513aacc3dbf8335333131defea21)

#### 1. `bundles/bloxd.io/chunks/js/glLookLow.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c1b3ae3412e3ed9a444e6143be27da817a2d513aacc3dbf8335333131defea21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-c1b3ae3412e3ed9a444e6143be27da817a2d513aacc3dbf8335333131defea21) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/glLookLow.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/glLookLow.js#L4)

```diff
-   46391: OO => {
+   46683: UU => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/homeDesign.js` (kq0h7.48001e13 → a7xjci.ad8fa6df)

- **File**: `bundles/bloxd.io/chunks/js/homeDesign.js` (286 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc)

#### 1. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L4)

```diff
-   38485: (OO, DO, MO) => {
+   38888: (UU, jU, eU) => {
```

#### 2. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L7)

```diff
-       g: () => zO
+       f: () => lU
```

#### 3. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L9-L10)

```diff
-     var TO = MO(63),
-       SO = MO(1348),
+     var nU = eU(70),
+       FU = eU(1406),
```

#### 4. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L12-L17` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L12-L17) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L12-L17)

```diff
-       IO = MO(38497),
-       uO = MO(4406),
-       kO = MO(38490),
-       aO = MO(1844),
-       QO = MO(3223),
-       LO = MO(1386);
+       pU = eU(38894),
+       KU = eU(4534),
+       TU = eU(38892),
+       wU = eU(1899),
+       qU = eU(3332),
+       uU = eU(1435);
```

#### 5. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L21)

```diff
-       return (0, kO.f)(OO).then((DO => {
+       return (0, TU.h)(UU).then((jU => {
```

#### 6. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L24)

```diff
-           for (const OO of Object.values(DO))(0, QO.g)(OO)
+           for (const UU of Object.values(jU))(0, qU.k)(UU)
```

#### 7. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L38)

```diff
-       const uO = `AchievementArtOutline${SO}${MO?"Silhouette":""}`;
+       const KU = `AchievementArtOutline${FU}${eU?"Silhouette":""}`;
```

#### 8. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L82)

```diff
-           filter: `url(#${uO})`,
+           filter: `url(#${KU})`,
```

#### 9. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L102)

```diff
-             if (null === OO || gO.has(OO) || !(0, kO.b)(OO)) return;
+             if (null === UU || AU.has(UU) || !(0, TU.d)(UU)) return;
```

#### 10. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L104)

```diff
-             return (0, kO.f)(OO).then((MO => {
+             return (0, TU.h)(UU).then((eU => {
```

#### 11. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L112)

```diff
-           }), [OO]), null === OO ? null : (null === MO || void 0 === MO ? void 0 : MO.scope) === OO ? MO.art : null !== (DO = gO.get(OO)) && void 0 !== DO ? DO : null
+           }), [UU]), null === UU ? null : (null === eU || void 0 === eU ? void 0 : eU.scope) === UU ? eU.art : null !== (jU = AU.get(UU)) && void 0 !== jU ? jU : null
```

#### 12. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L117)

```diff
-           return null !== (MO = null === (TO = IO.d.getDefinition((0, uO.g)(OO, DO))) || void 0 === TO ? void 0 : TO.category) && void 0 !== MO ? MO : null
+           return null !== (eU = null === (nU = pU.h.getDefinition((0, KU.f)(UU, jU))) || void 0 === nU ? void 0 : nU.category) && void 0 !== eU ? eU : null
```

#### 13. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L120)

```diff
-         className: HO()("AchievementIcon", pO && `AchievementTile-${pO}`, EO, {
+         className: OU()("AchievementIcon", fU && `AchievementTile-${fU}`, JU, {
```

#### 14. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L135) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L135)

```diff
-           children: (0, LO.jsx)(aO.b, {
+           children: (0, uU.jsx)(wU.c, {
```

#### 15. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L142)

```diff
-   38490: (OO, DO, MO) => {
+   38892: (UU, jU, eU) => {
```

#### 16. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L144-L145` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L144-L145) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L144-L145)

```diff
-       b: () => HO,
-       f: () => IO
+       d: () => OU,
+       h: () => pU
```

#### 17. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L147)

```diff
-     var TO = MO(4412);
+     var nU = eU(4538);
```

#### 18. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L149)

```diff
-       [TO.ab, () => MO.e(356).then((() => MO(44318))).then((OO => OO.default))]
+       [nU.nb, () => eU.e(356).then((() => eU(44618))).then((UU => UU.default))]
```

#### 19. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L157)

```diff
-       return DO ? DO().catch((DO => (console.error(`Failed to load achievement art for ${OO}`, DO), null))) : null
+       return jU ? jU().catch((jU => (console.error(`Failed to load achievement art for ${UU}`, jU), null))) : null
```

#### 20. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L160)

```diff
-   38511: (OO, DO, MO) => {
+   38913: (UU, jU, eU) => {
```

#### 21. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L164-L170` → after: `L164-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L164-L170) · [Before (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L164-L170)

```diff
-     MO(7086);
-     var TO = MO(63),
-       SO = MO(1804),
-       HO = MO(4464),
-       IO = MO(7094),
-       uO = MO(6714),
-       kO = MO(1386);
+     eU(7252);
+     var nU = eU(70),
+       FU = eU(1853),
+       OU = eU(4599),
+       pU = eU(7260),
+       KU = eU(6887),
+       TU = eU(1435);
```

#### 22. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L180)

```diff
-             DO.saved = !0, (0, uO.m)(MO), OO()
+             jU.saved = !0, (0, KU.k)(eU), UU()
```

#### 23. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L188)

```diff
-           DO.saved || (0, uO.q)("popup")
+           jU.saved || (0, KU.o)("popup")
```

#### 24. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L199-L200` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L199-L200) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L199-L200)

```diff
-         (0, uO.l)()
-       }), []), (0, kO.jsx)(IO.b, {
+         (0, KU.j)()
+       }), []), (0, TU.jsx)(pU.c, {
```

#### 25. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L207)

```diff
-   38480: (OO, DO, MO) => {
+   38882: (UU, jU, eU) => {
```

#### 26. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L211-L216` → after: `L211-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L211-L216) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L211-L216)

```diff
-     var TO = MO(1489),
-       SO = MO(1844),
-       HO = MO(5293),
-       IO = MO(5512),
-       uO = MO(5438),
-       kO = MO(1386);
+     var nU = eU(1527),
+       FU = eU(1899),
+       OU = eU(5462),
+       pU = eU(5716),
+       KU = eU(5611),
+       TU = eU(1435);
```

#### 27. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L224)

```diff
-       } = (0, TO.E)();
+       } = (0, nU.P)();
```

#### 28. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L227)

```diff
-         children: [(0, kO.jsx)(uO.d, {
+         children: [(0, TU.jsx)(KU.g, {
```

#### 29. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L229) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L229)

```diff
-             children: [(0, kO.jsx)(SO.b, {
+             children: [(0, TU.jsx)(FU.c, {
```

#### 30. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L233)

```diff
-         }), (0, kO.jsx)(HO.d, {}), DO]
+         }), (0, TU.jsx)(OU.c, {}), jU]
```

#### 31. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L237` → after: `L237-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L237-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L237-L270) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L237)

```diff
-   13100: (OO, DO, MO) => {
+   38922: (UU, jU, eU) => {
+     eU.d(jU, {
+       c: () => TU,
+       d: () => wU,
+       f: () => qU
+     });
+     var nU = eU(2083),
+       FU = eU(460),
+       OU = eU(1414);
+     const pU = 60;
+     let KU = !1;
+ 
+     function TU(UU) {
+       if (!(0, nU.g)(window.location.pathname)) return void UU();
+       let jU = 0;
+       const eU = () => {
+ ... (18 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L240-L244` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L273-L277) · [Before (L240-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L240-L244)

```diff
-       h: () => XO,
-       l: () => xO,
-       p: () => wO,
-       t: () => pO,
-       x: () => CO
+       g: () => zU,
+       k: () => aU,
+       o: () => tU,
+       q: () => fU,
+       t: () => HU
```

#### 33. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L246-L250` → after: `L279-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L279-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L279-L283) · [Before (L246-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L246-L250)

```diff
-     var TO = MO(685),
-       SO = MO(372),
-       HO = MO(355),
-       IO = MO(13104),
-       uO = MO(390);
+     var nU = eU(789),
+       FU = eU(448),
+       OU = eU(423),
+       pU = eU(13402),
+       KU = eU(474);
```

#### 34. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L252` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L285) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L252)

```diff
-       skyblock: [IO.b]
+       skyblock: [pU.d]
```

#### 35. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L254-L259` → after: `L287-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L287-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L287-L292) · [Before (L254-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L254-L259)

```diff
-     var aO = MO(675),
-       QO = MO(111),
-       LO = MO(5038),
-       gO = MO(27),
-       zO = MO(2341),
-       EO = MO(3073);
+     var wU = eU(783),
+       qU = eU(136),
+       uU = eU(5236),
+       AU = eU(32),
+       lU = eU(2427),
+       JU = eU(3185);
```

#### 36. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L262` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L295) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L262)

```diff
-       backgroundImage: LO.q,
+       backgroundImage: uU.o,
```

#### 37. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L280-L281` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L313-L314) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L280-L281)

```diff
-       const HO = QO.c[OO];
-       return (0, aO.B)(HO) ? null : {
+       const OU = qU.b[UU];
+       return (0, wU.I)(OU) ? null : {
```

#### 38. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L283` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L316) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L283)

```diff
-         backgroundImage: (0, LO.l)(OO, (0, LO.d)(HO)),
+         backgroundImage: (0, uU.k)(UU, (0, uU.d)(OU)),
```

#### 39. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L290` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L323) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L290)

```diff
-         ccu: null !== DO ? null !== (TO = DO[OO]) && void 0 !== TO ? TO : 0 : null,
+         ccu: null !== jU ? null !== (nU = jU[UU]) && void 0 !== nU ? nU : 0 : null,
```

#### 40. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L301` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L334) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L301)

```diff
-       const MO = QO.g[OO.schematicId];
+       const eU = qU.e[UU.schematicId];
```

#### 41. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L304` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L337) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L304)

```diff
-         backgroundImage: (0, LO.f)(OO, "large"),
+         backgroundImage: (0, uU.e)(UU, "large"),
```

#### 42. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L324-L325` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L357-L358) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L324-L325)

```diff
-           const MO = (0, TO.w)(OO),
-             SO = DO.find((DO => "custom" === DO.type ? DO.schematicId === MO : DO.gameNameWithVariation === OO));
+           const eU = (0, nU.v)(UU),
+             FU = jU.find((jU => "custom" === jU.type ? jU.schematicId === eU : jU.gameNameWithVariation === UU));
```

#### 43. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L329` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L362) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L329)

```diff
-         aO = null !== (IO = gO.g.getItem(kO)) && void 0 !== IO ? IO : [],
+         wU = null !== (pU = AU.g.getItem(TU)) && void 0 !== pU ? pU : [],
```

#### 44. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L332` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L365) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L332)

```diff
-       for (const TO of QO)(0, SO.H)(TO) && !LO.includes(TO) && LO.push(TO);
+       for (const nU of qU)(0, FU.z)(nU) && !uU.includes(nU) && uU.push(nU);
```

#### 45. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L341` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L374) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L341)

```diff
-       for (const TO of xO)(0, SO.H)(TO) || PO.includes(TO) || PO.push(TO);
+       for (const nU of aU)(0, FU.z)(nU) || WU.includes(nU) || WU.push(nU);
```

#### 46. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L350` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L383) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L350)

```diff
-       return null !== (DO = null !== (MO = (0, HO.l)() ? function(OO) {
+       return null !== (jU = null !== (eU = (0, OU.n)() ? function(UU) {
```

#### 47. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L352` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L385) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L352)

```diff
-           const TO = [DO, ...MO.map((OO => (0, uO.Ub)(DO, OO)))];
+           const nU = [jU, ...eU.map((UU => (0, KU.Kb)(jU, UU)))];
```

#### 48. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L356` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L389) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L356)

```diff
-       }(OO) : null) && void 0 !== MO ? MO : null === (TO = QO.c[OO]) || void 0 === TO ? void 0 : TO.listedVariations) && void 0 !== DO ? DO : null
+       }(UU) : null) && void 0 !== eU ? eU : null === (nU = qU.b[UU]) || void 0 === nU ? void 0 : nU.listedVariations) && void 0 !== jU ? jU : null
```

#### 49. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L364` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L397) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L364)

```diff
-       return SO && TO.includes(SO) ? SO : null !== (DO = null === (MO = QO.c[OO]) || void 0 === MO ? void 0 : MO.defaultListedVariation) && void 0 !== DO ? DO : TO[0]
+       return FU && nU.includes(FU) ? FU : null !== (jU = null === (eU = qU.b[UU]) || void 0 === eU ? void 0 : eU.defaultListedVariation) && void 0 !== jU ? jU : nU[0]
```

#### 50. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L367` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L400) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L367)

```diff
-   38469: (OO, DO, MO) => {
+   38871: (UU, jU, eU) => {
```

#### 51. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L369` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L402) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L369)

```diff
-       c: () => aO
+       e: () => wU
```

#### 52. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L371-L376` → after: `L404-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L404-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L404-L409) · [Before (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L371-L376)

```diff
-     var TO = MO(63),
-       SO = MO(13),
-       HO = MO(1489),
-       IO = MO(4951),
-       uO = MO(4464),
-       kO = MO(1386);
+     var nU = eU(70),
+       FU = eU(15),
+       OU = eU(1527),
+       pU = eU(5122),
+       KU = eU(4599),
+       TU = eU(1435);
```

#### 53. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L385` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L418) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L385)

```diff
-       } = (0, HO.E)(), {
+       } = (0, OU.P)(), {
```

#### 54. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L387` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L420) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L387)

```diff
-       } = (0, SO.n)(["gameState"]), LO = null === (DO = (0, uO.n)()) || void 0 === DO || null === (MO = DO.pageTitles) || void 0 === MO ? void 0 : MO[TO];
+       } = (0, FU.p)(["gameState"]), uU = null === (jU = (0, KU.n)()) || void 0 === jU || null === (eU = jU.pageTitles) || void 0 === eU ? void 0 : eU[nU];
```

#### 55. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L398` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L431) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L398)

```diff
-       return (0, IO.b)(MO, {
+       return (0, pU.d)(eU, {
```

#### 56. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L408` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L441) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L408)

```diff
-   38464: (OO, DO, MO) => {
+   38869: (UU, jU, eU) => {
```

#### 57. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L413-L414` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L446-L447) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L413-L414)

```diff
-     var TO = MO(383),
-       SO = MO(1348),
+     var nU = eU(460),
+       FU = eU(1406),
```

#### 58. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L416-L426` → after: `L449-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L449-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L449-L459) · [Before (L416-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L416-L426)

```diff
-       IO = MO(63),
-       uO = MO(2014),
-       kO = MO(13),
-       aO = MO(1357),
-       QO = MO(1372),
-       LO = MO(2341),
-       gO = MO(5585),
-       zO = MO(5985),
-       EO = MO(1398),
-       PO = MO(1109),
-       xO = MO(1407);
+       pU = eU(70),
+       KU = eU(2051),
+       TU = eU(15),
+       wU = eU(1414),
+       qU = eU(1424),
+       uU = eU(2427),
+       AU = eU(5785),
+       lU = eU(6185),
+       JU = eU(1447),
+       WU = eU(1173),
+       aU = eU(1466);
```

#### 59. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L451` → after: `L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L484) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L451)

```diff
-       const IO = (0, xO.k)(DO, MO),
+       const pU = (0, aU.h)(jU, eU),
```

#### 60. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L454` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L487) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L454)

```diff
-           return null !== (SO = ("tablet" === OO ? ["728x90", "320x100", "320x50"] : ["320x50"]).find((OO => pO[OO][0] + TO.across <= DO && pO[OO][1] <= .2 * MO && wO(OO, TO) <= .3 * MO))) && void 0 !== SO ? SO : null
+           return null !== (FU = ("tablet" === UU ? ["728x90", "320x100", "320x50"] : ["320x50"]).find((UU => fU[UU][0] + nU.across <= jU && fU[UU][1] <= .2 * eU && tU(UU, nU) <= .3 * eU))) && void 0 !== FU ? FU : null
```

#### 61. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L483-L485` → after: `L516-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L516-L518) · [Before (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L483-L485)

```diff
-     var UO = MO(4464),
-       sO = MO(1250),
-       AO = MO(1386);
+     var LU = eU(4599),
+       SU = eU(1329),
+       cU = eU(1435);
```

#### 62. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L494-L495` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L527-L528) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L494-L495)

```diff
-       const HO = "/" === (0, uO.s)().pathname && null !== (MO = null === (TO = (0, UO.n)()) || void 0 === TO || null === (SO = TO.ads) || void 0 === SO ? void 0 : SO.anchor) && void 0 !== MO ? MO : "on";
-       return (0, PO.r)(((MO, TO) => null === DO ? "none" : function(OO, DO, MO, TO, SO, HO, IO) {
+       const OU = "/" === (0, KU.u)().pathname && null !== (eU = null === (nU = (0, LU.n)()) || void 0 === nU || null === (FU = nU.ads) || void 0 === FU ? void 0 : FU.anchor) && void 0 !== eU ? eU : "on";
+       return (0, WU.o)(((eU, nU) => null === jU ? "none" : function(UU, jU, eU, nU, FU, OU, pU) {
```

#### 63. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L497-L498` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L530-L531) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L497-L498)

```diff
-         return "desktop" === OO ? "none" : null !== (uO = KO(OO, MO, TO, SO, HO, IO)[DO]) && void 0 !== uO ? uO : "none"
-       }((0, sO.b)(), "anchor", MO, TO, OO, HO, DO)), [OO, HO, DO])
+         return "desktop" === UU ? "none" : null !== (KU = RU(UU, eU, nU, FU, OU, pU)[jU]) && void 0 !== KU ? KU : "none"
+       }((0, SU.e)(), "anchor", eU, nU, UU, OU, jU)), [UU, OU, jU])
```

#### 64. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L509` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L542) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L509)

```diff
-           } = (0, kO.n)(["hideAds"]), DO = (0, QO.i)((0, aO.n)(), TO.s.SEASON_PASS);
+           } = (0, TU.p)(["hideAds"]), jU = (0, qU.g)((0, wU.i)(), nU.q.SEASON_PASS);
```

#### 65. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L517` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L550) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L517)

```diff
-           } = (0, kO.n)(["menuCoversPage", "gameState"]), SO = (0, aO.k)();
+           } = (0, TU.p)(["menuCoversPage", "gameState"]), FU = (0, wU.h)();
```

#### 66. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L531` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L564) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L531)

```diff
-               HO > 0 && IO > 0 && TO((OO => (null === OO || void 0 === OO ? void 0 : OO.band) === HO && OO.remPx === IO ? OO : {
+               OU > 0 && pU > 0 && nU((UU => (null === UU || void 0 === UU ? void 0 : UU.band) === OU && UU.remPx === pU ? UU : {
```

#### 67. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L542` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L575) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L542)

```diff
-         sO = (eO = null !== (DO = null === ZO || void 0 === ZO ? void 0 : ZO.remPx) && void 0 !== DO ? DO : KO, (0, IO.useMemo)((() => (0, zO.e)(eO, .5)), [eO]));
+         SU = (oU = null !== (jU = null === DU || void 0 === DU ? void 0 : DU.remPx) && void 0 !== jU ? jU : RU, (0, pU.useMemo)((() => (0, lU.d)(oU, .5)), [oU]));
```

#### 68. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L544` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L577) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L544)

```diff
-       const yO = jO(sO, null !== (MO = null === ZO || void 0 === ZO ? void 0 : ZO.band) && void 0 !== MO ? MO : null),
+       const EU = XU(SU, null !== (eU = null === DU || void 0 === DU ? void 0 : DU.band) && void 0 !== eU ? eU : null),
```

#### 69. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L574` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L607) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L574)

```diff
-               uO = null !== (IO = OO.tab) && void 0 !== IO ? IO : MO,
+               KU = null !== (pU = UU.tab) && void 0 !== pU ? pU : eU,
```

#### 70. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L585` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L618) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L585)

```diff
-           const uO = null === HO ? "none" : `${HO.left} ${HO.top} ${HO.width} ${HO.height}`;
+           const KU = null === OU ? "none" : `${OU.left} ${OU.top} ${OU.width} ${OU.height}`;
```

#### 71. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L589` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L622) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L589)

```diff
-           }, null !== HO ? (MO.style.display = "", MO.style.left = `${HO.left}px`, MO.style.top = `${HO.top}px`, MO.style.width = `${HO.width}px`, MO.style.height = `${HO.height}px`) : MO.style.display = "none")
+           }, null !== OU ? (eU.style.display = "", eU.style.left = `${OU.left}px`, eU.style.top = `${OU.top}px`, eU.style.width = `${OU.width}px`, eU.style.height = `${OU.height}px`) : eU.style.display = "none")
```

#### 72. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L599` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L632) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L599)

```diff
-         return OO.setProperty("--home-ad-anchor-clearance", `calc(${YO}px + var(--home-ad-foot))`), () => {
+         return UU.setProperty("--home-ad-anchor-clearance", `calc(${ZU}px + var(--home-ad-foot))`), () => {
```

#### 73. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L633-L642` → after: `L666-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L666-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L666-L675) · [Before (L633-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L633-L642)

```diff
-     var yO = MO(80),
-       iO = MO(5290),
-       YO = MO(7160),
-       WO = MO(6557),
-       fO = MO(6562),
-       NO = MO(38469),
-       lO = MO(1933),
-       dO = MO(5395),
-       qO = (MO(38475), MO(2153)),
-       hO = MO(38480);
+     var EU = eU(91),
+       BU = eU(5455),
+       ZU = eU(7328),
+       rU = eU(6735),
+       YU = eU(6742),
+       IU = eU(38871),
+       GU = eU(1972),
+       hU = eU(5568),
+       VU = (eU(38877), eU(2240)),
+       yU = eU(38882);
```

#### 74. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L645` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L678) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L645)

```diff
-       return (0, qO.i)(), (0, AO.jsx)("div", {
+       return (0, VU.f)(), (0, cU.jsx)("div", {
```

#### 75. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L662` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L695) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L662)

```diff
-       aO.i.close(), BO(!0)
+       wU.d.close(), CU(!0)
```

#### 76. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L694` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L727) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L694)

```diff
-         TO = (0, aO.t)(),
+         nU = (0, wU.o)(),
```

#### 77. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L703` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L736) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L703)

```diff
-           children: [(0, dO.c)() && (0, AO.jsx)(rO, {}), !(0, dO.c)() && (0, AO.jsx)(iO.b, {
+           children: [(0, hU.b)() && (0, cU.jsx)(iU, {}), !(0, hU.b)() && (0, cU.jsx)(BU.b, {
```

#### 78. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L706` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L739) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L706)

```diff
-             partyTop: (0, AO.jsx)(YO.d, {
+             partyTop: (0, cU.jsx)(ZU.c, {
```

#### 79. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L715` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L748) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L715)

```diff
-         }), (0, AO.jsx)(WO.g, {
+         }), (0, cU.jsx)(rU.k, {
```

#### 80. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L722` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L755) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L722)

```diff
-     var vO = MO(2874);
+     var MU = eU(3e3);
```

#### 81. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L760` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L793) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L760)

```diff
-         children: [(0, AO.jsx)(vO.b, {
+         children: [(0, cU.jsx)(MU.e, {
```

#### 82. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L764` → after: `L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L797) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L764)

```diff
-         }), (0, AO.jsx)(WO.g, {
+         }), (0, cU.jsx)(rU.k, {
```

#### 83. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L770-L777` → after: `L803-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L803-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L803-L810) · [Before (L770-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L770-L777)

```diff
-     var MD = MO(4418),
-       TD = MO(4412),
-       SD = MO(888),
-       HD = MO(38485),
-       ID = MO(2005),
-       uD = MO(6002),
-       kD = MO(4441),
-       aD = MO(6011);
+     var ej = eU(4542),
+       nj = eU(4538),
+       Fj = eU(966),
+       Oj = eU(38888),
+       pj = eU(2037),
+       Kj = eU(6194),
+       Tj = eU(4562),
+       wj = eU(6199);
```

#### 84. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L779-L793` → after: `L812-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L812-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L812-L826) · [Before (L779-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L779-L793)

```diff
-     var LD = MO(761),
-       gD = MO(96),
-       zD = MO(2856),
-       ED = MO(3190),
-       PD = MO(1804),
-       xD = MO(3075),
-       XD = MO(4379),
-       pD = MO(3204),
-       wD = MO(4466),
-       CD = MO(6714),
-       ZD = MO(4420),
-       KD = MO(1489),
-       UD = MO(5036),
-       sD = MO(5257),
-       AD = MO(5237);
+     var uj = eU(858),
+       Aj = eU(113),
+       lj = eU(2972),
+       Jj = eU(3306),
+       Wj = eU(1853),
+       aj = eU(3191),
+       zj = eU(4496),
+       fj = eU(3319),
+       tj = eU(4607),
+       Hj = eU(6887),
+       Dj = eU(4549),
+       Rj = eU(1527),
+       Lj = eU(5232),
+       Sj = eU(5421),
+       cj = eU(5400);
```

#### 85. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L803` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L836) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L803)

```diff
-         "aria-label": `Tier ${DO.tier}`,
+         "aria-label": `Tier ${jU.tier}`,
```

#### 86. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L817` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L850) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L817)

```diff
-             strokeDasharray: `${RD*DO.progress} ${RD}`,
+             strokeDasharray: `${Nj*jU.progress} ${Nj}`,
```

#### 87. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L829` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L862) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L829)

```diff
-         body: () => (0, AO.jsx)(XD.b, {
+         body: () => (0, cU.jsx)(zj.c, {
```

#### 88. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L848` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L881) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L848)

```diff
-       } = (0, KD.E)(), {
+       } = (0, Rj.P)(), {
```

#### 89. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L852` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L885) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L852)

```diff
-       } = (0, qO.l)(), {
+       } = (0, VU.i)(), {
```

#### 90. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L856` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L889) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L856)

```diff
-       } = (0, zD.k)(), PO = (0, pD.M)(), {
+       } = (0, lj.h)(), WU = (0, fj.C)(), {
```

#### 91. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L859` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L892) · [Before (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L859)

```diff
-       } = (0, wD.i)(), {
+       } = (0, tj.h)(), {
```

#### 92. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L861` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L894) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L861)

```diff
-       } = (0, CD.z)(), wO = function() {
+       } = (0, Hj.t)(), tU = function() {
```

#### 93. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L863-L864` → after: `L896-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L896-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L896-L897) · [Before (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L863-L864)

```diff
-         const TO = (0, sD.i)(),
-           SO = (0, sD.g)();
+         const nU = (0, Sj.l)(),
+           FU = (0, Sj.h)();
```

#### 94. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L870` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L903) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L870)

```diff
-           tier: null !== (OO = null === HO || void 0 === HO ? void 0 : HO.tier) && void 0 !== OO ? OO : 0,
+           tier: null !== (UU = null === OU || void 0 === OU ? void 0 : OU.tier) && void 0 !== UU ? UU : 0,
```

#### 95. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L872-L873` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L905-L906) · [Before (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L872-L873)

```diff
-           claimable: null !== (DO = null === HO || void 0 === HO ? void 0 : HO.claimable.length) && void 0 !== DO ? DO : 0,
-           timeLeft: uO ? `${(0,UD.c)(((null!==(MO=null===HO||void 0===HO?void 0:HO.endsAtMs)&&void 0!==MO?MO:TO.endsAtMs)-IO)/6e4).split(" ")[0]} left` : null,
+           claimable: null !== (jU = null === OU || void 0 === OU ? void 0 : OU.claimable.length) && void 0 !== jU ? jU : 0,
+           timeLeft: KU ? `${(0,Lj.c)(((null!==(eU=null===OU||void 0===OU?void 0:OU.endsAtMs)&&void 0!==eU?eU:nU.endsAtMs)-pU)/6e4).split(" ")[0]} left` : null,
```

#### 96. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L876` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L909) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L876)

```diff
-       }(), CO = (0, ZD.d)(), ZO = (0, qO.f)(QO).length, KO = [];
+       }(), HU = (0, Dj.e)(), DU = (0, VU.e)(qU).length, RU = [];
```

#### 97. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L892` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L925) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L892)

```diff
-         text: `Claim ${wO.claimable}`
+         text: `Claim ${tU.claimable}`
```

#### 98. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L906` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L939) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L906)

```diff
-           (0, ED.c)("homeStrip")
+           (0, Jj.e)("homeStrip")
```

#### 99. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L918` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L951) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L918)

```diff
-         label: null === zO ? "Friends" : `Party (${zO.memberSocialPreviews.length+1})`,
+         label: null === lU ? "Friends" : `Party (${lU.memberSocialPreviews.length+1})`,
```

#### 100. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L959` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L992) · [Before (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L959)

```diff
-           text: `${EO} new`
+           text: `${JU} new`
```

#### 101. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L968` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1001) · [Before (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L968)

```diff
-           aO.i.openPage(TO.s.SETTINGS)
+           wU.d.openPage(nU.q.SETTINGS)
```

#### 102. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L976` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1009) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L976)

```diff
-           (0, ED.c)("homeStripGifting", "gifting")
+           (0, Jj.e)("homeStripGifting", "gifting")
```

#### 103. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L978` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1011) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L978)

```diff
-       } : null, HO && (0, CD.i)(pO) ? {
+       } : null, OU && (0, Hj.h)(fU) ? {
```

#### 104. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L983` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1016) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L983)

```diff
-         run: CD.j
+         run: Hj.i
```

#### 105. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L996` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1029) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L996)

```diff
-           eD(uO("homePage:socialsPopupTitle"), uO("homePage:socialsPopupSubtitle"), TO.wc)
+           oj(KU("homePage:socialsPopupTitle"), KU("homePage:socialsPopupSubtitle"), nU.oc)
```

#### 106. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1004` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1037) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1004)

```diff
-           eD(uO("homePage:appsPopupTitle"), uO("homePage:appsPopupSubtitle"), TO.O)
+           oj(KU("homePage:appsPopupTitle"), KU("homePage:appsPopupSubtitle"), nU.H)
```

#### 107. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1018` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1051) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1018)

```diff
-       return `${OO<600&&DO>=OO?"bar":"rail"} ${DO>500&&OO>=600?"tablet":"phone"} ${OO>DO?"sideways":"upright"} ${DO}`
+       return `${UU<600&&jU>=UU?"bar":"rail"} ${jU>500&&UU>=600?"tablet":"phone"} ${UU>jU?"sideways":"upright"} ${jU}`
```

#### 108. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1022` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1055) · [Before (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1022)

```diff
-       const [OO, DO, MO, TO] = (0, PO.r)(YD).split(" ");
+       const [UU, jU, eU, nU] = (0, WU.o)(Zj).split(" ");
```

#### 109. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1044` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1077) · [Before (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1044)

```diff
-               DO((DO => DO[OO] === MO ? DO : {
+               jU((jU => jU[UU] === eU ? jU : {
```

#### 110. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1063` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1096) · [Before (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1063)

```diff
-       const MO = null !== (OO = null === (DO = screen.orientation) || void 0 === DO ? void 0 : DO.angle) && void 0 !== OO ? OO : "number" === typeof window.orientation ? window.orientation : 0;
+       const eU = null !== (UU = null === (jU = screen.orientation) || void 0 === jU ? void 0 : jU.angle) && void 0 !== UU ? UU : "number" === typeof window.orientation ? window.orientation : 0;
```

#### 111. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1069` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1102) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1069)

```diff
-       return (0, IO.useEffect)((() => (0, PO.u)((() => {
+       return (0, pU.useEffect)((() => (0, WU.q)((() => {
```

#### 112. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1075` → after: `L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1108) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1075)

```diff
-       return OO.left !== OO.right ? OO.right > OO.left ? "right" : "left" : OO.left > 0 && null !== DO ? DO : "left"
+       return UU.left !== UU.right ? UU.right > UU.left ? "right" : "left" : UU.left > 0 && null !== jU ? jU : "left"
```

#### 113. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1077-L1078` → after: `L1110-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1110-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1110-L1111) · [Before (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1077-L1078)

```diff
-     var qD = MO(1844),
-       hD = MO(1570);
+     var Vj = eU(1899),
+       yj = eU(1629);
```

#### 114. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1088` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1121) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1088)

```diff
-         children: [void 0 !== DO.icon && (0, AO.jsx)(qD.b, {
+         children: [void 0 !== jU.icon && (0, cU.jsx)(Vj.c, {
```

#### 115. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1110` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1143) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1110)

```diff
-         } [TO], `H1Action-${MO.id}`, {
+         } [nU], `H1Action-${eU.id}`, {
```

#### 116. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1117` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1150) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1117)

```diff
-             children: null !== (DO = MO.glyph) && void 0 !== DO ? DO : (0, AO.jsx)(qD.b, {
+             children: null !== (jU = eU.glyph) && void 0 !== jU ? jU : (0, cU.jsx)(Vj.c, {
```

#### 117. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1165` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1198) · [Before (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1165)

```diff
-           const DO = "friends" === OO.id ? "friends" === TO : void 0;
+           const jU = "friends" === UU.id ? "friends" === nU : void 0;
```

#### 118. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1187-L1195` → after: `L1220-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1220-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1220-L1228) · [Before (L1187-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1187-L1195)

```diff
-     var BD = MO(1579),
-       mD = MO(4423),
-       FD = MO(2849),
-       tD = MO(5275),
-       oD = MO(4586),
-       vD = MO(4599),
-       VD = MO(4129),
-       bD = MO(2685),
-       GD = MO(1940);
+     var Cj = eU(1637),
+       mj = eU(4554),
+       kj = eU(2968),
+       sj = eU(5440),
+       bj = eU(4717),
+       Mj = eU(4726),
+       xj = eU(4234),
+       vj = eU(2776),
+       Pj = eU(1979);
```

#### 119. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1203` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1236) · [Before (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1203)

```diff
-         children: [(0, AO.jsx)(FD.c, {
+         children: [(0, cU.jsx)(kj.b, {
```

#### 120. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1222` → after: `L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1255) · [Before (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1222)

```diff
-       const HO = (0, oD.l)(),
+       const OU = (0, bj.h)(),
```

#### 121. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1231` → after: `L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1264) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1231)

```diff
-           children: [(0, AO.jsx)(mD.d, {}), (0, AO.jsxs)(GD.R, {
+           children: [(0, cU.jsx)(mj.b, {}), (0, cU.jsxs)(Pj.T, {
```

#### 122. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1234` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1267) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1234)

```diff
-             children: [(0, AO.jsx)(qD.b, {
+             children: [(0, cU.jsx)(Vj.c, {
```

#### 123. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1244` → after: `L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1277) · [Before (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1244)

```diff
-             children: [(0, AO.jsx)(tD.b, {}), uO && null !== HO && (0, AO.jsx)(vD.c, {
+             children: [(0, cU.jsx)(sj.e, {}), KU && null !== OU && (0, cU.jsx)(Mj.e, {
```

#### 124. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1246` → after: `L1279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1279) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1246)

```diff
-               labelKeys: (0, VD.t)(Date.now()).socialBarKeys,
+               labelKeys: (0, xj.n)(Date.now()).socialBarKeys,
```

#### 125. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1273-L1280` → after: `L1306-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1306-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1306-L1313) · [Before (L1273-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1273-L1280)

```diff
-     var DM = MO(1951),
-       MM = MO(5403),
-       TM = MO(5454),
-       SM = MO(5284),
-       HM = MO(5299),
-       IM = MO(5457),
-       uM = MO(5448),
-       kM = MO(5430);
+     var je = eU(1985),
+       ee = eU(5576),
+       ne = eU(5639),
+       Fe = eU(5449),
+       Oe = eU(5468),
+       pe = eU(5642),
+       Ke = eU(5630),
+       Te = eU(5609);
```

#### 126. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1283` → after: `L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1316) · [Before (L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1283)

```diff
-       aO.i.openPage(TO.s.SOCIAL)
+       wU.d.openPage(nU.q.SOCIAL)
```

#### 127. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1300` → after: `L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1333) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1300)

```diff
-       } = (0, qO.l)(), {
+       } = (0, VU.i)(), {
```

#### 128. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1303` → after: `L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1336) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1303)

```diff
-       } = (0, IM.k)(!0), gO = (0, TM.d)(uO, aO);
+       } = (0, pe.i)(!0), AU = (0, ne.b)(KU, wU);
```

#### 129. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1311` → after: `L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1344) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1311)

```diff
-           children: [(0, AO.jsx)(SM.e, {
+           children: [(0, cU.jsx)(Fe.b, {
```

#### 130. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1314` → after: `L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1347) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1314)

```diff
-           }), (0, AO.jsxs)(GD.R, {
+           }), (0, cU.jsxs)(Pj.T, {
```

#### 131. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1317` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1350) · [Before (L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1317)

```diff
-             children: [(0, AO.jsx)(qD.b, {
+             children: [(0, cU.jsx)(Vj.c, {
```

#### 132. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1327` → after: `L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1360) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1327)

```diff
-             children: [(0, AO.jsx)(YO.d, {}), kO.length > 0 && (0, AO.jsxs)(GD.X, {
+             children: [(0, cU.jsx)(ZU.c, {}), TU.length > 0 && (0, cU.jsxs)(Pj.Z, {
```

#### 133. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1335` → after: `L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1368) · [Before (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1335)

```diff
-               children: [(0, AO.jsx)(qD.b, {
+               children: [(0, cU.jsx)(Vj.c, {
```

#### 134. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1337` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1370) · [Before (L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1337)

```diff
-               }), " ", 1 === kO.length ? "1 friend request" : `${kO.length} friend requests`]
+               }), " ", 1 === TU.length ? "1 friend request" : `${TU.length} friend requests`]
```

#### 135. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1345` → after: `L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1378) · [Before (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1345)

```diff
-             }), HO && (0, AO.jsx)(DM.c, {}), !HO && aO.length > 0 && (0, AO.jsxs)("section", {
+             }), OU && (0, cU.jsx)(je.e, {}), !OU && wU.length > 0 && (0, cU.jsxs)("section", {
```

#### 136. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1349` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1382) · [Before (L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1349)

```diff
-                 children: [(0, AO.jsx)(qD.b, {
+                 children: [(0, cU.jsx)(Vj.c, {
```

#### 137. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1352` → after: `L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1385) · [Before (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1352)

```diff
-               }), (0, AO.jsx)(uM.e, {
+               }), (0, cU.jsx)(Ke.c, {
```

#### 138. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1362` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1395) · [Before (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1362)

```diff
-               }), (0, AO.jsx)(kM.b, {
+               }), (0, cU.jsx)(Te.c, {
```

#### 139. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1366` → after: `L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1399) · [Before (L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1366)

```diff
-                 children: gO.map(((OO, DO) => (0, AO.jsx)(HM.i, {
+                 children: AU.map(((UU, jU) => (0, cU.jsx)(Oe.f, {
```

#### 140. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1371` → after: `L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1404) · [Before (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1371)

```diff
-                     qO.b.removeFriendFromState(OO)
+                     VU.d.removeFriendFromState(UU)
```

#### 141. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1374` → after: `L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1407) · [Before (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1374)

```diff
-                   children: (0, AO.jsx)(HM.e, {
+                   children: (0, cU.jsx)(Oe.b, {
```

#### 142. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1379` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1412) · [Before (L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1379)

```diff
-                 }, `${OO.name}_${OO.isError}`)))
+                 }, `${UU.name}_${UU.isError}`)))
```

#### 143. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1384` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1417) · [Before (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1384)

```diff
-             children: [(0, AO.jsxs)(GD.X, {
+             children: [(0, cU.jsxs)(Pj.Z, {
```

#### 144. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1392` → after: `L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1425) · [Before (L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1392)

```diff
-               children: [(0, AO.jsx)(qD.b, {
+               children: [(0, cU.jsx)(Vj.c, {
```

#### 145. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1395` → after: `L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1428) · [Before (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1395)

```diff
-             }), (0, AO.jsx)(MM.e, {
+             }), (0, cU.jsx)(ee.d, {
```

#### 146. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1402-L1404` → after: `L1435-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1435-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1435-L1437) · [Before (L1402-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1402-L1404)

```diff
-     var LM = MO(3020),
-       gM = MO(4175),
-       zM = MO(6616);
+     var ue = eU(3139),
+       Ae = eU(4280),
+       le = eU(6792);
```

#### 147. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1412` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1445) · [Before (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1412)

```diff
-       } = (0, KD.E)();
+       } = (0, Rj.P)();
```

#### 148. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1417` → after: `L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1450) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1417)

```diff
-           children: (0, AO.jsx)(gM.c, {
+           children: (0, cU.jsx)(Ae.b, {
```

#### 149. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1422` → after: `L1455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1455) · [Before (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1422)

```diff
-           children: (0, AO.jsx)(gM.d, {
+           children: (0, cU.jsx)(Ae.e, {
```

#### 150. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1427` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1460) · [Before (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1427)

```diff
-           children: (0, AO.jsx)(zM.i, {
+           children: (0, cU.jsx)(le.e, {
```

#### 151. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1432` → after: `L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1465) · [Before (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1432)

```diff
-         }), "playRequest" !== DO.destination.kind && (0, AO.jsx)(GD.m, {
+         }), "playRequest" !== jU.destination.kind && (0, cU.jsx)(Pj.o, {
```

#### 152. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1434` → after: `L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1467) · [Before (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1434)

```diff
-           analyticsClick: (0, LM.f)(DO, !0, "social_menu"),
+           analyticsClick: (0, ue.j)(jU, !0, "social_menu"),
```

#### 153. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1436` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1469) · [Before (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1436)

```diff
-             (0, LM.d)(DO)
+             (0, ue.i)(jU)
```

#### 154. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1446` → after: `L1479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1479) · [Before (L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1446)

```diff
-       } = (0, qO.l)();
+       } = (0, VU.i)();
```

#### 155. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1459` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1492) · [Before (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1459)

```diff
-       } = (0, KD.E)(), {
+       } = (0, Rj.P)(), {
```

#### 156. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1463` → after: `L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1496) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1463)

```diff
-       } = (0, qO.l)(), {
+       } = (0, VU.i)(), {
```

#### 157. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1466` → after: `L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1499) · [Before (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1466)

```diff
-       } = (0, IM.k)(!0);
+       } = (0, pe.i)(!0);
```

#### 158. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1483` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1516) · [Before (L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1483)

```diff
-       const uO = (0, qO.f)(MO).length;
+       const KU = (0, VU.e)(eU).length;
```

#### 159. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1491-L1503` → after: `L1524-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1524-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1524-L1536) · [Before (L1491-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1491-L1503)

```diff
-     var XM = MO(107),
-       pM = MO(1318),
-       wM = MO(111),
-       CM = MO(3073),
-       ZM = MO(7158),
-       KM = MO(2034),
-       UM = MO(27),
-       sM = MO(3064),
-       AM = MO(7233),
-       RM = MO(13100),
-       jM = MO(6965),
-       eM = MO(2146),
-       yM = MO(1116);
+     var ze = eU(127),
+       fe = eU(1390),
+       te = eU(136),
+       He = eU(3185),
+       De = eU(7319),
+       Re = eU(2076),
+       Le = eU(32),
+       Se = eU(3182),
+       ce = eU(7406),
+       Ne = eU(13394),
+       Xe = eU(7138),
+       oe = eU(2228),
+       Ee = eU(1180);
```

#### 160. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1507-L1508` → after: `L1540-L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1540-L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1540-L1541) · [Before (L1507-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1507-L1508)

```diff
-       const TO = wM.c[DO];
-       return OO(null !== (MO = TO.variationTitle) && void 0 !== MO ? MO : TO.title)
+       const nU = te.b[jU];
+       return UU(null !== (eU = nU.variationTitle) && void 0 !== eU ? eU : nU.title)
```

#### 161. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1519` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1552) · [Before (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1519)

```diff
-       } = (0, KD.E)(), uO = (0, ID.useNavigatePreserveSearch)(), {
+       } = (0, Rj.P)(), KU = (0, pj.useNavigatePreserveSearch)(), {
```

#### 162. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1522` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1555) · [Before (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1522)

```diff
-       } = MO, QO = null !== (DO = (0, RM.p)(kO)) && void 0 !== DO ? DO : [], [LO, gO] = (0, IO.useState)((() => (0, RM.x)(kO))), zO = (0, sM.m)({
+       } = eU, qU = null !== (jU = (0, Ne.o)(TU)) && void 0 !== jU ? jU : [], [uU, AU] = (0, pU.useState)((() => (0, Ne.t)(TU))), lU = (0, Se.n)({
```

#### 163. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1542` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1575) · [Before (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1542)

```diff
-       }), []), (0, BD.r)("overlay", EO, TO), (0, IO.useEffect)((() => (0, eM.r)(TO)), [TO]), (0, AO.jsx)("div", {
+       }), []), (0, Cj.r)("overlay", JU, nU), (0, pU.useEffect)((() => (0, oe.p)(nU)), [nU]), (0, cU.jsx)("div", {
```

#### 164. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1555` → after: `L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1588) · [Before (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1555)

```diff
-           }), (0, AO.jsx)(GD.m, {
+           }), (0, cU.jsx)(Pj.o, {
```

#### 165. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1559` → after: `L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1592) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1559)

```diff
-             analyticsClick: (0, jM.e)("tile_flip", LO),
+             analyticsClick: (0, Xe.g)("tile_flip", uU),
```

#### 166. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1561` → after: `L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1594) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1561)

```diff
-               PO && !(0, sM.j)(LO, null, "game_page", !1) && ((0, AM.d)(), uO((0, XM.b)(LO)))
+               WU && !(0, Se.k)(uU, null, "game_page", !1) && ((0, ce.e)(), KU((0, ze.e)(uU)))
```

#### 167. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1565` → after: `L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1598) · [Before (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1565)

```diff
-               children: [!zO.asksLeader && !zO.requested && (0, AO.jsx)(qD.b, {
+               children: [!lU.asksLeader && !lU.requested && (0, cU.jsx)(Vj.c, {
```

#### 168. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1567` → after: `L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1600) · [Before (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1567)

```diff
-               }), (0, sM.d)(SO, zO, "general:play")]
+               }), (0, Se.c)(FU, lU, "general:play")]
```

#### 169. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1587` → after: `L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1620) · [Before (L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1587)

```diff
-               }), (0, AO.jsx)(qD.b, {
+               }), (0, cU.jsx)(Vj.c, {
```

#### 170. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1591` → after: `L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1624) · [Before (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1591)

```diff
-               to: (0, KM.A)(LO),
+               to: (0, Re.y)(uU),
```

#### 171. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1595` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1628) · [Before (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1595)

```diff
-               children: [(0, AO.jsx)(qD.b, {
+               children: [(0, cU.jsx)(Vj.c, {
```

#### 172. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1608-L1609` → after: `L1641-L1642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1641-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1641-L1642) · [Before (L1608-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1608-L1609)

```diff
-       const SO = (0, XM.f)(decodeURIComponent(TO));
-       return void 0 === wM.c[SO] || pM.c.includes(SO) || "classic_worlds" === SO || "releaseCountdown" === (null === (MO = (0, CM.k)(SO)) || void 0 === MO ? void 0 : MO.type) || (0, ZM.f)(SO) ? null : SO
+       const FU = (0, ze.k)(decodeURIComponent(nU));
+       return void 0 === te.b[FU] || fe.c.includes(FU) || "classic_worlds" === FU || "releaseCountdown" === (null === (eU = (0, He.k)(FU)) || void 0 === eU ? void 0 : eU.type) || (0, De.g)(FU) ? null : FU
```

#### 173. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1634` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1667) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1634)

```diff
-         } = (0, uO.s)(),
+         } = (0, KU.u)(),
```

#### 174. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1716` → after: `L1749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1749) · [Before (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1716)

```diff
-               MO.style.setProperty("--h1-under-games", `${Math.max(0,window.innerHeight-DO.getBoundingClientRect().bottom)}px`)
+               eU.style.setProperty("--h1-under-games", `${Math.max(0,window.innerHeight-jU.getBoundingClientRect().bottom)}px`)
```

#### 175. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1766` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1799) · [Before (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1766)

```diff
-         dO = (null !== (DO = null === gO || void 0 === gO ? void 0 : gO.mapActions(NO, lO)) && void 0 !== DO ? DO : NO).map((OO => {
+         hU = (null !== (jU = null === AU || void 0 === AU ? void 0 : AU.mapActions(IU, GU)) && void 0 !== jU ? jU : IU).map((UU => {
```

#### 176. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1775` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1808) · [Before (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1775)

```diff
-           return void 0 === DO || "more" === OO.id ? OO : {
+           return void 0 === jU || "more" === UU.id ? UU : {
```

#### 177. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1782` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f044745b0f82ecb4ade72024e4491829ab256ada...build/bloxd.io/a7xjci.ad8fa6df#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/a7xjci.ad8fa6df/bundles/bloxd.io/chunks/js/homeDesign.js#L1815) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f044745b0f82ecb4ade72024e4491829ab256ada/bundles/bloxd.io/chunks/js/homeDesign.js#L1782)

```diff
-         qO = null !== (MO = null === gO || void 0 === gO ? void 0 : gO.inSheet) && void 0 !== MO ? MO : [],
+         VU = null !== (eU = null === AU || void 0 === AU ? void 0 : AU.inSheet) && void 0 !== eU ? eU : [],
```
