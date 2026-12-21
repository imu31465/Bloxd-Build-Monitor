# Changed — Bundle Modifications Report (Part 003 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `3 / 77` (**291** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 11. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L167-L180` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L131-L134) · [Before (L167-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L167-L180)

```diff
-       let {
-         left: Pe,
-         right: Ne,
-         height: Me,
-         rowTop: Ye,
-         besideBottom: te,
-         obstacles: le
-       } = ee;
-       const se = le.filter((ee => ee.left < Ne + qe && ee.right > Pe - qe));
-       let Qe = te;
-       for (let qe = 0; qe <= se.length; qe++) {
-         const ee = se.filter((ee => ee.top < Qe + ye && ee.bottom > Qe - Me - ye));
-         if (0 === ee.length) break;
-         Qe = Math.min(...ee.map((ee => ee.top))) - ye
+       try {
+         return decodeURIComponent(EE.slice(1))
+       } catch {
+         return EE.slice(1)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L186-L193` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L139) · [Before (L186-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L186-L193)

```diff
-       let {
-         start: Pe,
-         end: Ne,
-         width: Me,
-         zoneRight: ye
-       } = ee;
-       const Ye = Math.max(0, Math.floor(Ne - Pe - Me));
-       return null === ye ? 0 : Math.min(Ye, Math.max(0, Math.ceil(ye + qe - Pe)))
+       return EE.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L196-L202` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L143-L144) · [Before (L196-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L196-L202)

```diff
-     function xe(ee) {
-       var Pe;
-       const Ne = ee.querySelector(".JoystickZone"),
-         Me = null === Ne || void 0 === Ne ? void 0 : Ne.getBoundingClientRect();
-       if (!Ne || !Me || 0 === Me.width) return null;
-       const qe = null === (Pe = Ne.parentElement) || void 0 === Pe ? void 0 : Pe.getBoundingClientRect();
-       return qe && qe.width > 0 ? Math.min(Me.right, qe.left + qe.width * Re) : Me.right
+     function UE(EE, mE) {
+       return 2 === EE.length ? mE.replace(/^ (.*) $/, "$1") : mE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L207-L218` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L148) · [Before (L207-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L207-L218)

```diff
-       return Array.from(ee.children).filter((ee => !ee.classList.contains("HotBarRow")))
-     }
- 
-     function me(ee, Pe, Ne, Me) {
-       let qe = ee;
-       for (let ye = 0; ye < Pe.length; ye++) {
-         const ee = Ne(qe),
-           ye = Pe.filter((Pe => Pe.left < ee.right && Pe.right > ee.left && Pe.top < ee.bottom && Pe.bottom > ee.top));
-         if (0 === ye.length) break;
-         qe = Me(Math.min(...ye.map((ee => ee.top))))
-       }
-       return qe
+       return "" === EE.trim()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L222-L249` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L152-L154) · [Before (L222-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L222-L249)

```diff
-       return function(ee) {
-         const Pe = [],
-           Ne = (ee, Me) => {
-             const qe = ee.getBoundingClientRect();
-             if (qe.width > 0 && qe.height > 0) Pe.push(ee);
-             else if (Me < 2)
-               for (const Pe of Array.from(ee.children)) Ne(Pe, Me + 1)
-           };
-         for (const Me of ee) Ne(Me, 0);
-         return Pe
-       }(Le(ee).flatMap((ee => ee.classList.contains("AuraBarWrapper") ? [] : ee.classList.contains("BottomScreenStatBarList") ? Array.from(ee.children) : [ee]))).filter((ee => !ee.matches(ue)))
-     }
-     const ue = "[data-over-keys]",
-       He = 8;
- 
-     function Xe(ee, Pe, Ne) {
- ... (12 more removed lines; see GitHub link above)
+       const mE = [];
+       for (const XE of EE.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) mE.length > 0 && mE[mE.length - 1].endsWith("\\") ? mE[mE.length - 1] += `|${XE}` : mE.push(XE);
+       return mE.map((EE => EE.trim().replaceAll("\\|", "|")))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L253-L256` → after: `L160-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L160-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L160-L165) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L253-L256)

```diff
-       const Pe = ee.querySelector(".BottomMiddleElements"),
-         Ne = Pe ? Array.from(Pe.querySelectorAll(ue)) : [];
-       if (0 === Ne.length || ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const qe = Array.from(ee.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Me.h).filter((ee => null !== ee));
+       const mE = [],
+         XE = [{
+           indent: -1,
+           items: mE
+         }];
+       let uE = null;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L258-L380` → after: `L167-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L167-L170) · [Before (L258-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L258-L380)

```diff
-         const ee = Me.getBoundingClientRect(),
-           Pe = parseFloat(Me.style.getPropertyValue("--over-keys-lift")) || 0,
-           Ne = ee.width > 0 ? Xe({
-             left: ee.left,
-             top: ee.top + Pe,
-             right: ee.right,
-             bottom: ee.bottom + Pe
-           }, qe, 0) : 0;
-         Ne !== Pe && (0 === Ne ? Me.style.removeProperty("--over-keys-lift") : Me.style.setProperty("--over-keys-lift", `${Ne}px`))
-       }
-     }
- 
-     function Ve(ee, Pe) {
-       var Ne;
-       const Me = null === (Ne = ee.querySelector(":scope > .AuraBarWrapper")) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect();
-       return (Me && Me.height > 0 ? Me.top : Pe) - ye
- ... (107 more removed lines; see GitHub link above)
+         const EE = OE.match(CE);
+         if (!EE) {
+           uE && (uE.text += ` ${OE.trim()}`);
+           continue
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L382-L480` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L172-L173) · [Before (L382-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L382-L480)

```diff
-       }
-       return le.set(he, Ve), (null !== (xe = se.get(he)) && void 0 !== xe ? xe : 0) !== Fe && (0 === Fe ? he.style.removeProperty("--touch-keys-above-moved-drop") : he.style.setProperty("--touch-keys-above-moved-drop", `${Fe}px`), se.set(he, Fe)), (0, Me.M)(he, de, Ve, {
-         shift: "--touch-keys-above-shift",
-         riseClass: "KeysAboveUp",
-         rise: "--touch-keys-above-rise"
-       })
-     }
-   },
-   12939: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Se
-     });
-     var Me = Ne(12905),
-       qe = Ne(12929),
-       ye = Ne(1449),
-       Ye = Ne(12921),
- ... (83 more removed lines; see GitHub link above)
+         const mE = EE[1].replace(/\t/g, "  ").length;
+         for (; mE <= XE[XE.length - 1].indent;) XE.pop();
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L482-L648` → after: `L175-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L175-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L175-L180) · [Before (L482-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L482-L648)

```diff
-           left: ee.endRight - ee.width,
-           right: ee.endRight,
-           height: ee.height,
-           besideBottom: me
-         },
-         de = me === Le ? ye(he) : null !== (qe = ye(he)) && void 0 !== qe ? qe : Math.ceil(ee.rowTop - me);
-       return {
-         overSlots: !1,
-         shift: 0,
-         rise: ue(ee, He(ee, he, de, ye))
-       }
-     }
- 
-     function ue(ee, Pe) {
-       return null === Pe ? null : Math.min(Pe, Math.max(0, Math.floor(ee.rowTop - ee.height)))
-     }
- ... (151 more removed lines; see GitHub link above)
+           text: EE[3].trim(),
+           children: []
+         }, XE[XE.length - 1].items.push(uE), XE.push({
+           indent: mE,
+           items: uE.children
+         })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L650-L663` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L182) · [Before (L650-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L650-L663)

```diff
-     }
-     const me = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", "),
-       he = ".LeftCentre",
-       ue = `${he} .CustomIcon`,
-       He = ".ChatIconWrapper:not(.HudPreviewGhost), .QuickChatIconWrapper:not(.HudPreviewGhost)",
-       Xe = ".InGameHeaderAndChat",
-       de = `${Xe} > .Chat`;
- 
-     function Ve(ee) {
-       const {
-         classList: Pe,
-         style: Ne
-       } = ee, Me = Pe.contains("Resting") || Pe.contains("AutorunHome");
-       return [Pe.contains("Resting"), Me, Ne.display, Ne.width, Me ? Ne.transform : "" !== Ne.transform].join("|")
+       return mE
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L667-L728` → after: `L186-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L186-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L186-L193) · [Before (L667-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L667-L728)

```diff
-       var Pe;
-       const Ne = ee.documentElement.classList,
-         le = ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         xe = null === le || void 0 === le ? void 0 : le.closest(".BottomMiddleElements"),
-         Re = null !== xe && void 0 !== xe ? xe : ee.querySelector(".BottomMiddleElements"),
-         he = ee.defaultView,
-         Xe = (0, ye.j)(ee.documentElement, "shop"),
-         de = (0, qe.y)(Ne) && !Xe;
-       if (!le || !xe || !he || !Ne.contains("TouchHotbar") || Xe || !de && (!Ne.contains("TouchHotbarKeysAbove") || !0 !== (null === (Pe = he.matchMedia) || void 0 === Pe ? void 0 : Pe.call(he, Ye.d).matches)) || "hidden" === getComputedStyle(le).visibility) return void(Re && Le( … [truncated]
-         x: 0,
-         y: 0
-       }));
-       if (le.closest(".InventoryOpen") || ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const Ve = function(ee, Pe) {
-         const Ne = ee.querySelector(".JoystickZone .Joystick"),
-           qe = null === Ne || void 0 === Ne ? void 0 : Ne.closest(".JoystickZone");
- ... (46 more removed lines; see GitHub link above)
+       const mE = EE.replace(/\r\n/g, "\n").split("\n"),
+         XE = [];
+       let uE = 0;
+       for (; uE < mE.length;) {
+         const EE = mE[uE];
+         if (DE(EE)) {
+           uE++;
+           continue
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L730-L776` → after: `L195-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L195-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L195-L204) · [Before (L730-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L730-L776)

```diff
-       }(ee, he);
-       if ("hold" === Ve) return;
-       Le(xe, {
-         x: 0,
-         y: 0
-       });
-       const Fe = (0, ye.d)(le);
-       if (0 === Fe.width) return;
-       const Se = {
-           left: Math.min(Fe.left, Fe.right - se),
-           top: Math.min(Fe.top, Fe.bottom - se),
-           right: Fe.right,
-           bottom: Fe.bottom
-         },
-         Ze = ee.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
-         je = Ze && "hidden" !== getComputedStyle(Ze).visibility ? (0, ye.d)(Ze) : null,
- ... (31 more removed lines; see GitHub link above)
+         const OE = EE.match(/^\s*```\s*(\w*)\s*$/);
+         if (OE) {
+           const EE = [];
+           for (uE++; uE < mE.length && !/^\s*```\s*$/.test(mE[uE]);) EE.push(mE[uE]), uE++;
+           uE++, XE.push({
+             kind: "code",
+             lang: OE[1] || "text",
+             code: EE.join("\n").replace(/\s+$/, "")
+           });
+           continue
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L778-L823` → after: `L206-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L206-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L206-L215) · [Before (L778-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L778-L823)

```diff
-       }(Se, Ve, ke, Ke.concat(We)));
-       var De;
-       Le(xe, function(ee, Pe, Ne, qe, ye) {
-         var Ye, te, le;
-         const se = Pe.map((ee => {
-             let {
-               box: Pe,
-               gap: Ne
-             } = ee;
-             return (0, Me.C)(Pe, Ne)
-           })),
-           Qe = Pe => ({
-             left: ee.left + Pe.x,
-             top: ee.top + Pe.y,
-             right: ee.right + Pe.x,
-             bottom: ee.bottom + Pe.y
- ... (30 more removed lines; see GitHub link above)
+         const lE = EE.match(/^(#{1,6})\s+(.+?)\s*#*$/);
+         if (lE) {
+           const EE = lE[2].trim();
+           XE.push({
+             kind: "heading",
+             level: lE[1].length,
+             text: EE,
+             anchor: pE(EE)
+           }), uE++;
+           continue
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L825-L911` → after: `L217-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L217-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L217-L221) · [Before (L825-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L825-L911)

```diff
-       }(Se, (Ve ? [(De = Ve, {
-         box: De,
-         gap: qe.d
-       })] : []).concat((0, Me.w)(ee.querySelectorAll(ue)).map(Qe)), ke, Ke, We.concat((0, Me.w)(ee.querySelectorAll(He)))))
-     }
-   },
-   12952: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => se,
-       f: () => Qe
-     });
-     var Me = Ne(64),
-       qe = Ne(1159),
-       ye = Ne(1449),
-       Ye = Ne(1966),
-       te = Ne(4402);
- ... (71 more removed lines; see GitHub link above)
+         if (/^\s*(-{3,}|\*{3,})\s*$/.test(EE)) {
+           XE.push({
+             kind: "rule"
+           }), uE++;
+           continue
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L913-L941` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L223-L224) · [Before (L913-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L913-L941)

```diff
-       }));
-       ee.append(...Ne.map((ee => {
-         let {
-           probe: Pe
-         } = ee;
-         return Pe
-       })));
-       try {
-         const Me = Ne.map((ee => {
-           let {
-             slot: Pe,
-             probe: Ne
-           } = ee;
-           return {
-             slot: Pe,
-             face: Qe(Ne)
- ... (13 more removed lines; see GitHub link above)
+         if (EE.trim().startsWith("|") && uE + 1 < mE.length && /^\s*\|[\s:|-]+\|\s*$/.test(mE[uE + 1])) {
+           const OE = qE(EE),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L943-L985` → after: `L226-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L226-L232) · [Before (L943-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L943-L985)

```diff
-           for (const {
-               face: te,
-               slot: se
-             }
-             of ee) null !== te && (Ne.some((ee => (0, ye.m)(te, ee, le.d))) ? qe.push(se) : (Me.push(se), Ne.push(te)));
-           const Ye = [...Me, ...qe];
-           return ee.map((ee => {
-             let {
-               slot: Pe,
-               face: Ne
-             } = ee;
-             return null === Ne ? Pe : Ye.shift()
-           }))
-         }(Me, [...qe, ...Ye].filter((ee => null !== ee)))
-       } finally {
-         for (const {
- ... (27 more removed lines; see GitHub link above)
+           for (uE += 2; uE < mE.length && mE[uE].trim().startsWith("|");) pE.push(qE(mE[uE])), uE++;
+           XE.push({
+             kind: "table",
+             header: OE,
+             rows: pE
+           });
+           continue
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L987-L1067` → after: `L234-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L234-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L234-L241) · [Before (L987-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L987-L1067)

```diff
-       }), [ee, Pe]), Ne.length === (0, te.i)(ee).length ? Ne : (0, te.i)(ee)
-     }
-   },
-   12905: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       A: () => Le,
-       C: () => te,
-       E: () => Qe,
-       F: () => me,
-       I: () => xe,
-       K: () => ue,
-       N: () => ye,
-       b: () => qe,
-       f: () => se,
-       h: () => Me,
-       l: () => He,
- ... (65 more removed lines; see GitHub link above)
+         if (EE.startsWith(">")) {
+           const EE = [];
+           for (; uE < mE.length && mE[uE].startsWith(">");) EE.push(mE[uE].replace(/^>\s?/, "")), uE++;
+           XE.push({
+             kind: "quote",
+             blocks: LE(EE.join("\n"))
+           });
+           continue
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1069-L1077` → after: `L243-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L243-L250) · [Before (L1069-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1069-L1077)

```diff
-         of Pe) {
-         const Pe = (Ye.right - Ye.left) * (Ye.bottom - Ye.top);
-         se(Ye, ee) && Pe < ye && (ye = Pe, Me = qe)
-       }
-       if (null !== Me) return Me;
-       let te = 1 / 0;
-       for (const {
-           id: le,
-           box: Qe
+         const UE = EE.match(IE);
+         if (UE) {
+           XE.push({
+             kind: "image",
+             alt: UE[1],
+             src: UE[2]
+           }), uE++;
+           continue
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1079-L1083` → after: `L252-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L252-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L252-L268) · [Before (L1079-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1079-L1083)

```diff
-         of Pe) {
-         if (!se(Ye(Qe, Ne), ee)) continue;
-         const Pe = qe(Qe),
-           ye = Math.hypot(ee.x - Pe.x, ee.y - Pe.y);
-         ye < te && (te = ye, Me = le)
+         if (CE.test(EE)) {
+           const OE = [],
+             pE = /^\s*\d+\./.test(EE);
+           for (; uE < mE.length && !DE(mE[uE]) && (CE.test(mE[uE]) || /^\s+\S/.test(mE[uE]));) OE.push(mE[uE]), uE++;
+           XE.push({
+             kind: "list",
+             ordered: pE,
+             items: cE(OE)
+           });
+           continue
+         }
+         const ME = [];
+         for (; uE < mE.length && !DE(mE[uE]) && !/^\s*```/.test(mE[uE]) && !/^#{1,6}\s/.test(mE[uE]) && !mE[uE].startsWith(">") && !CE.test(mE[uE]) && !IE.test(mE[uE]) && (!mE[uE].trim().startsWith("|") || 0 !== ME.length);) ME.push(mE[uE].trim()), uE++;
+         0 === ME.length && (ME.push(mE[uE].trim()), uE++), XE.push({
+           kind: "paragraph",
+           text: ME.join(" ")
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1265-L1280` → after: `L274-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L274-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L274-L279) · [Before (L1265-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1265-L1280)

```diff
-       return ee ? ["X"] : ["P", "X"]
-     }
-     const Ye = Object.freeze({
-       faces: null,
-       names: Object.freeze({}),
-       shop: !0,
-       bag: !0,
-       sprint: !0,
-       items: null
-     });
- 
-     function te(ee) {
-       const Pe = ee.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!Pe) return Ye;
-       const Ne = {},
-         qe = {};
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+       const XE = LE(EE);
+       let uE = "";
+       const OE = [],
+         pE = [],
+         lE = new Map;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1282-L1534` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L281) · [Before (L1282-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1282-L1534)

```diff
-         const ee = Pe.querySelector(`.TouchSlot${Ye} > .TouchKey`);
-         if (ee) {
-           var ye, te;
-           Ne[Ye] = ee.cloneNode(!0);
-           const Pe = (null !== (ye = null === (te = ee.querySelector(".TouchKeyLabel")) || void 0 === te ? void 0 : te.textContent) && void 0 !== ye ? ye : "").split(/\s+/).filter((ee => !/[\d\xd7]/.test(ee))).join(" ");
-           Pe && (qe[Ye] = Pe)
-         }
-       }
-       const le = Pe => {
-           const Ne = ee.querySelector(`.InGameUi ${Pe}`);
-           return null !== Ne && !Ne.classList.contains("Hidden")
-         },
-         se = [...ee.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((ee => ee.cloneNode(!0)));
-       return {
-         faces: Object.keys(Ne).length > 0 ? Ne : null,
-         names: qe,
- ... (237 more removed lines; see GitHub link above)
+         if ("heading" === qE.kind) {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1536-L1552` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L283-L284) · [Before (L1536-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1536-L1552)

```diff
-           return null !== (Me = Pe[Ne]) && void 0 !== Me ? Me : ee(Ne)
-         }))), [ee, Pe])
-       }
-   },
-   12772: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => ye,
-       g: () => Me,
-       i: () => qe
-     });
-     const Me = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const qe = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(ee) {
- ... (1 more removed lines; see GitHub link above)
+           const EE = (null !== (UE = lE.get(qE.anchor)) && void 0 !== UE ? UE : 0) + 1;
+           lE.set(qE.anchor, EE), EE > 1 && (qE.anchor = `${qE.anchor}-${EE}`)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1554-L1555` → after: `L286-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L286-L288) · [Before (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1554-L1555)

```diff
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
+         if ("heading" === qE.kind && 1 === qE.level && !uE) {
+           uE = qE.text;
+           continue
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1557-L1563` → after: `L290-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L290-L295) · [Before (L1557-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1557-L1563)

```diff
-       },
-       ye = (ee, Pe, Ne) => {
-         if (!ee.startsWith("/")) return [];
-         const Me = [];
-         for (let qe = Pe.length - 1; qe >= 0 && Me.length < Ne; qe--) {
-           const Ne = Pe[qe].trim();
-           Ne.startsWith(ee) && Ne !== ee && !Me.includes(Ne) && Me.push(Ne)
+         if ("heading" === qE.kind && qE.level <= mE) {
+           pE.push({
+             heading: qE,
+             blocks: []
+           });
+           continue
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1565` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L297-L298) · [Before (L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1565)

```diff
-         return Me
+         const EE = pE.at(-1);
+         EE ? EE.blocks.push(qE) : OE.push(qE)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1567-L1638` → after: `L300-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L300-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L300-L312) · [Before (L1567-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1567-L1638)

```diff
-   },
-   12887: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => te,
-       e: () => le
-     });
-     var Me = Ne(23),
-       qe = Ne(1818),
-       ye = Ne(99);
-     const Ye = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
- ... (56 more removed lines; see GitHub link above)
+       const DE = EE => {
+         for (;
+           "rule" === (null === (mE = EE.at(-1)) || void 0 === mE ? void 0 : mE.kind);) {
+           var mE;
+           EE.pop()
+         }
+       };
+       DE(OE);
+       for (const qE of pE) DE(qE.blocks);
+       return {
+         title: uE,
+         intro: OE,
+         sections: pE
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1659-L1677` → after: `L316-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L316-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L316-L323) · [Before (L1659-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1659-L1677)

```diff
-     function ye() {
-       return Me
-     }
-   },
-   7697: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Me
-     });
-     const Me = {
-       minTarget: 44,
-       minFrequent: 60,
-       minGap: 8,
-       minText: 11,
-       reachPx: 360
-     }
-   },
- ... (3 more removed lines; see GitHub link above)
+     function eE(EE) {
+       return [{
+         heading: null,
+         blocks: EE.intro
+       }, ...EE.sections.map((EE => ({
+         heading: EE.heading,
+         blocks: EE.blocks
+       })))]
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1681` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L327) · [Before (L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1681)

```diff
-       return "object" === typeof ee ? ee.option : ee
+       return EE.flatMap((EE => "code" === EE.kind ? [EE] : "quote" === EE.kind ? AE(EE.blocks) : []))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1684-L1689` → after: `L330-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L330-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/113.js#L330-L348) · [Before (L1684-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/113.js#L1684-L1689)

```diff
-     function ye(ee, Pe) {
-       var Ne;
-       if ("dropdown" === (null === (Ne = ee.userInput) || void 0 === Ne ? void 0 : Ne.type) && "object" === typeof ee.userInput.dropdownOptions[0]) {
-         for (const Ne of ee.userInput.dropdownOptions)
-           if (qe(Ne) === Pe) return "object" === typeof Ne ? Ne.cost : ee.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", ee, "input:", Pe)
+     function PE(EE) {
+       switch (EE.kind) {
+         case "heading":
+         case "paragraph":
+           return EE.text;
+         case "code":
+           return EE.code;
+         case "table":
+           return [EE.header, ...EE.rows].map((EE => EE.join(" "))).join(" ");
+         case "list": {
+           const mE = EE => EE.map((EE => `${EE.text} ${mE(EE.children)}`)).join(" ");
+           return mE(EE.items)
+         }
+         case "quote":
+           return EE.blocks.map(PE).join(" ");
+         case "image":
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/114.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/114.js#L2)

```diff
- export const ids = [114, 134];
+ export const ids = [114];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L8011` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L9) · [Before (L4-L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L8011)

```diff
-     7746: (ee, Pe, Ne) => {
-         Ne.r(Pe), Ne.d(Pe, {
-           default: () => yt
-         });
-         var Me = Ne(64),
-           qe = Ne(1373),
-           ye = Ne.n(qe),
-           Ye = Ne(2031),
-           te = Ne(2034),
-           le = Ne(23),
-           se = Ne(80),
-           Qe = Ne(7755),
-           xe = Ne(7767),
-           Re = Ne(7773),
-           Le = Ne(5398),
-           me = Ne(1411);
- ... (7992 more removed lines; see GitHub link above)
+   7778: EE => {
+     EE.exports = '# Block Names (1592 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const EE in modules) Object.freeze(modules[EE]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L518` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L5) · [Before (L4-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L518)

```diff
-   42115: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => qe,
-       c: () => Me
-     });
-     const Me = 3,
-       qe = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   42122: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => ye,
- ... (499 more removed lines; see GitHub link above)
+   7780: EE => {
+     EE.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L104` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L19) · [Before (L4-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L104)

```diff
-   7726: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => te,
-       c: () => le,
-       e: () => Re,
-       i: () => Ye,
-       k: () => Le,
-       m: () => me
-     });
-     var Me = Ne(1818),
-       qe = Ne(7734);
-     const ye = "skyblock_hub";
- 
-     function Ye() {
-       var ee;
-       const Pe = (0, Me.e)();
- ... (85 more removed lines; see GitHub link above)
+     9618: (EE, mE, XE) => {
+       XE.d(mE, {
+         d: () => JE
+       });
+       var uE = XE(86),
+         OE = XE(1991),
+         pE = XE(2032),
+         lE = XE(2978),
+         UE = XE(1441),
+         DE = XE(2001),
+         qE = XE(1865),
+         CE = XE(1897),
+         IE = XE(1392),
+         cE = XE.n(IE),
+         LE = XE(9613),
+         ME = XE(1412);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L106-L108` → after: `L21-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L21-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L21-L67) · [Before (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L106-L108)

```diff
-     function xe(ee) {
-       return Qe(ee, null, "a leaderboard's rows")
-     }
+       function eE(EE) {
+         let {
+           info: mE,
+           className: XE
+         } = EE;
+         const {
+           statusText: uE,
+           rowText: OE
+         } = (0, LE.e)();
+         return (0, ME.jsxs)("div", {
+           className: cE()("GameApprovalInfoDetails", XE),
+           children: [(0, ME.jsxs)("div", {
+             className: cE()("GameApprovalInfoSummary", mE.overallPassed ? "Passed" : "Failed"),
+             children: [(0, ME.jsx)(CE.d, {
+               name: mE.overallPassed ? "circle-check" : "circle-xmark"
+             }), (0, ME.jsx)("span", {
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L110-L114` → after: `L69-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L69-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L69-L77) · [Before (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L110-L114)

```diff
-     function Re(ee, Pe) {
-       var Ne, Me;
-       return null !== Pe && void 0 !== Pe ? Pe : {
-         status: null !== (Ne = ee.status) && void 0 !== Ne ? Ne : "loading",
-         entries: null !== (Me = ee.entries) && void 0 !== Me ? Me : []
+       function JE(EE) {
+         PE.NotificationProvider.showCustomPopup({
+           body: () => (0, ME.jsx)(TE, {
+             ...EE
+           }),
+           middleScreenPopupClassName: "ApprovalInfoPopup",
+           onClose: () => {},
+           unlockPointerKey: "approvalInfoPopup"
+         })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L116-L135` → after: `L79-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L79-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L79-L171) · [Before (L116-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L116-L135)

```diff
-     }
- 
-     function Le(ee, Pe) {
-       return "number" === typeof ee && Number.isFinite(ee) && ee > 0 ? ee : Pe
-     }
- 
-     function me(ee, Pe) {
-       const Ne = Le(ee.size, 1);
-       let Me = Le(ee.width, Le(2.5 * Ne, 2.5)),
-         qe = Le(ee.height, Le(3.75 * Ne, 3.75));
-       Number.isFinite(ye * qe / Me) && Number.isFinite(Ye * Me / qe) || (Me = 2.5, qe = 3.75);
-       const te = qe / Me,
-         le = Math.max(1, Math.min(ye, Pe / te));
-       return {
-         width: Me,
-         height: qe,
- ... (4 more removed lines; see GitHub link above)
+ 
+       function TE(EE) {
+         let {
+           schematicId: mE,
+           canOverride: XE,
+           onApprovalChanged: IE
+         } = EE;
+         const {
+           t: cE
+         } = (0, AE.F)(), {
+           userContext: LE
+         } = (0, UE.d)(), PE = (0, lE.c)(), [JE, TE] = (0, uE.useState)(null), [yE, bE] = (0, uE.useState)(null), [HE, hE] = (0, uE.useState)(!1), jE = (0, uE.useCallback)((() => {
+           bE(null), pE.b.getGameApprovalInfo(LE, mE).then((EE => {
+             PE.current && TE(EE)
+           })).catch((EE => {
+             console.error("Failed to get game approval info", EE), PE.current && bE(cE("studio:approvalLoadFailed"))
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L137` → after: `L173-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L173-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L173-L186) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L137)

```diff
-     }
+     },
+     7961: (EE, mE, XE) => {
+       XE.d(mE, {
+         c: () => cE
+       });
+       var uE = XE(1392),
+         OE = XE.n(uE),
+         pE = XE(1897),
+         lE = XE(2001),
+         UE = XE(5207),
+         DE = XE(848),
+         qE = XE(5154),
+         CE = XE(6553),
+         IE = XE(1412);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L139-L291` → after: `L188-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L188-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L188-L214) · [Before (L139-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L139-L291)

```diff
-     function he(ee, Pe, Ne, Ye, Qe, xe) {
-       ee.setTransform(1, 0, 0, 1, 0, 0), ee.fillStyle = qe.x.defaultNameTagBackground, ee.fillRect(0, 0, Pe, Ne), ee.scale(Pe / Ye.layoutWidth, Ne / Ye.layoutHeight), ee.translate((Ye.layoutWidth - ye) / 2, 0),
-         function(ee, Pe, Ne, ye) {
-           var Ye, Qe, xe, Re;
-           const {
-             top: Le,
-             around: me,
-             showPlayerText: he,
-             localPlayerDbId: Xe
-           } = Ne, {
-             whiteUiText: de,
-             grayUiText: Ve,
-             yellowUiText: Fe
-           } = qe.x;
-           ee.textBaseline = "middle";
-           const Se = function(Pe, Ne, Me, qe, ye, Ye) {
- ... (137 more removed lines; see GitHub link above)
+       function cE(EE) {
+         let {
+           game: mE
+         } = EE;
+         const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
+           uE = (0, qE.e)(mE, XE),
+           cE = (0, UE.g)(uE),
+           LE = void 0 !== cE.blurhash;
+         return (0, IE.jsxs)("div", {
+           className: "SchematicImageContainer",
+           children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
+             loaderType: "Secondary"
+           }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
+             className: OE()("SchematicImage", CE.k, {
+               SchematicImageFadeIn: cE.fadeIn && !LE
+             }),
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L293-L315` → after: `L216-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L216-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L216-L244) · [Before (L293-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L293-L315)

```diff
-       return Pe[Pe.length - 1] += Me, Pe
-     }
-     var Qe = Ne(41192);
- 
-     function xe(ee, Pe, Ne) {
-       const Me = "object" === typeof ee && null !== ee ? ee : {},
-         qe = function(ee, Pe, Ne) {
-           if (!Array.isArray(ee) || 0 === ee.length) return [];
-           const Me = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const ye of (0, Qe.h)(ee, Qe.d.DEFAULT_FONT_SIZE, Ne)) {
-             if ("text" !== ye.kind) {
- ... (7 more removed lines; see GitHub link above)
+     },
+     9613: (EE, mE, XE) => {
+       XE.d(mE, {
+         d: () => UE,
+         e: () => lE
+       });
+       var uE = XE(460),
+         OE = XE(1530);
+       const pE = {
+         manuallyApproved: "studio:approvalStatusManuallyApproved",
+         manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
+         manuallyDenied: "studio:approvalStatusManuallyDenied",
+         autoApproved: "studio:approvalStatusAutoApproved",
+         notApproved: "studio:approvalStatusNotApproved",
+         notIndexed: "studio:approvalStatusNotIndexed"
+       };
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L317-L335` → after: `L246-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L246-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L246-L253) · [Before (L317-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L317-L335)

```diff
-               continue
-             }
-             if (0 === ye.text.length) continue;
-             const ee = Me[Me.length - 1].items.reduce(((ee, Pe) => ee + ("text" === Pe.content.kind ? le(Pe.content.text) : Pe.chars)), 0);
-             se(ye.text, ee).forEach(((ee, Pe) => {
-               Pe > 0 && Me.push({
-                 width: 0,
-                 height: 0,
-                 y: 0,
-                 items: []
-               }), ee.length > 0 && Me[Me.length - 1].items.push({
-                 content: {
-                   ...ye,
-                   text: ee
-                 },
-                 chars: ee.length,
- ... (3 more removed lines; see GitHub link above)
+             switch (XE.kind) {
+               case "ownerAccountAge": {
+                 const mE = XE.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+                 return {
+                   label: EE("studio:approvalAccountAgeLabel"),
+                   value: lE(EE(mE, {
+                     age: pE(mE, XE.accountAgeMs)
+                   }), XE.minAccountAgeDays)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L381-L481` → after: `L256-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L256-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L256-L287) · [Before (L381-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L381-L481)

```diff
-           }(0, Qe.j)(Me, ee)
-         }
-       }
-     }
-     var Re = Ne(41211),
-       Le = Ne(437);
- 
-     function me(ee) {
-       const Pe = /(\d*\.?\d+)px/.exec(ee);
-       return Pe ? Number(Pe[1]) : null
-     }
- 
-     function he(ee) {
-       return ee.split(/[\s,]+/).pop()
-     }
-     let ue = !1;
- ... (85 more removed lines; see GitHub link above)
+               case "sinceUnbannedOrUnmuted":
+                 return {
+                   label: EE("studio:approvalSinceUnbannedLabel"), value: lE(pE("studio:approvalSinceUnbannedLabel", XE.sinceMs), XE.minDays)
+                 };
+               case "reportHold": {
+                 const {
+                   detail: mE
+                 } = XE;
+                 if (null === mE) return {
+                   label: EE("studio:approvalUnderInvestigation"),
+                   value: null
+                 };
+                 const uE = mE.weightedReporters.toFixed(1),
+                   OE = mE.threshold.toFixed(1),
+                   lE = EE("studio:approvalReportHoldLabel", {
+                     hours: mE.windowHours
+ ... (16 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L523-L570` → after: `L293-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L293-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L293-L364) · [Before (L523-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L523-L570)

```diff
-       },
-       Xe = 256,
-       de = 1024,
-       Ve = {
-         width: 1,
-         height: 7 / 8
-       };
-     var Fe = Ne(7734);
-     const Se = {
-       leaderboard: ""
-     };
-     var Ze = Ne(41278),
-       je = Ne(41166);
-     const Ke = 2048,
-       ze = 256,
-       We = 10,
- ... (32 more removed lines; see GitHub link above)
+       }
+ 
+       function UE(EE) {
+         return null === EE.manualOverride && EE.rows.some((EE => "reportHold" === EE.kind && !EE.passed))
+       }
+     },
+     8082: (EE, mE, XE) => {
+       XE.d(mE, {
+         e: () => AE
+       });
+       var uE = XE(86),
+         OE = XE(1392),
+         pE = XE.n(OE),
+         lE = XE(8038),
+         UE = XE(2001),
+         DE = XE(1530),
+ ... (56 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L572-L592` → after: `L366-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L366-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L366-L376) · [Before (L572-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L572-L592)

```diff
-       }), Ee(je.b.MultilineText, {
-         box: {
-           content: ["Ag"]
-         },
-         shown: null
-       }), ...Me.c.map(((ee, Pe) => Ee(je.b.Board, {
-         shared: {
-           text: "Ag",
-           textSize: Pe
-         },
-         w: 0,
-         h: 0
-       })))];
- 
-     function ge(ee) {
-       Ze.k.load().then((() => {
- ... (5 more removed lines; see GitHub link above)
+         const {
+           getRootProps: SE,
+           getInputProps: iE,
+           isDragActive: sE,
+           open: RE
+         } = (0, lE.d)({
+           onDrop: QE,
+           noClick: !0,
+           noKeyboard: !0,
+           useFsAccessApi: !1,
+           disabled: AE
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L594-L616` → after: `L378-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L378-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L378-L487) · [Before (L594-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L594-L616)

```diff
-         var Ne;
-         Pe && (Ne = Pe.canvas, oe.map((ee => Oe(ee, Ne))))
-       }))
-     }
-     let Ge = Ze.r;
- 
-     function re() {
-       Ae.clear(), ne.clear()
-     }
- 
-     function Be(ee, Pe) {
-       const Ne = ee.get(Pe);
-       return void 0 !== Ne && (ee.delete(Pe), ee.set(Pe, Ne)), Ne
-     }
- 
-     function Ce(ee, Pe, Ne) {
- ... (7 more removed lines; see GitHub link above)
+         return (0, eE.jsxs)("div", {
+           className: "CustomTexturePackContainer",
+           children: [(0, eE.jsxs)("div", {
+             className: "CustomTextureWarning",
+             children: [JE("settingsMenu:customTextureWarning"), ".", (0, eE.jsx)("br", {}), JE("settingsMenu:viewDocumentation"), ":", " ", (0, eE.jsx)("a", {
+               href: "https://github.com/Bloxdy/texturePacks",
+               target: "_blank",
+               rel: "noreferrer",
+               children: "github.com/Bloxdy/texturePacks"
+             })]
+           }), bE && (0, eE.jsxs)("div", {
+             className: "CustomTextureError",
+             children: [JE("general:error"), ": ", bE]
+           }), hE && (0, eE.jsx)("div", {
+             className: "CustomTextureError",
+             children: hE
+ ... (94 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L618` → after: `L489-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L489-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L489-L508) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L618)

```diff
-       if (ee === je.b.MultilineText) {
+     },
+     8077: (EE, mE, XE) => {
+       XE.d(mE, {
+         e: () => eE,
+         f: () => AE
+       });
+       var uE = XE(6188),
+         OE = XE(3007),
+         pE = XE(86),
+         lE = XE(1392),
+         UE = XE.n(lE),
+         DE = XE(1607),
+         qE = XE(2001),
+         CE = XE(6181),
+         IE = XE(1850),
+         cE = XE(8082),
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L620-L631` → after: `L510-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L510-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L510-L534) · [Before (L620-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L620-L631)

```diff
-         const ee = JSON.parse(Pe),
-           Me = JSON.stringify(null !== (qe = ee.box) && void 0 !== qe ? qe : null),
-           ye = "number" === typeof ee.shown ? ee.shown : null;
-         let Ye = Be(ne, Me);
-         void 0 === Ye && (Ye = xe(ee.box, Ne, ve), Ce(ne, Me, Ye));
-         const te = null === ye ? null : Math.min(Math.max(0, Math.floor(ye)), Ye.chars),
-           le = Ye;
-         return {
-           width: le.width,
-           height: le.height,
-           draw: ee => {
-             le.draw(ee, te)
+         const [, mE] = (0, pE.useReducer)((EE => EE + 1), 0);
+ 
+         function XE(EE) {
+           CE.c.setFromJson(EE, "player");
+           const XE = CE.c.saveTexturePack(),
+             uE = CE.c.toJson();
+           XE.then((EE => {
+             EE && (0, LE.e)(uE)
+           })), mE()
+         }
+         async function lE(EE) {
+           if (CE.c.getId() !== EE.metaData.id) {
+             if (CE.c.getId() === OE.q.CUSTOM && CE.c.getFromFolderName()) {
+               const EE = IE.NotificationProvider.showPromptPopup({
+                 title: "settingsMenu:loseChangesTitle",
+                 subtitle: "settingsMenu:loseChangesSubtitle",
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L635-L664` → after: `L559-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L559-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L559-L687) · [Before (L635-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L635-L664)

```diff
-       if (ee === je.b.Board) return function(ee, Pe) {
-         var Ne;
-         if (!Pe.canSeePlayerWrittenText) return null;
-         const {
-           shared: qe,
-           w: ye = 0,
-           h: Ye = 0
-         } = ee, te = !ye;
-         let le;
-         if (te) {
-           var se, Qe;
-           le = null !== (se = null === qe || void 0 === qe || null === (Qe = qe.text) || void 0 === Qe ? void 0 : Qe.toString()) && void 0 !== se ? se : ""
-         } else {
-           if ("string" !== typeof(null === qe || void 0 === qe ? void 0 : qe.text)) return null;
-           le = qe.text
-         }
- ... (14 more removed lines; see GitHub link above)
+ 
+       function AE(EE) {
+         let {
+           id: mE,
+           isSelected: XE,
+           setSelected: lE,
+           disabled: CE = !1
+         } = EE;
+         const [IE, cE] = (0, pE.useState)(!0), [LE, eE] = (0, pE.useState)(""), [AE, PE] = (0, pE.useState)(""), [oE, JE] = (0, pE.useState)(""), TE = (0, pE.useRef)({});
+         return (0, pE.useEffect)((() => {
+           (0, uE.k)(mE).then((EE => {
+             var mE;
+             EE && (TE.current = EE, cE(!1), eE(TE.current.metaData.name), PE(TE.current.metaData.author), JE(null !== (mE = TE.current.metaData.previewImage) && void 0 !== mE ? mE : ""))
+           })).catch((EE => {
+             console.warn(`Failed to fetch texture pack ${mE}`, EE)
+           }))
+ ... (113 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L667-L668` → after: `L690-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L690-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L690-L734) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L667-L668)

```diff
-       }(JSON.parse(Pe), ve);
-       if (ee === je.b.Leaderboard) return function(ee, Pe, Ne) {
+         load(EE, mE, XE) {
+           EE !== this.userContext && (this.userContext = EE, this.states = new Map, this.fetching.clear(), this.generations.clear());
+           const uE = this.states.get(mE);
+           if (this.fetching.has(mE) || "loaded" === (null === uE || void 0 === uE ? void 0 : uE.kind) && !XE) return;
+           this.fetching.add(mE), "loaded" !== (null === uE || void 0 === uE ? void 0 : uE.kind) && this.set(mE, UE);
+           const pE = mE === DE ? {} : {
+               dbId: mE
+             },
+             lE = this.generations.get(mE),
+             qE = XE => {
+               var uE;
+               EE === this.userContext && (this.fetching.delete(mE), lE === this.generations.get(mE) && ("loaded" !== XE.kind && "loaded" === (null === (uE = this.states.get(mE)) || void 0 === uE ? void 0 : uE.kind) || this.set(mE, XE)))
+             };
+           OE.b.makeSocialApiRequest("/social/creator-monetisation/status", EE, pE, {
+             retries: 2
+           }).then((EE => {
+ ... (29 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L670-L704` → after: `L736-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L736-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L736-L748) · [Before (L670-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L670-L704)

```diff
-         const qe = (0, Fe.i)(ee.opts, Se),
-           ye = (0, Fe.e)(qe, Ne),
-           Ye = {
-             top: (0, Fe.f)(qe, (0, Fe.m)(ee.top)),
-             around: null !== (Me = ee.around) && void 0 !== Me ? Me : null,
-             showPlayerText: Pe.canSeePlayerWrittenText,
-             localPlayerDbId: Pe.localPlayerDbId
-           };
-         return {
-           width: ye.pixelWidth,
-           height: ye.pixelHeight,
-           draw: ee => {
-             const {
-               a: Pe,
-               d: Ne
-             } = ee.getTransform();
- ... (19 more removed lines; see GitHub link above)
+         let {
+           refresh: XE = !1
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const {
+           userContext: OE,
+           isUserContextUpdating: CE
+         } = (0, lE.d)(), IE = null !== EE && void 0 !== EE ? EE : DE, cE = (0, pE.e)(qE);
+         return (0, uE.useEffect)((() => {
+           CE || qE.load(OE, IE, XE)
+         }), [OE, CE, IE, XE]), null !== (mE = cE.get(IE)) && void 0 !== mE ? mE : UE
+       }
+ 
+       function IE(EE, mE) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L706-L748` → after: `L750-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L750-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L750-L787) · [Before (L706-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L706-L748)

```diff
-         se !== pe && (pe = se, re());
-         const [Qe] = ee, xe = Je.decode(ee.subarray(1));
-         Qe !== je.b.Board && Qe !== je.b.Leaderboard || (ve.boardDrawn(xe, Qe === je.b.Leaderboard), ve.canSeePlayerWrittenText && ve.glyphsShown(xe));
-         const Re = Qe === je.b.Leaderboard && (0, ye.p)("boards") ? performance.now() : null;
-         let Le;
-         le.save();
-         try {
-           Le = fe(Qe, xe, le)
-         } finally {
-           le.restore()
-         }
-         if (null === Le || !(Le.width > 0 && Le.height > 0)) return [0, 0];
-         const me = Math.min(1, Ke / Le.width, Ke / Le.height),
-           he = ee => Me ? function(ee) {
-             const Pe = 2 ** Math.ceil(Math.log2(ee));
-             return Math.min(ie, Pe - ee > ee - Pe / 2 ? Pe / 2 : Pe)
- ... (27 more removed lines; see GitHub link above)
+         return mE || !EE ? mE : "loaded" === XE.kind ? null !== XE.status.tab : null
+       }
+       const cE = new class {
+         constructor() {
+           this.prefetched = null
+         }
+         prefetch(EE) {
+           const mE = {
+             userContext: EE,
+             response: this.fetch(EE)
+           };
+           this.prefetched = mE;
+           const XE = () => {
+             this.prefetched === mE && (this.prefetched = null)
+           };
+           return mE.response.then((EE => {
+ ... (22 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L750-L805` → after: `L789-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L789-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L789-L794) · [Before (L750-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L750-L805)

```diff
-     }
-   },
-   41276: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       A: () => xe,
-       D: () => de,
-       E: () => He,
-       G: () => Xe,
-       H: () => Fe,
-       c: () => qe,
-       g: () => me,
-       i: () => Ye,
-       l: () => he,
-       m: () => Ve,
-       p: () => Re,
-       s: () => Se,
- ... (40 more removed lines; see GitHub link above)
+       async function ME(EE, mE) {
+         return await OE.b.makeSocialApiRequest("/social/creator-monetisation/accept", EE, {
+           agreementVersion: mE
+         }, {
+           retries: 1
+         })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L807-L817` → after: `L796-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L796-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L796-L810) · [Before (L807-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L807-L817)

```diff
-     }
- 
-     function xe(ee, Pe, Ne) {
-       const Me = Qe(ee, Pe),
-         {
-           numLines: ye,
-           charsPerLine: Ye
-         } = qe[Ne];
-       return {
-         numLines: Math.max(1, Math.floor(ye / te * Me.height)),
-         charsPerLine: Math.max(1, Math.floor(Ye * Me.width))
+     },
+     9587: (EE, mE, XE) => {
+       XE.d(mE, {
+         d: () => IE,
+         g: () => lE,
+         k: () => UE
+       });
+       XE(9584);
+       var uE = XE(86),
+         OE = XE(7804),
+         pE = XE(1412);
+       const lE = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
+ 
+       function UE(EE, mE) {
+         return EE === mE ? EE : `${EE} (${mE})`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L819-L866` → after: `L812-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L812-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L812-L827) · [Before (L819-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L819-L866)

```diff
-     }
- 
-     function Re(ee, Pe, Ne, Me) {
-       const {
-         numLines: qe,
-         charsPerLine: ye
-       } = xe(Ne, Me, Pe);
-       return Ze(ee, qe, ye, !1)
-     }
-     const Le = Math.max(...qe.map(((ee, Pe) => {
-         const {
-           numLines: Ne,
-           charsPerLine: Me
-         } = xe(se, se, Pe);
-         return Ne * (3 * Me + 1)
-       }))),
- ... (32 more removed lines; see GitHub link above)
+ 
+       function DE(EE) {
+         const mE = [];
+         let XE = 0;
+         for (const uE of EE.matchAll(lE)) {
+           uE.index > XE && mE.push(EE.slice(XE, uE.index));
+           const [, OE, lE, DE, qE, CE, IE] = uE;
+           void 0 !== OE ? mE.push(UE(OE, lE)) : void 0 !== DE || void 0 !== qE ? mE.push((0, pE.jsx)("strong", {
+             children: null !== DE && void 0 !== DE ? DE : qE
+           }, uE.index)) : void 0 !== CE ? mE.push((0, pE.jsx)("em", {
+             children: CE
+           }, uE.index)) : mE.push((0, pE.jsx)("code", {
+             children: IE
+           }, uE.index)), XE = uE.index + uE[0].length
+         }
+         return XE < EE.length && mE.push(EE.slice(XE)), mE
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L868-L891` → after: `L829-L32672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L829-L32672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/116.js#L829-L32672) · [Before (L868-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/116.js#L868-L891)

```diff
-     };
- 
-     function Se(ee, Pe) {
-       const {
-         numLines: Ne,
-         charsPerLine: Me
-       } = Fe[Pe];
-       return Ze(ee, Ne, Me, !1)
-     }
- 
-     function Ze(ee, Pe, Ne, Me, qe) {
-       (qe || Me) && (ee = ee.slice(0, null !== qe && void 0 !== qe ? qe : Pe * Ne));
-       const ye = ee.split("\n");
-       if (ye.length > Pe && ye.splice(Pe, ye.length - Pe), !Me)
-         for (let Ye = 0; Ye < ye.length; Ye++) {
-           const ee = ye[Ye];
- ... (8 more removed lines; see GitHub link above)
+ 
+       function qE(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         const uE = EE.map(((EE, mE) => (0, pE.jsxs)("li", {
+           children: [DE(EE.text), EE.children.length > 0 && qE(EE.children, !1)]
+         }, mE)));
+         return mE ? (0, pE.jsx)("ol", {
+           start: XE,
+           children: uE
+         }) : (0, pE.jsx)("ul", {
+           children: uE
+         })
+       }
+ 
+       function CE(EE, mE) {
+         switch (EE.kind) {
+ ... (31828 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/117.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/117.js#L4)

```diff
-   7740: (ee, Pe, Ne) => {
+   7807: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/117.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/117.js#L6)

```diff
-       reportCarriedGlLossWait: () => qe
+       default: () => uE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L8-L16` → after: `L8-L4680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L8-L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/117.js#L8-L4680) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/117.js#L8-L16)

```diff
-     var Me = Ne(6906);
- 
-     function qe(ee) {
-       try {
-         (0, Me.b)(ee.message, ee.code, void 0, {}, {})
-       } catch (Pe) {
-         console.warn("Couldn't report the last page's WebGL context wait", Pe)
-       }
-     }
+     const uE = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4657 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L146` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L19) · [Before (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L146)

```diff
-   7760: ee => {
-     function Pe(ee) {
-       return ee instanceof Map ? ee.clear = ee.delete = ee.set = function() {
-         throw new Error("map is read-only")
-       } : ee instanceof Set && (ee.add = ee.clear = ee.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(ee), Object.getOwnPropertyNames(ee).forEach((Ne => {
-         const Me = ee[Ne],
-           qe = typeof Me;
-         "object" !== qe && "function" !== qe || Object.isFrozen(Me) || Pe(Me)
-       })), ee
-     }
-     class Ne {
-       constructor(ee) {
-         void 0 === ee.data && (ee.data = {}), this.data = ee.data, this.isMatchIgnored = !1
-       }
- ... (127 more removed lines; see GitHub link above)
+   7895: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => AE,
+       g: () => PE
+     });
+     var uE = XE(1392),
+       OE = XE.n(uE),
+       pE = XE(86),
+       lE = XE(1530),
+       UE = XE(7900),
+       DE = XE(2599),
+       qE = XE(4247),
+       CE = XE(7904),
+       IE = XE(1412);
+     const cE = new WeakMap;
+     let LE = 0;
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L149` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L22-L23) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L149)

```diff
-       return me("(?=", ee, ")")
+       let mE = cE.get(EE);
+       return void 0 === mE && (mE = LE++, cE.set(EE, mE)), mE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L153` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L27-L40) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L153)

```diff
-       return me("(?:", ee, ")*")
+       let {
+         piece: mE
+       } = EE;
+       return "space" === mE.kind ? (0, IE.jsx)(IE.Fragment, {
+         children: mE.text
+       }) : (0, IE.jsx)("span", {
+         className: "DialogueWord",
+         style: {
+           "--word-delay": `${mE.delayMs}ms`
+         },
+         children: (0, IE.jsx)(UE.c, {
+           text: "icon" === mE.kind ? `[[${mE.icon}]]` : mE.text
+         })
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L157-L171` → after: `L44-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L44-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L44-L66) · [Before (L157-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L157-L171)

```diff
-       return me("(?:", ee, ")?")
-     }
- 
-     function me() {
-       for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
-       return Pe.map((ee => Qe(ee))).join("")
-     }
- 
-     function he() {
-       for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
-       const Me = function(ee) {
-         const Pe = ee[ee.length - 1];
-         return "object" === typeof Pe && Pe.constructor === Object ? (ee.splice(ee.length - 1, 1), Pe) : {}
-       }(Pe);
-       return "(" + (Me.capture ? "" : "?:") + Pe.map((ee => Qe(ee))).join("|") + ")"
+       let {
+         display: mE
+       } = EE;
+       const {
+         selectedLanguage: XE
+       } = (0, lE.F)(), uE = (0, pE.useMemo)((() => (0, CE.d)((0, CE.f)(mE).plan.pieces)), [mE, XE.code]);
+       return (0, IE.jsxs)("div", {
+         className: OE()("Dialogue", {
+           DialogueAnimateIn: !1 !== mE.animateIn
+         }),
+         children: [mE.speakerName && (0, IE.jsx)(DE.c, {
+           text: mE.speakerName,
+           className: "DialogueSpeaker"
+         }), (0, IE.jsx)("p", {
+           className: "DialogueLine",
+           children: uE.map(((EE, mE) => 1 === EE.length && "space" === EE[0].kind ? EE[0].text : (0, IE.jsx)("span", {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L175` → after: `L92-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L92-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L92-L116) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L175)

```diff
-       return new RegExp(ee.toString() + "|").exec("").length - 1
+       let {
+         text: mE
+       } = EE;
+       const XE = [];
+       let UE = "";
+       return (0, OE.Jc)(mE).forEach(((EE, mE) => {
+         if ("string" === typeof EE || !(0, pE.f)(EE.icon)) return void(UE += "string" === typeof EE ? EE : EE.icon);
+         const OE = Math.max(0, UE.trimEnd().search(/\S{1,12}$/));
+         XE.push((0, lE.jsxs)(uE.Fragment, {
+           children: [UE.slice(0, OE), (0, lE.jsxs)("span", {
+             className: "InlineIconTextGlue",
+             children: [UE.slice(OE), (0, lE.jsx)("span", {
+               className: "InlineIconTextIcon",
+               role: "img",
+               "aria-label": EE.icon,
+               children: (0, lE.jsx)(pE.e, {
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L177-L179` → after: `L118-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L118-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L118-L129) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L177-L179)

```diff
-     const He = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
- 
-     function Xe(ee, Pe) {
+   },
+   7816: (EE, mE, XE) => {
+     XE.d(mE, {
+       h: () => oE,
+       e: () => PE
+     });
+     var uE = XE(86),
+       OE = XE(1979),
+       pE = XE(2599),
+       lE = XE(7819),
+       UE = XE(1412);
+     const DE = (0, uE.memo)((function(EE) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L181-L192` → after: `L131-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L131-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L131-L154) · [Before (L181-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L181-L192)

```diff
-         joinWith: Ne
-       } = Pe, Me = 0;
-       return ee.map((ee => {
-         Me += 1;
-         const Pe = Me;
-         let Ne = Qe(ee),
-           qe = "";
-         for (; Ne.length > 0;) {
-           const ee = He.exec(Ne);
-           if (!ee) {
-             qe += Ne;
-             break
+         initialParameters: mE
+       } = EE;
+       const XE = (0, uE.useRef)(null),
+         OE = (0, uE.useRef)(null),
+         DE = (0, uE.useRef)(0),
+         qE = (0, uE.useRef)(null),
+         CE = mE.description,
+         IE = mE.ku,
+         {
+           scale: cE,
+           rotation: LE
+         } = null !== mE && void 0 !== mE ? mE : {},
+         ME = (0, lE.h)();
+       return (0, uE.useEffect)((() => {
+         const EE = ME.onFrame((() => {
+           const EE = ME.getState();
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L194` → after: `L156-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L156-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L156-L158) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L194)

```diff
-           qe += Ne.substring(0, ee.index), Ne = Ne.substring(ee.index + ee[0].length), "\\" === ee[0][0] && ee[1] ? qe += "\\" + String(Number(ee[1]) + Pe) : (qe += ee[0], "(" === ee[0] && Me++)
+         }));
+         return () => {
+           clearTimeout(qE.current), EE()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L196-L298` → after: `L160-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L160-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L160-L235) · [Before (L196-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L196-L298)

```diff
-         return qe
-       })).map((ee => `(${ee})`)).join(Ne)
-     }
-     const de = "[a-zA-Z]\\w*",
-       Ve = "[a-zA-Z_]\\w*",
-       Fe = "\\b\\d+(\\.\\d+)?",
-       Se = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
-       Ze = "\\b(0b[01]+)",
-       je = {
-         bx: "\\\\[\\s\\S]",
-         relevance: 0
-       },
-       Ke = {
-         scope: "string",
-         bx: "'",
-         end: "'",
- ... (87 more removed lines; see GitHub link above)
+       }), [ME]), (0, UE.jsx)(UE.Fragment, {
+         children: (0, UE.jsxs)("div", {
+           className: "QTEProgressBarWrapper",
+           style: {
+             ...null !== cE && {
+               "--scale": cE
+             },
+             ...null !== LE && {
+               "--rotation": `${LE}deg`
+             }
+           },
+           children: [(0, UE.jsx)("progress", {
+             id: "catch",
+             max: 100,
+             className: "QTEProgressBar",
+             ref: XE
+ ... (60 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L300-L301` → after: `L237-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L237-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L237-L306) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L300-L301)

```diff
-           "on:end": (ee, Pe) => {
-             Pe.data._beginMatch !== ee[1] && Pe.ignoreMatch()
+           children: [(0, UE.jsxs)("div", {
+             className: "QTETimedClickCircleContainer",
+             children: [(0, UE.jsxs)("svg", {
+               className: "QTETimedClickCircularProgress",
+               viewBox: "0 0 200 200",
+               children: [(0, UE.jsx)("circle", {
+                 className: "QTETimedClickProgressTrack",
+                 cx: "100",
+                 cy: "100",
+                 r: 90,
+                 fill: "none",
+                 strokeWidth: "12"
+               }), (0, UE.jsx)("circle", {
+                 className: "QTETimedClickProgressArc",
+                 cx: "100",
+                 cy: "100",
+ ... (54 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L304-L326` → after: `L340-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L340-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L340-L365) · [Before (L304-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L304-L326)

```diff
-       },
-       HASH_COMMENT_MODE: Je,
-       IDENT_RE: de,
-       MATCH_NOTHING_RE: /\b\B/,
-       METHOD_GUARD: Ee,
-       NUMBER_MODE: ve,
-       NUMBER_RE: Fe,
-       PHRASAL_WORDS_MODE: {
-         bx: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/
-       },
-       QUOTE_STRING_MODE: ze,
-       REGEXP_MODE: ne,
-       RE_STARTERS_RE: "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~",
-       SHEBANG: function() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         const Pe = /^#![ ]*\//;
- ... (7 more removed lines; see GitHub link above)
+       }));
+     var ME = XE(756);
+     const eE = (0, uE.memo)((function(EE) {
+         let {
+           initialParameters: mE
+         } = EE;
+         const XE = (0, uE.useRef)(null),
+           OE = mE.label,
+           DE = mE.UO,
+           {
+             icon: qE,
+             scale: CE,
+             rotation: IE
+           } = null !== mE && void 0 !== mE ? mE : {},
+           cE = 100 * (.5 - DE / 2),
+           LE = 100 * DE,
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L328-L337` → after: `L367-L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L367-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L367-L502) · [Before (L328-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L328-L337)

```diff
-         }, ee)
-       },
-       TITLE_MODE: Ue,
-       UNDERSCORE_IDENT_RE: Ve,
-       UNDERSCORE_TITLE_MODE: we
-     });
- 
-     function oe(ee, Pe) {
-       "." === ee.input[ee.index - 1] && Pe.ignoreMatch()
-     }
+         }), [eE]), (0, UE.jsxs)("div", {
+           className: "QTEPrecisionBarWrapper",
+           style: {
+             ...!(0, ME.H)(CE) && {
+               "--scale": CE
+             },
+             ...!(0, ME.H)(IE) && {
+               "--rotation": `${IE}deg`
+             }
+           },
+           children: [qE && (0, UE.jsx)(pE.c, {
+             text: [{
+               icon: qE
+             }],
+             className: "QTEPrecisionBarIcon"
+           }), (0, UE.jsxs)("div", {
+ ... (120 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L339-L340` → after: `L504-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L504-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L504-L531) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L339-L340)

```diff
-     function ge(ee, Pe) {
-       void 0 !== ee.className && (ee.scope = ee.className, delete ee.className)
+     function PE(EE) {
+       let {
+         qte: mE
+       } = EE;
+       switch (mE.type) {
+         case "progressBar":
+           return (0, UE.jsx)(DE, {
+             initialParameters: mE.parameters
+           });
+         case "timedClick":
+           return (0, UE.jsx)(cE, {
+             initialParameters: mE.parameters
+           });
+         case "gravityBar":
+           return (0, UE.jsx)(LE, {
+             initialParameters: mE.parameters
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L343-L344` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L565-L566) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L343-L344)

```diff
-     function Ge(ee, Pe) {
-       Pe && ee.beginKeywords && (ee.bx = "\\b(" + ee.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ee.__beforeBegin = oe, ee.keywords = ee.keywords || ee.beginKeywords, delete ee.beginKeywords, void 0 === ee.relevance && (ee.relevance = 0))
+     function DE() {
+       return (0, uE.useContext)(UE)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L347-L348` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L595-L598) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L347-L348)

```diff
-     function re(ee, Pe) {
-       Array.isArray(ee.illegal) && (ee.illegal = he(...ee.illegal))
+     function HE(EE) {
+       let mE = 2166136261;
+       for (let XE = 0; XE < EE.length; XE++) mE ^= EE.charCodeAt(XE), mE = Math.imul(mE, 16777619);
+       return (mE >>> 0) / 4294967295 * 2 - 1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L351-L354` → after: `L601-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L601-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L601-L611) · [Before (L351-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L351-L354)

```diff
-     function Be(ee, Pe) {
-       if (ee.match) {
-         if (ee.bx || ee.end) throw new Error("begin & end are not supported with match");
-         ee.bx = ee.match, delete ee.match
+     function hE(EE) {
+       var mE;
+       if (TE.test(EE)) return 1;
+       const XE = EE.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         uE = XE.replace(/[^0-9]/g, "");
+       if (uE.length > 0 && !/\p{L}/u.test(XE)) return Math.min(uE.length, 4);
+       const OE = null !== (mE = XE.match(bE)) && void 0 !== mE ? mE : [];
+       if (0 === OE.length) {
+         var pE, lE;
+         const EE = null !== (pE = null === (lE = XE.match(/\p{L}/gu)) || void 0 === lE ? void 0 : lE.length) && void 0 !== pE ? pE : 0;
+         return 0 === EE ? 0 : Math.min(Math.max(1, Math.round(EE / 2.5)), LE)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L358-L359` → after: `L618-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L618-L619) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L358-L359)

```diff
-     function Ce(ee, Pe) {
-       void 0 === ee.relevance && (ee.relevance = 1)
+     function jE(EE) {
+       return EE.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L376-L388` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L622-L624) · [Before (L376-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L376-L388)

```diff
-     function ie(ee, Pe) {
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
-       const Me = Object.create(null);
-       return "string" === typeof ee ? qe(Ne, ee.split(" ")) : Array.isArray(ee) ? qe(Ne, ee) : Object.keys(ee).forEach((function(Ne) {
-         Object.assign(Me, ie(ee[Ne], Pe, Ne))
-       })), Me;
- 
-       function qe(ee, Ne) {
-         Pe && (Ne = Ne.map((ee => ee.toLowerCase()))), Ne.forEach((function(Pe) {
-           const Ne = Pe.split("|");
-           Me[Ne[0]] = [ee, Oe(Ne[0], Ne[1])]
-         }))
-       }
+     function zE(EE) {
+       const mE = EE.replace(/[^\p{L}]/gu, "");
+       return mE.length >= 2 && mE === mE.toUpperCase() && mE !== mE.toLowerCase()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L392-L394` → after: `L628-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L628-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L628-L720) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L392-L394)

```diff
-       return Pe ? Number(Pe) : function(ee) {
-         return Ie.includes(ee.toLowerCase())
-       }(ee) ? 0 : 1
+       var XE;
+       const LE = mE && (0, uE.k)(mE),
+         ME = null !== (XE = null === LE || void 0 === LE ? void 0 : LE.syllableMs) && void 0 !== XE ? XE : uE.c,
+         JE = function(EE) {
+           const mE = [];
+           for (const uE of (0, OE.Jc)(EE))
+             if ("string" === typeof uE)
+               for (const EE of uE.split(/(\s+)/)) {
+                 if ("" === EE) continue;
+                 if (/^\s+$/.test(EE)) {
+                   mE.push({
+                     kind: "space",
+                     text: EE
+                   });
+                   continue
+                 }
+ ... (77 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L396-L407` → after: `L722-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L722-L724) · [Before (L396-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L396-L407)

```diff
-     const ce = {},
-       ae = ee => {
-         console.error(ee)
-       },
-       be = function(ee) {
-         for (var Pe = arguments.length, Ne = new Array(Pe > 1 ? Pe - 1 : 0), Me = 1; Me < Pe; Me++) Ne[Me - 1] = arguments[Me];
-         console.log(`WARN: ${ee}`, ...Ne)
-       },
-       eP = (ee, Pe) => {
-         ce[`${ee}/${Pe}`] || (console.log(`Deprecated as of ${ee}. ${Pe}`), ce[`${ee}/${Pe}`] = !0)
-       },
-       PP = new Error;
+     var SE = XE(1530),
+       iE = XE(1580),
+       sE = XE(2633);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L409-L417` → after: `L726-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L726-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L726-L729) · [Before (L409-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L409-L417)

```diff
-     function NP(ee, Pe, Ne) {
-       let {
-         key: Me
-       } = Ne, qe = 0;
-       const ye = ee[Me],
-         Ye = {},
-         te = {};
-       for (let le = 1; le <= Pe.length; le++) te[le + qe] = ye[le], Ye[le + qe] = !0, qe += ue(Pe[le - 1]);
-       ee[Me] = te, ee[Me]._emit = Ye, ee[Me]._multi = !0
+     function RE(EE) {
+       if ("string" === typeof EE) return EE;
+       const mE = iE.c.get().getCurrentLanguageCode();
+       return (0, SE.s)(mE, EE.translationKey, (0, SE.r)(EE.params, sE.b.shown))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L421-L449` → after: `L733-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L733-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L733-L738) · [Before (L421-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L421-L449)

```diff
-       ! function(ee) {
-         ee.scope && "object" === typeof ee.scope && null !== ee.scope && (ee.beginScope = ee.scope, delete ee.scope)
-       }(ee), "string" === typeof ee.beginScope && (ee.beginScope = {
-           _wrap: ee.beginScope
-         }), "string" === typeof ee.endScope && (ee.endScope = {
-           _wrap: ee.endScope
-         }),
-         function(ee) {
-           if (Array.isArray(ee.bx)) {
-             if (ee.skip || ee.excludeBegin || ee.returnBegin) throw ae("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), PP;
-             if ("object" !== typeof ee.beginScope || null === ee.beginScope) throw ae("beginScope must be object"), PP;
-             NP(ee, ee.bx, {
-               key: "beginScope"
-             }), ee.bx = Xe(ee.bx, {
-               joinWith: ""
-             })
- ... (13 more removed lines; see GitHub link above)
+       const mE = void 0 === EE.voice ? null : (0, uE.o)(EE.voice),
+         XE = mE && (0, uE.k)(mE);
+       return {
+         plan: QE(RE(EE.line), XE),
+         synth: XE
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L453-L454` → after: `L742-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L742-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L742-L800) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L453-L454)

```diff
-       function Pe(Pe, Ne) {
-         return new RegExp(Qe(Pe), "m" + (ee.case_insensitive ? "i" : "") + (ee.unicodeRegex ? "u" : "") + (Ne ? "g" : ""))
+       const mE = [];
+       let XE = [];
+       for (const [OE, pE] of EE.entries()) {
+         var uE;
+         "space" === pE.kind && (" " !== pE.text || "icon" !== (null === (uE = EE[OE + 1]) || void 0 === uE ? void 0 : uE.kind)) ? (XE.length > 0 && mE.push(XE), mE.push([pE]), XE = []) : XE.push(pE)
+       }
+       return XE.length > 0 && mE.push(XE), mE
+     }
+   },
+   7828: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => TE,
+       f: () => PE
+     });
+     var uE = XE(1801),
+       OE = XE(33);
+ ... (43 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L456-L458` → after: `L802-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L802-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L802-L818) · [Before (L456-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L456-L458)

```diff
-       class Ne {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
+       getState() {
+         return this.implementation.getState()
+       }
+       tearDown() {
+         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
+       }
+     }
+     const ME = new uE.c,
+       eE = new Map;
+     let AE = null;
+     const PE = {
+       progressBar: class {
+         constructor(EE, mE, XE) {
+           var uE, OE, pE, lE;
+           this.resolveRequest = mE, this.tearDownNotification = XE, this.progress = 0, this.nu = void 0, this.Vu = void 0, this.Yu = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
+           const UE = EE;
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L460-L461` → after: `L820-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L820-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L820-L821) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L460-L461)

```diff
-         addRule(ee, Pe) {
-           Pe.position = this.position++, this.matchIndexes[this.matchAt] = Pe, this.regexes.push([Pe, ee]), this.matchAt += ue(ee) + 1
+         handleMouseInput(EE) {
+           EE && !this.isCompleted && (this.clickCount++, this.progress += this.Vu, this.progress >= 100 && this.complete(!0))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L463-L468` → after: `L823-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L823-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L823-L827) · [Before (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L463-L468)

```diff
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const ee = this.regexes.map((ee => ee[1]));
-           this.matcherRe = Pe(Xe(ee, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
+         handleTick() {
+           if (!this.isCompleted)
+             if (this.progress -= this.nu, this.Yu && this.progress <= 0) this.complete(!1);
+             else if (this.progress <= 0) this.progress = 0;
+           else if (this.progress >= 100) return void this.complete(!0)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L470-L476` → after: `L829-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L829-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L829-L830) · [Before (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L470-L476)

```diff
-         exec(ee) {
-           this.matcherRe.lastIndex = this.lastIndex;
-           const Pe = this.matcherRe.exec(ee);
-           if (!Pe) return null;
-           const Ne = Pe.findIndex(((ee, Pe) => Pe > 0 && void 0 !== ee)),
-             Me = this.matchIndexes[Ne];
-           return Pe.splice(0, Ne), Object.assign(Pe, Me)
+         complete(EE) {
+           this.isCompleted = !0, this.resolveRequest(EE)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L478-L481` → after: `L832-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L832-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L832-L844) · [Before (L478-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L478-L481)

```diff
-       }
-       class Me {
-         constructor() {
-           this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
+         getState() {
+           return {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               progress: this.progress,
+               clickCount: this.clickCount
+             },
+             isActive: !0
+           }
+         }
+         tearDown() {
+           this.tearDownNotification()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L483-L489` → after: `L846-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L846-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L846-L854) · [Before (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L483-L489)

```diff
-         getMatcher(ee) {
-           if (this.multiRegexes[ee]) return this.multiRegexes[ee];
-           const Pe = new Ne;
-           return this.rules.slice(ee).forEach((ee => {
-             let [Ne, Me] = ee;
-             return Pe.addRule(Ne, Me)
-           })), Pe.compile(), this.multiRegexes[ee] = Pe, Pe
+       },
+       timedClick: class {
+         constructor(EE, mE, XE) {
+           var uE;
+           this.resolveRequest = mE, this.tearDownNotification = XE, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = EE, this.timeWindowMs = null !== (uE = this.parameters.Zu) && void … [truncated]
+         }
+         handleMouseInput(EE) {
+           if (!EE || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L491-L492` → after: `L856-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L856-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L856-L858) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L491-L492)

```diff
-         resumingScanAtSamePosition() {
-           return 0 !== this.regexIndex
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L494-L495` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L860-L861) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L494-L495)

```diff
-         considerAll() {
-           this.regexIndex = 0
+         complete(EE) {
+           this.isCompleted = !0, this.resolveRequest(EE)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L497-L498` → after: `L863-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L863-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L863-L874) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L497-L498)

```diff
-         addRule(ee, Pe) {
-           this.rules.push([ee, Pe]), "bx" === Pe.type && this.count++
+         getState() {
+           const EE = Date.now() - this.startTime,
+             mE = Math.max(0, this.timeWindowMs - EE);
+           return {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               timeRemaining: mE,
+               Zu: this.timeWindowMs
+             },
+             isActive: !0
+           }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L500-L509` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L876-L877) · [Before (L500-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L500-L509)

```diff
-         exec(ee) {
-           const Pe = this.getMatcher(this.regexIndex);
-           Pe.lastIndex = this.lastIndex;
-           let Ne = Pe.exec(ee);
-           if (this.resumingScanAtSamePosition())
-             if (Ne && Ne.index === this.lastIndex);
-             else {
-               const Pe = this.getMatcher(0);
-               Pe.lastIndex = this.lastIndex + 1, Ne = Pe.exec(ee)
-             } return Ne && (this.regexIndex += Ne.position + 1, this.regexIndex === this.count && this.considerAll()), Ne
+         tearDown() {
+           this.tearDownNotification()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L511-L514` → after: `L879-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L879-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L879-L883) · [Before (L511-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L511-L514)

```diff
-       }
-       if (ee.compilerExtensions || (ee.compilerExtensions = []), ee.contains && ee.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
-       return ee.classNameAliases = qe(ee.classNameAliases || {}),
-         function Ne(ye, Ye) {
+       },
+       gravityBar: class {
+         constructor(EE, mE, XE) {
+           var uE;
+           this.resolveRequest = mE, this.tearDownNotification = XE, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L516-L583` → after: `L885-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L885-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L885-L888) · [Before (L516-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L516-L583)

```diff
-           if (ye.isCompiled) return te;
-           [ge, Be, MP, fe].forEach((ee => ee(ye, Ye))), ee.compilerExtensions.forEach((ee => ee(ye, Ye))), ye.__beforeBegin = null, [Ge, re, Ce].forEach((ee => ee(ye, Ye))), ye.isCompiled = !0;
-           let le = null;
-           return "object" === typeof ye.keywords && ye.keywords.$pattern && (ye.keywords = Object.assign({}, ye.keywords), le = ye.keywords.$pattern, delete ye.keywords.$pattern), le = le || /\w+/, ye.keywords && (ye.keywords = ie(ye.keywords, ee.case_insensitive)), te.keywordPat … [truncated]
-             return function(ee) {
-               ee.variants && !ee.cachedVariants && (ee.cachedVariants = ee.variants.map((function(Pe) {
-                 return qe(ee, {
-                   variants: null
-                 }, Pe)
-               })));
-               if (ee.cachedVariants) return ee.cachedVariants;
-               if (yP(ee)) return qe(ee, {
-                 starts: ee.starts ? qe(ee.starts) : null
-               });
-               if (Object.isFrozen(ee)) return qe(ee);
-               return ee
- ... (52 more removed lines; see GitHub link above)
+           this.parameters = {
+             ...OE,
+             EO: pE.c.clamp(OE.EO, .05, 1)
+           }, this.progress = null !== (uE = OE.vu) && void 0 !== uE ? uE : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L585-L596` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L890-L891) · [Before (L585-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L585-L596)

```diff
- 
-         function He(ee, Pe, Ne) {
-           let Me = "",
-             qe = "";
-           "object" === typeof Pe ? (Me = ee, Ne = Pe.ignoreIllegals, qe = Pe.language) : (eP("10.7.0", "highlight(lang, code, ...args) has been deprecated."), eP("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), qe … [truncated]
-           const ye = {
-             code: Me,
-             language: qe
-           };
-           ze("before:highlight", ye);
-           const Ye = ye.result ? ye.result : Xe(ye.language, ye.code, Ne);
-           return Ye.code = ye.code, ze("after:highlight", Ye), Ye
+         handleMouseInput(EE) {
+           this.isMouseDown = EE
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L598-L731` → after: `L893-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L893-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L893-L936) · [Before (L598-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L598-L731)

```diff
- 
-         function Xe(ee, Pe, qe, ye) {
-           const le = Object.create(null);
- 
-           function se() {
-             if (!ze.keywords) return void ke.addText(De);
-             let ee = 0;
-             ze.keywordPatternRe.lastIndex = 0;
-             let Pe = ze.keywordPatternRe.exec(De),
-               Ne = "";
-             for (; Pe;) {
-               Ne += De.substring(ee, Pe.index);
-               const qe = Se.case_insensitive ? Pe[0].toLowerCase() : Pe[0],
-                 ye = (Me = qe, ze.keywords[Me]);
-               if (ye) {
-                 const [ee, Me] = ye;
- ... (118 more removed lines; see GitHub link above)
+         handleTick(EE) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(EE))
+         }
+         updateMover() {
+           this.ticksUntilDirectionChange--, (this.ticksUntilDirectionChange <= 0 || Math.abs(this.moverPosition - this.moverTarget) < .02) && this.pickNewMoverTarget();
+           const EE = Math.sign(this.moverTarget - this.moverPosition);
+           this.moverPosition += EE * this.parameters.mO * .004, this.moverPosition = Math.max(0, Math.min(1, this.moverPosition))
+         }
+         pickNewMoverTarget() {
+           this.moverTarget = Math.random(), this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         randomNumTicksUntilDirectionChange() {
+           const EE = pE.c.clamp(1 - .7 * this.parameters.XO, 0, 1.4);
+           return Math.floor(60 * EE + 40 * Math.random())
+         }
+         updateCatchZone() {
+ ... (28 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L733-L794` → after: `L938-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L938-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L938-L964) · [Before (L733-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L733-L794)

```diff
-           const Se = Ze(ee);
-           if (!Se) throw ae(te.replace("{}", ee)), new Error('Unknown language: "' + ee + '"');
-           const je = qP(Se);
-           let Ke = "",
-             ze = ye || je;
-           const We = {},
-             ke = new Qe.__emitter(Qe);
-           ! function() {
-             const ee = [];
-             for (let Pe = ze; Pe !== Se; Pe = Pe.parent) Pe.scope && ee.unshift(Pe.scope);
-             ee.forEach((ee => ke.openNode(ee)))
-           }();
-           let De = "",
-             Je = 0,
-             ve = 0,
-             pe = 0,
- ... (46 more removed lines; see GitHub link above)
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       },
+       precisionBar: class {
+         constructor(EE, mE, XE) {
+           var uE, OE, lE, UE, DE;
+           this.resolveRequest = mE, this.tearDownNotification = XE, this.startTime = void 0, this.speed = void 0, this.UO = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const qE = EE;
+           this.parameters = {
+             ...qE,
+             speed: null !== (uE = qE.speed) && void 0 !== uE ? uE : .5,
+             UO: pE.c.clamp(qE.UO, .05, 1),
+             label: null !== (OE = qE.label) && void 0 !== OE ? OE : [{
+               str: "Click when the marker is within the green zone."
+ ... (11 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L797-L822` → after: `L967-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L967-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L967-L968) · [Before (L797-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L797-L822)

```diff
- 
-         function de(ee, Pe) {
-           Pe = Pe || Qe.languages || Object.keys(Me);
-           const Ne = function(ee) {
-               const Pe = {
-                 value: tP(ee),
-                 illegal: !1,
-                 relevance: 0,
-                 _top: le,
-                 _emitter: new Qe.__emitter(Qe)
-               };
-               return Pe._emitter.addText(ee), Pe
-             }(ee),
-             qe = Pe.filter(Ze).filter(Ke).map((Pe => Xe(Pe, ee, !1)));
-           qe.unshift(Ne);
-           const ye = qe.sort(((ee, Pe) => {
- ... (10 more removed lines; see GitHub link above)
+         handleTick() {
+           this.isCompleted || this.updateMarkerPosition()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L824-L843` → after: `L970-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L970-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L970-L984) · [Before (L824-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L824-L843)

```diff
- 
-         function Ve(ee) {
-           let Pe = null;
-           const Ne = function(ee) {
-             let Pe = ee.className + " ";
-             Pe += ee.parentNode ? ee.parentNode.className : "";
-             const Ne = Qe.languageDetectRe.exec(Pe);
-             if (Ne) {
-               const Pe = Ze(Ne[1]);
-               return Pe || (be(te.replace("{}", Ne[1])), be("Falling back to no-highlight mode for this block.", ee)), Pe ? Ne[1] : "no-highlight"
-             }
-             return Pe.split(/\s+/).find((ee => ue(ee) || Ze(ee)))
-           }(ee);
-           if (ue(Ne)) return;
-           if (ze("before:highlightElement", {
-               el: ee,
- ... (4 more removed lines; see GitHub link above)
+         updateMarkerPosition() {
+           const EE = (Date.now() - this.startTime) / 1e3 * this.speed % 1;
+           this.markerPosition = EE <= .5 ? 2 * EE : 2 - 2 * EE
+         }
+         complete(EE) {
+           this.isCompleted = !0, this.resolveRequest(EE)
+         }
+         getState() {
+           return this.updateMarkerPosition(), {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               markerPosition: this.markerPosition
+             },
+             isActive: !0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L868-L874` → after: `L987-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L987-L988) · [Before (L868-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L868-L874)

```diff
-         let Fe = !1;
- 
-         function Se() {
-           if ("loading" === document.readyState) return Fe || window.addEventListener("DOMContentLoaded", (function() {
-             Se()
-           }), !1), void(Fe = !0);
-           document.querySelectorAll(Qe.cssSelector).forEach(Ve)
+         tearDown() {
+           this.tearDownNotification()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L876-L878` → after: `L990-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L990-L993) · [Before (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L876-L878)

```diff
- 
-         function Ze(ee) {
-           return ee = (ee || "").toLowerCase(), Me[ee] || Me[qe[ee]]
+       },
+       rhythmClick: class {
+         constructor(EE, mE, XE) {
+           this.resolveRequest = mE, this.tearDownNotification = XE, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = EE, this.shrinkStartT … [truncated]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L880-L887` → after: `L995-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L995-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L995-L1001) · [Before (L880-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L880-L887)

```diff
- 
-         function je(ee, Pe) {
-           let {
-             languageName: Ne
-           } = Pe;
-           "string" === typeof ee && (ee = [ee]), ee.forEach((ee => {
-             qe[ee.toLowerCase()] = Ne
-           }))
+         handleMouseInput(EE) {
+           if (!EE || this.isCompleted) return;
+           const mE = this.getOuterCircleProgress();
+           if (mE <= this.parameters.IO && mE >= -this.parameters.IO) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.qO) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L889-L892` → after: `L1003-L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1003-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1003-L1004) · [Before (L889-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L889-L892)

```diff
- 
-         function Ke(ee) {
-           const Pe = Ze(ee);
-           return Pe && !Pe.disableAutodetect
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, lE.H)(this.parameters.cO) && this.misses > this.parameters.cO ? this.complete(!1) : this.shrinkStartTime = Date.now()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L894-L899` → after: `L1006-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1006-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1006-L1008) · [Before (L894-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L894-L899)

```diff
- 
-         function ze(ee, Pe) {
-           const Ne = ee;
-           ye.forEach((function(ee) {
-             ee[Ne] && ee[Ne](Pe)
-           }))
+         handleTick() {
+           if (this.isCompleted) return;
+           this.getOuterCircleProgress() < -this.parameters.IO && this.handleMiss()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L901-L955` → after: `L1010-L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1010-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1010-L1027) · [Before (L901-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L901-L955)

```diff
-         Object.assign(ee, {
-           highlight: He,
-           highlightAuto: de,
-           highlightAll: Se,
-           highlightElement: Ve,
-           highlightBlock: function(ee) {
-             return eP("10.7.0", "highlightBlock will be removed entirely in v12.0"), eP("10.7.0", "Please use highlightElement now."), Ve(ee)
-           },
-           configure: function(ee) {
-             Qe = lP(Qe, ee)
-           },
-           initHighlighting: () => {
-             Se(), eP("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
-           },
-           initHighlightingOnLoad: function() {
-             Se(), eP("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
- ... (39 more removed lines; see GitHub link above)
+         getOuterCircleProgress() {
+           return 1 - (Date.now() - this.shrinkStartTime) / this.parameters.CO
+         }
+         complete(EE) {
+           this.isCompleted = !0, this.resolveRequest(EE)
+         }
+         getState() {
+           return {
+             type: this.type,
+             parameters: this.parameters,
+             state: {
+               outerCircleProgress: this.getOuterCircleProgress(),
+               successes: this.successes,
+               qO: this.parameters.qO,
+               misses: this.misses,
+               lastClickResult: this.lastClickResult
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L957-L972` → after: `L1029-L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1029-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1029-L1102) · [Before (L957-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L957-L972)

```diff
-         }), ee.debugMode = function() {
-           Ye = !1
-         }, ee.safeMode = function() {
-           Ye = !0
-         }, ee.versionString = "11.11.1", ee.regex = {
-           concat: me,
-           lookahead: xe,
-           either: he,
-           optional: Le,
-           anyNumberOfTimes: Re
-         };
-         for (const Ne in Te) "object" === typeof Te[Ne] && Pe(Te[Ne]);
-         return Object.assign(ee, Te), ee
-       },
-       xP = QP({});
-     xP.newInstance = () => QP({}), ee.exports = xP, xP.HighlightJS = xP, xP.default = xP
+         }
+         tearDown() {
+           this.tearDownNotification()
+         }
+       }
+     };
+ 
+     function oE() {
+       (0, CE.j)(UE.A.Qte, AE ? UE.A.Qte : 0), AE ? OE.n.DI("qteStateUpdated", AE.getState()) : OE.n.DI("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
+     }
+     class JE {
+       constructor(EE, mE) {
+ ... (58 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L974` → after: `L1104-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1104-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1104-L1111) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L974)

```diff
-   7755: (ee, Pe, Ne) => {
+   7880: (EE, mE, XE) => {
+     function uE(EE) {
+       return `#${[0,1,2].map((mE=>Math.round(Math.min(255,Math.max(0,EE[mE]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function OE(EE) {
+       return [parseInt(EE.slice(1, 3), 16), parseInt(EE.slice(3, 5), 16), parseInt(EE.slice(5, 7), 16)]
+     }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L976-L978` → after: `L1113-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1113-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1113-L1115) · [Before (L976-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L976-L978)

```diff
-       b: () => Me
-     });
-     const Me = Ne(7760)
+       d: () => OE,
+       g: () => uE
+     })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L980` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1117) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L980)

```diff
-   7767: (ee, Pe, Ne) => {
+   7912: (EE, mE, XE) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L982` → after: `L1119-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1119-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1119-L1123) · [Before (L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L982)

```diff
-       c: () => xe
+       c: () => OE,
+       d: () => uE,
+       g: () => pE,
+       k: () => DE,
+       o: () => lE
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L984-L1178` → after: `L1125-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1125-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1125-L1141) · [Before (L984-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L984-L1178)

```diff
-     const Me = "[A-Za-z$_][0-9A-Za-z$_]*",
-       qe = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugge … [truncated]
-       ye = ["true", "false", "null", "undefined", "NaN", "Infinity"],
-       Ye = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigU … [truncated]
-       te = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
-       le = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
-       se = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
-       Qe = [].concat(le, Ye, te);
- 
-     function xe(ee) {
-       const Pe = ee.regex,
-         Ne = Me,
-         xe = "<>",
-         Re = "</>",
-         Le = {
-           bx: /<[A-Za-z0-9\\._:-]+/,
- ... (179 more removed lines; see GitHub link above)
+     const uE = ["sine", "triangle", "square", "sawtooth"],
+       OE = 55,
+       pE = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (1 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1180-L1196` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1143) · [Before (L1180-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1180-L1196)

```diff
-           label: "func.def",
-           contains: [ke],
-           illegal: /%/
-         };
-       const pe = {
-         match: Pe.concat(/\b/, (Ae = [...le, "super", "import"].map((ee => `${ee}\\s*\\(`)), Pe.concat("(?!", Ae.join("|"), ")")), Ne, Pe.lookahead(/\s*\(/)),
-         className: "title.function",
-         relevance: 0
-       };
-       var Ae;
-       const ne = {
-           bx: Pe.concat(/\./, Pe.lookahead(Pe.concat(Ne, /(?![0-9A-Za-z$_(])/))),
-           end: Ne,
-           excludeBegin: !0,
-           keywords: "prototype",
-           className: "property",
- ... (1 more removed lines; see GitHub link above)
+           syllableMs: 60
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1198-L1202` → after: `L1145-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1145-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1145-L1158) · [Before (L1198-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1198-L1202)

```diff
-         Ue = {
-           match: [/get|set/, /\s+/, Ne, /(?=\()/],
-           className: {
-             1: "keyword",
-             3: "title.function"
+         regular: {
+           waveform: "triangle",
+           pitchHz: 195,
+           glideSemitones: -.6,
+           durationMs: 70,
+           attackMs: 2,
+           releaseMs: 12,
+           lowpassHz: null,
+           volume: 1,
+           intonation: {
+             variationSemitones: 1.5,
+             declineSemitones: 2,
+             questionRiseSemitones: 4,
+             exclaimLiftSemitones: 2
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1204-L1206` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1160) · [Before (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1204-L1206)

```diff
-           contains: [{
-             bx: /\(\)/
-           }, ke]
+           syllableMs: 52
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1208-L1214` → after: `L1162-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1162-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1162-L1175) · [Before (L1208-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1208-L1214)

```diff
-         we = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ee.UNDERSCORE_IDENT_RE + ")\\s*=>",
-         Ee = {
-           match: [/const|var|let/, /\s+/, Ne, /\s*/, /=\s*/, /(async\s*)?/, Pe.lookahead(we)],
-           keywords: "async",
-           className: {
-             1: "keyword",
-             3: "title.function"
+         dark: {
+           waveform: "sawtooth",
+           pitchHz: 80,
+           glideSemitones: -.6,
+           durationMs: 85,
+           attackMs: 6,
+           releaseMs: 16,
+           lowpassHz: 420,
+           volume: 1.05,
+           intonation: {
+             variationSemitones: 1,
+             declineSemitones: 3.5,
+             questionRiseSemitones: 2.5,
+             exclaimLiftSemitones: 1
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1216-L1224` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1177) · [Before (L1216-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1216-L1224)

```diff
-           contains: [ke]
-         };
-       return {
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: me,
-         exports: {
-           PARAMS_CONTAINS: We,
-           CLASS_REFERENCE: Je
+           syllableMs: 64
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1226-L1313` → after: `L1179-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1179-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1179-L1192) · [Before (L1226-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1226-L1313)

```diff
-         illegal: /#(?![$_A-z])/,
-         contains: [ee.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
-           label: "use_strict",
-           className: "meta",
-           relevance: 10,
-           bx: /^\s*['"]use (strict|asm)['"]/
-         }, ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, Ve, Fe, Se, Ze, je, {
-           match: /\$\d+/
-         }, Xe, Je, {
-           scope: "attr",
-           match: Ne + Pe.lookahead(":"),
-           relevance: 0
- ... (72 more removed lines; see GitHub link above)
+         "high-pitched": {
+           waveform: "triangle",
+           pitchHz: 300,
+           glideSemitones: -.8,
+           durationMs: 55,
+           attackMs: 2,
+           releaseMs: 10,
+           lowpassHz: null,
+           volume: .8,
+           intonation: {
+             variationSemitones: 2.2,
+             declineSemitones: 2,
+             questionRiseSemitones: 5,
+             exclaimLiftSemitones: 3
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1315-L1392` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1194) · [Before (L1315-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1315-L1392)

```diff
-           contains: [ke]
-         }, pe, {
-           relevance: 0,
-           match: /\b[A-Z][A-Z_0-9]+\b/,
-           className: "variable.constant"
-         }, De, Ue, {
-           match: /\$[(.]/
-         }]
-       }
-     }
-   },
-   7773: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => Re
-     });
-     const Me = "[A-Za-z$_][0-9A-Za-z$_]*",
- ... (62 more removed lines; see GitHub link above)
+           syllableMs: 44
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1394-L1524` → after: `L1196-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1196-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1196-L1209) · [Before (L1394-L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1394-L1524)

```diff
-         de = {
-           className: "subst",
-           bx: "\\$\\{",
-           end: "\\}",
-           keywords: me,
-           contains: []
-         },
-         Ve = {
-           bx: ".?html`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [ee.BACKSLASH_ESCAPE, de],
-             subLanguage: "xml"
-           }
- ... (115 more removed lines; see GitHub link above)
+         gruff: {
+           waveform: "sawtooth",
+           pitchHz: 105,
+           glideSemitones: -.8,
+           durationMs: 75,
+           attackMs: 4,
+           releaseMs: 14,
+           lowpassHz: 900,
+           volume: .85,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 3,
+             questionRiseSemitones: 3,
+             exclaimLiftSemitones: 2
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1526-L1542` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1211) · [Before (L1526-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1526-L1542)

```diff
-           label: "func.def",
-           contains: [ke],
-           illegal: /%/
-         };
-       const pe = {
-         match: Pe.concat(/\b/, (Ae = [...le, "super", "import"].map((ee => `${ee}\\s*\\(`)), Pe.concat("(?!", Ae.join("|"), ")")), Ne, Pe.lookahead(/\s*\(/)),
-         className: "title.function",
-         relevance: 0
-       };
-       var Ae;
-       const ne = {
-           bx: Pe.concat(/\./, Pe.lookahead(Pe.concat(Ne, /(?![0-9A-Za-z$_(])/))),
-           end: Ne,
-           excludeBegin: !0,
-           keywords: "prototype",
-           className: "property",
- ... (1 more removed lines; see GitHub link above)
+           syllableMs: 58
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1544-L1548` → after: `L1213-L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1213-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1213-L1226) · [Before (L1544-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1544-L1548)

```diff
-         Ue = {
-           match: [/get|set/, /\s+/, Ne, /(?=\()/],
-           className: {
-             1: "keyword",
-             3: "title.function"
+         lively: {
+           waveform: "square",
+           pitchHz: 230,
+           glideSemitones: .6,
+           durationMs: 55,
+           attackMs: 2,
+           releaseMs: 10,
+           lowpassHz: 2400,
+           volume: .5,
+           intonation: {
+             variationSemitones: 2.6,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 5,
+             exclaimLiftSemitones: 3.5
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1550-L1552` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1228) · [Before (L1550-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1550-L1552)

```diff
-           contains: [{
-             bx: /\(\)/
-           }, ke]
+           syllableMs: 44
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1554-L1560` → after: `L1230-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1230-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1230-L1243) · [Before (L1554-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1554-L1560)

```diff
-         we = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + ee.UNDERSCORE_IDENT_RE + ")\\s*=>",
-         Ee = {
-           match: [/const|var|let/, /\s+/, Ne, /\s*/, /=\s*/, /(async\s*)?/, Pe.lookahead(we)],
-           keywords: "async",
-           className: {
-             1: "keyword",
-             3: "title.function"
+         posh: {
+           waveform: "triangle",
+           pitchHz: 175,
+           glideSemitones: 1.2,
+           durationMs: 90,
+           attackMs: 6,
+           releaseMs: 20,
+           lowpassHz: 2e3,
+           volume: 1,
+           intonation: {
+             variationSemitones: 2,
+             declineSemitones: 4,
+             questionRiseSemitones: 5,
+             exclaimLiftSemitones: 2.5
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1562-L1570` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1245) · [Before (L1562-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1562-L1570)

```diff
-           contains: [ke]
-         };
-       return {
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: me,
-         exports: {
-           PARAMS_CONTAINS: We,
-           CLASS_REFERENCE: Je
+           syllableMs: 60
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1572-L1659` → after: `L1247-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1247-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1247-L1260) · [Before (L1572-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1572-L1659)

```diff
-         illegal: /#(?![$_A-z])/,
-         contains: [ee.SHEBANG({
-           label: "shebang",
-           binary: "node",
-           relevance: 5
-         }), {
-           label: "use_strict",
-           className: "meta",
-           relevance: 10,
-           bx: /^\s*['"]use (strict|asm)['"]/
-         }, ee.APOS_STRING_MODE, ee.QUOTE_STRING_MODE, Ve, Fe, Se, Ze, je, {
-           match: /\$\d+/
-         }, Xe, Je, {
-           scope: "attr",
-           match: Ne + Pe.lookahead(":"),
-           relevance: 0
- ... (72 more removed lines; see GitHub link above)
+         mechanical: {
+           waveform: "square",
+           pitchHz: 140,
+           glideSemitones: 0,
+           durationMs: 60,
+           attackMs: 0,
+           releaseMs: 4,
+           lowpassHz: 1400,
+           volume: .55,
+           intonation: {
+             variationSemitones: 0,
+             declineSemitones: 0,
+             questionRiseSemitones: 0,
+             exclaimLiftSemitones: 0
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1661-L1669` → after: `L1262-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1262-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1262-L1271) · [Before (L1661-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1661-L1669)

```diff
-           contains: [ke]
-         }, pe, {
-           relevance: 0,
-           match: /\b[A-Z][A-Z_0-9]+\b/,
-           className: "variable.constant"
-         }, De, Ue, {
-           match: /\$[(.]/
-         }]
-       }
+           syllableMs: 62
+         }
+       };
+ 
+     function lE(EE) {
+       return "string" !== typeof EE ? EE : Object.hasOwn(pE, EE) ? pE[EE] : null
+     }
+ 
+     function UE(EE, mE, XE) {
+       return Math.min(XE, Math.max(mE, EE))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1673-L1703` → after: `L1275-L1293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1275-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1275-L1293) · [Before (L1673-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1673-L1703)

```diff
-       const Pe = ee.regex,
-         Ne = xe(ee),
-         Ye = Me,
-         te = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
-         le = {
-           bx: [/namespace/, /\s+/, ee.IDENT_RE],
-           beginScope: {
-             1: "keyword",
-             3: "title.class"
-           }
-         },
-         Re = {
-           beginKeywords: "interface",
-           end: /\{/,
-           excludeEnd: !0,
-           keywords: {
- ... (15 more removed lines; see GitHub link above)
+       const mE = UE(EE.durationMs, 10, 500),
+         XE = UE(EE.attackMs, 0, mE),
+         {
+           intonation: OE
+         } = EE;
+       return {
+         waveform: uE.includes(EE.waveform) ? EE.waveform : "sine",
+         pitchHz: UE(EE.pitchHz, 20, 4e3),
+         glideSemitones: UE(EE.glideSemitones, -24, 24),
+         durationMs: mE,
+         attackMs: XE,
+         releaseMs: UE(EE.releaseMs, 0, mE - XE),
+         lowpassHz: null === EE.lowpassHz ? null : UE(EE.lowpassHz, 20, 2e4),
+         volume: UE(EE.volume, 0, 2),
+         intonation: {
+           variationSemitones: UE(OE.variationSemitones, 0, 6),
+ ... (3 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L1705-L1723` → after: `L1295-L1296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L1295-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/118.js#L1295-L1296) · [Before (L1705-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/118.js#L1705-L1723)

```diff
-         he = (ee, Pe, Ne) => {
-           const Me = ee.contains.findIndex((ee => ee.label === Pe));
-           if (-1 === Me) throw new Error("can not find mode to replace");
-           ee.contains.splice(Me, 1, Ne)
-         };
-       Object.assign(Ne.keywords, Le), Ne.exports.PARAMS_CONTAINS.push(me);
-       const ue = Ne.contains.find((ee => "attr" === ee.scope)),
-         He = Object.assign({}, ue, {
-           match: Pe.concat(Ye, Pe.lookahead(/\s*\?:/))
-         });
-       Ne.exports.PARAMS_CONTAINS.push([Ne.exports.CLASS_REFERENCE, ue, He]), Ne.contains = Ne.contains.concat([me, le, Re, He]), he(Ne, "shebang", ee.SHEBANG()), he(Ne, "use_strict", {
-         className: "meta",
-         relevance: 10,
-         bx: /^\s*['"]use strict['"]/
-       });
-       return Ne.contains.find((ee => "func.def" === ee.label)).relevance = 0, Object.assign(Ne, {
- ... (3 more removed lines; see GitHub link above)
+         syllableMs: UE(EE.syllableMs, 25, 200)
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [119];
+ export const ids = [119, 120];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L4)

```diff
-   7775: (ee, Pe, Ne) => {
+   7849: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L6` → after: `L6-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L6-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L6-L60) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L6)

```diff
-       c: () => he
+       $: () => cE,
+       Bb: () => xE,
+       C: () => zE,
+       Cc: () => Em,
+       E: () => Xm,
+       Ec: () => OE,
+       Fb: () => wE,
+       Fc: () => Om,
+       G: () => ME,
+       Gb: () => tE,
+       H: () => RE,
+       I: () => mm,
+       J: () => sE,
+       Kb: () => dE,
+       M: () => iE,
+       Nb: () => kE,
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L8-L112` → after: `L62-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L62-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L62-L632) · [Before (L8-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L8-L112)

```diff
-     const Me = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       qe = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       ye = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       Ye = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       te = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       le = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var se = Ne(7778),
-       Qe = Ne(7787);
-     const xe = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       Re = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
-     function Le(ee) {
-       return ee.split("\n").filter((ee => ee.startsWith("## "))).map((ee => ee.replace(/^## (.+)$/gm, "$1").trim()))
-     }
- 
-     function me(ee) {
- ... (89 more removed lines; see GitHub link above)
+     const uE = 38,
+       OE = 33.333333333333336,
+       pE = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (555 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L114` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L634) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L114)

```diff
-   7807: (ee, Pe, Ne) => {
+   7843: (EE, mE, XE) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L116-L118` → after: `L636-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L636-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L636-L706) · [Before (L116-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L116-L118)

```diff
-       d: () => xe,
-       g: () => Me,
-       j: () => Ye,
+       $: () => uE.G,
+       $b: () => uE.hb,
+       A: () => hE,
+       Ad: () => uE.qc,
+       Ae: () => fE,
+       Bc: () => oE,
+       Be: () => DE,
+       Cb: () => uE.Z,
+       Cd: () => cE,
+       Ce: () => WE,
+       D: () => uE.y,
+       Dc: () => pm,
+       Ed: () => QE,
+       Ee: () => Jm,
+       Fc: () => uE.ub,
+       G: () => em,
+ ... (55 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L120-L123` → after: `L708-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L708-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L708-L720) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L120-L123)

```diff
-       n: () => ue,
-       o: () => te,
-       q: () => qe,
-       r: () => ye,
+       mb: () => uE.Q,
+       mc: () => uE.ib,
+       md: () => uE.cc,
+       me: () => qm,
+       n: () => uE.o,
+       oc: () => RE,
+       oe: () => om,
+       pb: () => IE,
+       pd: () => uE.ec,
+       pe: () => yE,
+       qb: () => JE,
+       r: () => uE.r,
+       re: () => rE,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L125-L126` → after: `L722-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L722-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L722-L738) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L125-L126)

```diff
-       v: () => me,
-       x: () => Le
+       sc: () => bE,
+       td: () => uE.hc,
+       ub: () => uE.T,
+       vc: () => Dm,
+       vd: () => uE.lc,
+       ve: () => gE,
+       w: () => Im,
+       wb: () => uE.W,
+       wc: () => TE,
+       x: () => zE,
+       xb: () => wE,
+       xc: () => Mm,
+       xd: () => uE.oc,
+       yb: () => Um,
+       yc: () => OE.l,
+       ye: () => KE,
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L128` → after: `L740-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L740-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L740-L767) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L128)

```diff
-     const Me = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;
+     var uE = XE(7849),
+       OE = XE(4218);
+     const pE = Math.round(1e3 / uE.Ec),
+       lE = 4,
+       UE = 2;
+ 
+     function DE() {
+       return crypto.getRandomValues(new Uint32Array(UE))
+     }
+     const qE = {
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
+       },
+       CE = 16,
+       IE = {
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L131-L135` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L770) · [Before (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L131-L135)

```diff
-       try {
-         return decodeURIComponent(ee.slice(1))
-       } catch {
-         return ee.slice(1)
-       }
+       return (EE.nametagsHidden ? HE.NametagsHidden : 0) | (EE.crouchToggle ? HE.CrouchToggle : 0) | (EE.bhopDisabled ? HE.BhopDisabled : 0) | (EE.disableBobbing ? HE.DisableBobbing : 0) | (EE.ezTowering ? HE.EzTowering | HE.EzTowerJump : 0) | (EE.ezBridging ? HE.EzBridging : 0)  … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L139` → after: `L809-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L809-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L809-L814) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L139)

```diff
-       return ee.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+       const mE = {
+         off: 0,
+         lit: LE.CellLight,
+         all: LE.CellLight | LE.CellLightUnlit
+       } [EE.cellLight];
+       return (EE.showFog ? LE.ShowFog : 0) | (EE.lighting ? LE.Lighting : 0) | (EE.chunkFade ? LE.ChunkFade : 0) | mE
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L141` → after: `L816-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L816-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L816-L859) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L141)

```diff
-     const Ye = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${Me.source}`, "g");
+     const bE = {
+         ResetFirst: 1,
+         AdStart: 2,
+         PreventMovement: 4,
+         AdEnd: 8,
+         PayloadMaxBytes: 1 << 20
+       },
+       HE = {
+         NametagsHidden: 1,
+         CrouchToggle: 2,
+         BhopDisabled: 4,
+         DisableBobbing: 8,
+         EzTowering: 16,
+         EzBridging: 32,
+         ShowChunkBorders: 64,
+         TouchWalk: 128,
+ ... (28 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L144` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L862) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L144)

```diff
-       return 2 === ee.length ? Pe.replace(/^ (.*) $/, "$1") : Pe
+       return (EE | mE << 8) >>> 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L148` → after: `L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L866) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L148)

```diff
-       return "" === ee.trim()
+       return 255 & EE
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L152-L154` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L870) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L152-L154)

```diff
-       const Pe = [];
-       for (const Ne of ee.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Pe.length > 0 && Pe[Pe.length - 1].endsWith("\\") ? Pe[Pe.length - 1] += `|${Ne}` : Pe.push(Ne);
-       return Pe.map((ee => ee.trim().replaceAll("\\|", "|")))
+       return EE >>> 8
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L160-L182` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L874) · [Before (L160-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L160-L182)

```diff
-       const Pe = [],
-         Ne = [{
-           indent: -1,
-           items: Pe
-         }];
-       let Me = null;
-       for (const qe of ee) {
-         const ee = qe.match(Qe);
-         if (!ee) {
-           Me && (Me.text += ` ${qe.trim()}`);
-           continue
-         }
-         const Pe = ee[1].replace(/\t/g, "  ").length;
-         for (; Pe <= Ne[Ne.length - 1].indent;) Ne.pop();
-         Me = {
-           text: ee[3].trim(),
- ... (7 more removed lines; see GitHub link above)
+       return EE + 3 & -4
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L186-L270` → after: `L910-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L910-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L910-L999) · [Before (L186-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L186-L270)

```diff
-       const Pe = ee.replace(/\r\n/g, "\n").split("\n"),
-         Ne = [];
-       let Me = 0;
-       for (; Me < Pe.length;) {
-         const ee = Pe[Me];
-         if (le(ee)) {
-           Me++;
-           continue
-         }
-         const qe = ee.match(/^\s*```\s*(\w*)\s*$/);
-         if (qe) {
-           const ee = [];
-           for (Me++; Me < Pe.length && !/^\s*```\s*$/.test(Pe[Me]);) ee.push(Pe[Me]), Me++;
-           Me++, Ne.push({
-             kind: "code",
-             lang: qe[1] || "text",
- ... (69 more removed lines; see GitHub link above)
+       return EE === kE.WorldgenSeed || EE === kE.Generate
+     }
+     const ZE = 4,
+       dE = 99,
+       aE = {
+         PAIRS_MAX: 16,
+         FIXED_WORDS: 2,
+         PAIR_WORDS: 2,
+         WORDS_MAX: 34
+       },
+       tE = {
+         BYTES: 12,
+         WEBGPU: 1,
+         GL: 2,
+         WEBGPU_LOSSES_MAX: 2,
+         LOST: 0,
+ ... (74 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L310-L312` → after: `L1004-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L1004-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L1004-L1012) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L310-L312)

```diff
-         title: Me,
-         intro: qe,
-         sections: ye
+         status: EE[uE.W.Status],
+         lastError: EE[uE.W.LastError],
+         lastErrorDetail: EE[uE.W.LastErrorDetail],
+         errorCount: EE[uE.W.ErrorCount],
+         frameIndex: EE[uE.W.FrameIndex],
+         tickIndex: EE[uE.W.TickIndex],
+         renderPending: EE[uE.W.RenderPending],
+         firstView: EE[uE.W.FirstView],
+         chunksCancelled: EE[uE.W.ChunksCancelled]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L317-L323` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L1025) · [Before (L317-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L317-L323)

```diff
-       return [{
-         heading: null,
-         blocks: ee.intro
-       }, ...ee.sections.map((ee => ({
-         heading: ee.heading,
-         blocks: ee.blocks
-       })))]
+       return "none" !== EE
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L326-L327` → after: `L1028-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L1028-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L1028-L1037) · [Before (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L326-L327)

```diff
-     function ue(ee) {
-       return ee.flatMap((ee => "code" === ee.kind ? [ee] : "quote" === ee.kind ? ue(ee.blocks) : []))
+     function pE(EE, mE) {
+       if (!EE) return "none";
+       switch (mE) {
+         case uE.mb.Drawn:
+           return "drawn";
+         case uE.mb.Paced:
+           return "paced";
+         default:
+           return "skipped"
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L331-L349` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/119.js#L1041) · [Before (L331-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/119.js#L331-L349)

```diff
-       switch (ee.kind) {
-         case "heading":
-         case "paragraph":
-           return ee.text;
-         case "code":
-           return ee.code;
-         case "table":
-           return [ee.header, ...ee.rows].map((ee => ee.join(" "))).join(" ");
-         case "list": {
-           const Pe = ee => ee.map((ee => `${ee.text} ${Pe(ee.children)}`)).join(" ");
-           return Pe(ee.items)
-         }
-         case "quote":
-           return ee.blocks.map(He).join(" ");
-         case "image":
-           return ee.alt;
- ... (3 more removed lines; see GitHub link above)
+       return "drawn" === EE
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L5` → after: `L4-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L4-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/120.js#L4-L632) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/120.js#L4-L5)

```diff
-   7778: ee => {
-     ee.exports = '# Block Names (1592 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   7849: (EE, mE, XE) => {
+     XE.d(mE, {
+       $: () => cE,
+       Bb: () => xE,
+       C: () => zE,
+       Cc: () => Em,
+       E: () => Xm,
+       Ec: () => OE,
+       Fb: () => wE,
+       Fc: () => Om,
+       G: () => ME,
+       Gb: () => tE,
+       H: () => RE,
+       I: () => mm,
+       J: () => sE,
+       Kb: () => dE,
+ ... (613 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L4-L5` → after: `L4-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L4-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L1184) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/121.js#L4-L5)

```diff
-   7787: ee => {
-     ee.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   38891: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => qE,
+       g: () => DE,
+       k: () => UE
+     });
+     var uE = XE(170);
+     const OE = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let pE = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       lE = OE;
+     new Map, new Map, new Map;
+ 
+     function UE(EE) {
+       var mE;
+       return null !== (mE = (0, uE.e)(pE, EE)) && void 0 !== mE ? mE : null
+     }
+ ... (1165 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L4-L810` → after: `L4-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/122.js#L4-L56) · [Before (L4-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/122.js#L4-L810)

```diff
-     9626: (ee, Pe, Ne) => {
-       Ne.d(Pe, {
-         d: () => de
-       });
-       var Me = Ne(64),
-         qe = Ne(1974),
-         ye = Ne(2006),
-         Ye = Ne(3036),
-         te = Ne(1458),
-         le = Ne(1982),
-         se = Ne(1847),
-         Qe = Ne(1874),
-         xe = Ne(1373),
-         Re = Ne.n(xe),
-         Le = Ne(9619),
-         me = Ne(1411);
- ... (791 more removed lines; see GitHub link above)
+   43682: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => pE,
+       f: () => lE
+     });
+     var uE = XE(33);
+     let OE = !1;
+ 
+     function pE() {
+       return OE
+     }
+ 
+     function lE(EE) {
+       OE !== EE && (OE = EE, uE.n.DI("replayViewer|videoExportChanged"))
+     }
+   },
+ ... (37 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L812-L827` → after: `L58-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L58-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/122.js#L58-L131) · [Before (L812-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/122.js#L812-L827)

```diff
- 
-       function le(ee) {
-         const Pe = [];
-         let Ne = 0;
-         for (const Me of ee.matchAll(Ye)) {
-           Me.index > Ne && Pe.push(ee.slice(Ne, Me.index));
-           const [, qe, Ye, le, se, Qe, xe] = Me;
-           void 0 !== qe ? Pe.push(te(qe, Ye)) : void 0 !== le || void 0 !== se ? Pe.push((0, ye.jsx)("strong", {
-             children: null !== le && void 0 !== le ? le : se
-           }, Me.index)) : void 0 !== Qe ? Pe.push((0, ye.jsx)("em", {
-             children: Qe
-           }, Me.index)) : Pe.push((0, ye.jsx)("code", {
-             children: xe
-           }, Me.index)), Ne = Me.index + Me[0].length
-         }
-         return Ne < ee.length && Pe.push(ee.slice(Ne)), Pe
+     }
+   },
+   41697: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => cE,
+       g: () => CE,
+       j: () => LE,
+       n: () => IE
+     });
+     var uE = XE(460),
+       OE = XE(1163),
+       pE = XE(1250),
+       lE = XE(51);
+     const UE = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+ ... (58 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L830-L840` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/122.js#L135-L137) · [Before (L830-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/122.js#L830-L840)

```diff
-       function se(ee, Pe) {
-         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         const Me = ee.map(((ee, Pe) => (0, ye.jsxs)("li", {
-           children: [le(ee.text), ee.children.length > 0 && se(ee.children, !1)]
-         }, Pe)));
-         return Pe ? (0, ye.jsx)("ol", {
-           start: Ne,
-           children: Me
-         }) : (0, ye.jsx)("ul", {
-           children: Me
-         })
+     function UE() {
+       return null === pE ? null : {
+         ...pE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L842-L891` → after: `L139-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L139-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/122.js#L139-L163) · [Before (L842-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/122.js#L842-L891)

```diff
- 
-       function Qe(ee, Pe) {
-         switch (ee.kind) {
-           case "heading":
-             return ee.level <= 2 ? (0, ye.jsx)("h3", {
-               children: le(ee.text)
-             }, Pe) : (0, ye.jsx)("h4", {
-               children: le(ee.text)
-             }, Pe);
-           case "paragraph":
-             return (0, ye.jsx)("p", {
-               children: le(ee.text)
-             }, Pe);
-           case "list":
-             return (0, ye.jsx)(Me.Fragment, {
-               children: se(ee.items, ee.ordered)
- ... (34 more removed lines; see GitHub link above)
+     }
+ 
+     function DE(EE) {
+       var mE;
+       null !== (mE = OE) && void 0 !== mE && mE(EE) && (pE = {
+         ...EE
+       })
+     }
+     const qE = 1;
+ 
+     function CE() {
+       return function(EE, mE) {
+         return null === EE ? mE : null === mE ? EE : Math.min(EE, mE)
+       }("undefined" === typeof location ? null : function(EE) {
+         const mE = new URLSearchParams(EE).get("renderDistanceMax");
+         if (null === mE || !/^\d{1,2}$/.test(mE)) return null;
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L893-L907` → after: `L165-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L165-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/122.js#L165-L194) · [Before (L893-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/122.js#L893-L907)

```diff
- 
-       function xe(ee) {
-         let {
-           markdown: Pe
-         } = ee, Ne = 0;
-         return (0, ye.jsx)("div", {
-           className: "StudioAiAnswerText",
-           children: (0, qe.x)(Pe).map(((ee, Pe) => {
-             if ("list" !== ee.kind || !ee.ordered) return Ne = 0, Qe(ee, Pe);
-             const qe = Ne + 1;
-             return Ne += ee.items.length, (0, ye.jsx)(Me.Fragment, {
-               children: se(ee.items, !0, qe)
-             }, Pe)
-           }))
-         })
+     }
+ 
+     function cE(EE, mE) {
+       return null === mE ? EE : IE(null !== EE && void 0 !== EE ? EE : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, mE)
+     }
+   },
+   7858: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => DE,
+       f: () => pE,
+       i: () => UE
+     });
+     var uE = XE(4218),
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L909-L3925` → after: `L196-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L196-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/122.js#L196-L206) · [Before (L909-L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/122.js#L909-L3925)

```diff
-     },
-     7999: (ee, Pe, Ne) => {
-         Ne.r(Pe), Ne.d(Pe, {
-           default: () => ar
-         });
-         var Me = Ne(64),
-           qe = Ne(2034),
-           ye = Ne(1373),
-           Ye = Ne.n(ye),
-           te = Ne(1341),
-           le = Ne(437),
-           se = Ne(449),
-           Qe = Ne(767),
-           xe = Ne(459),
-           Re = Ne(2066),
-           Le = Ne(1332),
- ... (3001 more removed lines; see GitHub link above)
+     }
+ 
+     function DE(EE) {
+       const mE = OE.d[255 & EE];
+       if (void 0 === mE) return;
+       const XE = EE >>> 8 & 255,
+         pE = {
+           action: mE,
+           down: 0 !== (XE & uE.e.Down),
+           flags: XE,
+           press: EE >>> 16
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L3927-L32686` → after: `L208-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L208-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/122.js#L208-L280) · [Before (L3927-L32686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/122.js#L3927-L32686)

```diff
- 
-         function qq(ee) {
-           let {
-             layout: Pe,
-             view: Ne,
-             hover: Me,
-             edgeDraftFromKey: qe,
-             draftPath: ye,
-             draftTarget: te,
-             isDraftTargetValid: le,
-             onItemPointerEnter: se,
-             onItemPointerLeave: Qe
-           } = ee;
-           const xe = (ee, Pe) => null !== Me && ("node" === Me.kind ? ee.fromKey === Me.key || ee.toKey === Me.key : Me.edgeIndex === Pe),
-             Re = ee => {
-               if (null === Me) return !1;
- ... (28744 more removed lines; see GitHub link above)
+       for (const uE of lE) uE(pE)
+     }
+   },
+   43767: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => OE,
+       e: () => pE
+     });
+     let uE = null;
+ 
+     function OE(EE, mE) {
+       uE = {
+         conn: EE,
+         reason: mE
+       }
+     }
+ ... (57 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/123.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/123.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/123.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/123.js#L4-L6)

```diff
-   7814: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => Me
+   9657: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => DE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L8-L4681` → after: `L8-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L8-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/123.js#L8-L1181) · [Before (L8-L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/123.js#L8-L4681)

```diff
-     const Me = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
-  * @param entityId
-  */
- getPosition(entityId: EntityId): Pos
- /**
- ... (4658 more removed lines; see GitHub link above)
+     XE(9659);
+     var uE = XE(1530),
+       OE = XE(2317),
+       pE = XE(1412);
+     const lE = "help@bloxd.io";
+ 
+     function UE(EE, mE, XE) {
+       return "deletionPending" === XE.reason ? EE("creatorMonetise:heldDeletionPending") : null === XE.until ? EE("creatorMonetise:heldBanned") : EE("creatorMonetise:heldBannedUntil", {
+         date: (0, uE.e)(mE, "creatorMonetise:heldBannedUntil", XE.until, {
+           dateStyle: "medium"
+         })
+       })
+     }
+ 
+     function DE(EE) {
+       let {
+ ... (1158 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/124.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/124.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851)

#### 1. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L2)

```diff
- export const ids = [124];
+ export const ids = [124, 700];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L4)

```diff
-   7889: (ee, Pe, Ne) => {
+   54337: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L6-L7)

```diff
-       b: () => ue,
-       e: () => He
+       d: () => LE,
+       h: () => cE,
+       k: () => IE,
+       o: () => qE,
+       s: () => lE,
+       w: () => CE,
+       z: () => UE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L9-L19` → after: `L14-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L14-L46) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L9-L19)

```diff
-     var Me = Ne(1373),
-       qe = Ne.n(Me),
-       ye = Ne(64),
-       Ye = Ne(1535),
-       te = Ne(7895),
-       le = Ne(2610),
-       se = Ne(4262),
-       Qe = Ne(7899),
-       xe = Ne(1411);
-     const Re = new WeakMap;
-     let Le = 0;
+     var uE = XE(86),
+       OE = XE(54299),
+       pE = XE(54309);
+     const lE = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new OE.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (EE => {
+           this.setStatus(EE)
+         }), (() => {
+           this.setStatus(null)
+         })), this.getStatus = () => this.status, this.subscribe = EE => (this.listeners.add(EE), () => {
+           this.listeners.delete(EE)
+         })
+       }
+       setStatus(EE) {
+         this.status = EE;
+         for (const mE of this.listeners) mE()
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L22-L23` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L49-L61) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L22-L23)

```diff
-       let Pe = Re.get(ee);
-       return void 0 === Pe && (Pe = Le++, Re.set(ee, Pe)), Pe
+       var mE;
+       let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (EE.availability) {
+         case "guest":
+           return "Sign in and play for a week to use Bot.xd.";
+         case "tooNew":
+           return `Bot.xd unlocks in ${(0,pE.d)((null!==(mE=EE.availableFrom)&&void 0!==mE?mE:XE)-XE)}.`;
+         case "noUsageLeft":
+           return `You've used this week's Bot.xd usage.${DE(EE,XE)}`;
+         case "ok":
+         case "unavailable":
+           return null
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L27-L40` → after: `L65-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L65-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L65-L77) · [Before (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L27-L40)

```diff
-       let {
-         piece: Pe
-       } = ee;
-       return "space" === Pe.kind ? (0, xe.jsx)(xe.Fragment, {
-         children: Pe.text
-       }) : (0, xe.jsx)("span", {
-         className: "DialogueWord",
-         style: {
-           "--word-delay": `${Pe.delayMs}ms`
-         },
-         children: (0, xe.jsx)(te.c, {
-           text: "icon" === Pe.kind ? `[[${Pe.icon}]]` : Pe.text
-         })
-       })
+       var mE;
+       let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       switch (EE.availability) {
+         case "guest":
+           return !0;
+         case "tooNew":
+           return (null !== (mE = EE.availableFrom) && void 0 !== mE ? mE : 0) > XE;
+         case "noUsageLeft":
+           return EE.resetsAt > XE;
+         case "ok":
+         case "unavailable":
+           return !1
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L44-L66` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L81) · [Before (L44-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L44-L66)

```diff
-       let {
-         display: Pe
-       } = ee;
-       const {
-         selectedLanguage: Ne
-       } = (0, Ye.D)(), Me = (0, ye.useMemo)((() => (0, Qe.d)((0, Qe.h)(Pe).plan.pieces)), [Pe, Ne.code]);
-       return (0, xe.jsxs)("div", {
-         className: qe()("Dialogue", {
-           DialogueAnimateIn: !1 !== Pe.animateIn
-         }),
-         children: [Pe.speakerName && (0, xe.jsx)(le.b, {
-           text: Pe.speakerName,
-           className: "DialogueSpeaker"
-         }), (0, xe.jsx)("p", {
-           className: "DialogueLine",
-           children: Me.map(((ee, Pe) => 1 === ee.length && "space" === ee[0].kind ? ee[0].text : (0, xe.jsx)("span", {
- ... (7 more removed lines; see GitHub link above)
+       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${DE(EE,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L92-L116` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L85) · [Before (L92-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L92-L116)

```diff
-       let {
-         text: Pe
-       } = ee;
-       const Ne = [];
-       let te = "";
-       return (0, qe.dc)(Pe).forEach(((ee, Pe) => {
-         if ("string" === typeof ee || !(0, ye.e)(ee.icon)) return void(te += "string" === typeof ee ? ee : ee.icon);
-         const qe = Math.max(0, te.trimEnd().search(/\S{1,12}$/));
-         Ne.push((0, Ye.jsxs)(Me.Fragment, {
-           children: [te.slice(0, qe), (0, Ye.jsxs)("span", {
-             className: "InlineIconTextGlue",
-             children: [te.slice(qe), (0, Ye.jsx)("span", {
-               className: "InlineIconTextIcon",
-               role: "img",
-               "aria-label": ee.icon,
-               children: (0, Ye.jsx)(ye.c, {
- ... (9 more removed lines; see GitHub link above)
+       return "guest" === (null === EE || void 0 === EE ? void 0 : EE.availability) ? "Log in to use Bot.xd." : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L505-L531` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L89-L91) · [Before (L505-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L505-L531)

```diff
-       let {
-         qte: Pe
-       } = ee;
-       switch (Pe.type) {
-         case "progressBar":
-           return (0, te.jsx)(le, {
-             initialParameters: Pe.parameters
-           });
-         case "timedClick":
-           return (0, te.jsx)(Re, {
-             initialParameters: Pe.parameters
-           });
-         case "gravityBar":
-           return (0, te.jsx)(Le, {
-             initialParameters: Pe.parameters
-           });
- ... (11 more removed lines; see GitHub link above)
+       var mE, XE;
+       const uE = null === EE ? "" : null !== (mE = qE(EE)) && void 0 !== mE ? mE : "ok" === EE.availability ? (0, pE.t)(EE) : "";
+       return null !== (XE = cE(EE)) && void 0 !== XE ? XE : `Bloxd's own AI. ${uE}`.trim()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L551` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L94) · [Before (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L551)

```diff
-   7822: (ee, Pe, Ne) => {
+   54292: (EE, mE, XE) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L553-L554` → after: `L96-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L96-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L96-L105) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L553-L554)

```diff
-       e: () => te,
-       h: () => le
+       b: () => eE,
+       f: () => PE,
+       h: () => hE,
+       k: () => yE,
+       l: () => oE,
+       p: () => JE,
+       s: () => bE,
+       t: () => AE,
+       v: () => ME,
+       z: () => HE
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L556-L563` → after: `L107-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L107-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L107-L147) · [Before (L556-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L556-L563)

```diff
-     var Me = Ne(64),
-       qe = Ne(1668),
-       ye = Ne(7828);
-     const Ye = {
-         getState: () => ye.d.getCurrentState(),
-         onFrame: qe.X
-       },
-       te = (0, Me.createContext)(Ye);
+     XE(1562);
+     var uE = XE(54252);
+     XE(54297);
+     const OE = 6e4;
+     new class {
+       constructor() {
+         this.calls = new Map, this.fullUntil = new Map
+       }
+       record(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         this.calls.set(EE, [...this.recent(EE, mE), mE])
+       }
+       markFull(EE) {
+         var mE;
+         let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now(),
+           uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L565-L566` → after: `L149-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L149-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L149-L156) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L565-L566)

```diff
-     function le() {
-       return (0, Me.useContext)(te)
+     function pE(EE) {
+       return EE > 36e5
+     }
+ 
+     function lE(EE, mE) {
+       var XE;
+       const uE = null === (XE = EE.headers.get(mE)) || void 0 === XE ? void 0 : XE.trim();
+       return void 0 !== uE && /^\d+$/.test(uE) ? Number(uE) : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L596-L598` → after: `L160-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L160-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L160-L166) · [Before (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L596-L598)

```diff
-       let Pe = 2166136261;
-       for (let Ne = 0; Ne < ee.length; Ne++) Pe ^= ee.charCodeAt(Ne), Pe = Math.imul(Pe, 16777619);
-       return (Pe >>> 0) / 4294967295 * 2 - 1
+       var mE;
+       const XE = null !== (mE = lE(EE, "retry-after")) && void 0 !== mE ? mE : lE(EE, "ratelimit-reset");
+       return null === XE ? null : 1e3 * XE
+     }
+ 
+     function DE(EE, mE) {
+       return `${function(EE){var mE;if("string"===typeof EE)return EE;if(429!==EE.status)return`http-${EE.status}`;if(pE(null!==(mE=UE(EE))&&void 0!==mE?mE:0))return"yearly-limit";const XE=lE(EE,"retry-after");return null===XE?"busy":`busy-ra${XE}`}(mE)}__${EE.replace(/[^A-Za-z0- … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L603-L611` → after: `L192-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L192-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L192-L199) · [Before (L603-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L603-L611)

```diff
-       if (Ve.test(ee)) return 1;
-       const Ne = ee.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         Me = Ne.replace(/[^0-9]/g, "");
-       if (Me.length > 0 && !/\p{L}/u.test(Ne)) return Math.min(Me.length, 4);
-       const qe = null !== (Pe = Ne.match(Se)) && void 0 !== Pe ? Pe : [];
-       if (0 === qe.length) {
-         var ye, Ye;
-         const ee = null !== (ye = null === (Ye = Ne.match(/\p{L}/gu)) || void 0 === Ye ? void 0 : Ye.length) && void 0 !== ye ? ye : 0;
-         return 0 === ee ? 0 : Math.min(Math.max(1, Math.round(ee / 2.5)), Le)
+       return {
+         format: null !== (mE = EE.callFormat) && void 0 !== mE ? mE : "simple",
+         nativeTools: !0 === EE.nativeTools
+       }
+     }
+     class eE extends Error {
+       constructor(EE, mE) {
+         super(`World Code AI ${EE}`), this.reason = EE, this.why = mE
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L619` → after: `L204-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L204-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L204-L227) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L619)

```diff
-       return ee.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       switch (EE) {
+         case "busy":
+           return "Bot.xd is busy right now.";
+         case "tooLarge":
+         case "failed":
+           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
+         case "timeout":
+           return "Bot.xd was thinking for too long and timed out.";
+         case "turnedAway":
+           return "Bot.xd was unable to answer.";
+         case "unavailable":
+           return "Bot.xd (free) can't answer for now.";
+         case "checkUnavailable":
+           return "The safety check isn't available right now."
+       }
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L623-L624` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L231) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L623-L624)

```diff
-       const Pe = ee.replace(/[^\p{L}]/gu, "");
-       return Pe.length >= 2 && Pe === Pe.toUpperCase() && Pe !== Pe.toLowerCase()
+       return "mcp" === EE ? "simple" : EE
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L627-L704` → after: `L234-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L234-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L234-L273) · [Before (L627-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L627-L704)

```diff
-     function We(ee, Pe) {
-       var Ne;
-       const Le = Pe && (0, Me.n)(Pe),
-         me = null !== (Ne = null === Le || void 0 === Le ? void 0 : Le.syllableMs) && void 0 !== Ne ? Ne : Me.d,
-         de = function(ee) {
-           const Pe = [];
-           for (const Me of (0, qe.dc)(ee))
-             if ("string" === typeof Me)
-               for (const ee of Me.split(/(\s+)/)) {
-                 if ("" === ee) continue;
-                 if (/^\s+$/.test(ee)) {
-                   Pe.push({
-                     kind: "space",
-                     text: ee
-                   });
-                   continue
- ... (62 more removed lines; see GitHub link above)
+     function JE(EE, mE, XE, uE) {
+       let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return TE(EE, mE, XE, oE(uE), OE).answer
+     }
+ 
+     function TE(EE, mE, XE, OE, pE) {
+       const lE = XE.flatMap((EE => {
+         const mE = (0, cE.i)(EE.name, EE.args);
+         return null === mE ? [] : [(0, LE.n)((0, uE.c)(OE), mE.name, mE.args)]
+       }));
+       let UE = !1;
+       return 0 !== lE.length || 0 !== (0, cE.j)(EE, OE).length || EE.includes("```") || (lE.push(...pE ? [] : (0, cE.e)(mE, OE, qE.t)), UE = lE.length > 0), {
+         answer: [EE, ...lE].join("\n\n").trim(),
+         hasCallsFromReasoning: UE
+       }
+     }
+ ... (24 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L706` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L275) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L706)

```diff
-           De += Me * me + (he.test(He.text) ? Ye : Xe.test(He.text) ? ye : 0)
+           mE(uE)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L727-L729` → after: `L281-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L281-L288) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L727-L729)

```diff
-       if ("string" === typeof ee) return ee;
-       const Pe = De.h.get().getCurrentLanguageCode();
-       return (0, ke.u)(Pe, ee.translationKey, (0, ke.t)(ee.params, Je.d.shown))
+       return EE.map((EE => ({
+         type: "function",
+         function: {
+           name: EE.name,
+           description: EE.description,
+           parameters: EE.inputSchema
+         }
+       })))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L732-L737` → after: `L291-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L291-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L291-L311) · [Before (L732-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L732-L737)

```diff
-     function pe(ee) {
-       const Pe = void 0 === ee.voice ? null : (0, Me.q)(ee.voice),
-         Ne = Pe && (0, Me.n)(Pe);
-       return {
-         plan: We(ve(ee.line), Ne),
-         synth: Ne
+     function HE(EE, mE, XE, uE, OE) {
+       var pE;
+       let lE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         UE = mE;
+       var DE;
+       EE.nativeTools && lE && (UE = null !== (DE = function(EE) {
+         const mE = EE.trimStart(),
+           XE = CE.exec(mE),
+           uE = IE.exec(mE);
+         if (null === XE || null !== uE && uE.index < XE.index) return null;
+         const OE = mE.slice(XE.index + XE[0].length);
+         return "" === OE.trim() ? null : OE
+       }(UE)) && void 0 !== DE ? DE : UE);
+       UE = UE.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
+       const qE = TE(UE, XE, uE, null !== (pE = EE.callFormat) && void 0 !== pE ? pE : "simple", OE);
+       return "" === qE.answer ? null : {
+ ... (5 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L742-L748` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L316-L317) · [Before (L742-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L742-L748)

```diff
-       const Pe = [];
-       let Ne = [];
-       for (const [qe, ye] of ee.entries()) {
-         var Me;
-         "space" === ye.kind && (" " !== ye.text || "icon" !== (null === (Me = ee[qe + 1]) || void 0 === Me ? void 0 : Me.kind)) ? (Ne.length > 0 && Pe.push(Ne), Pe.push([ye]), Ne = []) : Ne.push(ye)
-       }
-       return Ne.length > 0 && Pe.push(Ne), Pe
+       const mE = EE.trim();
+       return mE.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(mE) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(mE) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L751` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L320) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L751)

```diff
-   7828: (ee, Pe, Ne) => {
+   54297: (EE, mE, XE) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L753-L754` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L322) · [Before (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L753-L754)

```diff
-       d: () => Ve,
-       f: () => He
+       d: () => CE
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L756-L767` → after: `L324-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L324-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L324-L375) · [Before (L756-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L756-L767)

```diff
-     var Me = Ne(1800),
-       qe = Ne(29);
-     var ye = Ne(459);
-     var Ye = Ne(755);
-     var te = Ne(4223),
-       le = Ne(7832),
-       se = Ne(7855),
-       Qe = Ne(7721);
-     class xe {
-       constructor(ee, Pe, Ne, Me, qe, ye) {
-         this.id = ee, this.type = Pe, this.parameters = Ne, this.tearDownNotification = Me, this.onDonePromise = qe, this.resolveRequest = ye
-       }
+     var uE = XE(54302),
+       OE = XE(54299);
+     const pE = 15e3,
+       lE = uE.e;
+     let UE = [],
+       DE = 0,
+       qE = null;
+ 
+     function CE() {
+       DE += 1, IE()
+     }
+ 
+     function IE() {
+       qE ??= setTimeout((() => {
+         cE()
+       }), pE)
+ ... (36 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L771-L780` → after: `L378-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L378-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L378-L380) · [Before (L771-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L771-L780)

```diff
-       constructor(ee, Pe, Ne, Me, qe, ye) {
-         this.id = ee, this.type = Pe, this.parameters = Ne, this.resolveRequest = Me, this.onDonePromise = qe, this.tearDownNotification = ye, this.mouseSub = null, this.stopInputActions = null, this.stopShellTicks = null, this.tickSub = null, this.implementation = void 0, this.i … [truncated]
-         const Ye = He[Pe];
-         if (!Ye) throw console.error(`No QTE implementation registered for type: ${Pe}`), new Error(`No QTE implementation registered for type: ${Pe}`);
-         this.implementation = new Ye(Ne, (ee => {
-           this.isCompleted = !0, this.resolveRequest(ee)
-         }), this.tearDownNotification), this.setupInputHandlers()
-       }
-       setupInputHandlers() {
-         this.mouseSub = qe.l.subscribe("QTEMouseState", (ee => {
+       constructor(EE, mE, XE, OE) {
+         let pE;
+         this.path = EE, this.botName = mE, this.onStatus = XE, this.pending = null, uE.n.subscribe("userContextUpdated", (EE => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L782` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L382) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L782)

```diff
-             isDown: Pe
+             whamm: mE
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L784-L792` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L384) · [Before (L784-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L784-L792)

```diff
-           this.isCompleted || this.implementation.handleMouseInput(Pe)
-         })), this.stopInputActions = (0, se.i)((ee => {
-           this.isCompleted || !Re.has(ee.action) && !(0, se.f)(ee) || this.implementation.handleMouseInput(ee.down)
-         })), this.tickSub = qe.l.subscribe("noaTick", (ee => {
-           if (this.isCompleted) return;
-           const Pe = ee / 1e3;
-           this.implementation.handleTick(Pe)
-         })), this.stopShellTicks = (0, le.w)((() => {
-           this.isCompleted || this.implementation.handleTick(te.o / 1e3)
+           void 0 !== pE && mE !== pE && OE(), pE = mE
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L795-L806` → after: `L387-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L387-L395) · [Before (L795-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L795-L806)

```diff
-       cleanup() {
-         var ee, Pe;
-         this.mouseSub && (qe.l.unsubscribe(this.mouseSub), this.mouseSub = null), null === (ee = this.stopInputActions) || void 0 === ee || ee.call(this), this.stopInputActions = null, null === (Pe = this.stopShellTicks) || void 0 === Pe || Pe.call(this), this.stopShellTicks = nu … [truncated]
-       }
-       async waitUntilDone() {
-         await this.onDonePromise
-       }
-       getState() {
-         return this.implementation.getState()
-       }
-       tearDown() {
-         this.isCompleted = !0, this.cleanup(), this.implementation.tearDown()
+       run() {
+         let {
+           fresh: EE
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           fresh: !1
+         };
+         return EE && null !== this.pending ? this.pending.then((() => this.run())) : (this.pending ??= OE(this.path, {}).then((EE => (this.onStatus(EE), EE))).catch((EE => (console.warn(`AI Helper: ${this.botName}'s usage couldn't be checked`, EE), null))).finally((() => {
+           this.pending = null
+         })), this.pending)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L809-L1031` → after: `L398-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L398-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L398-L444) · [Before (L809-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L809-L1031)

```diff
-     const me = new Me.d,
-       he = new Map;
-     let ue = null;
-     const He = {
-       progressBar: class {
-         constructor(ee, Pe, Ne) {
-           var Me, qe, ye, Ye;
-           this.resolveRequest = Pe, this.tearDownNotification = Ne, this.progress = 0, this.Qy = void 0, this.xy = void 0, this.Ry = void 0, this.isCompleted = !1, this.clickCount = 0, this.parameters = void 0, this.type = "progressBar";
-           const te = ee;
-           this.Qy = null !== (Me = te.Qy) && void 0 !== Me ? Me : .075, this.xy = null !== (qe = te.xy) && void 0 !== qe ? qe : 1, this.progress = null !== (ye = te.ly) && void 0 !== ye ? ye : 30, this.Ry = null !== (Ye = te.Ry) && void 0 !== Ye && Ye, this.parameters = te
-         }
-         handleMouseInput(ee) {
-           ee && !this.isCompleted && (this.clickCount++, this.progress += this.xy, this.progress >= 100 && this.complete(!0))
-         }
-         handleTick() {
-           if (!this.isCompleted)
- ... (207 more removed lines; see GitHub link above)
+   },
+   54309: (EE, mE, XE) => {
+     XE.d(mE, {
+       B: () => QE,
+       F: () => WE,
+       G: () => jE,
+       H: () => BE,
+       I: () => yE,
+       L: () => sE,
+       N: () => AE,
+       O: () => PE,
+       c: () => ME,
+       d: () => fE,
+       g: () => LE,
+       h: () => gE,
+       i: () => xE,
+ ... (31 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1034` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L461) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1034)

```diff
-     };
+     }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1037-L1041` → after: `L464-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L464-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L464-L466) · [Before (L1037-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1037-L1041)

```diff
-       (0, Qe.i)(te.u.Qte, ue ? te.u.Qte : 0), ue ? qe.l.Dx("qteStateUpdated", ue.getState()) : qe.l.Dx("qteStateUpdated", {
-         type: null,
-         typeSpecificParameters: null,
-         isActive: !1
-       })
+       try {
+         window.localStorage.setItem(cE, "1")
+       } catch {}
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1043-L1045` → after: `L468-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L468-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L468-L495) · [Before (L1043-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1043-L1045)

```diff
-     class de {
-       constructor(ee, Pe) {
-         this.resultPromise = ee, this.tearDownQTE = Pe
+ 
+     function eE() {
+       try {
+         return "undefined" !== typeof window && "1" === window.sessionStorage.getItem(IE)
+       } catch {
+         return !1
+       }
+     }
+     const AE = new class {
+       constructor() {
+         this.state = void 0, this.listeners = new Set, this.statusRequest = new UE.ServerBotStatusRequest("/ai-helper/super-bot-xd/status", DE, (EE => {
+           this.setStatus(EE)
+         }), (() => {
+           this.update({
+             status: null
+           })
+ ... (12 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1047-L1049` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L497-L499) · [Before (L1047-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1047-L1049)

```diff
-       static create(ee, Pe, Ne) {
-         const Me = Promise.race([ee, Pe]);
-         return new de(Me, Ne)
+       isAnswering() {
+         var EE;
+         return this.state.picked && "ok" === (null === (EE = this.state.status) || void 0 === EE ? void 0 : EE.availability)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1051-L1052` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L501-L504) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1051-L1052)

```diff
-       async getResult() {
-         return await this.resultPromise
+       gL() {
+         pE.m.select(null), this.update({
+           picked: !0
+         })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1054-L1082` → after: `L506-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L506-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L506-L509) · [Before (L1054-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1054-L1082)

```diff
-     }
-     class Ve {
-       static queueQTE(ee, Pe, Ne) {
-         let Me, qe;
-         const ye = new Promise((ee => {
-             Me = ee
-           })),
-           Ye = new Promise((ee => {
-             qe = () => {
-               ee("qteTornDown")
-             }
-           })),
-           te = Promise.race([ye, Ye]).then((() => {})),
-           le = new xe(ee, Pe, Ne, qe, te, Me);
-         return he.set(ee, le), me.enqueue(le), ue || this.processNextQTE(), de.create(ye, Ye, qe)
-       }
- ... (13 more removed lines; see GitHub link above)
+       unpick() {
+         this.update({
+           picked: !1
+         })
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1084-L1087` → after: `L511-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L511-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L511-L516) · [Before (L1084-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1084-L1087)

```diff
-       static cancelQTE(ee) {
-         if (ue && ue.id === ee) return ue.tearDown(), ue = null, Xe(), void this.processNextQTE();
-         const Pe = he.get(ee);
-         Pe && (he.delete(ee), Pe.tearDownNotification())
+       setStatus(EE) {
+         const mE = this.state.picked && HE(EE, this.state) && LE(EE.provider);
+         this.update({
+           status: EE,
+           picked: mE
+         })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1089-L1095` → after: `L518-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L518-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L518-L541) · [Before (L1089-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1089-L1095)

```diff
-       static getCurrentState() {
-         return ue ? ue.getState() : {
-           type: null,
-           parameters: null,
-           state: null,
-           isActive: !1
-         }
+       setCanBuySuperRank(EE) {
+         this.updateBuying({
+           canBuySuperRank: EE
+         })
+       }
+       setHoldsSuperGems(EE) {
+         this.updateBuying({
+           holdsSuperGems: EE
+         })
+       }
+       updateBuying(EE) {
+         const {
+           status: mE
+         } = this.state, XE = {
+           ...this.state,
+           ...EE
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1097-L1100` → after: `L543-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L543-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L543-L551) · [Before (L1097-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1097-L1100)

```diff
-       static reset() {
-         ue && (ue.tearDown(), ue = null), he.forEach(((ee, Pe) => {
-           this.cancelQTE(Pe)
-         })), me.emptyQueue(), he.clear(), Xe()
+       update(EE) {
+         this.state = {
+           ...this.state,
+           ...EE
+         };
+         try {
+           window.sessionStorage.setItem(IE, this.state.picked ? "1" : "0")
+         } catch {}
+         for (const mE of this.listeners) mE()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1103-L1104` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L561-L562) · [Before (L1103-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1103-L1104)

```diff
-   },
-   7876: (ee, Pe, Ne) => {
+     const oE = "Get Hyper Rank to use Super Bot.xd.";
+ 
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1106` → after: `L564-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L564-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L564-L576) · [Before (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1106)

```diff
-       return `#${[0,1,2].map((Pe=>Math.round(Math.min(255,Math.max(0,ee[Pe]))).toString(16).padStart(2,"0"))).join("")}`
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       if (null === EE) return "Checking whether Super Bot.xd can answer for you\u2026";
+       switch (EE.availability) {
+         case "ok":
+           return null;
+         case "guest":
+         case "tooNew":
+           return oE;
+         case "noUsageLeft":
+           return EE.isSuper ? `You've used this week's Super Bot.xd usage. It comes back ${function(EE,mE){const XE=Math.ceil((EE-mE)/36e5);if(XE<=24)return XE<=1?"within the hour":`in ${XE} hours`;return`in ${fE(EE-mE)}`}(EE.resetsAt,mE)}.` : oE;
+         case "unavailable":
+           return "Super Bot.xd can't answer right now. Try again later."
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1110` → after: `L580-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L580-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L580-L664) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1110)

```diff
-       return [parseInt(ee.slice(1, 3), 16), parseInt(ee.slice(3, 5), 16), parseInt(ee.slice(5, 7), 16)]
+       return null !== EE && !EE.isSuper && "noUsageLeft" === EE.availability
+     }
+ 
+     function yE(EE, mE) {
+       var XE;
+       let {
+         canBuySuperRank: uE,
+         holdsSuperGems: OE
+       } = mE;
+       return (!1 !== uE || !0 === OE) && (null !== (XE = null === EE || void 0 === EE ? void 0 : EE.usagePointsPerGem) && void 0 !== XE ? XE : 0) > 0
+     }
+ 
+     function bE(EE, mE) {
+       return yE(EE, mE) && ("noUsageLeft" === EE.availability || "guest" === EE.availability || "tooNew" === EE.availability)
+     }
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1117` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L667) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1117)

```diff
-   7907: (ee, Pe, Ne) => {
+   54213: (EE, mE, XE) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1119-L1120` → after: `L669-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L669-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L669-L672) · [Before (L1119-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1119-L1120)

```diff
-       d: () => qe,
-       f: () => Me,
+       B: () => DE,
+       c: () => cE,
+       e: () => LE,
+       g: () => UE,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1123` → after: `L677-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L677-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L677-L680) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1123)

```diff
-       q: () => Ye
+       r: () => CE,
+       t: () => JE,
+       w: () => eE,
+       x: () => qE
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1125-L1264` → after: `L682-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L682-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L682-L689) · [Before (L1125-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1125-L1264)

```diff
-     const Me = ["sine", "triangle", "square", "sawtooth"],
-       qe = 55,
-       ye = {
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
- ... (124 more removed lines; see GitHub link above)
+     var uE = XE(54087),
+       OE = XE.n(uE);
+     const pE = 10,
+       lE = 7;
+ 
+     function UE(EE, mE) {
+       return OE().isCallExpression(EE) && OE().isPropertyAccessExpression(EE.expression) && "api" === EE.expression.expression.getText(mE)
+     }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1267` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L692) · [Before (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1267)

```diff
-       return "string" !== typeof ee ? ee : Object.hasOwn(ye, ee) ? ye[ee] : null
+       return (null !== EE && void 0 !== EE && EE.isUnion() ? EE.types : EE ? [EE] : []).filter((EE => EE.isStringLiteral())).map((EE => EE.value))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1270-L1271` → after: `L695-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L695-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L695-L702) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1270-L1271)

```diff
-     function te(ee, Pe, Ne) {
-       return Math.min(Ne, Math.max(Pe, ee))
+     function qE(EE, mE) {
+       var XE;
+       const uE = EE.getPropertiesOfType(EE.getNonNullableType(mE)),
+         OE = null !== (XE = uE.find((EE => "color" === EE.name))) && void 0 !== XE ? XE : uE[0];
+       if (!OE) return;
+       const pE = EE.typeToString(EE.getNonNullableType(EE.getTypeOfSymbol(OE))),
+         lE = "color" === OE.name ? '"red"' : pE.includes("number") ? "1" : "boolean" === pE ? "true" : '"..."';
+       return `{ ${OE.name}: ${lE} }`
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1275-L1295` → after: `L706-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L706-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/124.js#L706-L727) · [Before (L1275-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/124.js#L1275-L1295)

```diff
-       const Pe = te(ee.durationMs, 10, 500),
-         Ne = te(ee.attackMs, 0, Pe),
-         {
-           intonation: qe
-         } = ee;
-       return {
-         waveform: Me.includes(ee.waveform) ? ee.waveform : "sine",
-         pitchHz: te(ee.pitchHz, 20, 4e3),
-         glideSemitones: te(ee.glideSemitones, -24, 24),
-         durationMs: Pe,
-         attackMs: Ne,
-         releaseMs: te(ee.releaseMs, 0, Pe - Ne),
-         lowpassHz: null === ee.lowpassHz ? null : te(ee.lowpassHz, 20, 2e4),
-         volume: te(ee.volume, 0, 2),
-         intonation: {
-           variationSemitones: te(qe.variationSemitones, 0, 6),
- ... (5 more removed lines; see GitHub link above)
+       const mE = EE.replace(/\s+/g, " ");
+       return mE.length > 40 ? `${mE.slice(0,37)}...` : mE
+     }
+ 
+     function IE(EE) {
+       return EE.isUnion() ? EE.types.every((EE => 0 !== (EE.flags & OE().TypeFlags.Object))) : 0 !== (EE.flags & OE().TypeFlags.Object)
+     }
+ 
+     function cE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const uE = EE.getNonNullableType(mE);
+       if (uE.isUnion()) {
+         const mE = [...new Set(uE.types.map((mE => cE(EE, mE, XE))))];
+         return mE.length > lE ? `${mE.slice(0,lE).join(" or ")} or ...` : mE.join(" or ")
+       }
+       if (uE.isStringLiteral()) return `"${uE.value}"`;
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L2)

```diff
- export const ids = [125, 126];
+ export const ids = [125];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L4)

```diff
-   7850: (ee, Pe, Ne) => {
+   7904: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L6-L55` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L6-L7) · [Before (L6-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L6-L55)

```diff
-       B: () => je,
-       Bb: () => Ie,
-       D: () => Ye,
-       F: () => te,
-       Fb: () => Ce,
-       H: () => Me,
-       Ib: () => Ge,
-       Jb: () => we,
-       K: () => ye,
-       Kb: () => oe,
-       Lb: () => Ee,
-       M: () => Se,
-       Ob: () => He,
-       Pb: () => Xe,
-       Q: () => eP,
-       Tb: () => Je,
- ... (34 more removed lines; see GitHub link above)
+       d: () => fE,
+       f: () => BE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L57-L363` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L9-L14) · [Before (L57-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L57-L363)

```diff
-     const Me = 32,
-       qe = 33.333333333333336,
-       ye = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (291 more removed lines; see GitHub link above)
+     var uE = XE(7912),
+       OE = XE(452);
+     const pE = 120,
+       lE = 260,
+       UE = 1.15,
+       DE = 1.2,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L365-L570` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L16-L18) · [Before (L365-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L365-L570)

```diff
-       fe = {
-         UiText: 0,
-         Environment: 6,
-         Hud: 12,
-         Count: 19
-       },
-       Ie = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
-       ie = {
-         SkyTable: 600,
-         SkyImagesReady: 601,
-         SkyTableHeaderBytes: 8,
-         SkyTableEntryBytes: 92,
-         SkyImagesReadyBytes: 32,
-         KindNone: 0,
-         KindCustom: 1,
-         KindEarth: 2,
- ... (190 more removed lines; see GitHub link above)
+       CE = 1.08,
+       IE = .8,
+       cE = .95,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L572-L705` → after: `L20-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L20-L28) · [Before (L572-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L572-L705)

```diff
-       be = {
-         GameCodeMessage: 4,
-         NewOtherEntitySettings: 23,
-         NewClientOptions: 37,
-         Chat: 64,
-         ChatRemoved: 108,
-         UiRequestPopup: 8,
-         TaskProgress: 9,
-         CustomKillfeed: 15,
-         TopRightHelper: 24,
-         NewUiRequest: 51,
-         PlayerKilled: 61,
-         OverShopInfo: 43,
-         ShowShopTutorial: 76,
-         SetCookie: 0,
-         LeaveValues: 85,
- ... (118 more removed lines; see GitHub link above)
+       ME = "[\"')\\]\u300d\u300f\uff09]*",
+       eE = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${ME}$`),
+       AE = new RegExp(`[?\uff1f]${ME}$`),
+       PE = new RegExp(`[!\uff01]${ME}$`),
+       oE = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+       JE = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
+       TE = new RegExp(`[${JE}]`),
+       yE = new RegExp(`[${JE}]|[^${JE}]+`, "g"),
+       bE = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L707-L708` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L30-L33) · [Before (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L707-L708)

```diff
-     function le() {
-       return crypto.getRandomValues(new Uint32Array(te))
+     function HE(EE) {
+       let mE = 2166136261;
+       for (let XE = 0; XE < EE.length; XE++) mE ^= EE.charCodeAt(XE), mE = Math.imul(mE, 16777619);
+       return (mE >>> 0) / 4294967295 * 2 - 1
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L731` → after: `L37-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L37-L50) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L731)

```diff
-       return (ee.nametagsHidden ? Ze.NametagsHidden : 0) | (ee.crouchToggle ? Ze.CrouchToggle : 0) | (ee.bhopDisabled ? Ze.BhopDisabled : 0) | (ee.disableBobbing ? Ze.DisableBobbing : 0) | (ee.ezTowering ? Ze.EzTowering | Ze.EzTowerJump : 0) | (ee.ezBridging ? Ze.EzBridging : 0)  … [truncated]
+       var mE;
+       if (TE.test(EE)) return 1;
+       const XE = EE.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         uE = XE.replace(/[^0-9]/g, "");
+       if (uE.length > 0 && !/\p{L}/u.test(XE)) return Math.min(uE.length, 4);
+       const OE = null !== (mE = XE.match(bE)) && void 0 !== mE ? mE : [];
+       if (0 === OE.length) {
+         var pE, lE;
+         const EE = null !== (pE = null === (lE = XE.match(/\p{L}/gu)) || void 0 === lE ? void 0 : lE.length) && void 0 !== pE ? pE : 0;
+         return 0 === EE ? 0 : Math.min(Math.max(1, Math.round(EE / 2.5)), LE)
+       }
+       const UE = XE.replace(/[^\p{L}]/gu, ""),
+         DE = OE.length > 1 && "e" === OE.at(-1) && UE.endsWith("e") && !UE.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(EE.replace(/[^\p{L}]/gu, ""));
+       return Math.min(OE.length - (DE ? 1 : 0), LE)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L770-L775` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L54-L59) · [Before (L770-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L770-L775)

```diff
-       const Pe = {
-         off: 0,
-         lit: Le.CellLight,
-         all: Le.CellLight | Le.CellLightUnlit
-       } [ee.cellLight];
-       return (ee.showFog ? Le.ShowFog : 0) | (ee.lighting ? Le.Lighting : 0) | (ee.chunkFade ? Le.ChunkFade : 0) | Pe
+       return EE.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+     }
+ 
+     function zE(EE) {
+       const mE = EE.replace(/[^\p{L}]/gu, "");
+       return mE.length >= 2 && mE === mE.toUpperCase() && mE !== mE.toLowerCase()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L823` → after: `L63-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L63-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L63-L155) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L823)

```diff
-       return (ee | Pe << 8) >>> 0
+       var XE;
+       const LE = mE && (0, uE.k)(mE),
+         ME = null !== (XE = null === LE || void 0 === LE ? void 0 : LE.syllableMs) && void 0 !== XE ? XE : uE.c,
+         JE = function(EE) {
+           const mE = [];
+           for (const uE of (0, OE.Jc)(EE))
+             if ("string" === typeof uE)
+               for (const EE of uE.split(/(\s+)/)) {
+                 if ("" === EE) continue;
+                 if (/^\s+$/.test(EE)) {
+                   mE.push({
+                     kind: "space",
+                     text: EE
+                   });
+                   continue
+                 }
+ ... (77 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L827` → after: `L162-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L162-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L162-L164) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L827)

```diff
-       return 255 & ee
+       if ("string" === typeof EE) return EE;
+       const mE = iE.c.get().getCurrentLanguageCode();
+       return (0, SE.s)(mE, EE.translationKey, (0, SE.r)(EE.params, sE.b.shown))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L831` → after: `L168-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L168-L173) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L831)

```diff
-       return ee >>> 8
+       const mE = void 0 === EE.voice ? null : (0, uE.o)(EE.voice),
+         XE = mE && (0, uE.k)(mE);
+       return {
+         plan: QE(RE(EE.line), XE),
+         synth: XE
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L835` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L177-L183) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L835)

```diff
-       return ee + 3 & -4
+       const mE = [];
+       let XE = [];
+       for (const [OE, pE] of EE.entries()) {
+         var uE;
+         "space" === pE.kind && (" " !== pE.text || "icon" !== (null === (uE = EE[OE + 1]) || void 0 === uE ? void 0 : uE.kind)) ? (XE.length > 0 && mE.push(XE), mE.push([pE]), XE = []) : XE.push(pE)
+       }
+       return XE.length > 0 && mE.push(XE), mE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L837-L849` → after: `L185-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L185-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L185-L309) · [Before (L837-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L837-L849)

```diff
-     const Ee = 16777216,
-       Te = 20;
-     const oe = 8,
-       ge = 8,
-       Ge = 16777216,
-       re = {
-         JobResult: 1,
-         WorkerStarted: 2,
-         WorkerLost: 3,
-         WorldgenResult: 4,
-         WorldgenStarted: 5,
-         WorldgenLost: 6
-       },
+   },
+   64401: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => om
+     });
+     var uE = XE(43748),
+       OE = XE(3930),
+       pE = XE(9793),
+       lE = XE(9704);
+     const UE = pE.m.map((EE => {
+         const mE = (0, pE.j)(EE.source, EE.reach).map((EE => lE.f[EE].id)),
+           XE = "water" === EE.family;
+         return Object.freeze({
+           name: EE.kind,
+           family: EE.family,
+           reach: EE.reach,
+ ... (109 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L851-L855` → after: `L311-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L311-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L311-L316) · [Before (L851-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L851-L855)

```diff
-         Ok: 0,
-         Refused: 1,
-         Trapped: 2,
-         NotHeld: 3,
-         HeapRefused: 4
+         power: [0, 0],
+         lift: 0,
+         spread: 0,
+         count: 1,
+         blendMode: OE.c.Standard,
+         soft: !1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L859-L860` → after: `L319-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L319-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L319-L324) · [Before (L859-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L859-L860)

```diff
-         Lost: 0,
-         Gone: 1
+         colours: yE,
+         alpha: 1,
+         size: [.08, .09],
+         life: [2, 2],
+         ...bE,
+         hold: .95
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L863-L867` → after: `L327-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L327-L330) · [Before (L863-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L863-L867)

```diff
-         Init: 1,
-         Mesh: 2,
-         WorldgenSeed: 3,
-         Generate: 4,
-         Retire: 5
+         ...HE,
+         life: [JE, JE],
+         lift: -24,
+         hold: .7
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L871` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L334) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L871)

```diff
-       return ee === Ie.WorldgenSeed || ee === Ie.Generate
+       return Math.sqrt(2 * (EE / 4 - TE) / 24)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L873-L923` → after: `L336-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L336-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L336-L341) · [Before (L873-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L873-L923)

```diff
-     const Oe = 4,
-       ce = 99,
-       ae = {
-         PAIRS_MAX: 16,
-         FIXED_WORDS: 2,
-         PAIR_WORDS: 2,
-         WORDS_MAX: 34
-       },
-       be = {
-         BYTES: 12,
-         WEBGPU: 1,
-         GL: 2,
-         WEBGPU_LOSSES_MAX: 2,
-         LOST: 0,
-         PIPELINE_FAILED: 1,
-         RESTORE_LOST: 2
- ... (35 more removed lines; see GitHub link above)
+ 
+     function zE(EE) {
+       const mE = lE.f[EE];
+       return 0 !== EE && !mE.model && !mE.Oc && !mE.transTex
+     }
+     const QE = [(0, ME.f)(0, ...yE), (0, ME.f)(.35, [228, 92, 24], [220, 84, 22]), (0, ME.f)(.85, [206, 70, 18], [198, 64, 16]), (0, ME.f)(1, [196, 62, 16], [188, 56, 14])],
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L925-L926` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L343-L347) · [Before (L925-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L925-L926)

```diff
-         Crit: 1,
-         HitSelf: 2
+         ...bE,
+         ramp: QE,
+         size: [.09, .12],
+         life: [.8, 1.4],
+         shrinkFrom: .82
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L929-L931` → after: `L652-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L652-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L652-L664) · [Before (L929-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L929-L931)

```diff
-         KbParticles: 1,
-         Crit: 2,
-         Watched: 4
+         colours: [
+           [255, 205, 95],
+           [255, 120, 35]
+         ],
+         alpha: 1,
+         size: [.05, .09],
+         life: [1.2, 2.2],
+         power: [.5, 1],
+         lift: -.1,
+         spread: .3,
+         count: 1,
+         blendMode: OE.c.Add,
+         soft: !1
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L934-L937` → after: `L667-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L667-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L667-L679) · [Before (L934-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L934-L937)

```diff
-         BYTES: 16,
-         STRING_TYPE_BYTES: 24,
-         STRING_TYPE: 65535,
-         ERROR: 65534
+         colours: [
+           [255, 185, 60],
+           [255, 85, 20]
+         ],
+         alpha: 1,
+         size: [.06, .11],
+         life: [.45, .8],
+         power: [1.6, 2.6],
+         lift: -9,
+         spread: .55,
+         count: 6,
+         blendMode: OE.c.Add,
+         soft: !1
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L940-L943` → after: `L682-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L682-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L682-L695) · [Before (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L940-L943)

```diff
-         None: 0,
-         Bytes: 1,
-         Msgpack: 2,
-         MsgpackBin: 3
+         colours: [
+           [72, 66, 64],
+           [46, 43, 43]
+         ],
+         alpha: [.35, .5],
+         size: [.18, .3],
+         life: [1.4, 2.2],
+         power: [.35, .6],
+         lift: .1,
+         spread: .15,
+         count: 1,
+         blendMode: OE.c.Standard,
+         soft: !1,
+         texture: "pixel_puff_6"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L947-L953` → after: `L698-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L698-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L698-L703) · [Before (L947-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L947-L953)

```diff
-         Activated: 1,
-         Error: 2,
-         Left: 3,
-         Closed: 4,
-         Held: 5,
-         Resumed: 6,
-         ResumeRefused: 7
+         ...um,
+         size: [.165, .3],
+         life: [2.2, 3.4],
+         power: [.3, .5],
+         lift: .08,
+         spread: .12
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L955` → after: `L705-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L705-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L705-L708) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L955)

```diff
-       HP = 67108864;
+       pm = [.45, 0, .45],
+       lm = [.04, 0, .04],
+       Um = [.08, 0, .08],
+       Dm = [.35, 0, .35];
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L957-L960` → after: `L710-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L710-L711) · [Before (L957-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L957-L960)

```diff
-     function XP(ee) {
-       for (const [Pe, Ne] of Object.entries(Me.k))
-         if (Ne === ee) return Pe;
-       return `Unknown${ee}`
+     function qm(EE, mE) {
+       return Math.ceil((mE * EE.life[1] + 1) * EE.count)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L963` → after: `L718-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L718-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L718-L722) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L963)

```diff
-     function dP(ee) {
+     function Mm(EE, mE, XE, uE, OE, pE, lE) {
+       EE.xs[mE] = XE, EE.ys[mE] = uE, EE.zs[mE] = OE, EE.blockIds[mE] = pE, EE.surfaceYs[mE] = lE
+     }
+ 
+     function em() {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L965-L973` → after: `L724-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L724-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L724-L846) · [Before (L965-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L965-L973)

```diff
-         status: ee[Me.K.Status],
-         lastError: ee[Me.K.LastError],
-         lastErrorDetail: ee[Me.K.LastErrorDetail],
-         errorCount: ee[Me.K.ErrorCount],
-         frameIndex: ee[Me.K.FrameIndex],
-         tickIndex: ee[Me.K.TickIndex],
-         renderPending: ee[Me.K.RenderPending],
-         firstView: ee[Me.K.FirstView],
-         chunksCancelled: ee[Me.K.ChunksCancelled]
+         xs: new Int32Array(tE),
+         ys: new Int32Array(tE),
+         zs: new Int32Array(tE),
+         blockIds: new Uint16Array(tE),
+         surfaceYs: new Float32Array(tE)
+       }
+     }
+     class Am {
+       constructor(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = EE, this.sounds = mE, this.lava = new Uint8Array(65536), this.fluidColumn = cE(), this.embers = new ME.e(mm, Cm, pm), this.pops = new ME.e(Xm, Im, lm), this.popSmoke = new ME.e(um, cm, Um), this.smoke = new ME.e(Om, Lm, Dm), this.drips = new BE(this.l … [truncated]
+         for (const XE of function(EE) {
+             return UE.filter((mE => mE.family === EE)).flatMap((EE => [EE.stillId, EE.sourceId, EE.fallingId, ...EE.flowingIds]))
+           }("lava")) this.lava[XE] = 1;
+         this.eye = mE ? new gE(EE, this.lava) : null
+       }
+ ... (107 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L977` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L850) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L977)

```diff
-   7841: (ee, Pe, Ne) => {
+   64394: (EE, mE, XE) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L980-L981` → after: `L853-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L853-L854) · [Before (L980-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L980-L981)

```diff
-       h: () => ye,
-       i: () => qe
+       e: () => UE,
+       f: () => OE
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L983` → after: `L856-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L856-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L856-L867) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L983)

```diff
-     var Me = Ne(7847);
+     const uE = 1 / .6;
+ 
+     function OE(EE, mE, XE) {
+       return {
+         at: EE,
+         colours: [mE, XE],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
+     }
+     const pE = {
+       kind: "smokePuff"
+     };
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L986` → after: `L870-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L870-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L870-L887) · [Before (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L986)

```diff
-       return "none" !== ee
+       const [
+         [mE, XE, uE],
+         [OE, pE, lE]
+       ] = EE.colours, [UE, DE] = "number" === typeof EE.alpha ? [EE.alpha, EE.alpha] : EE.alpha, qE = {
+         minColor: [mE, XE, uE, UE],
+         maxColor: [OE, pE, lE, DE]
+       }, CE = [{
+         timeFraction: 0,
+         ...qE
+       }];
+       return EE.hold && CE.push({
+         timeFraction: EE.hold,
+         ...qE
+       }), CE.push({
+         timeFraction: 1,
+         minColor: [mE, XE, uE, 0],
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L989-L997` → after: `L960-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L960-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L960-L1008) · [Before (L989-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L989-L997)

```diff
-     function ye(ee, Pe) {
-       if (!ee) return "none";
-       switch (Pe) {
-         case Me.ab.Drawn:
-           return "drawn";
-         case Me.ab.Paced:
-           return "paced";
-         default:
-           return "skipped"
+     function lE() {
+       return "undefined" !== typeof window && (EE = (0, OE.isMobile)(), mE = (0, uE.b)(), EE && null !== mE && pE.has(mE));
+       var EE, mE
+     }
+   },
+   64408: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => DE,
+       e: () => UE
+     });
+     var uE = XE(9704),
+       OE = XE(9750),
+       pE = XE(9759);
+     const lE = OE.p.map((EE => {
+       let {
+         dx: mE,
+ ... (33 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L1002` → after: `L1170-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L1170-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/125.js#L1170-L1191) · [Before (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/125.js#L1002)

```diff
-       return "drawn" === ee
+       const mE = UE(EE.durationMs, 10, 500),
+         XE = UE(EE.attackMs, 0, mE),
+         {
+           intonation: OE
+         } = EE;
+       return {
+         waveform: uE.includes(EE.waveform) ? EE.waveform : "sine",
+         pitchHz: UE(EE.pitchHz, 20, 4e3),
+         glideSemitones: UE(EE.glideSemitones, -24, 24),
+         durationMs: mE,
+         attackMs: XE,
+         releaseMs: UE(EE.releaseMs, 0, mE - XE),
+         lowpassHz: null === EE.lowpassHz ? null : UE(EE.lowpassHz, 20, 2e4),
+         volume: UE(EE.volume, 0, 2),
+         intonation: {
+           variationSemitones: UE(OE.variationSemitones, 0, 6),
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/126.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/126.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L4-L55` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/126.js#L4-L13) · [Before (L4-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/126.js#L4-L55)

```diff
-   7850: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       B: () => je,
-       Bb: () => Ie,
-       D: () => Ye,
-       F: () => te,
-       Fb: () => Ce,
-       H: () => Me,
-       Ib: () => Ge,
-       Jb: () => we,
-       K: () => ye,
-       Kb: () => oe,
-       Lb: () => Ee,
-       M: () => Se,
-       Ob: () => He,
-       Pb: () => Xe,
- ... (36 more removed lines; see GitHub link above)
+   7917: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       Howl: () => OE.Howl,
+       Howler: () => OE.Howler,
+       howlerOutput: () => DE,
+       howlerResumed: () => HE,
+       musicOutput: () => TE,
+       readyAudioContext: () => jE,
+       resumeHowler: () => bE,
+       whenAudioOutput: () => AE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L57-L598` → after: `L15-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L15-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/126.js#L15-L179) · [Before (L57-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/126.js#L57-L598)

```diff
-     const Me = 32,
-       qe = 33.333333333333336,
-       ye = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (526 more removed lines; see GitHub link above)
+     var uE, OE = XE(7919),
+       pE = XE(1190),
+       lE = XE(7228);
+     const UE = OE.Howler,
+       DE = UE;
+ 
+     function qE() {
+       var EE, mE;
+       if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
+       const XE = navigator.audioSession;
+       let uE;
+       "auto" === (null === XE || void 0 === XE ? void 0 : XE.type) && (XE.type = "ambient");
+       try {
+         uE = new AudioContext({
+           sampleRate: 44100
+         })
+ ... (149 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 1. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L2)

```diff
- export const ids = [126, 127];
+ export const ids = [126, 127, 248];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L533` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L4) · [Before (L4-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L4-L533)

```diff
-   44676: (ee, Pe, Ne) => {
-     var Me = {
-       "./67/67_Atlas.png": 31045,
-       "./67/67_Model.glb": 37430,
-       "./67/67_Reconstructed.glb": 37437,
-       "./67/variations/0_67_default.png": 31048,
-       "./Armour Collector/Armour Collector_Atlas.png": 31056,
-       "./Armour Collector/Armour Collector_Model.glb": 37446,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 37450,
-       "./Armour Collector/variations/0_armour collector_default.png": 31061,
-       "./Bear/BearSaddle_Atlas.png": 31069,
-       "./Bear/Bear_Atlas.png": 31077,
-       "./Bear/Bear_Model.glb": 37455,
-       "./Bear/variations/0_bear_default.png": 31083,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 31089,
-       "./Bobino Musculino/Bobino Musculino_Model.glb": 37457,
- ... (514 more removed lines; see GitHub link above)
+   7917: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L535` → after: `L6-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L6-L13) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L535)

```diff
-       default: () => ye
+       Howl: () => OE.Howl,
+       Howler: () => OE.Howler,
+       howlerOutput: () => DE,
+       howlerResumed: () => HE,
+       musicOutput: () => TE,
+       readyAudioContext: () => jE,
+       resumeHowler: () => bE,
+       whenAudioOutput: () => AE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L537-L606` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L15-L19) · [Before (L537-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L537-L606)

```diff
-     var Me = Ne(45282),
-       qe = Ne.n(Me);
- 
-     function ye(ee) {
-       var Pe = [],
-         Ne = [],
-         Me = null;
- 
-       function ye(Ne, qe) {
-         var ye = Me[Ne],
-           te = Me[qe];
-         ye && te && (function(ee, Pe, Ne, Me) {
-           if (ee.eqe) return Pe.eqe ? function(ee, Pe) {
-             var Ne = (ee[3] - ee[0]) / 2,
-               Me = (Pe[3] - Pe[0]) / 2,
-               qe = ee[0] + Ne - (Pe[0] + Me),
- ... (54 more removed lines; see GitHub link above)
+     var uE, OE = XE(7919),
+       pE = XE(1190),
+       lE = XE(7228);
+     const UE = OE.Howler,
+       DE = UE;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L608-L631` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L21-L32) · [Before (L608-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L608-L631)

```diff
-       function te(ee, Pe, Ne) {
-         return ee < Pe ? Pe : ee > Ne ? Ne : ee
-       }
-     }
-   },
-   45331: (ee, Pe, Ne) => {
-     function Me(ee) {
-       return {
-         name: "collideTerrain",
-         order: 0,
-         state: {
-           callback: null
-         },
-         dW: function(Pe, Ne) {
-           var Me = ee.entities;
-           Me.Cqe(Pe) && (Me.fqe(Pe).body.Dm = function(Ne) {
- ... (8 more removed lines; see GitHub link above)
+     function qE() {
+       var EE, mE;
+       if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
+       const XE = navigator.audioSession;
+       let uE;
+       "auto" === (null === XE || void 0 === XE ? void 0 : XE.type) && (XE.type = "ambient");
+       try {
+         uE = new AudioContext({
+           sampleRate: 44100
+         })
+       } catch {
+         return
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L634-L638` → after: `L37-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L37-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L37-L51) · [Before (L634-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L634-L638)

```diff
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => Me
-     })
-   },
-   45342: (ee, Pe, Ne) => {
+     UE._mobileUnloaded = !0;
+     const CE = UE.volume.bind(OE.Howler);
+     UE.volume = function() {
+       return qE(), CE(...arguments)
+     };
+     const IE = UE.mute.bind(OE.Howler);
+     UE.mute = EE => (qE(), IE(EE));
+     const cE = OE.Howl.prototype,
+       LE = cE.init;
+     cE.init = function(EE) {
+       return qE(), LE.call(this, EE)
+     };
+     let ME = [];
+     const eE = UE._setup;
+ 
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L640-L651` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L53) · [Before (L640-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L640-L651)

```diff
-       return {
-         name: "iqe",
-         order: 99,
-         state: {
-           mF: 1.5
-         },
-         dW: null,
-         RJ: null,
-         system: function(Pe, Ne) {
-           for (var Me = ee.camera.rC, ye = 0; ye < Ne.length; ye++) qe(Ne[ye], Me, ee)
-         }
-       }
+       UE.ctx && UE.masterGain ? EE() : ME.push(EE)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L654-L660` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L56-L59) · [Before (L654-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L654-L660)

```diff
-     function qe(ee, Pe, Ne) {
-       if (Ne.pW.Oqe(ee.vqe)) {
-         var Me = Ne.pW.K4(ee.vqe).mesh;
-         if (Me.metadata) {
-           var qe = Pe < ee.mF;
-           Ne.yR.DMe(Me, !qe)
-         }
+     function PE() {
+       for (; UE._html5AudioPool.length < UE.html5PoolSize;) {
+         const EE = new Audio;
+         EE._unlocked = !0, UE._releaseHtml5Audio(EE)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L662-L691` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L61-L66) · [Before (L662-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L662-L691)

```diff
-     }
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => Me
-     })
-   },
-   45333: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => ye
-     });
-     var Me = Ne(468),
-       qe = Ne.n(Me);
- 
-     function ye(ee) {
-       let Pe = 0;
-       const Ne = qe().create(),
-         Me = qe().create();
- ... (14 more removed lines; see GitHub link above)
+       for (const mE of UE._howls)
+         if (!mE._webAudio)
+           for (const XE of mE._getSoundIds()) {
+             var EE;
+             const uE = null === (EE = mE._soundById(XE)) || void 0 === EE ? void 0 : EE._node;
+             uE && !uE._unlocked && (uE._unlocked = !0, uE.load())
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L726-L729` → after: `L69-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L69-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L69-L115) · [Before (L726-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L726-L729)

```diff
-   },
-   45346: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       default: () => de
+     UE._setup = function() {
+       if (null === eE || void 0 === eE || eE.call(this), UE.ctx && UE.masterGain && ME.length > 0) {
+         const mE = ME;
+         ME = [];
+         for (const XE of mE) try {
+           XE()
+         } catch (EE) {
+           console.error("Audio output waiter failed", EE)
+         }
+       }
+     }, (0, lE.h)() && (UE._unlockAudio = () => {
+       const EE = UE.ctx;
+       if (UE._audioUnlocked || !EE) return;
+       UE.autoUnlock = !1;
+       const mE = EE.createBuffer(1, 1, 22050);
+       UE._scratchBuffer = mE;
+ ... (31 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L731-L739` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L117-L118) · [Before (L731-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L731-L739)

```diff
-     var Me = Ne(468),
-       qe = Ne.n(Me),
-       ye = Ne(44895),
-       Ye = Ne(44734),
-       te = Ne(44900),
-       le = Ne(44827),
-       se = Ne(45213);
-     const Qe = new Map,
-       xe = new Float32Array(3);
+     let oE = 0;
+     const JE = null === (uE = UE._autoSuspend) || void 0 === uE ? void 0 : uE.bind(OE.Howler);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L742-L780` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L121) · [Before (L742-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L742-L780)

```diff
-       return {
-         levels: (0, te.c)(),
-         frame: -1,
-         x: NaN,
-         y: NaN,
-         z: NaN,
-         version: -1
-       }
-     }
- 
-     function Le(ee) {
-       let Pe = Qe.get(ee);
-       return Pe || (Pe = {
-         atEntityPos: Re(),
-         atMeshCentre: Re()
-       }, Qe.set(ee, Pe)), Pe
- ... (23 more removed lines; see GitHub link above)
+       jE();
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L782` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L123-L124) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L782)

```diff
-         Rqe: Me
+         ctx: EE,
+         masterGain: mE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L784-L816` → after: `L126-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L126-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L126-L131) · [Before (L784-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L784-L816)

```diff
-       !Me || void 0 !== Me.aLightLevels && null !== Me.aLightLevels && Me.aLightLevels !== Ne.Rqe?.aLightLevels || (Me.aLightLevels = (0, ye.r)()), ee.yR.lye && Ne.material && ee.yR.lye(Ne.material)
-     }
- 
-     function Xe(ee, Pe) {
-       const Ne = (0, ye.o)(Pe);
-       for (const Me of Ne) He(ee, Me);
-       return Ne
-     }
- 
-     function de(ee) {
-       return {
-         name: "mesh",
-         order: 100,
-         state: {
-           eC: null,
-           uC: null,
- ... (17 more removed lines; see GitHub link above)
+       return EE && mE ? {
+         ctx: EE,
+         destination: mE,
+         holdAwake: EE => {
+           var mE, XE;
+           (oE += EE ? 1 : -1, EE) ? null === (mE = UE._autoResume) || void 0 === mE || mE.call(UE): null === (XE = UE._autoSuspend) || void 0 === XE || XE.call(UE)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L818` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L133) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L818)

```diff
-         RJ: function(Pe, Ne) {
+         sleep: () => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L820-L946` → after: `L135-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L135-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L135-L144) · [Before (L820-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L820-L946)

```diff
-           null !== Ne.eC ? ee.yR.YC.delete(Ne.eC) : Ne.mesh && Ne.mesh.dispose(), Me = Pe, Qe.delete(Me)
-         },
-         UW: function(Pe, Ne) {
-           for (var Me = 0; Me < Ne.length; Me++) {
-             var qe = Ne[Me];
-             const {
-               uC: Pe
-             } = qe;
-             if (!(Pe?.xye ?? qe.mesh?.isEnabled())) continue;
-             var te = qe.vqe;
-             qe.Rye && qe.Rye(qe.offset);
-             const le = ee.pW.yI(te).mI,
-               se = le[0] + qe.offset[0],
-               Qe = le[1] + qe.offset[1],
-               xe = le[2] + qe.offset[2];
-             if (Pe ? Pe.position.Qqe(se, Qe, xe) || ee.yR.YC.setPosition(qe.eC, se, Qe, xe) : (0, ue.d)(qe.mesh, se, Qe, xe, null, null), ee.yR.Xk && qe.B3) {
- ... (111 more removed lines; see GitHub link above)
+           if (oE > 0 || "suspending" === UE.state || "running" !== EE.state) return;
+           yE(), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE);
+           const XE = UE._suspendTimer;
+           if (null === XE || void 0 === XE) return;
+           clearTimeout(XE), UE._suspendTimer = null, UE.state = "suspending";
+           const uE = () => {
+             var EE, mE;
+             (UE.state = "suspended", UE._resumeAfterSuspend) && (delete UE._resumeAfterSuspend, null === (EE = UE._autoResume) || void 0 === EE || EE.call(UE), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE))
+           };
+           EE.suspend().then(uE, uE)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L948-L958` → after: `L146-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L146-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L146-L147) · [Before (L948-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L948-L958)

```diff
-         RJ: null,
-         system: function(Pe, Ne) {
-           for (var Me = 0; Me < Ne.length; Me++) {
-             var qe = Ne[Me],
-               ye = qe.Gm ?? ee.Gm,
-               te = qe.position,
-               le = qe.Uqe;
-             te[0] = le[0] + ye[0], te[1] = le[1] + ye[1], te[2] = le[2] + ye[2], Ye(qe)
-           }
-         }
-       }
+         wake: bE
+       } : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L961-L1032` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L150-L151) · [Before (L961-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L961-L1032)

```diff
-     function Ye(ee) {
-       var Pe = ee.width / 2,
-         Ne = ee.Uqe,
-         Me = ee.rqe;
-       Me[0] = Ne[0] - Pe, Me[1] = Ne[1], Me[2] = Ne[2] - Pe, Me[3] = Ne[0] + Pe, Me[4] = Ne[1] + ee.height, Me[5] = Ne[2] + Pe
-     }
-   },
-   45271: (ee, Pe, Ne) => {
-     function Me(ee) {
-       var Pe = "Wye";
-       return {
-         name: Pe,
-         order: 99,
-         state: {
-           time: 100.1
-         },
- ... (56 more removed lines; see GitHub link above)
+     function yE() {
+       UE._suspendTimer && (clearTimeout(UE._suspendTimer), UE._suspendTimer = null)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1035-L1039` → after: `L154-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L154-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L154-L158) · [Before (L1035-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L1035-L1039)

```diff
-     function Re(ee, Pe, Ne, Me, qe, ye) {
-       if ("number" !== typeof Ne) {
-         for (let Me = 0; Me < Ne.length; Me++)
-           if (!Le(ee[Pe + Me], Ne[Me])) return !1;
-         return !0
+     function bE() {
+       const EE = UE.ctx;
+       if (EE && "running" !== EE.state) {
+         if ("suspending" === UE.state) return UE._resumeAfterSuspend = !0, void EE.resume().catch((() => {}));
+         yE(), EE.resume().then(hE, (() => {}))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1056-L1057` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L162-L163) · [Before (L1056-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L1056-L1057)

```diff
-     function he(ee, Pe, Ne, Me, qe) {
-       ee.bindArrayBuffer(Pe), ee._gl.bufferSubData(ee._gl.ARRAY_BUFFER, Me * Float32Array.BYTES_PER_ELEMENT, Ne, Me, qe - Me)
+     function HE() {
+       "suspending" !== UE.state ? hE() : UE._resumeAfterSuspend = !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1060-L1116` → after: `L166-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L166-L170) · [Before (L1060-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L1060-L1116)

```diff
-     function ue(ee) {
-       ee._cachedVertexBuffers = null
-     }
-     class He {
-       constructor(ee) {
-         this.engine = ee, this.pages = []
-       }
-       static forEngine(ee) {
-         const Pe = ee;
-         if (!(Pe.DW >= 2) || !Xe.test(Pe.getGlInfo().renderer)) return null;
-         let Ne = de.get(ee);
-         if (!Ne) {
-           const Me = new He(Pe);
-           Ne = Me, de.set(ee, Me);
-           const qe = ee.fNe.add((() => {
-             for (const ee of Me.pages) ee.restore()
- ... (41 more removed lines; see GitHub link above)
+     function hE() {
+       var EE;
+       UE.state = "running";
+       for (const mE of UE._howls) mE._emit("resume");
+       null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1121-L26523` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L173-L175) · [Before (L1121-L26523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L1121-L26523)

```diff
-     function Ve(ee, Pe, Ne, Me, qe) {
-       if (!(qe <= Me)) {
-         if (Pe < 0 || Pe + (qe - Me) > ee.size) throw new Error(`ThinInstanceArena: write of ${qe-Me} floats at ${Pe} overruns a ${ee.size}-float slot`);
-         ee.page.write(ee.start + Pe, Ne, Me, qe)
-       }
-     }
-     class Fe {
-       constructor(ee, Pe) {
-         this.engine = ee, this.data = void 0, this.buffer = void 0, this.free = void 0, this.runs = [], this.sorted = [], this.data = new Float32Array(Pe), this.free = [0, Pe], this.buffer = new((0, Qe.d)().ArenaBuffer)(ee, this.data, !1, 0, !1, !0)
-       }
-       take(ee) {
-         const Pe = this.free;
-         for (let Ne = 0; Ne < Pe.length; Ne += 2)
-           if (Pe[Ne + 1] >= ee) {
-             const Me = Pe[Ne];
-             return Pe[Ne + 1] === ee ? Pe.splice(Ne, 2) : (Pe[Ne] += ee, Pe[Ne + 1] -= ee), Me
- ... (25387 more removed lines; see GitHub link above)
+     function jE() {
+       var EE;
+       (UE.volume(), UE.ctx && UE.autoUnlock) && (null === (EE = UE._unlockAudio) || void 0 === EE || EE.call(UE))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L26526-L26740` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L181-L186) · [Before (L26526-L26740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L26526-L26740)

```diff
-   44934: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => YN
-     });
-     const Me = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"67","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"aiming","sca … [truncated]
-       qe = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Amphibious Buggy","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-4.5,"max":4.5,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpe … [truncated]
-       ye = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armored Car","inputs":{"turn":{"from":"turnRate","scale":1.688,"min":-3.4,"max":3.4,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"fwd_lag":{"from":"forwardSpee … [truncated]
-       Ye = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armour Collector","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.794,"offset":12.665,"min":43.86,"max":68.17,"rise":12,"fall":12},"armsFree":{"from … [truncated]
-       te = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bear","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","fac … [truncated]
-       le = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Black Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
-       se = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Blue Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fwd … [truncated]
-       Qe = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bobino Musculino","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"ai … [truncated]
-       xe = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Brown Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
-       Re = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Camel","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","hi … [truncated]
-       Le = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Capitano Explovissimo","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from … [truncated]
-       me = JSON.parse('{"format_version":"1.8.0","animations":{"animation.car.front_roll":{"loop":true,"animation_length":1,"bones":{"FrontLeftWheel":{"rotation":["q.anim_time * 360",0,0]},"FrontRightWheel":{"rotation":["q.anim_time * 360",0,0]}}},"animation.car.back_roll":{"loop … [truncated]
- ... (199 more removed lines; see GitHub link above)
+   13247: (EE, mE, XE) => {
+     XE.r(mE);
+     var uE = XE(7917),
+       OE = XE(13256),
+       pE = XE(13259),
+       lE = XE(2302);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L26742-L27489` → after: `L188-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L188-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/127.js#L188-L194) · [Before (L26742-L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/127.js#L26742-L27489)

```diff
- 
-     function YN() {
-       return yN ??= (0, MN.i)(qN, "builtIn"), yN
-     }
-   },
-   44958: (ee, Pe, Ne) => {
-     function Me(ee, Pe, Ne) {
-       if ("+" !== ee && "-" !== ee && "*" !== ee && "/" !== ee) return null;
-       const Me = Pe.evaluate,
-         qe = Ne.evaluate,
-         ye = Ne.constant;
-       if (null !== ye) {
-         if ("/" === ee) return 0 === ye ? () => 0 : ee => Me(ee) / ye;
-         if (void 0 !== Pe.query) {
-           const Ne = Pe.query;
-           switch (ee) {
- ... (732 more removed lines; see GitHub link above)
+     (0, lE.d)((EE => {
+       UE ??= new uE.Howl({
+         src: [...(0, pE.k)("uiClick").src]
+       });
+       const mE = UE.play(OE.b);
+       (0, OE.f)(UE, .5 * EE, mE)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [128];
+ export const ids = [126, 128];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L4-L9)

```diff
-   12713: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => te,
-       g: () => ye,
-       j: () => Ye,
-       k: () => le
+   38398: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       countDecodesAs: () => IE,
+       decodedAudio: () => cE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L11-L65` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L9-L11) · [Before (L11-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L11-L65)

```diff
-     var Me = Ne(2676);
- 
-     function qe() {
-       var ee, Pe;
-       return null !== (ee = null === (Pe = Me.b.get("_spectatorHud")) || void 0 === Pe ? void 0 : Pe.watchingId) && void 0 !== ee ? ee : null
-     }
- 
-     function ye() {
-       return null !== qe()
-     }
- 
-     function Ye(ee) {
-       return function() {
-         ye() || ee(...arguments)
-       }
-     }
- ... (39 more removed lines; see GitHub link above)
+     var uE = XE(6021),
+       OE = XE(7917);
+     const pE = OE.Howler,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L67-L117` → after: `L13-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L13-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L13-L19) · [Before (L67-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L67-L117)

```diff
- 
-     function Le() {
-       return Qe
-     }
- 
-     function me(ee) {
-       const Pe = new Set(ee);
-       (0, qe.b)(Pe, Qe) || (Qe = Pe, ye.l.Dx(Ye, Qe))
-     }
- 
-     function he() {
-       return xe
-     }
- 
-     function ue(ee) {
-       0 === ee.size && 0 === xe.size || (xe = new Map(ee), ye.l.Dx(te, xe))
- ... (35 more removed lines; see GitHub link above)
+     let UE = 0;
+     const DE = {
+         song: 0,
+         sound: 0
+       },
+       qE = new WeakMap,
+       CE = new WeakSet;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L120-L124` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L22) · [Before (L120-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L120-L124)

```diff
-       const Ne = {
-         variation: ee,
-         itemName: Pe
-       };
-       ye.l.Dx(se, Ne)
+       return qE.set(EE, mE), EE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L128-L186` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L26-L29) · [Before (L128-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L128-L186)

```diff
-       me([]), ue(new Map), Xe([])
-     }
- 
-     function Ze() {
-       return (0, Me.c)(Ye, Le)
-     }
- 
-     function je() {
-       return (0, Me.c)(te, he)
-     }
- 
-     function Ke() {
-       return (0, Me.c)(le, He)
-     }
-   },
-   41855: (ee, Pe, Ne) => {
- ... (43 more removed lines; see GitHub link above)
+       return {
+         bytes: UE,
+         songsDecoded: DE.song,
+         soundsDecoded: DE.sound
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L191-L256` → after: `L34-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L34-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L34-L58) · [Before (L191-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L191-L256)

```diff
-       ee.preventDefault(), ee.stopPropagation()
-     }
- 
-     function me(ee) {
-       Le(ee);
-       const Pe = document.activeElement;
-       Pe instanceof HTMLElement && Pe !== document.body && Pe.blur()
-     }
-     class he {
-       constructor(ee) {
-         this.getContainer = ee, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(ee, Pe) {
-         var Ne;
-         if (!this.elements && Pe <= 0) return;
-         const {
- ... (50 more removed lines; see GitHub link above)
+       if (CE.has(EE)) return;
+       CE.add(EE);
+       const mE = 1 === EE.decodeAudioData.length,
+         XE = EE.decodeAudioData.bind(EE);
+       EE.decodeAudioData = (EE, uE, OE) => {
+         const CE = EE => {
+           const mE = pE._howls.filter((EE => "loaded" !== EE._state));
+           try {
+             null === uE || void 0 === uE || uE(EE)
+           } finally {
+             const XE = mE.find((EE => "loaded" === EE._state));
+             void 0 !== XE && "string" === typeof XE._src && function(EE, mE, XE) {
+               var uE;
+               UE += XE - (null !== (uE = lE.get(mE)) && void 0 !== uE ? uE : 0), lE.set(mE, XE);
+               const OE = qE.get(EE);
+               void 0 !== OE && DE[OE]++
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L260-L324` → after: `L77-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L77-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L77-L86) · [Before (L260-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L260-L324)

```diff
-   42040: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       A: () => le,
-       D: () => Qe,
-       c: () => Me,
-       d: () => qe,
-       h: () => Re,
-       j: () => xe,
-       n: () => te,
-       r: () => me,
-       u: () => he,
-       x: () => se
-     });
-     const Me = Math.PI / 2 - .001,
-       qe = .0066 * Math.PI / 180,
-       ye = 2 * Math.PI,
- ... (49 more removed lines; see GitHub link above)
+   7917: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       Howl: () => OE.Howl,
+       Howler: () => OE.Howler,
+       howlerOutput: () => DE,
+       howlerResumed: () => HE,
+       musicOutput: () => TE,
+       readyAudioContext: () => jE,
+       resumeHowler: () => bE,
+       whenAudioOutput: () => AE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L326-L340` → after: `L88-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L88-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L88-L92) · [Before (L326-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L326-L340)

```diff
-     var Me = Ne(42040);
-     const qe = -10 * Math.PI / 180,
-       ye = 80 * Math.PI / 180,
-       Ye = 10 * Math.PI / 180;
-     let te = 0,
-       le = 0;
- 
-     function se(ee, Pe, Ne) {
-       const qe = Ne * Me.d;
-       te += ee * qe, le += Pe * qe
-     }
- 
-     function Qe(ee) {
-       ee.dragHeading = te, ee.dragPitch = le, te = 0, le = 0
-     }
+     var uE, OE = XE(7919),
+       pE = XE(1190),
+       lE = XE(7228);
+     const UE = OE.Howler,
+       DE = UE;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L343-L387` → after: `L95-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L95-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L95-L105) · [Before (L343-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L343-L387)

```diff
-       te = 0, le = 0
-     }
-     class Re {
-       constructor() {
-         this.yaw = 0, this.pitch = 0, this.framePitch = 0
-       }
-       update(ee) {
-         var Pe, Ne;
-         const qe = null !== (Pe = ee.dragHeading) && void 0 !== Pe ? Pe : 0,
-           ye = null !== (Ne = ee.dragPitch) && void 0 !== Ne ? Ne : 0;
-         if (this.framePitch = 0, !Number.isFinite(qe) || !Number.isFinite(ye) || 0 === qe && 0 === ye) return;
-         this.yaw = (0, Me.A)(0, this.yaw + qe);
-         const Ye = Math.max(-Math.PI, Math.min(Math.PI, this.pitch + ye));
-         this.framePitch = Ye - this.pitch, this.pitch = Ye
-       }
-       get turned() {
- ... (29 more removed lines; see GitHub link above)
+       var EE, mE;
+       if (UE.ctx || !UE.usingWebAudio || "undefined" === typeof AudioContext || !(0, lE.h)()) return;
+       const XE = navigator.audioSession;
+       let uE;
+       "auto" === (null === XE || void 0 === XE ? void 0 : XE.type) && (XE.type = "ambient");
+       try {
+         uE = new AudioContext({
+           sampleRate: 44100
+         })
+       } catch {
+         return
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L390-L404` → after: `L110-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L110-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L110-L123) · [Before (L390-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L390-L404)

```diff
-   },
-   42339: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Ye,
-       f: () => qe,
-       g: () => ye,
-       k: () => Me,
-       m: () => Qe,
-       o: () => xe,
-       s: () => le
-     });
-     const Me = [0, 0, 1, 1],
-       qe = [.42, 0, 1, 1],
-       ye = [0, 0, .58, 1],
-       Ye = [.42, 0, .58, 1];
+     UE._mobileUnloaded = !0;
+     const CE = UE.volume.bind(OE.Howler);
+     UE.volume = function() {
+       return qE(), CE(...arguments)
+     };
+     const IE = UE.mute.bind(OE.Howler);
+     UE.mute = EE => (qE(), IE(EE));
+     const cE = OE.Howl.prototype,
+       LE = cE.init;
+     cE.init = function(EE) {
+       return qE(), LE.call(this, EE)
+     };
+     let ME = [];
+     const eE = UE._setup;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L407-L413` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L126) · [Before (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L407-L413)

```diff
-       return Math.min(1, Math.max(0, ee))
-     }
- 
-     function le(ee, Pe, Ne) {
-       const Me = 1 - Ne,
-         qe = Ne * Ne;
-       return 3 * (Me * Me) * Ne * ee + 3 * Me * qe * Pe + qe * Ne
+       UE.ctx && UE.masterGain ? EE() : ME.push(EE)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L416-L439` → after: `L129-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L129-L132) · [Before (L416-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L416-L439)

```diff
-     function se(ee, Pe, Ne) {
-       const Me = 1 - Ne;
-       return 3 * (Me * Me) * ee + 6 * Me * Ne * (Pe - ee) + 3 * (Ne * Ne) * (1 - Pe)
-     }
- 
-     function Qe(ee, Pe) {
-       const Ne = te(ee);
-       if (0 === Ne || 1 === Ne) return Ne;
-       const Me = te(Pe[0]),
-         qe = Pe[1],
-         ye = te(Pe[2]),
-         Ye = Pe[3];
-       if (Me === qe && ye === Ye) return Ne;
-       let Qe = Ne,
-         xe = !1;
-       for (let Re = 0; Re < 8; Re++) {
- ... (8 more removed lines; see GitHub link above)
+     function PE() {
+       for (; UE._html5AudioPool.length < UE.html5PoolSize;) {
+         const EE = new Audio;
+         EE._unlocked = !0, UE._releaseHtml5Audio(EE)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L441-L448` → after: `L134-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L134-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L134-L149) · [Before (L441-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L441-L448)

```diff
-       if (!xe) {
-         let ee = 0,
-           Pe = 1;
-         Qe = Ne;
-         for (let qe = 0; qe < 12; qe++) {
-           const qe = le(Me, ye, Qe);
-           if (Math.abs(qe - Ne) < 1e-6) break;
-           Ne > qe ? ee = Qe : Pe = Qe, Qe = (ee + Pe) / 2
+       for (const mE of UE._howls)
+         if (!mE._webAudio)
+           for (const XE of mE._getSoundIds()) {
+             var EE;
+             const uE = null === (EE = mE._soundById(XE)) || void 0 === EE ? void 0 : EE._node;
+             uE && !uE._unlocked && (uE._unlocked = !0, uE.load())
+           }
+     }
+     UE._setup = function() {
+       if (null === eE || void 0 === eE || eE.call(this), UE.ctx && UE.masterGain && ME.length > 0) {
+         const mE = ME;
+         ME = [];
+         for (const XE of mE) try {
+           XE()
+         } catch (EE) {
+           console.error("Audio output waiter failed", EE)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L451-L521` → after: `L152-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L152-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L152-L179) · [Before (L451-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L451-L521)

```diff
-       return le(qe, Ye, Qe)
-     }
- 
-     function xe(ee) {
-       switch (ee) {
-         case "linear":
-           return Me;
-         case "easeIn":
-           return qe;
-         case "easeOut":
-           return ye;
-         case "easeInOut":
-           return Ye;
-         default:
-           return ee
-       }
- ... (55 more removed lines; see GitHub link above)
+     }, (0, lE.h)() && (UE._unlockAudio = () => {
+       const EE = UE.ctx;
+       if (UE._audioUnlocked || !EE) return;
+       UE.autoUnlock = !1;
+       const mE = EE.createBuffer(1, 1, 22050);
+       UE._scratchBuffer = mE;
+       const XE = new AbortController;
+       let uE = "afterPaint";
+       const OE = () => {
+           var uE;
+           if (UE._audioUnlocked) return;
+           null === (uE = UE._autoResume) || void 0 === uE || uE.call(UE);
+           const OE = EE.createBufferSource();
+           OE.buffer = mE, OE.connect(EE.destination), OE.start(0), EE.resume().catch((() => {})), OE.onended = () => {
+             OE.disconnect(0), UE._audioUnlocked = !0, XE.abort();
+             for (const EE of UE._howls) EE._emit("unlock")
+ ... (12 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L523-L532` → after: `L181-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L181-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L181-L188) · [Before (L523-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L523-L532)

```diff
-       for (const Me of Ye) Me(ye)
-     }
-   },
-   41968: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Le,
-       e: () => Re,
-       h: () => he,
-       j: () => Ve,
-       l: () => xe
+       for (const pE of ["touchstart", "touchend"]) document.addEventListener(pE, DE, {
+         capture: !0,
+         signal: XE.signal
+       });
+       for (const pE of lE.c) document.addEventListener(pE, qE, {
+         capture: !0,
+         signal: XE.signal
+       })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L534-L547` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L190-L191) · [Before (L534-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L534-L547)

```diff
-     var Me = Ne(23),
-       qe = Ne(4223),
-       ye = Ne(4231),
-       Ye = Ne(4238),
-       te = Ne(4402),
-       le = Ne(29);
-     let se = !1;
-     const Qe = [0, 0];
- 
-     function xe(ee, Pe) {
-       if (se = 0 !== ee || 0 !== Pe, (0, Ye.c)() && se) return !1;
-       const Ne = (0, ye.t)(qe.g.Joystick, 0, ee, Pe, 0);
-       return Ne && (Qe[0] = ee, Qe[1] = Pe), Ne
-     }
+     let oE = 0;
+     const JE = null === (uE = UE._autoSuspend) || void 0 === uE ? void 0 : uE.bind(OE.Howler);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L550` → after: `L194-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L194-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L194-L220) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L550)

```diff
-       return se
+       jE();
+       const {
+         ctx: EE,
+         masterGain: mE
+       } = UE;
+       return EE && mE ? {
+         ctx: EE,
+         destination: mE,
+         holdAwake: EE => {
+           var mE, XE;
+           (oE += EE ? 1 : -1, EE) ? null === (mE = UE._autoResume) || void 0 === mE || mE.call(UE): null === (XE = UE._autoSuspend) || void 0 === XE || XE.call(UE)
+         },
+         sleep: () => {
+           var mE;
+           if (oE > 0 || "suspending" === UE.state || "running" !== EE.state) return;
+           yE(), null === (mE = UE._autoSuspend) || void 0 === mE || mE.call(UE);
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L562-L563` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L223-L224) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L562-L563)

```diff
-     function me(ee) {
-       return ee.classList.contains("TouchKeyHit") && ue() ? null : ee.firstElementChild
+     function yE() {
+       UE._suspendTimer && (clearTimeout(UE._suspendTimer), UE._suspendTimer = null)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L566-L572` → after: `L227-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L227-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L227-L231) · [Before (L566-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L566-L572)

```diff
-     function he(ee) {
-       return ee.classList.contains("TouchKeyHit") && !ee.classList.contains("CanvasZone") ? {
-         whole: !ue(),
-         keyBox: null
-       } : {
-         whole: !1,
-         keyBox: He(me(ee))
+     function bE() {
+       const EE = UE.ctx;
+       if (EE && "running" !== EE.state) {
+         if ("suspending" === UE.state) return UE._resumeAfterSuspend = !0, void EE.resume().catch((() => {}));
+         yE(), EE.resume().then(hE, (() => {}))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L577-L584` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L236) · [Before (L577-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L577-L584)

```diff
-       return document.documentElement.classList.contains(te.r)
-     }
- 
-     function He(ee) {
-       return !(ee instanceof HTMLElement) || ee.offsetWidth <= 0 || ee.offsetHeight <= 0 ? null : {
-         width: ee.offsetWidth,
-         height: ee.offsetHeight
-       }
+       "suspending" !== UE.state ? hE() : UE._resumeAfterSuspend = !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L587-L589` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L239-L243) · [Before (L587-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L587-L589)

```diff
-     function Xe(ee, Pe) {
-       const Ne = ee => Math.min(65535, Math.round(4 * ee));
-       return (Ne(ee) | Ne(Pe) << 16) >>> 0
+     function hE() {
+       var EE;
+       UE.state = "running";
+       for (const mE of UE._howls) mE._emit("resume");
+       null === (EE = UE._autoSuspend) || void 0 === EE || EE.call(UE)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L592-L597` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L246-L248) · [Before (L592-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L592-L597)

```diff
-     function de(ee) {
-       return {
-         x: ee.left + ee.width / 2,
-         y: ee.top + ee.height / 2,
-         radius: Math.min(ee.width, ee.height) / 2
-       }
+     function jE() {
+       var EE;
+       (UE.volume(), UE.ctx && UE.autoUnlock) && (null === (EE = UE._unlockAudio) || void 0 === EE || EE.call(UE))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L599-L662` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/128.js#L250-L251) · [Before (L599-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/128.js#L599-L662)

```diff
-     const Ve = new class {
-       constructor(ee) {
-         this.write = ee, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
-       }
-       set(ee, Pe) {
-         let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         Pe ? this.elements.set(ee, {
-           element: Pe,
-           hidden: Ne
-         }) : this.elements.delete(ee), this.measureOne(ee)
-       }
-       measure() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           left: this.canvasLeft,
-           top: this.canvasTop
-         };
- ... (48 more removed lines; see GitHub link above)
+     JE && (UE._autoSuspend = () => oE > 0 ? OE.Howler : JE()), Promise.all([XE.e(249), XE.e(248)]).then((() => XE(13247))).catch((EE => {
+       console.error("Button click sound failed to load", EE)
```
