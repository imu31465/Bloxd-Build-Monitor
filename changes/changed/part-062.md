# Changed — Bundle Modifications Report (Part 062 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `62 / 104` (**384** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 061](part-061.md) · [Part 063 →](part-063.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/controller.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/controller.js` (880 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a)

#### 113. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1614-L1615` → after: `L1617-L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1617-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1617-L1618) · [Before (L1614-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1614-L1615)

```diff
-           const Qm = (0, Km.k)("menuPageUp"),
-             am = (0, Km.k)("menuPageDown"),
+           const aU = (0, DU.l)("menuPageUp"),
+             EU = (0, DU.l)("menuPageDown"),
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1620-L1627` → after: `L1623-L1624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1623-L1624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1623-L1624) · [Before (L1620-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1620-L1627)

```diff
-           if (!mm.wasPressed(Om ? am : Qm) && this.hasCategories) return;
-           if ((mm => {
-               const xm = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
-               if (0 === xm.length) return !1;
-               const Qm = xm.findIndex((mm => mm.classList.contains("Selected"))),
-                 am = xm[mx(Qm, xm.length, mm)];
-               return (0, Nm.m)(am, (0, Nm.z)(am)), !0
-             })(nm)) {
+           if (!UU.wasPressed(XU ? EU : aU) && this.hasCategories) return;
+           if (Ua(dU)) {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1630` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1627) · [Before (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1630)

```diff
-             const mm = null !== (gm = null === (Ym = this.focusTarget) || void 0 === Ym ? void 0 : Ym.scrollGroup) && void 0 !== gm ? gm : null,
+             const UU = null !== (HU = null === (sU = this.focusTarget) || void 0 === sU ? void 0 : sU.scrollGroup) && void 0 !== HU ? HU : null,
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1639` → after: `L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1636) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1639)

```diff
-           } = this.getTargets(), ym = this.currentTarget(), em = ym && Tx(ym) ? ym : cm.find((mm => Tx(mm) && mm.visible));
+           } = this.getTargets(), vU = this.currentTarget(), AU = vU && Qp(vU) ? vU : hU.find((UU => Qp(UU) && UU.visible));
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1641-L1657` → after: `L1638-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1638-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1638-L1639) · [Before (L1641-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1641-L1657)

```diff
-           const Fm = ((mm, xm, Qm, am) => {
-             if (null === mm.scrollGroup) return null;
-             const Xm = Hm(mm.rect),
-               Om = Xm.x,
-               nm = Xm.y + ("Down" === Qm ? am : -am);
-             let gm = null,
-               Ym = 1 / 0;
-             for (const cm of xm) {
-               if (cm.scrollGroup !== mm.scrollGroup || cm.key === mm.key) continue;
-               const xm = Hm(cm.rect);
-               if ("Down" === Qm ? xm.y <= Xm.y : xm.y >= Xm.y) continue;
-               const am = Math.hypot(xm.x - Om, xm.y - nm);
-               am < Ym && (gm = cm, Ym = am)
-             }
-             return gm
-           })(em, cm, nm > 0 ? "Down" : "Up", em.scrollContainer.clientHeight);
- ... (1 more removed lines; see GitHub link above)
+           const nU = lp(AU, hU, dU > 0 ? "Down" : "Up", AU.scrollContainer.clientHeight);
+           this.setFocus(null !== nU && void 0 !== nU ? nU : AU)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1664` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1646) · [Before (L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1664)

```diff
-           } = this.getTargets(), Ym = this.pointer, cm = !Ym && this.focusTarget && Tx(this.focusTarget) ? this.focusTarget.scrollContainer : null, Km = Ym && (null === (xm = gm.find((mm => mm.clip && vx(mm.clip, Ym)))) || void 0 === xm ? void 0 : xm.scrollContainer), ym = null ! … [truncated]
+           } = this.getTargets(), sU = this.pointer, hU = !sU && this.focusTarget && Qp(this.focusTarget) ? this.focusTarget.scrollContainer : null, DU = sU && (null === (pU = HU.find((UU => UU.clip && bp(UU.clip, sU)))) || void 0 === pU ? void 0 : pU.scrollContainer), vU = null ! … [truncated]
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1669` → after: `L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1651) · [Before (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1669)

```diff
-           const Fm = (0, Sm.k)(ym),
+           const nU = (0, xU.l)(vU),
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1700` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1682) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1700)

```diff
-               const Om = (0, Km.k)(Xm);
+               const XU = (0, DU.l)(cU);
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1713-L1714` → after: `L1695-L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1695-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1695-L1696) · [Before (L1713-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1713-L1714)

```diff
-           const am = mm.wasPressed((0, Km.k)("inventoryPrimary")) || mm.wasPressed((0, Km.k)("inventoryHotbarSwap"));
-           if (!am && !mm.wasPressed((0, Km.k)("inventoryClose")) && !xm.isHolding()) return !(mm.wasPressed((0, Km.k)("inventory")) && Wx());
+           const EU = UU.wasPressed((0, DU.l)("inventoryPrimary")) || UU.wasPressed((0, DU.l)("inventoryHotbarSwap"));
+           if (!EU && !UU.wasPressed((0, DU.l)("inventoryClose")) && !pU.isHolding()) return !(UU.wasPressed((0, DU.l)("inventory")) && va());
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1725` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1707) · [Before (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1725)

```diff
-           } = this.getTargets(), Xm = document.querySelector(Ex), Om = null !== (xm = Xm && am.get(Xm)) && void 0 !== xm ? xm : Qm.find((mm => "hotbar" === mm.panel));
+           } = this.getTargets(), cU = document.querySelector(Xa), XU = null !== (pU = cU && EU.get(cU)) && void 0 !== pU ? pU : aU.find((UU => "hotbar" === UU.panel));
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1735` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1717) · [Before (L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1735)

```diff
-           const am = (0, Km.k)("inventoryDrop");
+           const EU = (0, DU.l)("inventoryDrop");
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1743` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1725) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1743)

```diff
-             return void(mm && (this.dropFrom(mm, !1, Qm), this.dropLatch.press(mm, this.focusKey(), xm, Dm.e[(0, em.g)().tapHoldTime].dropStackMs), this.afterAction()))
+             return void(UU && (this.dropFrom(UU, !1, aU), this.dropLatch.press(UU, this.focusKey(), pU, VU.b[(0, AU.i)().tapHoldTime].dropStackMs), this.afterAction()))
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1747` → after: `L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1729) · [Before (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1747)

```diff
-           Om && ((mm, xm, Qm) => "held" === mm.kind ? xm : !xm && Qm(mm.idx))(Om, Qm.isHolding(), Qm.hasItemAt) && (this.dropFrom(Om, !0, Qm), this.afterAction())
+           XU && Jp(XU, aU.isHolding(), aU.hasItemAt) && (this.dropFrom(XU, !0, aU), this.afterAction())
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1756-L1762` → after: `L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1738) · [Before (L1756-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1756-L1762)

```diff
-           } : this.lastRect ? (mm => {
-             const xm = Hm(mm);
-             return {
-               clientX: xm.x,
-               clientY: xm.y
-             }
-           })(this.lastRect) : {
+           } : this.lastRect ? Va(this.lastRect) : {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1770` → after: `L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1746) · [Before (L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1770)

```diff
-           switch (Om && jx.has(mm) && (0, um.z)(Om), mm) {
+           switch (XU && Aa.has(UU) && (0, bU.w)(XU), UU) {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1788` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1764) · [Before (L1788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1788)

```diff
-               (0, Nm.m)(Om, (0, Nm.z)(Om));
+               (0, jU.k)(XU, (0, jU.v)(XU));
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1791` → after: `L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1767) · [Before (L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1791)

```diff
-               (0, Nm.N)(Om) && (0, Nm.L)(Om);
+               (0, jU.I)(XU) && (0, jU.H)(XU);
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1819-L1835` → after: `L1795-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1795-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1795-L1838) · [Before (L1819-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1819-L1835)

```diff
-           ((mm, xm) => {
-             var Qm, am, Xm, Om, nm, gm;
-             return mm.showing === xm.showing && mm.kind === xm.kind && mm.holding === xm.holding && mm.slotHasItem === xm.slotHasItem && (null === (Qm = mm.pressHints) || void 0 === Qm ? void 0 : Qm.primary) === (null === (am = xm.pressHints) || void 0 === am ? void 0 : am.primar … [truncated]
-           })(mm, this.state) || (this.state = mm, cm.k.LK(dx.g, mm))
-         }
-       },
-       Cx = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
-     var Rx = Qm(13460),
-       Hx = Qm(2299),
-       mQ = Qm(454),
-       xQ = Qm(2162),
-       QQ = Qm(1351),
-       aQ = Qm(1361),
-       XQ = Qm(2724),
-       OQ = Qm(5140),
-       nQ = Qm(5094),
- ... (1 more removed lines; see GitHub link above)
+           na(UU, this.state) || (this.state = UU, hU.n.Ov(yp.g, UU))
+         }
+       },
+       ra = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"],
+       Ta = () => {
+         const UU = vU.d.register({
+             name: "inventory",
+             isActive: Ca.isActive,
+             onFrame: Ca.onFrame,
+             onDeactivate: Ca.onDeactivate,
+             wakePressActs: Ca.wakePressActs
+           }),
+           pU = UU => {
+             Ca.noteRealPointer(UU), Ca.shouldBlockRealPointer(UU) && UU.stopPropagation()
+           };
+         for (const dU of ra) window.addEventListener(dU, pU, !0);
+ ... (28 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1837` → after: `L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1840) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1837)

```diff
-       vQ = mm => mm instanceof HTMLElement && (0, Mm.q)(mm) && !(0, Mm.x)(mm),
+       Ba = UU => UU instanceof HTMLElement && (0, oU.p)(UU) && !(0, oU.v)(UU),
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1841` → after: `L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1844) · [Before (L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1841)

```diff
-         for (const Xm of null !== (Qm = null === (am = mm.parentElement) || void 0 === am ? void 0 : am.children) && void 0 !== Qm ? Qm : []) {
+         for (const cU of null !== (aU = null === (EU = UU.parentElement) || void 0 === EU ? void 0 : EU.children) && void 0 !== aU ? aU : []) {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1900` → after: `L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1915) · [Before (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1900)

```diff
-           am[Qm] && !(Xm ? Om : nm) || gm.add(Qm)
+           EU[aU] && !(cU ? XU : dU) || HU.add(aU)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1927-L1932` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1942) · [Before (L1927-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1927-L1932)

```diff
-             const gm = ((mm, xm, Qm) => {
-               const am = eQ(mm, xm, Qm);
-               if (!FQ(am)) return null;
-               const Xm = Math.max(0, am.forwardGap);
-               return am.sidewaysOverlap <= 0 && am.sidewaysGap > 2 * (Xm + 1) ? null : bQ(am)
-             })(mm, xm, Qm);
+             const HU = ia(UU, pU, aU);
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1940-L1945` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1950) · [Before (L1940-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1940-L1945)

```diff
-           if (Om === Xm || am.has(Om) || !((mm, xm, Qm) => {
-               const am = "Left" === Qm || "Right" === Qm,
-                 Xm = am ? yQ(mm.top, mm.bottom, xm.top, xm.bottom) : yQ(mm.left, mm.right, xm.left, xm.right),
-                 Om = am ? Math.min(mm.bottom - mm.top, xm.bottom - xm.top) : Math.min(mm.right - mm.left, xm.right - xm.left);
-               return Xm > 0 && Xm >= Om / 2
-             })(xm, nm, Qm)) return;
+           if (XU === cU || EU.has(XU) || !ja(pU, dU, aU)) return;
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1969-L1971` → after: `L1974-L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1974-L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1974-L1976) · [Before (L1969-L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1969-L1971)

```diff
-     var oQ = Qm(2314),
-       SQ = Qm(13469),
-       TQ = Qm(13477);
+     var wa = aU(2372),
+       Oa = aU(13773),
+       UE = aU(13779);
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1973-L1980` → after: `L1978-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1978-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1978-L1990) · [Before (L1973-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1973-L1980)

```diff
-         if ("death" !== mm || "inGame" !== Ym.e.get("gameState") || "off" === (0, em.g)().quickChat || null === (0, oQ.b)()) return !1;
-         const xm = (0, Km.k)("chat");
-         return xm !== (0, Km.k)("menuConfirm") && xm !== (0, Km.k)("menuBack")
-       },
-       dQ = new SQ.d;
-     var sQ = Qm(7305),
-       GQ = Qm(13482),
-       fQ = Qm(13486);
+         if ("death" !== UU || "inGame" !== sU.e.get("gameState") || "off" === (0, AU.i)().quickChat || null === (0, wa.c)()) return !1;
+         const pU = (0, DU.l)("chat");
+         return pU !== (0, DU.l)("menuConfirm") && pU !== (0, DU.l)("menuBack")
+       },
+       aE = new Oa.c,
+       EE = (UU, pU) => {
+         const aU = (0, DU.l)("chat");
+         if (!pE(pU) || !UU.isHeld(aU)) return aE.release(), !1;
+         return "hold" === aE.update(UU.wasPressed(aU), UU.isHeld(aU), performance.now(), VU.b[(0, AU.i)().tapHoldTime].wheelMs) && (vU.d.consumeButton(aU), hU.n.Ov(UE.o), !0)
+       };
+     var cE = aU(7449),
+       XE = aU(13782),
+       dE = aU(13787);
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1983` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L1993) · [Before (L1983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1983)

```diff
-         for (const Qm of mm.querySelectorAll("[data-pad-tabs]"))(0, Mm.q)(Qm) && (!xm || Number(Qm.dataset.padTabs) < Number(xm.dataset.padTabs)) && (xm = Qm);
+         for (const aU of UU.querySelectorAll("[data-pad-tabs]"))(0, oU.p)(aU) && (!pU || Number(aU.dataset.padTabs) < Number(pU.dataset.padTabs)) && (pU = aU);
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L1990-L1997` → after: `L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2013) · [Before (L1990-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L1990-L1997)

```diff
-           const Om = ((mm, xm) => {
-               const Qm = xm => mm.getEnabledCandidates(xm).filter((mm => !mm.closest("[data-pad-tabs]")));
-               for (const am of (0, Mm.g)(xm)) {
-                 const mm = Qm(am);
-                 if (mm.length > 0) return mm
-               }
-               return Qm(xm)
-             })(mm, xm).filter((mm => !Qm.has(mm))),
+           const XU = hE(UU, pU).filter((UU => !aU.has(UU))),
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2004-L2008` → after: `L2020-L2021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2020-L2021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2020-L2021) · [Before (L2004-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2004-L2008)

```diff
-         const Om = ((mm, xm) => {
-           if (0 === mm.length) return null;
-           const Qm = mm.findIndex((mm => "true" === mm.dataset.padSelected));
-           return Qm < 0 ? xm > 0 ? mm[0] : mm[mm.length - 1] : mm[(Qm + xm + mm.length) % mm.length]
-         })([...Qm.querySelectorAll("[data-pad-tab]")].filter((mm => (0, Mm.q)(mm) && !(0, Mm.x)(mm))), am);
+         const XU = [...aU.querySelectorAll("[data-pad-tab]")].filter((UU => (0, oU.p)(UU) && !(0, oU.v)(UU))),
+           dU = sE(XU, EU);
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2010` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2023) · [Before (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2010)

```diff
-         const nm = null !== (Xm = null === mm || void 0 === mm ? void 0 : mm.getFocused()) && void 0 !== Xm ? Xm : null,
+         const HU = null !== (cU = null === UU || void 0 === UU ? void 0 : UU.getFocused()) && void 0 !== cU ? cU : null,
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2019-L2022` → after: `L2032-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2032-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2032-L2035) · [Before (L2019-L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2019-L2022)

```diff
-         const Qm = (0, Sm.k)(null !== (xm = (0, Sm.i)(mm, "x")) && void 0 !== xm ? xm : mm),
-           am = (0, Mm.f)(mm).filter((mm => !(0, Mm.x)(mm))),
-           Xm = am.filter((mm => (0, Sm.q)(mm.getBoundingClientRect(), Qm)));
-         return (Xm.length > 0 ? Xm : am).sort(((mm, xm) => ZQ(mm.getBoundingClientRect(), xm.getBoundingClientRect())))
+         const aU = (0, xU.l)(null !== (pU = (0, xU.g)(UU, "x")) && void 0 !== pU ? pU : UU),
+           EU = (0, oU.f)(UU).filter((UU => !(0, oU.v)(UU))),
+           cU = EU.filter((UU => (0, xU.u)(UU.getBoundingClientRect(), aU)));
+         return (cU.length > 0 ? cU : EU).sort(((UU, pU) => ga(UU.getBoundingClientRect(), pU.getBoundingClientRect())))
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2025` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2038) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2025)

```diff
-         const am = [...xm.querySelectorAll("[data-pad-row]")].filter(Mm.q),
+         const EU = [...pU.querySelectorAll("[data-pad-row]")].filter(oU.p),
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2048` → after: `L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2061) · [Before (L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2048)

```diff
-         const Om = null !== (am = null === mm || void 0 === mm ? void 0 : mm.getFocused()) && void 0 !== am ? am : null,
+         const XU = null !== (EU = null === UU || void 0 === UU ? void 0 : UU.getFocused()) && void 0 !== EU ? EU : null,
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2050` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2063) · [Before (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2050)

```diff
-           gm = null !== (Xm = Om ? (0, Sm.i)(Om, nm, xm) : null) && void 0 !== Xm ? Xm : (0, Sm.g)(xm, nm);
+           HU = null !== (cU = XU ? (0, xU.g)(XU, dU, pU) : null) && void 0 !== cU ? cU : (0, xU.f)(pU, dU);
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2052-L2055` → after: `L2065-L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2065-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2065-L2068) · [Before (L2052-L2055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2052-L2055)

```diff
-         const Ym = Om ? (0, Nm.z)(Om) : null;
-         if ((0, Sm.t)(gm, nm, Qm * ("y" === nm ? gm.clientHeight : gm.clientWidth) * .85), !mm || !Ym) return;
-         const cm = (0, Sm.k)(gm),
-           Km = mm.getEnabledCandidates(xm).filter((mm => gm.contains(mm) && (0, Sm.q)(mm.getBoundingClientRect(), cm))),
+         const sU = XU ? (0, jU.v)(XU) : null;
+         if ((0, xU.w)(HU, dU, aU * ("y" === dU ? HU.clientHeight : HU.clientWidth) * .85), !UU || !sU) return;
+         const hU = (0, xU.l)(HU),
+           DU = UU.getEnabledCandidates(pU).filter((UU => HU.contains(UU) && (0, xU.u)(UU.getBoundingClientRect(), hU))),
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2069` → after: `L2082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2082) · [Before (L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2069)

```diff
-           gm = AQ((0, Nm.z)(Om), nm.map((mm => mm.getBoundingClientRect()))),
+           HU = oa((0, jU.v)(XU), dU.map((UU => UU.getBoundingClientRect()))),
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2071` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2084) · [Before (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2071)

```diff
-         return mm.setFocus(null !== Ym && void 0 !== Ym && Ym.isConnected ? Ym : null !== (am = nm[gm]) && void 0 !== am ? am : null, {
+         return UU.setFocus(null !== sU && void 0 !== sU && sU.isConnected ? sU : null !== (EU = dU[HU]) && void 0 !== EU ? EU : null, {
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2076-L2077` → after: `L2111-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2111-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2111-L2112) · [Before (L2076-L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2076-L2077)

```diff
-         const xm = (0, Km.k)(mm);
-         return (0, bm.J)(xm) || gQ.t.some((mm => (0, Km.k)(mm) === xm)) ? null : xm
+         const pU = (0, DU.l)(UU);
+         return (0, MU.D)(pU) || xa.y.some((UU => (0, DU.l)(UU) === pU)) ? null : pU
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2084-L2086` → after: `L2119-L2121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2119-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2119-L2121) · [Before (L2084-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2084-L2086)

```diff
-       WQ = () => (0, OQ.h)(Ym.e.get("gameState"), {
-         lobbyLeaderboardInfo: XQ.d.get("lobbyLeaderboardInfo"),
-         lobbyManage: XQ.d.get("lobbyManage")
+       qE = () => (0, Ia.f)(sU.e.get("gameState"), {
+         lobbyLeaderboardInfo: Pa.e.get("lobbyLeaderboardInfo"),
+         lobbyManage: Pa.e.get("lobbyManage")
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2089-L2091` → after: `L2124-L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2124-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2124-L2126) · [Before (L2089-L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2089-L2091)

```diff
-       qQ = mm => null !== (0, GQ.e)() && "popup" !== mm.layer.kind && !hQ(mm.root) && !jQ(mm.root),
-       zQ = (0, Vm.d)(bm.eb),
-       LQ = (0, Vm.d)(bm.eb),
+       RE = UU => null !== (0, XE.c)() && "popup" !== UU.layer.kind && !HE(UU.root) && !lE(UU.root),
+       FE = (0, KU.b)(MU.Y),
+       PE = (0, KU.b)(MU.Y),
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2093-L2096` → after: `L2128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2128) · [Before (L2093-L2096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2093-L2096)

```diff
-         if (((mm, xm) => {
-             const Qm = (0, Km.k)("chat");
-             return rQ(xm) && mm.isHeld(Qm) ? "hold" === dQ.update(mm.wasPressed(Qm), mm.isHeld(Qm), performance.now(), Dm.e[(0, em.g)().tapHoldTime].wheelMs) && (ym.e.consumeButton(Qm), cm.k.LK(TQ.l), !0) : (dQ.release(), !1)
-           })(xm, Qm.layer.kind)) return !0;
+         if (EE(pU, aU.layer.kind)) return !0;
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2102` → after: `L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2134) · [Before (L2102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2102)

```diff
-           if (xm.wasPressed((0, Km.k)(nm))) {
+           if (pU.wasPressed((0, DU.l)(dU))) {
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2108` → after: `L2140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2140) · [Before (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2108)

```diff
-               null !== (Xm = (0, GQ.e)()) && void 0 !== Xm && Xm(gm) && mm && xm && UQ(mm, am, xm, null)
+               null !== (cU = (0, XE.c)()) && void 0 !== cU && cU(HU) && UU && pU && DE(UU, EU, pU, null)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2115` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2147) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2115)

```diff
-           const Qm = (0, Km.k)(nm);
+           const aU = (0, DU.l)(dU);
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2119` → after: `L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2151) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2119)

```diff
-         if (MQ(xm, "pause")) return Om || (0, xQ.v)() && "menu" !== Qm.layer.kind || (0, sQ.d)(iQ()), !0;
+         if (fE(pU, "pause")) return XU || (0, la.u)() && "menu" !== aU.layer.kind || (0, cE.i)(WE()), !0;
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2121-L2124` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2153) · [Before (L2121-L2124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2121-L2124)

```diff
-           if ("home" === Qm.layer.kind)(mm => {
-             const xm = [...mm.querySelectorAll("[data-pad-notifications]")].find(Mm.q);
-             xm && (0, Nm.d)(xm)
-           })(am);
+           if ("home" === aU.layer.kind) rE(EU);
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2127-L2129` → after: `L2156-L2158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2156-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2156-L2158) · [Before (L2127-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2127-L2129)

```diff
-               Qm = xm ? (0, nQ.u)() : null,
-               Xm = mm && xm && null === Qm && (0, aQ.u)(QQ.d.stack()) ? new Set(mm.getEnabledCandidates(am)) : null;
-             (0, xQ.O)(iQ(), xm, Qm), mm && Xm && UQ(mm, am, Xm, null)
+               aU = pU ? (0, Za.w)() : null,
+               cU = UU && pU && null === aU && (0, Fa.r)(Ra.d.stack()) ? new Set(UU.getEnabledCandidates(EU)) : null;
+             (0, la.W)(WE(), pU, aU), UU && cU && DE(UU, EU, cU, null)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2138` → after: `L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2167) · [Before (L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2138)

```diff
-         if (xm.wasPressed((0, Km.k)("menuSecondary"))) {
+         if (pU.wasPressed((0, DU.l)("menuSecondary"))) {
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2144` → after: `L2173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2173) · [Before (L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2144)

```diff
-             return xm && (0, Mm.t)(xm, Qm.root) ? (mm.setFocus(xm, {
+             return pU && (0, oU.s)(pU, aU.root) ? (UU.setFocus(pU, {
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2151-L2164` → after: `L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2180) · [Before (L2151-L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2151-L2164)

```diff
-         return !(!am || !MQ(xm, "inventory")) && (((mm, xm) => {
-           var Qm, am;
-           const Xm = xm.querySelector("[data-pad-friends-column]");
-           if (!Xm || !(0, Mm.q)(Xm)) return void(0, xQ.M)((0, fQ.b)("padMenuShortcut"), mQ.r.SOCIAL);
-           if (pQ(mm, xm)) return;
-           const Om = null !== (Qm = null === (am = Xm.querySelector("[data-pad-friends-start]")) || void 0 === am ? void 0 : am.getBoundingClientRect().top) && void 0 !== Qm ? Qm : -1 / 0,
-             nm = mm.getEnabledCandidates(Xm),
-             gm = nm.filter((mm => mm.getBoundingClientRect().top >= Om)),
-             Ym = gm.length > 0 ? gm : nm,
-             cm = kQ(Ym.map((mm => mm.getBoundingClientRect())));
-           mm.setFocus(cm >= 0 ? Ym[cm] : null, {
-             byUser: !0
-           })
-         })(mm, Qm.root), !0)
+         return !(!EU || !fE(pU, "inventory")) && (bE(UU, aU.root), !0)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2168` → after: `L2184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2184) · [Before (L2168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2168)

```diff
-         const Xm = (0, Nm.D)(mm);
+         const cU = (0, jU.y)(UU);
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2170-L2171` → after: `L2186-L2193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2186-L2193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2186-L2193) · [Before (L2170-L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2170-L2171)

```diff
-         const Om = (null !== (xm = null !== (Qm = null !== (am = mm.getAttribute("aria-label")) && void 0 !== am ? am : mm.getAttribute("title")) && void 0 !== Qm ? Qm : mm.textContent) && void 0 !== xm ? xm : "").replace(/\s+/g, " ").trim();
-         return Om ? `${mm.tagName}:${Om.slice(0,100)}` : null
+         const XU = (null !== (pU = null !== (aU = null !== (EU = UU.getAttribute("aria-label")) && void 0 !== EU ? EU : UU.getAttribute("title")) && void 0 !== aU ? aU : UU.textContent) && void 0 !== pU ? pU : "").replace(/\s+/g, " ").trim();
+         return XU ? `${UU.tagName}:${XU.slice(0,100)}` : null
+       },
+       zE = (UU, pU) => {
+         let aU = 0;
+         for (const EU of UU.querySelectorAll("[data-pad-key], [href]"))
+           if ((EU.getAttribute("data-pad-key") === pU || EU.getAttribute("href") === pU) && (aU++, aU > 1)) return !0;
+         return !1
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2192-L2198` → after: `L2214-L2215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2214-L2215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2214-L2215) · [Before (L2192-L2198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2192-L2198)

```diff
-           Om = (0, Nm.D)(xm),
-           nm = null !== Om && ((mm, xm) => {
-             let Qm = 0;
-             for (const am of mm.querySelectorAll("[data-pad-key], [href]"))
-               if ((am.getAttribute("data-pad-key") === xm || am.getAttribute("href") === xm) && (Qm++, Qm > 1)) return !0;
-             return !1
-           })(Qm, Om) ? Math.max(0, this.twins(am(), Om).indexOf(xm)) : 0;
+           XU = (0, jU.y)(pU),
+           dU = null !== XU && zE(aU, XU) ? Math.max(0, this.twins(EU(), XU).indexOf(pU)) : 0;
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2216` → after: `L2233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2233) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2216)

```diff
-         return null !== (Qm = null !== (am = nm[Xm.ordinal]) && void 0 !== am ? am : nm[0]) && void 0 !== Qm ? Qm : null
+         return null !== (aU = null !== (EU = dU[cU.ordinal]) && void 0 !== EU ? EU : dU[0]) && void 0 !== aU ? aU : null
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2222` → after: `L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2239) · [Before (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2222)

```diff
-     var xa = Qm(13495);
+     var uE = aU(13796);
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2225` → after: `L2242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2242) · [Before (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2225)

```diff
-         return null !== (mm = null === (xm = (0, xa.f)()) || void 0 === xm ? void 0 : xm.root) && void 0 !== mm ? mm : null
+         return null !== (UU = null === (pU = (0, uE.f)()) || void 0 === pU ? void 0 : pU.root) && void 0 !== UU ? UU : null
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2233` → after: `L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2250) · [Before (L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2233)

```diff
-       na = (0, em.g)().menuNavigation,
+       SE = (0, AU.i)().menuNavigation,
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2237-L2238` → after: `L2254-L2255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2254-L2255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2254-L2255) · [Before (L2237-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2237-L2238)

```diff
-     cm.k.subscribe(em.e, (() => {
-       const mm = (0, em.g)().menuNavigation;
+     hU.n.subscribe(AU.e, (() => {
+       const UU = (0, AU.i)().menuNavigation;
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2243` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2260) · [Before (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2243)

```diff
-         return null !== (mm = Xa) && void 0 !== mm ? mm : (0, em.g)().menuNavigation
+         return null !== (UU = LE) && void 0 !== UU ? UU : (0, AU.i)().menuNavigation
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2270` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2291) · [Before (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2270)

```diff
-           has: (0, Mm.k)(mm)
+           has: (0, oU.j)(UU)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2279-L2287` → after: `L2309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2309) · [Before (L2279-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2279-L2287)

```diff
-         return Oa && (null === mm || void 0 === mm ? void 0 : mm.root) !== Oa && (Oa = null), (mm => {
-           let {
-             mode: xm,
-             hasLayer: Qm,
-             hasCandidates: am,
-             hybridCursorEngaged: Xm
-           } = mm;
-           return Qm ? "cursor" !== xm && am() ? "hybrid" === xm && Xm ? "cursor" : "focus" : "cursor" : null
-         })({
+         return GE && (null === UU || void 0 === UU ? void 0 : UU.root) !== GE && (GE = null), mE({
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2296-L2297` → after: `L2318-L2319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2318-L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2318-L2319) · [Before (L2296-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2296-L2297)

```diff
-     var Pa = Qm(7668),
-       ta = Qm(11124);
+     var pc = aU(7824),
+       ac = aU(11288);
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2299` → after: `L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2321) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2299)

```diff
-       Aa = `${Ja}, [data-pad-back]`,
+       cc = `${Ec}, [data-pad-back]`,
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2330-L2331` → after: `L2352-L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2352-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2352-L2353) · [Before (L2330-L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2330-L2331)

```diff
-         const Qm = mm.querySelector(`${Ta}[data-pad-selected='true']`);
-         return Qm && xm.includes(Qm) ? Qm : null
+         const aU = UU.querySelector(`${hc}[data-pad-selected='true']`);
+         return aU && pU.includes(aU) ? aU : null
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2348` → after: `L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2380) · [Before (L2348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2348)

```diff
-         if (gm && gm !== nm) return nm || (this.contentReturn = new WeakRef(mm)), null !== (Ym = ra(gm, Qm)) && void 0 !== Ym ? Ym : xm;
+         if (HU && HU !== dU) return dU || (this.contentReturn = new WeakRef(UU)), null !== (sU = Dc(HU, aU)) && void 0 !== sU ? sU : pU;
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2352` → after: `L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2384) · [Before (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2352)

```diff
-         return Km && cm.contains(Km) && Qm.includes(Km) ? Km : null !== (Om = this.pickRegionStart(cm, (0, Sm.i)(xm, "y", am), Qm)) && void 0 !== Om ? Om : xm
+         return DU && hU.contains(DU) && aU.includes(DU) ? DU : null !== (XU = this.pickRegionStart(hU, (0, xU.g)(pU, "y", EU), aU)) && void 0 !== XU ? XU : pU
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2358` → after: `L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2390) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2358)

```diff
-         return null !== Xm && void 0 !== Xm && Xm.contains(xm) ? Xm : null
+         return null !== cU && void 0 !== cU && cU.contains(pU) ? cU : null
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2361` → after: `L2393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2393) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2361)

```diff
-         return this.contentReturn = null, this.pickRegionStart(mm, (0, Sm.i)(mm, "y", Qm), xm)
+         return this.contentReturn = null, this.pickRegionStart(UU, (0, xU.g)(UU, "y", aU), pU)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2375` → after: `L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2407) · [Before (L2375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2375)

```diff
-         const am = (0, Sm.k)(xm),
+         const EU = (0, xU.l)(pU),
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2377` → after: `L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2409) · [Before (L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2377)

```diff
-             const xm = Qm.filter((xm => mm.contains(xm) && !xm.closest(Sa) && (0, Sm.q)(xm.getBoundingClientRect(), am))),
+             const pU = aU.filter((pU => UU.contains(pU) && !pU.closest(sc) && (0, xU.u)(pU.getBoundingClientRect(), EU))),
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2381` → after: `L2413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2413) · [Before (L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2381)

```diff
-         for (const Om of (0, Mm.g)(mm)) {
+         for (const XU of (0, oU.i)(UU)) {
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2401-L2402` → after: `L2433-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2433-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2433-L2434) · [Before (L2401-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2401-L2402)

```diff
-           if (Qm) return xm === mm || xm.querySelectorAll(Mm.c).length <= 1 ? Qm : null;
-           if (xm !== mm && xm.querySelectorAll(Mm.c).length > 1) return null
+           if (aU) return pU === UU || pU.querySelectorAll(oU.d).length <= 1 ? aU : null;
+           if (pU !== UU && pU.querySelectorAll(oU.d).length > 1) return null
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2407` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2439) · [Before (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2407)

```diff
-         (0, Nm.o)(mm, xm, Qm);
+         (0, jU.l)(UU, pU, aU);
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2410` → after: `L2442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2442) · [Before (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2410)

```diff
-         am !== Xm && (0, Nm.o)(am, Xm, Xm ? (0, Nm.z)(Xm) : Qm, {
+         EU !== cU && (0, jU.l)(EU, cU, cU ? (0, jU.v)(cU) : aU, {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2422-L2431` → after: `L2454-L2507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2454-L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2454-L2507) · [Before (L2422-L2431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2422-L2431)

```diff
-       pa = (mm, xm) => !mm.root || mm.root === xm || xm.matches(fa) && mm.root.contains(xm);
-     const la = new class {
-       constructor() {
-         this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new ma, this.tabStripNav = new sa, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepe … [truncated]
-           x: 0,
-           y: 0
-         }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
-       }
-       install() {
-         const mm = ym.e.register({
+       qc = (UU, pU) => {
+         const aU = [];
+         for (let cU = UU; cU; cU = cU.parentElement) aU.push(cU);
+         const EU = new Map;
+         return aU.forEach(((UU, pU) => {
+           EU.set(UU, aU.length - 1 - pU)
+         })), pU.map((UU => {
+           for (let pU = UU; pU; pU = pU.parentElement) {
+             const UU = EU.get(pU);
+             if (void 0 !== UU) return UU
+           }
+           return -1
+         }))
+       },
+       lc = (UU, pU, aU) => {
+         const EU = fc(UU),
+ ... (38 more added lines; see GitHub link above)
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2433` → after: `L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2509) · [Before (L2433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2433)

```diff
-             isActive: () => (0, Fm.h)() && "focus" === Va(),
+             isActive: () => (0, nU.k)() && "focus" === wE(),
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2440` → after: `L2516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2516) · [Before (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2440)

```diff
-             wakePressActs: mm => (0, ym.i)(mm) || mm === (0, Km.k)("menuConfirm") && (0, Nm.H)((0, Fm.c)())
+             wakePressActs: UU => (0, vU.f)(UU) || UU === (0, DU.l)("menuConfirm") && (0, jU.D)((0, nU.d)())
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2447-L2448` → after: `L2523-L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2523-L2524) · [Before (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2447-L2448)

```diff
-         const am = nm.i.onFrame((mm => {
-             (0, Fm.h)() || mm.timestampMs - Qm < 100 || (Qm = mm.timestampMs, (0, xa.f)())
+         const EU = dU.d.onFrame((UU => {
+             (0, nU.k)() || UU.timestampMs - aU < 100 || (aU = UU.timestampMs, (0, uE.f)())
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2451` → after: `L2527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2527) · [Before (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2451)

```diff
-             mm.isTrusted && mm.target instanceof Element && nm.i.getActivePad() && this.noteChosenStop(mm.target)
+             UU.isTrusted && UU.target instanceof Element && dU.d.getActivePad() && this.noteChosenStop(UU.target)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2461` → after: `L2537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2537) · [Before (L2461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2461)

```diff
-         const Xm = null !== (xm = null === (Qm = mm.closest(".Dropdown-root")) || void 0 === Qm ? void 0 : Qm.querySelector(".Dropdown-control")) && void 0 !== xm ? xm : mm,
+         const cU = null !== (pU = null === (aU = UU.closest(".Dropdown-root")) || void 0 === aU ? void 0 : aU.querySelector(".Dropdown-control")) && void 0 !== pU ? pU : UU,
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2468` → after: `L2544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2544) · [Before (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2468)

```diff
-         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Om, this.lastFocusedCentre = (0, Nm.z)(Om), this.rememberFocus(Om), this.notify())
+         }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = XU, this.lastFocusedCentre = (0, jU.v)(XU), this.rememberFocus(XU), this.notify())
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2489` → after: `L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2565) · [Before (L2489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2489)

```diff
-           this.stickRepeat.reset(), null !== (mm = this.focused) && void 0 !== mm && mm.isConnected && Ia(this.focused, null, (0, Nm.z)(this.focused)), this.notify()
+           this.stickRepeat.reset(), null !== (UU = this.focused) && void 0 !== UU && UU.isConnected && Tc(this.focused, null, (0, jU.v)(this.focused)), this.notify()
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2505-L2509` → after: `L2581-L2582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2581-L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2581-L2582) · [Before (L2505-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2505-L2509)

```diff
-           })), am && ((mm, xm) => {
-             const Qm = xm.closest("[data-pad-friends-column]");
-             Qm && mm && !Qm.contains(mm) && (BQ = new WeakRef(mm))
-           })(Xm, mm);
-           const xm = (0, Nm.z)(mm);
+           })), EU && CE(cU, UU);
+           const pU = (0, jU.v)(UU);
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2511` → after: `L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2584) · [Before (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2511)

```diff
-         } else Xm && Ia(Xm, null, (0, Nm.z)(Xm));
+         } else cU && Tc(cU, null, (0, jU.v)(cU));
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2545` → after: `L2618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2618) · [Before (L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2545)

```diff
-         return (0, Mm.f)(mm).filter((mm => !(0, Mm.x)(mm)))
+         return (0, oU.f)(UU).filter((UU => !(0, oU.v)(UU)))
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2551` → after: `L2624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2624) · [Before (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2551)

```diff
-         const am = null !== (xm = this.findOpenDropdown(Qm)) && void 0 !== xm ? xm : Qm,
+         const EU = null !== (pU = this.findOpenDropdown(aU)) && void 0 !== pU ? pU : aU,
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2556` → after: `L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2629) · [Before (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2556)

```diff
-           if (null !== this.layerKey && am.root === this.layerRoot && xm && (0, Mm.t)(xm, am.root)) this.continueLayer(Om, xm), this.wasActive || this.resume(am.root, Xm);
+           if (null !== this.layerKey && EU.root === this.layerRoot && pU && (0, oU.s)(pU, EU.root)) this.continueLayer(XU, pU), this.wasActive || this.resume(EU.root, cU);
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2561` → after: `L2634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2634) · [Before (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2561)

```diff
-             "popup" !== am.layer.kind || am !== Qm || gm ? "menu" === am.layer.kind && nm && "inGame" === Ym.e.get("gameState") && !(0, Rx.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = Xm + Pa.d) : (this.pressGuardExtends = xm, this.pressGuardUntilMs = Xm + (x … [truncated]
+             "popup" !== EU.layer.kind || EU !== aU || HU ? "menu" === EU.layer.kind && dU && "inGame" === sU.e.get("gameState") && !(0, fa.h)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = cU + pc.b) : (this.pressGuardExtends = pU, this.pressGuardUntilMs = cU + (p … [truncated]
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2564` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2637) · [Before (L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2564)

```diff
-         if (this.layerKind = am.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), mm.wokeDevice && this.focusPointedStop(am.root), this.validateFocus(am, Xm), Xm < this.pressGuardUntilMs && this.pressGuardExtends && (mm.wasPressed((0, Km.k)("menuConfirm")) || mm … [truncated]
+         if (this.layerKind = EU.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), UU.wokeDevice && this.focusPointedStop(EU.root), this.validateFocus(EU, cU), cU < this.pressGuardUntilMs && this.pressGuardExtends && (UU.wasPressed((0, DU.l)("menuConfirm")) || UU … [truncated]
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2566-L2569` → after: `L2639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2639) · [Before (L2566-L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2566-L2569)

```diff
-         if (nm && (mm => {
-             const xm = Qa();
-             return xm !== va && (va = xm, Ya.lock()), Ya.update(mm, (0, em.g)().moveDeadzone)
-           })(mm.leftStick)) return gm = this.getHandoff(), ga = aa(gm), Oa = Qa(), void ym.e.handOffHeldInput();
+         if (dU && JE(UU.leftStick)) return HU = this.getHandoff(), iE = NE(HU), GE = YE(), void vU.d.handOffHeldInput();
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2575` → after: `L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2645) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2575)

```diff
-         if (!xm || !(0, Mm.q)(xm)) return null;
+         if (!pU || !(0, oU.p)(pU)) return null;
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2582` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2652) · [Before (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2582)

```diff
-             (0, Nm.k)(xm)
+             (0, jU.j)(pU)
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2592` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2662) · [Before (L2592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2592)

```diff
-         const xm = (0, Fm.c)(),
+         const pU = (0, nU.d)(),
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2611` → after: `L2681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2681) · [Before (L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2611)

```diff
-         this.restoredFromMemory = null !== Qm, this.setFocus(null !== Qm && void 0 !== Qm ? Qm : this.pickInitial(mm, {
+         this.restoredFromMemory = null !== aU, this.setFocus(null !== aU && void 0 !== aU ? aU : this.pickInitial(UU, {
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2623` → after: `L2693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2693) · [Before (L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2623)

```diff
-         am && pa(am, mm) ? this.takeOver(mm, am, xm) : null !== (Qm = this.focused) && void 0 !== Qm && Qm.isConnected && Ia(null, this.focused, (0, Nm.z)(this.focused))
+         EU && Pc(EU, UU) ? this.takeOver(UU, EU, pU) : null !== (aU = this.focused) && void 0 !== aU && aU.isConnected && Tc(null, this.focused, (0, jU.v)(this.focused))
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2627` → after: `L2697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2697) · [Before (L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2627)

```diff
-         return null !== (xm = this.layerKey ? this.findRemembered(mm, this.layerKey) : null) && void 0 !== xm ? xm : this.pickInitial(mm, {
+         return null !== (pU = this.layerKey ? this.findRemembered(UU, this.layerKey) : null) && void 0 !== pU ? pU : this.pickInitial(UU, {
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2639` → after: `L2709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2709) · [Before (L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2639)

```diff
-           point: am ? (0, Nm.z)(am) : null !== (Qm = this.lastFocusedCentre) && void 0 !== Qm ? Qm : this.getLayerStartPoint(Xm),
+           point: EU ? (0, jU.v)(EU) : null !== (aU = this.lastFocusedCentre) && void 0 !== aU ? aU : this.getLayerStartPoint(cU),
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2652` → after: `L2722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2722) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2652)

```diff
-         return (0, Nm.z)(null !== xm && void 0 !== xm ? xm : mm)
+         return (0, jU.v)(null !== pU && void 0 !== pU ? pU : UU)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2659` → after: `L2729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2729) · [Before (L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2659)

```diff
-         } = xm, nm = am instanceof HTMLElement && (0, Mm.t)(am, mm) ? am : null;
+         } = pU, dU = EU instanceof HTMLElement && (0, oU.s)(EU, UU) ? EU : null;
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2665` → after: `L2735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2735) · [Before (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2665)

```diff
-           }) : this.focusNearest(mm, Om), void(this.focused && this.focused === xm && this.focused.isConnected && Ia(null, this.focused, (0, Nm.z)(this.focused)))
+           }) : this.focusNearest(UU, XU), void(this.focused && this.focused === pU && this.focused.isConnected && Tc(null, this.focused, (0, jU.v)(this.focused)))
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2674` → after: `L2744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2744) · [Before (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2674)

```diff
-           Km = cm >= 0 ? cm : AQ(Om, Ym);
+           DU = hU >= 0 ? hU : oa(XU, sU);
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2691` → after: `L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2761) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2691)

```diff
-         const am = [...mm.querySelectorAll(Ga)].filter((am => (null === Qm || void 0 === Qm || !Qm.has(am)) && (xm ? (0, Mm.z)(am, mm) : (0, Mm.t)(am, mm)))),
+         const EU = [...UU.querySelectorAll(Mc)].filter((EU => (null === aU || void 0 === aU || !aU.has(EU)) && (pU ? (0, oU.z)(EU, UU) : (0, oU.s)(EU, UU)))),
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2696-L2697` → after: `L2766-L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2766-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2766-L2767) · [Before (L2696-L2697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2696-L2697)

```diff
-         const Qm = [...mm.querySelectorAll(Na)].filter(Mm.q);
-         for (const am of [...(0, Mm.g)(mm), ...Qm]) {
+         const aU = [...UU.querySelectorAll(Cc)].filter(oU.p);
+         for (const EU of [...(0, oU.i)(UU), ...aU]) {
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2717` → after: `L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2787) · [Before (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2717)

```diff
-         for (const em of (0, Mm.g)(mm))
+         for (const AU of (0, oU.i)(UU))
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2720` → after: `L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2790) · [Before (L2720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2720)

```diff
-           if (Qm && performance.now() - am < 1e4 && (0, Mm.n)(mm)) return null;
+           if (aU && performance.now() - EU < 1e4 && (0, oU.m)(UU)) return null;
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2724-L2726` → after: `L2794-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2794-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2794-L2796) · [Before (L2724-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2724-L2726)

```diff
-           Ym = (0, Sm.k)(null),
-           cm = nm.filter(((mm, xm) => (0, Sm.q)(gm[xm], Ym))),
-           Km = cm.length > 0 ? cm : nm,
+           sU = (0, xU.l)(null),
+           hU = dU.filter(((UU, pU) => (0, xU.u)(HU[pU], sU))),
+           DU = hU.length > 0 ? hU : dU,
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2734` → after: `L2804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2804) · [Before (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2734)

```diff
-           if (Xm && (0, Mm.t)(Xm, mm.root)) return this.pendingFocus = null, void this.setFocus(Xm, {
+           if (cU && (0, oU.s)(cU, UU.root)) return this.pendingFocus = null, void this.setFocus(cU, {
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2740-L2741` → after: `L2810-L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2810-L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2810-L2811) · [Before (L2740-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2740-L2741)

```diff
-           Om = !!Xm && (0, Mm.t)(Xm, mm.root);
-         if (!(!Om && Xm && Xm === this.lastActivated && xm - this.lastActivatedAtMs < 5e3 && mm.root.contains(Xm) && (0, Mm.q)(Xm) && (0, Mm.x)(Xm))) {
+           XU = !!cU && (0, oU.s)(cU, UU.root);
+         if (!(!XU && cU && cU === this.lastActivated && pU - this.lastActivatedAtMs < 5e3 && UU.root.contains(cU) && (0, oU.p)(cU) && (0, oU.v)(cU))) {
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2746` → after: `L2816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2816) · [Before (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2746)

```diff
-                 am = null !== Qm && void 0 !== Qm ? Qm : this.restoredFromMemory ? null : this.pickDefault(mm.root);
+                 EU = null !== aU && void 0 !== aU ? aU : this.restoredFromMemory ? null : this.pickDefault(UU.root);
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2758-L2760` → after: `L2828-L2830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2828-L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2828-L2830) · [Before (L2758-L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2758-L2760)

```diff
-         if (mm.wasPressed((0, Km.k)("menuToggleCursor"))) return Ka(this.getHandoff()), !0;
-         if (mm.wasPressed((0, Km.k)("menuBack"))) {
-           const mm = (0, Nm.k)(xm.root);
+         if (UU.wasPressed((0, DU.l)("menuToggleCursor"))) return tE(this.getHandoff()), !0;
+         if (UU.wasPressed((0, DU.l)("menuBack"))) {
+           const UU = (0, jU.j)(pU.root);
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2763` → after: `L2833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2833) · [Before (L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2763)

```diff
-           }) : pQ(this, xm.root) || ((0, Nm.f)(xm.root) ? this.returnToOpener(xm.root) : this.backToStrip(xm.root) || (0, xa.b)()), !0
+           }) : VE(this, pU.root) || ((0, jU.h)(pU.root) ? this.returnToOpener(pU.root) : this.backToStrip(pU.root) || (0, uE.d)()), !0
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2765` → after: `L2835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2835) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2765)

```diff
-         const Qm = (0, Km.k)("menuConfirm");
+         const aU = (0, DU.l)("menuConfirm");
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2767` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2837) · [Before (L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2767)

```diff
-         mm.wasPressed(Qm) && (this.confirmPressedOn = null !== (am = this.focused) && void 0 !== am && am.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (Xm = null === (Om = this.focused) || void 0 === Om ? void 0 : Om.getAttribute("data-pad- … [truncated]
+         UU.wasPressed(aU) && (this.confirmPressedOn = null !== (EU = this.focused) && void 0 !== EU && EU.closest("[data-pad-arming]") ? null : this.focused, this.confirmRepeatKey = null !== (cU = null === (XU = this.focused) || void 0 === XU ? void 0 : XU.getAttribute("data-pad- … [truncated]
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2770` → after: `L2840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2840) · [Before (L2770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2770)

```diff
-           if (this.confirmPressedOn = null, mm && !this.confirmRepeated && mm === this.focused && mm.isConnected && !(0, Mm.x)(mm)) {
+           if (this.confirmPressedOn = null, UU && !this.confirmRepeated && UU === this.focused && UU.isConnected && !(0, oU.v)(UU)) {
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2780` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2850) · [Before (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2780)

```diff
-         Qm && null !== this.confirmRepeatKey && mm.isHeld(xm) && (Qm === this.focused && Qm.isConnected && !(0, Mm.x)(Qm) && Qm.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? Qm.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
+         aU && null !== this.confirmRepeatKey && UU.isHeld(pU) && (aU === this.focused && aU.isConnected && !(0, oU.v)(aU) && aU.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? aU.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now())  … [truncated]
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2786` → after: `L2856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2856) · [Before (L2786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2786)

```diff
-         if (!(0, em.g)().menuBackToCategories) return !1;
+         if (!(0, AU.i)().menuBackToCategories) return !1;
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2796` → after: `L2866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2866) · [Before (L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2796)

```diff
-           return null !== (Qm = this.getEnabledCandidates(mm).find((mm => (0, Nm.D)(mm) === xm))) && void 0 !== Qm ? Qm : null
+           return null !== (aU = this.getEnabledCandidates(UU).find((UU => (0, jU.y)(UU) === pU))) && void 0 !== aU ? aU : null
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2801-L2802` → after: `L2871-L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2871-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2871-L2872) · [Before (L2801-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2801-L2802)

```diff
-         if ((0, ta.d)(mm) || (0, Nm.F)(mm)) return;
-         this.lastActivatedKey = null !== (xm = (0, Nm.D)(mm)) && void 0 !== xm ? xm : this.lastActivatedKey, this.lastActivated = mm, this.lastActivatedAtMs = performance.now(), this.rememberFocus(mm);
+         if ((0, ac.c)(UU) || (0, jU.C)(UU)) return;
+         this.lastActivatedKey = null !== (pU = (0, jU.y)(UU)) && void 0 !== pU ? pU : this.lastActivatedKey, this.lastActivated = UU, this.lastActivatedAtMs = performance.now(), this.rememberFocus(UU);
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2806` → after: `L2876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2876) · [Before (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2806)

```diff
-             am = new Set(Qm.querySelectorAll(`[data-pad-initial-area], ${Na}`)),
+             EU = new Set(aU.querySelectorAll(`[data-pad-initial-area], ${Cc}`)),
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2810` → after: `L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2880) · [Before (L2810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2810)

```diff
-             return (0, Mm.t)(mm, Qm) ? null : null !== (Xm = this.pickDefault(Qm, {
+             return (0, oU.s)(UU, aU) ? null : null !== (cU = this.pickDefault(aU, {
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2812-L2813` → after: `L2882-L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2882-L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2882-L2883) · [Before (L2812-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2812-L2813)

```diff
-             })) && void 0 !== Xm ? Xm : this.pickNewAreaStart(Qm, am)
-           }), 5e3, (() => mm.isConnected && (0, Mm.x)(mm) && performance.now() - Xm < 6e4))
+             })) && void 0 !== cU ? cU : this.pickNewAreaStart(aU, EU)
+           }), 5e3, (() => UU.isConnected && (0, oU.v)(UU) && performance.now() - cU < 6e4))
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2817-L2818` → after: `L2887-L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2887-L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2887-L2888) · [Before (L2817-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2817-L2818)

```diff
-         const Xm = rQ(xm.layer.kind) ? (0, Km.k)("chat") : null;
-         for (const gm of bm.C) {
+         const cU = pE(pU.layer.kind) ? (0, DU.l)("chat") : null;
+         for (const HU of MU.B) {
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2821` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2891) · [Before (L2821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2821)

```diff
-         const Om = am ? (0, bm.l)(mm.leftStick, (0, em.g)().moveDeadzone) : {
+         const XU = EU ? (0, MU.l)(UU.leftStick, (0, AU.i)().moveDeadzone) : {
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2825` → after: `L2895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2895) · [Before (L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2825)

```diff
-           nm = this.stickRepeat.update((0, bm.kb)(Om), Qm);
+           dU = this.stickRepeat.update((0, MU.cb)(XU), aU);
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2846` → after: `L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2916) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2846)

```diff
-           Ym = gm ? (0, ta.d)(nm) : null;
+           sU = HU ? (0, ac.c)(dU) : null;
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2851-L2863` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2921) · [Before (L2851-L2863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2851-L2863)

```diff
-           em = gm || nm.closest(Ua) ? null : (mm => {
-             const xm = new Map;
-             return Qm => {
-               const am = Qm.closest(Ua);
-               if (!am) return !1;
-               let Xm = xm.get(am);
-               if (void 0 === Xm) {
-                 const Qm = Ea(am);
-                 Xm = VQ(mm, Qm) && (Qm.right <= mm.left || Qm.left >= mm.right), xm.set(am, Xm)
-               }
-               return Xm
-             }
-           })(ym),
+           AU = HU || dU.closest(bc) ? null : Rc(vU),
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2867-L2870` → after: `L2925-L2928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2925-L2928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2925-L2928) · [Before (L2867-L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2867-L2870)

```diff
-           Dm = (0, Sm.i)(nm, "y", mm),
-           um = (0, Sm.k)(Dm);
-         if (!Om && !(0, Sm.q)(ym, um)) {
-           const mm = bm.filter(((mm, xm) => (0, Sm.q)(Vm[xm], um)));
+           VU = (0, xU.g)(dU, "y", UU),
+           bU = (0, xU.l)(VU);
+         if (!XU && !(0, xU.u)(vU, bU)) {
+           const UU = MU.filter(((UU, pU) => (0, xU.u)(KU[pU], bU)));
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2881-L2911` → after: `L2939-L2941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2939-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2939-L2941) · [Before (L2881-L2911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2881-L2911)

```diff
-         const Pm = gm ? ((mm, xm, Qm) => {
-             const am = Ea(mm),
-               Xm = mm.closest(Ua),
-               Om = Xm ? Ea(Xm) : null;
-             return xm.map(((xm, nm) => {
-               const gm = Qm[nm];
-               if (gm.bottom > am.top && gm.top < am.bottom) return !0;
-               const Ym = xm.closest(Ua);
-               if (Xm && Om) return Ym !== Xm && (null !== Ym || gm.bottom <= Om.top || gm.top >= Om.bottom);
-               if (Ym) return !VQ(am, Ea(Ym));
-               let cm = mm;
-               for (let Qm = mm.parentElement; Qm && !Qm.contains(xm); Qm = Qm.parentElement) cm = Qm;
-               const Km = Ea(cm);
-               return gm.right > Km.left && gm.left < Km.right
-             }))
-           })(nm, bm, Vm) : void 0,
- ... (15 more removed lines; see GitHub link above)
+         const CU = HU ? lc(dU, MU, KU) : void 0,
+           rU = HU && !dU.closest(bc) ? Fc(MU) : void 0,
+           TU = qc(dU, MU),
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2913` → after: `L2943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2943) · [Before (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2913)

```diff
-           Zm = (0, Sm.i)(nm, Am, mm);
+           WU = (0, xU.g)(dU, fU, UU);
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2926` → after: `L2956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2956) · [Before (L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2926)

```diff
-           (0, Sm.t)(Zm, Am, om * mm * .5), this.retryMove = {
+           (0, xU.w)(WU, fU, lU * UU * .5), this.retryMove = {
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2945-L2954` → after: `L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2975) · [Before (L2945-L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2945-L2954)

```diff
-         this.move(Qm, (mm => {
-           const xm = [...mm.querySelectorAll(Ta)].filter((xm => xm.closest(Sa) === mm));
-           if (xm.length >= 2) {
-             const mm = xm[0].getBoundingClientRect(),
-               Qm = xm[1].getBoundingClientRect();
-             return Math.abs(Qm.top - mm.top) > Math.abs(Qm.left - mm.left) ? "Right" : "Down"
-           }
-           const Qm = mm.getBoundingClientRect();
-           return Qm.height > Qm.width ? "Right" : "Down"
-         })(xm), am, !1, !0), this.focused !== mm || this.pendingFocus || this.activate(mm)
+         this.move(aU, Ac(pU), EU, !1, !0), this.focused !== UU || this.pendingFocus || this.activate(UU)
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2967` → after: `L2988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2988) · [Before (L2967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2967)

```diff
-           const nm = null !== (Xm = (0, Sm.i)(this.focused, Om, xm.root)) && void 0 !== Xm ? Xm : (0, Sm.g)(xm.root, Om);
+           const dU = null !== (cU = (0, xU.g)(this.focused, XU, pU.root)) && void 0 !== cU ? cU : (0, xU.f)(pU.root, XU);
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2971` → after: `L2992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2992) · [Before (L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2971)

```diff
-           this.scrollRemainder[Om] = gm - Ym, 0 !== Ym && ((0, Sm.t)(nm, Om, Ym), this.scrolledInLayer = !0)
+           this.scrollRemainder[XU] = HU - sU, 0 !== sU && ((0, xU.w)(dU, XU, sU), this.scrolledInLayer = !0)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L2975-L2977` → after: `L2996-L2998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L2996-L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L2996-L2998) · [Before (L2975-L2977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L2975-L2977)

```diff
-     var Ma = Qm(12964);
-     var ia = Qm(13502),
-       Wa = Qm(13504);
+     var Zc = aU(13280);
+     var xc = aU(13798),
+       zc = aU(13802);
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3046-L3051` → after: `L3071-L3073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3071-L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3071-L3073) · [Before (L3046-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3046-L3051)

```diff
-         getActuator: () => (mm => {
-           const xm = null === mm || void 0 === mm ? void 0 : mm.vibrationActuator;
-           return "function" === typeof(null === xm || void 0 === xm ? void 0 : xm.playEffect) ? xm : null
-         })(nm.i.getActiveGamepad()),
-         isVibrationOn: () => (0, em.g)().vibration,
-         isPadInUse: Fm.h
+         getActuator: () => Yc(dU.d.getActiveGamepad()),
+         isVibrationOn: () => (0, AU.i)().vibration,
+         isPadInUse: nU.k
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3056-L3060` → after: `L3097-L3101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3097-L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3097-L3101) · [Before (L3056-L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3056-L3060)

```diff
-     var Ca = Qm(12968),
-       Ra = Qm(6423),
-       Ha = Qm(765),
-       mX = Qm(32),
-       xX = Qm(1189);
+     var Sc = aU(13284),
+       ic = aU(6545),
+       jc = aU(823),
+       ec = aU(43),
+       Qc = aU(1274);
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3073-L3077` → after: `L3114-L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3114-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3114-L3156) · [Before (L3073-L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3073-L3077)

```diff
-     const aX = "controllerUsageReportedVisit";
-     var XX = Qm(1805),
-       OX = Qm(2403),
-       nX = Qm(1920),
-       gX = Qm(1501);
+     const Jc = "controllerUsageReportedVisit",
+       yc = () => {
+         const UU = new tc({
+           getVisitId: Qc.l,
+           peekVisitId: Qc.x,
+           readReportedVisitId: () => {
+             const UU = ec.j.getItem(Jc);
+             return "string" === typeof UU ? UU : null
+           },
+           writeReportedVisitId: UU => {
+             ec.j.setItem(Jc, UU)
+           },
+           isPadActive: nU.k,
+           getPadFamily: () => {
+             var UU, pU;
+             return null !== (UU = null === (pU = dU.d.getActivePad()) || void 0 === pU ? void 0 : pU.family) && void 0 !== UU ? UU : null
+ ... (27 more added lines; see GitHub link above)
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3079` → after: `L3158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3158) · [Before (L3079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3079)

```diff
-         translationKey: `controller:${mm}`
+         translationKey: `controller:${UU}`
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3141-L3142` → after: `L3220-L3221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3220-L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3220-L3221) · [Before (L3141-L3142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3141-L3142)

```diff
-         const am = null !== (Qm = cX[mm][xm]) && void 0 !== Qm ? Qm : vX[xm];
-         return "string" === typeof am ? am : (0, Xm.u)(gX.g.get().getCurrentLanguageCode(), am.translationKey)
+         const EU = null !== (aU = UX[UU][pU]) && void 0 !== aU ? aU : Oc[pU];
+         return "string" === typeof EU ? EU : (0, cU.G)(mc.f.get().getCurrentLanguageCode(), EU.translationKey)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3151-L3152` → after: `L3230-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3230-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3230-L3231) · [Before (L3151-L3152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3151-L3152)

```diff
-           Om = null !== Qm && void 0 !== Qm ? Qm : Xm,
-           nm = (0, Ca.f)(Om, xm);
+           XU = null !== aU && void 0 !== aU ? aU : cU,
+           dU = (0, Sc.g)(XU, pU);
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3158-L3159` → after: `L3237-L3238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3237-L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3237-L3238) · [Before (L3158-L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3158-L3159)

```diff
-             "--pad-glyph-mask": `url(${nm})`,
-             "--pad-glyph-aspect": (0, Ca.c)(Om, xm)
+             "--pad-glyph-mask": `url(${dU})`,
+             "--pad-glyph-aspect": (0, Sc.d)(XU, pU)
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3163` → after: `L3242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3242) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3163)

```diff
-     var eX = Qm(2653);
+     var EX = aU(2716);
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3170` → after: `L3249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3249) · [Before (L3170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3170)

```diff
-       } = (0, Xm.A)();
+       } = (0, cU.J)();
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3179` → after: `L3258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3258) · [Before (L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3179)

```diff
-           return (0, sm.jsx)(eX.b, {
+           return (0, YU.jsx)(EX.c, {
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3182` → after: `L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3261) · [Before (L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3182)

```diff
-             }, ` ${xm.description}`] : [{
+             }, ` ${pU.description}`] : [{
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3187` → after: `L3266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3266) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3187)

```diff
-           return (0, sm.jsx)(eX.b, {
+           return (0, YU.jsx)(EX.c, {
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3192` → after: `L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3271) · [Before (L3192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3192)

```diff
-     var bX = Qm(13507);
+     var XX = aU(13808);
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3200` → after: `L3279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3279) · [Before (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3200)

```diff
-           "--pad-drop-stack-hold": `${xm.holdMs}ms`
+           "--pad-drop-stack-hold": `${pU.holdMs}ms`
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3207-L3210` → after: `L3286-L3289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3286-L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3286-L3289) · [Before (L3207-L3210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3207-L3210)

```diff
-     var DX = Qm(13528),
-       uX = Qm(13531),
-       PX = Qm(13539),
-       tX = Qm(13523);
+     var HX = aU(13836),
+       sX = aU(13845),
+       hX = aU(13848),
+       DX = aU(13830);
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3214` → after: `L3293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3293) · [Before (L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3214)

```diff
-         } = (0, Ym.s)(["gameState"]), xm = (0, Fm.y)(), [am, Xm] = (0, Tm.useState)(!1), [Om, nm] = (0, Tm.useState)(!1);
+         } = (0, sU.o)(["gameState"]), pU = (0, nU.y)(), [EU, cU] = (0, zU.useState)(!1), [XU, dU] = (0, zU.useState)(!1);
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3221` → after: `L3300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3300) · [Before (L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3221)

```diff
-           return Promise.all([Qm.e(103), Qm.e(102), Qm.e(123), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(125), Qm.e(333)]).then((() => Qm(44373))).then((mm => mm.startWasmPadGameplay)).then((Qm => {
+           return Promise.all([aU.e(103), aU.e(102), aU.e(123), aU.e(351), aU.e(352), aU.e(113), aU.e(125), aU.e(335)]).then((() => aU(44912))).then((UU => UU.startWasmPadGameplay)).then((aU => {
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3247` → after: `L3326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3326) · [Before (L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3247)

```diff
-         } = (0, Xm.A)(), xm = (0, Fm.y)(), {
+         } = (0, cU.J)(), pU = (0, nU.y)(), {
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3250` → after: `L3329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3329) · [Before (L3250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3250)

```diff
-         } = (0, Ym.s)(["gameState", "isUiHidden"]), {
+         } = (0, sU.o)(["gameState", "isUiHidden"]), {
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3252-L3253` → after: `L3331-L3332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3331-L3332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3331-L3332) · [Before (L3252-L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3252-L3253)

```diff
-         } = (0, em.r)(), nm = (0, bX.h)(), gm = (0, bX.i)(), [cm, ym] = (0, Tm.useState)(PX.e);
-         return (0, nX.d)(tX.p, ym), !xm || Om || am || "inGame" !== Qm || !nm && !cm ? null : (0, sm.jsxs)("div", {
+         } = (0, AU.p)(), dU = (0, XX.g)(), HU = (0, XX.h)(), [hU, vU] = (0, zU.useState)(hX.e);
+         return (0, gc.c)(DX.l, vU), !pU || XU || EU || "inGame" !== aU || !dU && !hU ? null : (0, YU.jsxs)("div", {
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3258` → after: `L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3337) · [Before (L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3258)

```diff
-               glyph: (0, Km.k)("actionButton")
+               glyph: (0, DU.l)("actionButton")
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3268` → after: `L3347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3347) · [Before (L3268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3268)

```diff
-               glyph: (0, Km.k)("pickBlock")
+               glyph: (0, DU.l)("pickBlock")
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3278` → after: `L3357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3357) · [Before (L3278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3278)

```diff
-         } = (0, Xm.A)(), xm = (0, Fm.y)(), {
+         } = (0, cU.J)(), pU = (0, nU.y)(), {
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3281-L3282` → after: `L3360-L3361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3360-L3361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3360-L3361) · [Before (L3281-L3282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3281-L3282)

```diff
-         } = (0, Ym.s)(["gameState", "isUiHidden"]), [Om, nm] = (0, Tm.useState)(DX.d);
-         return (0, nX.d)(tX.m, nm), xm && !am && "inGame" === Qm && Om ? (0, sm.jsxs)("div", {
+         } = (0, sU.o)(["gameState", "isUiHidden"]), [XU, dU] = (0, zU.useState)(HX.e);
+         return (0, gc.c)(DX.k, dU), pU && !EU && "inGame" === aU && XU ? (0, YU.jsxs)("div", {
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3294` → after: `L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3373) · [Before (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3294)

```diff
-         } = (0, Xm.A)(), xm = (0, Fm.y)(), {
+         } = (0, cU.J)(), pU = (0, nU.y)(), {
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3297` → after: `L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3376) · [Before (L3297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3297)

```diff
-         } = (0, Ym.s)(["gameState", "isUiHidden"]), {
+         } = (0, sU.o)(["gameState", "isUiHidden"]), {
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3299-L3300` → after: `L3378-L3379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3378-L3379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3378-L3379) · [Before (L3299-L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3299-L3300)

```diff
-         } = (0, em.r)(), [nm, gm] = (0, Tm.useState)(uX.b);
-         return (0, nX.d)(tX.k, gm), xm && !am && "inGame" === Qm && nm ? (0, sm.jsxs)("div", {
+         } = (0, AU.p)(), [dU, HU] = (0, zU.useState)(sX.b);
+         return (0, gc.c)(DX.j, HU), pU && !EU && "inGame" === aU && dU ? (0, YU.jsxs)("div", {
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3303` → after: `L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3382) · [Before (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3303)

```diff
-             glyph: (0, Km.k)("attack")
+             glyph: (0, DU.l)("attack")
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3309-L3312` → after: `L3388-L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3388-L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3388-L3391) · [Before (L3309-L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3309-L3312)

```diff
-     var oX = Qm(13546),
-       SX = Qm(5067),
-       TX = Qm(12956);
-     const rX = mm => mm && !(0, oX.c)(XQ.d.get("shopInfo")),
+     var KX = aU(13855),
+       VX = aU(5093),
+       bX = aU(13264);
+     const CX = UU => UU && !(0, KX.b)(Pa.e.get("shopInfo")),
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3314-L3316` → after: `L3393-L3395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3393-L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3393-L3395) · [Before (L3314-L3316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3314-L3316)

```diff
-         const mm = "inGame" === (0, Ym.s)(["gameState"]).gameState;
-         return (0, SX.h)("shopInfo", (() => {
-           (0, TX.j)(rX(mm))
+         const UU = "inGame" === (0, sU.o)(["gameState"]).gameState;
+         return (0, VX.g)("shopInfo", (() => {
+           (0, bX.i)(CX(UU))
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3318` → after: `L3397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3397) · [Before (L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3318)

```diff
-           (0, TX.j)(rX(mm))
+           (0, bX.i)(CX(UU))
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3324` → after: `L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3403) · [Before (L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3324)

```diff
-         } = (0, Xm.A)(), {
+         } = (0, cU.J)(), {
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3326` → after: `L3405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3405) · [Before (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3326)

```diff
-         } = (0, em.r)();
+         } = (0, AU.p)();
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3328-L3358` → after: `L3407-L3408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3407-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3407-L3408) · [Before (L3328-L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3328-L3358)

```diff
-         const Qm = (0, dx.o)();
-         return (0, Tm.useEffect)((() => (() => {
-           const mm = ym.e.register({
-               name: "inventory",
-               isActive: Lx.isActive,
-               onFrame: Lx.onFrame,
-               onDeactivate: Lx.onDeactivate,
-               wakePressActs: Lx.wakePressActs
-             }),
-             xm = mm => {
-               Lx.noteRealPointer(mm), Lx.shouldBlockRealPointer(mm) && mm.stopPropagation()
-             };
-           for (const nm of Cx) window.addEventListener(nm, xm, !0);
-           const Qm = (0, lm.g)((() => {
-               "inventory" !== ym.e.getActiveConsumerName() && Lx.forgetSurface()
-             })),
- ... (15 more removed lines; see GitHub link above)
+         const aU = (0, yp.k)();
+         return (0, zU.useEffect)((() => Ta()), []), (0, YU.jsxs)(YU.Fragment, {
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3372` → after: `L3422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3422) · [Before (L3372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3372)

```diff
-                   glyph: (0, Km.k)(mm)
+                   glyph: (0, DU.l)(UU)
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3374` → after: `L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3424) · [Before (L3374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3374)

```diff
-                   children: mm(`controller:${Xm}`)
+                   children: UU(`controller:${cU}`)
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3459` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3510) · [Before (L3459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3459)

```diff
-         const Qm = ((mm, xm) => [...EX[mm], xm ? NX : UX])(mm, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
+         const aU = ZX(UU, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3498` → after: `L3581-L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3581-L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3581-L3582) · [Before (L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3498)

```diff
-       LX = (mm, xm) => "once" === mm && (mm => mm.toLowerCase() !== mm.toUpperCase())(xm) ? "off" : mm,
+       eX = UU => UU.toLowerCase() !== UU.toUpperCase(),
+       QX = (UU, pU) => "once" === UU && eX(pU) ? "off" : UU,
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3502` → after: `L3586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3586) · [Before (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3502)

```diff
-         return 1 === am.length ? am : mm
+         return 1 === EU.length ? EU : UU
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3504-L3505` → after: `L3588-L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3588-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3588-L3589) · [Before (L3504-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3504-L3505)

```diff
-     var RX = Qm(13400),
-       HX = Qm(13558);
+     var JX = aU(13726),
+       yX = aU(13872);
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3521` → after: `L3605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3605) · [Before (L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3521)

```diff
-       xO = ["BK", "nameTag"],
+       oX = ["DH", "nameTag"],
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3524` → after: `L3608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3608) · [Before (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3524)

```diff
-         return lX(mm.page, "chat" === mm.kind ? HX.g.length : 0, xm)
+         return BX(UU.page, "chat" === UU.kind ? yX.f.length : 0, pU)
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3537` → after: `L3621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3621) · [Before (L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3537)

```diff
-         (0, oQ.h)(mm) ? (0, oQ.b)().close(): (la.noteChosenStop(mm), mm.blur())
+         (0, wa.g)(UU) ? (0, wa.c)().close(): (Ic.noteChosenStop(UU), UU.blur())
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3560` → after: `L3644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3644) · [Before (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3560)

```diff
-             (0, Em.c)(xm.target);
+             (0, tU.e)(pU.target);
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3563` → after: `L3647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3647) · [Before (L3563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3563)

```diff
-             (0, Em.e)(xm.target, " ");
+             (0, tU.g)(pU.target, " ");
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3566` → after: `L3650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3650) · [Before (L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3566)

```diff
-             (0, Em.e)(xm.target, "\n");
+             (0, tU.g)(pU.target, "\n");
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3569` → after: `L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3653) · [Before (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3569)

```diff
-             (0, Em.j)(xm.target, -1);
+             (0, tU.k)(pU.target, -1);
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3572` → after: `L3656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3656) · [Before (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3572)

```diff
-             (0, Em.j)(xm.target, 1);
+             (0, tU.k)(pU.target, 1);
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3602` → after: `L3686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3686) · [Before (L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3602)

```diff
-             (0, oQ.h)(xm.target) && (0, oQ.b)().selectNextChannel()
+             (0, wa.g)(pU.target) && (0, wa.c)().selectNextChannel()
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3610` → after: `L3694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3694) · [Before (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3610)

```diff
-         this.host.hide(), (0, oQ.h)(Qm) ? (0, oQ.b)().submit() : (la.noteChosenStop(Qm), null === (mm = (xm = (0, oQ.e)(Qm)).submit) || void 0 === mm || mm.call(xm), document.activeElement === Qm && Qm.blur())
+         this.host.hide(), (0, wa.g)(aU) ? (0, wa.c)().submit() : (Ic.noteChosenStop(aU), null === (UU = (pU = (0, wa.e)(aU)).submit) || void 0 === UU || UU.call(pU), document.activeElement === aU && aU.blur())
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3624` → after: `L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3708) · [Before (L3624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3624)

```diff
-         (0, Em.e)(xm, CX(mm, Qm, am)), this.host.setState({
+         (0, tU.g)(pU, tX(UU, aU, EU)), this.host.setState({
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3634-L3635` → after: `L3718-L3719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3718-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3718-L3719) · [Before (L3634-L3635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3634-L3635)

```diff
-           Qm && (xm.setSelectionRange(0, xm.value.length), (0, Em.e)(xm, Qm))
-         } else HX.h.claim(performance.now()) && (this.host.hide(), (0, oQ.b)().sendLine(this.phraseTexts[mm]))
+           aU && (pU.setSelectionRange(0, pU.value.length), (0, tU.g)(pU, aU))
+         } else yX.i.claim(performance.now()) && (this.host.hide(), (0, wa.c)().sendLine(this.phraseTexts[UU]))
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3638` → after: `L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3722) · [Before (L3638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3638)

```diff
-     var nO = Qm(13427);
+     var Ud = aU(13744);
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3649` → after: `L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3733) · [Before (L3649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3649)

```diff
-         this.host = mm, this.editor = xm, this.lastDirection = null, this.navRepeat = new bm.e((0, Vm.d)(gO)), this.commandRepeats = new Map(GX.filter((mm => {
+         this.host = UU, this.editor = pU, this.lastDirection = null, this.navRepeat = new MU.b((0, KU.b)(pd)), this.commandRepeats = new Map(fX.filter((UU => {
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3658` → after: `L3742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3742) · [Before (L3658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3658)

```diff
-           return [xm, (0, Vm.d)(YO)]
+           return [pU, (0, KU.b)(Ed)]
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3672` → after: `L3756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3756) · [Before (L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3672)

```diff
-           const Qm = (0, Km.k)(Om),
+           const aU = (0, DU.l)(XU),
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3676` → after: `L3760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3760) · [Before (L3676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3676)

```diff
-         if (mm.wasPressed((0, Km.k)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
+         if (UU.wasPressed((0, DU.l)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3684-L3686` → after: `L3768-L3770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3768-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3768-L3770) · [Before (L3684-L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3684-L3686)

```diff
-         if (mm.wasPressed((0, Km.k)("keyboardClose"))) return void XO(xm);
-         const am = (0, Km.k)("keyboardType");
-         if (mm.wasPressed(am)) return ym.e.consumeButton(am), void this.host.open(xm);
+         if (UU.wasPressed((0, DU.l)("keyboardClose"))) return void wX(pU);
+         const EU = (0, DU.l)("keyboardType");
+         if (UU.wasPressed(EU)) return vU.d.consumeButton(EU), void this.host.open(pU);
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3689` → after: `L3773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3773) · [Before (L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3689)

```diff
-         if (this.lastDirection = Xm, !Om || (0, oQ.h)(xm)) return;
+         if (this.lastDirection = cU, !XU || (0, wa.g)(pU)) return;
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3691` → after: `L3775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3775) · [Before (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3691)

```diff
-         XO(xm), nm && ym.e.handOffHeldInput()
+         wX(pU), dU && vU.d.handOffHeldInput()
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3695` → after: `L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3779) · [Before (L3695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3695)

```diff
-         if ("Up" === mm && 0 === xm.focus.row && "chat" === xm.kind) return (0, oQ.b)().stepHistory(), void this.host.setState({
+         if ("Up" === UU && 0 === pU.focus.row && "chat" === pU.kind) return (0, wa.c)().stepHistory(), void this.host.setState({
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3698-L3719` → after: `L3782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3782) · [Before (L3698-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3698-L3719)

```diff
-         const Qm = ((mm, xm, Qm, am) => {
-           if ("Left" === Qm || "Right" === Qm) {
-             const am = mm[xm.row].length,
-               Xm = (xm.col + ("Right" === Qm ? 1 : -1) + am) % am,
-               Om = {
-                 row: xm.row,
-                 col: Xm
-               };
-             return {
-               pos: Om,
-               preferredX: WX(mm, Om)
-             }
-           }
-           const Xm = (xm.row + ("Down" === Qm ? 1 : -1) + mm.length) % mm.length;
-           return {
-             pos: {
- ... (6 more removed lines; see GitHub link above)
+         const aU = SX(gX(pU), pU.focus, UU, pU.preferredX);
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3727` → after: `L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3790) · [Before (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3727)

```diff
-         for (const xm of bm.C)
+         for (const pU of MU.B)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3729` → after: `L3792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3792) · [Before (L3729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3729)

```diff
-         return (0, bm.kb)((0, bm.l)(mm.leftStick, (0, em.g)().moveDeadzone))
+         return (0, MU.cb)((0, MU.l)(UU.leftStick, (0, AU.i)().moveDeadzone))
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3733` → after: `L3796-L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3796-L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3796-L3797) · [Before (L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3733)

```diff
-       KO = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
+       dd = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]),
+       Hd = UU => !UU.repeat && !dd.has(UU.key) && !(0, JX.b)(UU.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(UU.key);
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3745` → after: `L3809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3809) · [Before (L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3745)

```diff
-         xm && cm.k.LK(nO.b, mm.visible)
+         pU && hU.n.Ov(Ud.e, UU.visible)
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3753` → after: `L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3817) · [Before (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3753)

```diff
-         const mm = ym.e.register({
+         const UU = vU.d.register({
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3755` → after: `L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3819) · [Before (L3755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3755)

```diff
-             isActive: () => this.state.visible || (0, Em.i)(document.activeElement),
+             isActive: () => this.state.visible || (0, tU.h)(document.activeElement),
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3762` → after: `L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3826) · [Before (L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3762)

```diff
-             wakePressActs: mm => cO.includes(mm) || !this.state.visible && mm === (0, Km.k)("keyboardType")
+             wakePressActs: UU => Xd.includes(UU) || !this.state.visible && UU === (0, DU.l)("keyboardType")
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3766` → after: `L3830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3830) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3766)

```diff
-             (0, Em.i)(xm) && (xm === this.pendingChatInput || (0, Fm.h)() ? this.open(xm) : this.state.visible && xm !== this.state.target && (this.ownedField = null, this.hide()))
+             (0, tU.h)(pU) && (pU === this.pendingChatInput || (0, nU.k)() ? this.open(pU) : this.state.visible && pU !== this.state.target && (this.ownedField = null, this.hide()))
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3774` → after: `L3838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3838) · [Before (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3774)

```diff
-             mm.isTrusted && this.state.visible && (mm => !mm.repeat && !KO.has(mm.key) && !(0, RX.c)(mm.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(mm.key))(mm) && this.hide()
+             UU.isTrusted && this.state.visible && Hd(UU) && this.hide()
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3783` → after: `L3847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3847) · [Before (L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3783)

```diff
-         const Om = cm.k.subscribe(tX.d, (() => {
+         const XU = hU.n.subscribe(DX.c, (() => {
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3786` → after: `L3850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3850) · [Before (L3786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3786)

```diff
-           nm = cm.k.subscribe(nO.c, (mm => {
+           dU = hU.n.subscribe(Ud.f, (UU => {
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3790` → after: `L3854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3854) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3790)

```diff
-           mm(), document.removeEventListener("focusin", xm, !0), document.removeEventListener("focusout", Qm, !0), window.removeEventListener("keydown", am, !0), window.removeEventListener("resize", Xm), cm.k.unsubscribe(Om), cm.k.unsubscribe(nm), this.clearPendingChat(), this.hi … [truncated]
+           UU(), document.removeEventListener("focusin", pU, !0), document.removeEventListener("focusout", aU, !0), window.removeEventListener("keydown", EU, !0), window.removeEventListener("resize", cU), hU.n.unsubscribe(XU), hU.n.unsubscribe(dU), this.clearPendingChat(), this.hi … [truncated]
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3794` → after: `L3858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3858) · [Before (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3794)

```diff
-         const mm = (0, oQ.b)();
+         const UU = (0, wa.c)();
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3800` → after: `L3864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3864) · [Before (L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3800)

```diff
-         (0, Em.i)(mm) ? (document.activeElement !== mm && mm.focus(), document.activeElement === mm && this.open(mm)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", mm)
+         (0, tU.h)(UU) ? (document.activeElement !== UU && UU.focus(), document.activeElement === UU && this.open(UU)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", UU)
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3805` → after: `L3869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3869) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3805)

```diff
-         this.restoreInputMode(), (0, Em.m)(mm), this.savedInputMode = mm.getAttribute("inputmode"), mm.setAttribute("inputmode", "none");
+         this.restoreInputMode(), (0, tU.o)(UU), this.savedInputMode = UU.getAttribute("inputmode"), UU.setAttribute("inputmode", "none");
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3810-L3811` → after: `L3874-L3875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3874-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3874-L3875) · [Before (L3810-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3810-L3811)

```diff
-           kind: (0, oQ.h)(mm) ? "chat" : null !== (xm = (0, oQ.e)(mm).kind) && void 0 !== xm ? xm : null,
-           accentsFirst: (am = gX.g.get().getCurrentLanguageCode(), BX.has(am)),
+           kind: (0, wa.g)(UU) ? "chat" : null !== (pU = (0, wa.e)(UU).kind) && void 0 !== pU ? pU : null,
+           accentsFirst: (EU = mc.f.get().getCurrentLanguageCode(), xX.has(EU)),
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3816-L3825` → after: `L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3880) · [Before (L3816-L3825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3816-L3825)

```diff
-           Om = ((mm, xm) => {
-             for (let Qm = 0; Qm < mm.length; Qm++) {
-               const am = mm[Qm].findIndex((mm => "char" === mm.type && mm.char === xm));
-               if (-1 !== am) return {
-                 row: Qm,
-                 col: am
-               }
-             }
-             return null
-           })(Xm, "q");
+           XU = iX(cU, "q");
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3838` → after: `L3893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3893) · [Before (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3838)

```diff
-         this.state.visible ? this.padInput.onVisibleFrame(mm) : (0, Em.i)(xm) && this.padInput.onHiddenFrame(mm, xm)
+         this.state.visible ? this.padInput.onVisibleFrame(UU) : (0, tU.h)(pU) && this.padInput.onHiddenFrame(UU, pU)
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3854-L3856` → after: `L3909-L3911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3909-L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3909-L3911) · [Before (L3854-L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3854-L3856)

```diff
-     var eO = Qm(13565),
-       FO = Qm(3898),
-       bO = Qm(1523);
+     var hd = aU(13875),
+       Dd = aU(3921),
+       vd = aU(1651);
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3874` → after: `L3929-L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3929-L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3929-L3939) · [Before (L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3874)

```diff
-         BK: "controller:keyboardTargetBookTitle"
+         DH: "controller:keyboardTargetBookTitle"
+       },
+       Kd = () => {
+         const [UU, pU] = (0, zU.useState)(sd.getState());
+         return (0, zU.useEffect)((() => sd.subscribe((() => {
+           pU(sd.getState())
+         }))), []), UU
+       },
+       Vd = () => {
+         const [, UU] = (0, zU.useReducer)((UU => UU + 1), 0);
+         return UU
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3877-L3880` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3942) · [Before (L3877-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3877-L3880)

```diff
-         const xm = (() => {
-           const [, mm] = (0, Tm.useReducer)((mm => mm + 1), 0);
-           return mm
-         })();
+         const pU = Vd();
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3906-L3912` → after: `L3968-L3969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3968-L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3968-L3969) · [Before (L3906-L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3906-L3912)

```diff
-         } = (0, Xm.A)(), Qm = (() => {
-           const [mm, xm] = (0, Tm.useState)(yO.getState());
-           return (0, Tm.useEffect)((() => yO.subscribe((() => {
-             xm(yO.getState())
-           }))), []), mm
-         })(), am = (0, Fm.y)(), Om = (0, Tm.useRef)(null);
-         (0, em.r)(), (0, Fm.C)(), (0, Tm.useEffect)((() => {
+         } = (0, cU.J)(), aU = Kd(), EU = (0, nU.y)(), XU = (0, zU.useRef)(null);
+         (0, AU.p)(), (0, nU.C)(), (0, zU.useEffect)((() => {
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3919` → after: `L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3976) · [Before (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3919)

```diff
-         const nm = (0, eO.p)(),
+         const dU = (0, hd.r)(),
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3922-L3923` → after: `L3979-L3980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3979-L3980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3979-L3980) · [Before (L3922-L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3922-L3923)

```diff
-         const Ym = null !== (mm = null === gm || void 0 === gm ? void 0 : gm.value) && void 0 !== mm ? mm : "",
-           cm = (0, HX.d)(Ym, Ym.startsWith("/") ? (0, FO.e)() : [], HX.g.length),
+         const sU = null !== (UU = null === HU || void 0 === HU ? void 0 : HU.value) && void 0 !== UU ? UU : "",
+           hU = (0, yX.c)(sU, sU.startsWith("/") ? (0, Dd.d)() : [], yX.f.length),
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3925` → after: `L3982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3982) · [Before (L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3925)

```diff
-           bm = ym ? HX.g.map(((mm, xm) => {
+           MU = vU ? yX.f.map(((UU, pU) => {
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3927` → after: `L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3984) · [Before (L3927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3927)

```diff
-             return null !== (Qm = cm[xm]) && void 0 !== Qm ? Qm : ""
+             return null !== (aU = hU[pU]) && void 0 !== aU ? aU : ""
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3941` → after: `L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L3998) · [Before (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3941)

```diff
-           um = mm => "char" === mm.type ? CX(mm.char, Qm.page, Qm.shift) : "phrase" === mm.type ? bm[mm.phraseIndex] : (mm => {
+           bU = UU => {
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3965` → after: `L4022-L4023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4022-L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4022-L4023) · [Before (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3965)

```diff
-           })(mm.command),
+           },
+           CU = UU => "char" === UU.type ? tX(UU.char, aU.page, aU.shift) : "phrase" === UU.type ? MU[UU.phraseIndex] : bU(UU.command),
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3972` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4030) · [Before (L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3972)

```diff
-           className: dm()(oQ.n, "top" === Qm.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
+           className: uU()(wa.k, "top" === aU.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L3977` → after: `L4035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4035) · [Before (L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L3977)

```diff
-             "--pad-keyboard-height": `${Qm.maxHeightPx}px`
+             "--pad-keyboard-height": `${aU.maxHeightPx}px`
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4027` → after: `L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4085) · [Before (L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4027)

```diff
-                       glyph: (0, Km.k)(nm)
+                       glyph: (0, DU.l)(dU)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4054` → after: `L4112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4112) · [Before (L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4054)

```diff
-         } = (0, Em.o)(xm), cm = "password" === xm.type ? "\u2022".repeat(nm.length) : nm;
+         } = (0, tU.q)(pU), hU = "password" === pU.type ? "\u2022".repeat(dU.length) : dU;
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4083-L4084` → after: `L4141-L4142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4141-L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4141-L4142) · [Before (L4083-L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4083-L4084)

```diff
-     var kO = Qm(1851),
-       oO = Qm(7078);
+     var Wd = aU(1944),
+       qd = aU(7222);
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4087` → after: `L4145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4145) · [Before (L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4087)

```diff
-         return xm.map(Km.k)
+         return pU.map(DU.l)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4101` → after: `L4251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4251) · [Before (L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4101)

```diff
-         for (const Qm of mm)(0, Mm.q)(Qm) && xm.push(Qm.getBoundingClientRect());
+         for (const aU of UU)(0, oU.p)(aU) && pU.push(aU.getBoundingClientRect());
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4107-L4110` → after: `L4257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4257) · [Before (L4107-L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4107-L4110)

```diff
-           Qm = xm ? GO(((mm, xm) => {
-             const Qm = mm.closest(sO);
-             return Qm ? [Qm] : ("popup" === xm ? document : mm).querySelectorAll(sO)
-           })(xm.root, xm.layer.kind)) : [],
+           aU = pU ? Bd(zd(pU.root, pU.layer.kind)) : [],
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4112` → after: `L4259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4259) · [Before (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4112)

```diff
-         if (((0, oO.h)(null === xm || void 0 === xm ? void 0 : xm.layer.kind, (0, oO.k)()) || am) && Qm.push(...GO(document.querySelectorAll(rO.join(",")))), 0 === Qm.length) return null;
+         if (((0, qd.j)(null === pU || void 0 === pU ? void 0 : pU.layer.kind, (0, qd.k)()) || EU) && aU.push(...Bd(document.querySelectorAll(Id.join(",")))), 0 === aU.length) return null;
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4116` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4263) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4116)

```diff
-         } = mm.getBoundingClientRect(), nm = window.innerHeight - 8, gm = (0, oO.p)(nm, {
+         } = UU.getBoundingClientRect(), dU = window.innerHeight - 8, HU = (0, qd.n)(dU, {
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4124` → after: `L4271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4271) · [Before (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4124)

```diff
-           Qm = mm ? `${Math.round(window.innerHeight-mm.getBoundingClientRect().top)}px` : "";
+           aU = UU ? `${Math.round(window.innerHeight-UU.getBoundingClientRect().top)}px` : "";
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4130` → after: `L4277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4277) · [Before (L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4130)

```diff
-         } = (0, Xm.A)(), {
+         } = (0, cU.J)(), {
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4132-L4133` → after: `L4279-L4280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4279-L4280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4279-L4280) · [Before (L4132-L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4132-L4133)

```diff
-         } = (0, em.r)(), Qm = (0, Fm.y)(), [am, Om] = (0, Tm.useState)(!1), [nm, cm] = (0, Tm.useState)([]), [Vm, Dm] = (0, Tm.useState)(null), um = (0, Tm.useRef)(null), Pm = (0, Tm.useRef)(null);
-         (0, nX.d)(nO.b, (mm => {
+         } = (0, AU.p)(), aU = (0, nU.y)(), [EU, XU] = (0, zU.useState)(!1), [dU, sU] = (0, zU.useState)([]), [hU, DU] = (0, zU.useState)(null), vU = (0, zU.useRef)(null), MU = (0, zU.useRef)(null);
+         (0, gc.c)(Ud.e, (UU => {
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4135` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4282) · [Before (L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4135)

```diff
-         })), (0, nX.d)(oO.m, (() => {
+         })), (0, gc.c)(qd.l, (() => {
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4144-L4230` → after: `L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4291) · [Before (L4144-L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4144-L4230)

```diff
-             const xm = (() => {
-                 var mm;
-                 const xm = ym.e.getActiveConsumerName(),
-                   Qm = (0, oO.e)();
-                 if (Qm) {
-                   const mm = (0, Km.k)(Qm),
-                     xm = "emoteWheel" === Qm && "wheel" === (0, em.g)().emoteButton || !(0, bm.N)(ym.e.getLastFrame().values, mm) ? {
-                       glyphs: SO("menuConfirm"),
-                       labelKey: "controller:menusSelect"
-                     } : {
-                       glyphs: [mm],
-                       labelKey: "controller:wheelReleaseToPick"
-                     };
-                   return [{
-                     glyphs: [(0, Km.z)(mm)],
-                     labelKey: "controller:wheelChoose"
- ... (71 more removed lines; see GitHub link above)
+             const pU = Fd(),
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4232` → after: `L4293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4293) · [Before (L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4232)

```diff
-               am = ((mm, xm) => `${mm.map((mm=>`${mm.glyphs.join("+")}:${mm.labelKey}`)).join("|")}@${xm}`)(xm, Qm);
+               EU = Pd(pU, aU);
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4266-L4267` → after: `L4327-L4333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4327-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4327-L4333) · [Before (L4266-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4266-L4267)

```diff
-     var NO = Qm(1557);
-     const wO = [Mm.c, "label", "[data-pad-slider]"].join(","),
+     var Ld = aU(1685);
+     const Gd = [oU.d, "label", "[data-pad-slider]"].join(","),
+       Sd = (UU, pU) => {
+         for (let aU = UU; aU; aU = aU.parentElement)
+           if (aU.contains(pU)) return aU;
+         return null
+       },
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4271-L4284` → after: `L4351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4351) · [Before (L4271-L4284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4271-L4284)

```diff
-         const Qm = (mm => {
-           const xm = [];
-           for (let am = mm; am && am !== document.body && am !== document.documentElement && (xm.push(am), !(xm.length > 8)); am = am.parentElement);
-           const Qm = document.documentElement.classList.contains(Fm.t) ? xm[xm.length - 1] : void 0;
-           null === Qm || void 0 === Qm || Qm.setAttribute(IO, "");
-           try {
-             return xm.map((mm => ({
-               element: mm,
-               cursor: getComputedStyle(mm).cursor
-             })))
-           } finally {
-             null === Qm || void 0 === Qm || Qm.removeAttribute(IO)
-           }
-         })(mm);
+         const aU = ed(UU);
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4293` → after: `L4388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4388) · [Before (L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4293)

```diff
-           if (Om instanceof HTMLElement && (0, Sm.m)(Om, xm) && (0, Sm.e)(Om, xm, Qm)) return Om;
+           if (XU instanceof HTMLElement && (0, xU.p)(XU, pU) && (0, xU.e)(XU, pU, aU)) return XU;
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4296-L4303` → after: `L4391-L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4391-L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4391-L4403) · [Before (L4296-L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4296-L4303)

```diff
-         return "home" === am.layer.kind || "gamePage" === am.layer.kind ? ((mm, xm) => {
-           const Qm = document.scrollingElement;
-           return Qm instanceof HTMLElement && ![document.documentElement, document.body].some((xm => {
-             const Qm = getComputedStyle(xm),
-               am = "y" === mm ? Qm.overflowY : Qm.overflowX;
-             return "hidden" === am || "clip" === am
-           })) && (0, Sm.e)(Qm, mm, xm) ? Qm : null
-         })(xm, Qm) : null
+         return "home" === EU.layer.kind || "gamePage" === EU.layer.kind ? Jd(pU, aU) : null
+       },
+       kd = UU => {
+         var pU;
+         const aU = (0, uE.f)();
+         return !(aU && !aU.root.contains(UU) && !UU.closest(".tooltip-container")) || !(null !== (pU = document.getElementById("root")) && void 0 !== pU && pU.contains(UU))
+       },
+       od = UU => {
+         const pU = (UU, pU) => (UU ? 1 : 0) - (pU ? 1 : 0);
+         return {
+           x: pU(UU.isHeld("Right"), UU.isHeld("Left")),
+           y: pU(UU.isHeld("Down"), UU.isHeld("Up"))
+         }
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4311` → after: `L4411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4411) · [Before (L4311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4311)

```diff
-           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
+           }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this … [truncated]
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4317` → after: `L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4417) · [Before (L4317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4317)

```diff
-           const mm = ym.e.register({
+           const UU = vU.d.register({
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4326` → after: `L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4426) · [Before (L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4326)

```diff
-               wakePressActs: mm => (0, ym.i)(mm) || mm === (0, Km.k)("menuConfirm") && (0, Nm.H)((0, Fm.c)())
+               wakePressActs: UU => (0, vU.f)(UU) || UU === (0, DU.l)("menuConfirm") && (0, jU.D)((0, nU.d)())
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4332` → after: `L4432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4432) · [Before (L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4332)

```diff
-             Qm = cm.k.subscribe("appManagerUpdated|activeInputDevice", (mm => {
+             aU = hU.n.subscribe("appManagerUpdated|activeInputDevice", (UU => {
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4336` → after: `L4436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4436) · [Before (L4336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4336)

```diff
-             mm(), xm(), cm.k.unsubscribe(Qm), this.deactivate()
+             UU(), pU(), hU.n.unsubscribe(aU), this.deactivate()
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4343` → after: `L4443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4443) · [Before (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4343)

```diff
-           return this.active && !this.hidden && (0, Fm.h)()
+           return this.active && !this.hidden && (0, nU.k)()
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4352` → after: `L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4452) · [Before (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4352)

```diff
-           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.LK()
+           this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.Ov()
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4373` → after: `L4473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4473) · [Before (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4373)

```diff
-           }, this.LK())
+           }, this.Ov())
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4380-L4383` → after: `L4480-L4483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4480-L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4480-L4483) · [Before (L4380-L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4380-L4383)

```diff
-           const Qm = mm.wokeDevice ? (0, Fm.c)() : null;
-           if (Qm && this.jumpTo(Qm), !(0, Fm.h)()) return void this.hide();
-           const am = (0, Km.k)("menuToggleCursor");
-           if (mm.wasPressed(am)) return ym.e.consumeButton(am), void Ka(this.getHandoff(null));
+           const aU = UU.wokeDevice ? (0, nU.d)() : null;
+           if (aU && this.jumpTo(aU), !(0, nU.k)()) return void this.hide();
+           const EU = (0, DU.l)("menuToggleCursor");
+           if (UU.wasPressed(EU)) return vU.d.consumeButton(EU), void tE(this.getHandoff(null));
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4385-L4388` → after: `L4485-L4488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4485-L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4485-L4488) · [Before (L4385-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4385-L4388)

```diff
-           const Xm = (0, Km.k)("menuConfirm"),
-             Om = (0, Km.k)("menuSecondary");
-           if (mm.wasPressed((0, Km.k)("menuBack"))) return (0, Nm.k)(xm.root) || (0, Nm.f)(xm.root) || (0, xa.b)(), void this.LK();
-           if (CQ(null, mm, xm)) return mm.wasReleased(Xm) && this.press && (this.updateHit(!1), this.updateConfirm(mm, Xm)), void this.LK();
+           const cU = (0, DU.l)("menuConfirm"),
+             XU = (0, DU.l)("menuSecondary");
+           if (UU.wasPressed((0, DU.l)("menuBack"))) return (0, jU.j)(pU.root) || (0, jU.h)(pU.root) || (0, uE.d)(), void this.Ov();
+           if (IE(null, UU, pU)) return UU.wasReleased(cU) && this.press && (this.updateHit(!1), this.updateConfirm(UU, cU)), void this.Ov();
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4393-L4404` → after: `L4493-L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4493-L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4493-L4495) · [Before (L4393-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4393-L4404)

```diff
-             } : (mm => {
-               const xm = (mm, xm) => (mm ? 1 : 0) - (xm ? 1 : 0);
-               return {
-                 x: xm(mm.isHeld("Right"), mm.isHeld("Left")),
-                 y: xm(mm.isHeld("Down"), mm.isHeld("Up"))
-               }
-             })(mm),
-             gm = (0, em.g)().moveDeadzone,
-             Ym = ((mm, xm) => {
-               const Qm = (0, bm.l)(mm, Jm(xm));
-               return Math.hypot(Qm.x, Qm.y)
-             })(mm.leftStick, gm) > 0 || 0 !== nm.x || 0 !== nm.y;
+             } : od(UU),
+             HU = (0, AU.i)().moveDeadzone,
+             sU = WU(UU.leftStick, HU) > 0 || 0 !== dU.x || 0 !== dU.y;
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4408` → after: `L4499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4499) · [Before (L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4408)

```diff
-             if (!Ym && !km(mm.rightStick) && !xm && !Qm && !mm.wokeDevice) return void this.LK();
+             if (!sU && !IU(UU.rightStick) && !pU && !aU && !UU.wokeDevice) return void this.Ov();
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4411` → after: `L4502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4502) · [Before (L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4411)

```diff
-             }, mm.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.LK()
+             }, UU.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.Ov()
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4420` → after: `L4511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4511) · [Before (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4420)

```diff
-             cursorSpeedPercent: (0, em.g)().cursorSpeed,
+             cursorSpeedPercent: (0, AU.i)().cursorSpeed,
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4429` → after: `L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4520) · [Before (L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4429)

```diff
-           (Vm || Dm || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Vm), this.updateConfirm(mm, Xm), this.updateSecondary(mm, Om), this.updateScroll(mm, xm), this.LK()
+           (MU || KU || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(MU), this.updateConfirm(UU, cU), this.updateSecondary(UU, XU), this.updateScroll(UU, pU), this.Ov()
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4455` → after: `L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4546) · [Before (L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4455)

```diff
-           const am = null !== Qm && void 0 !== Qm ? Qm : la.pickInitial(xm.root, {
+           const EU = null !== aU && void 0 !== aU ? aU : Ic.pickInitial(pU.root, {
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4460` → after: `L4551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4551) · [Before (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4460)

```diff
-           am && (this.pendingPageStart = null, this.jumpTo((0, Nm.z)(am)))
+           EU && (this.pendingPageStart = null, this.jumpTo((0, jU.v)(EU)))
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4470` → after: `L4561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4561) · [Before (L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4470)

```diff
-             am = Qm && mm.order <= this.layerOrder ? Qm : la.getLayerStartPoint(mm.root);
+             EU = aU && UU.order <= this.layerOrder ? aU : Ic.getLayerStartPoint(UU.root);
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4477` → after: `L4568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4568) · [Before (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4477)

```diff
-             element: null !== (xm = this.interactive) && void 0 !== xm ? xm : this.findDraggedSliderNearby(),
+             element: null !== (pU = this.interactive) && void 0 !== pU ? pU : this.findDraggedSliderNearby(),
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4488` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4579) · [Before (L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4488)

```diff
-           return Qm >= xm.top - 40 && Qm <= xm.bottom + 40 ? mm : null
+           return aU >= pU.top - 40 && aU <= pU.bottom + 40 ? UU : null
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4492-L4493` → after: `L4583-L4584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4583-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4583-L4584) · [Before (L4492-L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4492-L4493)

```diff
-           const xm = bm.C.find((xm => mm.wasPressed(xm)));
-           return !!xm && (Qm = this.getHandoff(xm), ga = aa(Qm), Oa = null, Ya.lock(), ym.e.handOffHeldInput(), !0);
+           const pU = MU.B.find((pU => UU.wasPressed(pU)));
+           return !!pU && (aU = this.getHandoff(pU), iE = NE(aU), GE = null, jE.lock(), vU.d.handOffHeldInput(), !0);
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4507` → after: `L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4598) · [Before (L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4507)

```diff
-           const Qm = (0, em.g)().cursorMagnetism && !(0, NO.f)(mm) && !mm.closest("[data-pad-slider]"),
+           const aU = (0, AU.i)().cursorMagnetism && !(0, Ld.h)(UU) && !UU.closest("[data-pad-slider]"),
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4521-L4544` → after: `L4612-L4613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4612-L4613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4612-L4613) · [Before (L4521-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4521-L4544)

```diff
-             am = Qm && !(0, um.q)(Qm) && (mm => {
-               var xm;
-               const Qm = (0, xa.f)();
-               return !(Qm && !Qm.root.contains(mm) && !mm.closest(".tooltip-container")) || !(null !== (xm = document.getElementById("root")) && void 0 !== xm && xm.contains(mm))
-             })(Qm) ? Qm : null;
-           if (am !== this.hit) return (0, Nm.o)(this.hit, am, xm), this.hit = am, void this.setInteractive(am ? (mm => {
-             const xm = mm.closest(wO);
-             if (xm) {
-               var Qm, am;
-               const mm = null !== (Qm = null === (am = xm.parentElement) || void 0 === am ? void 0 : am.closest("[data-pad-focusable]")) && void 0 !== Qm ? Qm : xm;
-               return (0, Mm.x)(mm) ? {
-                 element: null,
-                 magnet: null
-               } : {
-                 element: mm,
-                 magnet: xm
- ... (8 more removed lines; see GitHub link above)
+             EU = aU && !(0, bU.q)(aU) && kd(aU) ? aU : null;
+           if (EU !== this.hit) return (0, jU.l)(this.hit, EU, pU), this.hit = EU, void this.setInteractive(EU ? td(EU) : {
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4548` → after: `L4617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4617) · [Before (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4548)

```diff
-           mm && am && (0, Nm.o)(am, am, xm)
+           UU && EU && (0, jU.l)(EU, EU, pU)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4558` → after: `L4627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4627) · [Before (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4558)

```diff
-           this.hit && (0, Nm.o)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
+           this.hit && (0, jU.l)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4565` → after: `L4634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4634) · [Before (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4565)

```diff
-           if (!mm || (0, Nm.F)(mm)) return {
+           if (!UU || (0, jU.C)(UU)) return {
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4568` → after: `L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4637) · [Before (L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4568)

```diff
-           const xm = (0, ta.d)(mm),
+           const pU = (0, ac.c)(UU),
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4574` → after: `L4643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4643) · [Before (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4574)

```diff
-           } : ((0, Nm.p)(mm, this.getPoint()), {
+           } : ((0, jU.m)(UU, this.getPoint()), {
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4603-L4610` → after: `L4672-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4672-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4672-L4675) · [Before (L4603-L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4603-L4610)

```diff
-             const mm = null !== Om && void 0 !== Om ? Om : Qm.target.isConnected ? Qm.target : null;
-             mm && (0, Nm.t)(mm, Xm);
-             const xm = Om && Qm.target.isConnected && !am ? ((mm, xm) => {
-               for (let Qm = mm; Qm; Qm = Qm.parentElement)
-                 if (Qm.contains(xm)) return Qm;
-               return null
-             })(Qm.target, Om) : null;
-             xm && (la.noteCursorActivation(xm), (0, um.g)(xm, new MouseEvent("click", (0, Nm.P)(Xm, 0, 0))), (0, Nm.i)(xm), (0, Nm.N)(xm) && (0, Nm.L)(xm))
+             const UU = null !== XU && void 0 !== XU ? XU : aU.target.isConnected ? aU.target : null;
+             UU && (0, jU.o)(UU, cU);
+             const pU = XU && aU.target.isConnected && !EU ? Sd(aU.target, XU) : null;
+             pU && (Ic.noteCursorActivation(pU), (0, bU.h)(pU, new MouseEvent("click", (0, jU.J)(cU, 0, 0))), (0, jU.i)(pU), (0, jU.I)(pU) && (0, jU.H)(pU))
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4615-L4616` → after: `L4680-L4681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4680-L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4680-L4681) · [Before (L4615-L4616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4615-L4616)

```diff
-           const am = null !== (mm = null === (xm = this.hit) || void 0 === xm ? void 0 : xm.closest("[data-pad-repeat]")) && void 0 !== mm ? mm : null;
-           this.repeatStop = am, this.repeatKey = null !== (Qm = null === am || void 0 === am ? void 0 : am.getAttribute("data-pad-repeat")) && void 0 !== Qm ? Qm : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
+           const EU = null !== (UU = null === (pU = this.hit) || void 0 === pU ? void 0 : pU.closest("[data-pad-repeat]")) && void 0 !== UU ? UU : null;
+           this.repeatStop = EU, this.repeatKey = null !== (aU = null === EU || void 0 === EU ? void 0 : EU.getAttribute("data-pad-repeat")) && void 0 !== aU ? aU : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4622-L4623` → after: `L4687-L4688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4687-L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4687-L4688) · [Before (L4622-L4623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4622-L4623)

```diff
-           mm.isConnected && !(0, Mm.x)(mm) && mm.getAttribute("data-pad-repeat") === this.repeatKey && xm && mm.contains(xm) ? mm.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, la.noteCursorActivation(mm), (0, Hx.g … [truncated]
-             (0, um.g)(mm, new MouseEvent("click", (0, Nm.P)(this.getPoint(), 0, 0)))
+           UU.isConnected && !(0, oU.v)(UU) && UU.getAttribute("data-pad-repeat") === this.repeatKey && pU && UU.contains(pU) ? UU.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, Ic.noteCursorActivation(UU), (0, Wa.e … [truncated]
+             (0, bU.h)(UU, new MouseEvent("click", (0, jU.J)(this.getPoint(), 0, 0)))
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4630` → after: `L4695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4695) · [Before (L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4630)

```diff
-           "slider" === mm.kind && mm.adjuster.endDrag(), "pointer" === mm.kind && mm.target.isConnected && (0, Nm.t)(mm.target, this.getPoint())
+           "slider" === UU.kind && UU.adjuster.endDrag(), "pointer" === UU.kind && UU.target.isConnected && (0, jU.o)(UU.target, this.getPoint())
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4636` → after: `L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4701) · [Before (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4636)

```diff
-           mm.wasPressed(xm) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !mm.isHeld(xm) && (this.secondaryArmed = !1, mm.wasReleased(xm) && this.hit && (0, Nm.m)(this.hit, this.getPoint(), 2))
+           UU.wasPressed(pU) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !UU.isHeld(pU) && (this.secondaryArmed = !1, UU.wasReleased(pU) && this.hit && (0, jU.k)(this.hit, this.getPoint(), 2))
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4693` → after: `L4781-L4789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4781-L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4781-L4789) · [Before (L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4693)

```diff
-           const Xm = document.getElementsByClassName(ua),
+           const cU = UU => {
+               const pU = performance.now();
+               return (EU.of !== UU || pU - EU.atMs > 500) && (EU = {
+                 of: UU,
+                 atMs: pU,
+                 list: [(0, xU.g)(UU, "y"), (0, xU.g)(UU, "x")]
+               }), EU.list
+             },
+             XU = document.getElementsByClassName(Uc),
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4700-L4705` → after: `L4796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4796) · [Before (L4700-L4705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4700-L4705)

```diff
-               const Xm = (() => {
-                 const mm = la.getFocused();
-                 if (la.isActive() && null !== mm && void 0 !== mm && mm.isConnected) return mm;
-                 const xm = pO.getHighlighted();
-                 return null !== xm && void 0 !== xm && xm.isConnected ? xm : null
-               })();
+               const EU = md();
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4707-L4731` → after: `L4798-L4799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4798-L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4798-L4799) · [Before (L4707-L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4707-L4731)

```diff
-               const gm = null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.closest("[data-pad-reticle-box]")) && void 0 !== xm ? xm : Xm;
-               mm.show(gm ? ((mm, xm) => {
-                 let Qm = mm.left,
-                   am = mm.top,
-                   Xm = mm.right,
-                   Om = mm.bottom;
-                 for (const nm of xm) {
-                   if (!nm) continue;
-                   const mm = (0, Sm.k)(nm);
-                   Qm = Math.max(Qm, mm.left), am = Math.max(am, mm.top), Xm = Math.min(Xm, mm.right), Om = Math.min(Om, mm.bottom)
-                 }
-                 return Xm <= Qm || Om <= am ? null : {
-                   left: Qm,
-                   top: am,
-                   width: Xm - Qm,
-                   height: Om - am
- ... (9 more removed lines; see GitHub link above)
+               const XU = null !== (pU = null === EU || void 0 === EU ? void 0 : EU.closest("[data-pad-reticle-box]")) && void 0 !== pU ? pU : EU;
+               UU.show(XU ? wd(XU.getBoundingClientRect(), cU(XU)) : null)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4742` → after: `L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4810) · [Before (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4742)

```diff
-         mm.style.transform = `translate3d(${xm.x}px, ${xm.y}px, 0)`, mm.classList.toggle("Visible", xm.visible), mm.classList.toggle("Pressed", xm.pressed)
+         UU.style.transform = `translate3d(${pU.x}px, ${pU.y}px, 0)`, UU.classList.toggle("Visible", pU.visible), UU.classList.toggle("Pressed", pU.pressed)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4780-L4787` → after: `L4861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4861) · [Before (L4780-L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4780-L4787)

```diff
-                   xm = mm ? ((mm, xm) => {
-                     var Qm;
-                     for (const am of xm) {
-                       const xm = mm.querySelector(am);
-                       if (xm) return xm
-                     }
-                     return null !== (Qm = [...mm.querySelectorAll("button")].find((mm => !mm.matches(".fc-cta-consent")))) && void 0 !== Qm ? Qm : null
-                   })(mm, am) : null;
+                   pU = UU ? XH(UU, EU) : null;
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4791-L4795` → after: `L4865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4865) · [Before (L4791-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4791-L4795)

```diff
-                   xm.setAttribute("data-pad-default-focus", ""), ((mm, xm) => {
-                     let Qm = mm;
-                     for (let am = mm.parentElement; am && xm.contains(am) && !(am.getBoundingClientRect().height >= window.innerHeight / 2); am = am.parentElement) Qm = am;
-                     return Qm
-                   })(xm, mm).setAttribute("data-pad-hint-bar-avoid", "")
+                   pU.setAttribute("data-pad-default-focus", ""), dH(pU, UU).setAttribute("data-pad-hint-bar-avoid", "")
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4804-L4805` → after: `L4874-L4875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4874-L4875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4874-L4875) · [Before (L4804-L4805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4804-L4805)

```diff
-           Qm = nm.i.onFrame((() => {
-             const mm = (0, Fm.h)() ? (0, xa.f)() : null,
+           aU = dU.d.onFrame((() => {
+             const UU = (0, nU.k)() ? (0, uE.f)() : null,
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4815` → after: `L4885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4885) · [Before (L4815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4815)

```diff
-     var LO = Qm(1929);
+     var sH = aU(2016);
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4829` → after: `L4899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4899) · [Before (L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4829)

```diff
-         } = (0, em.r)(), xm = (0, kO.x)() && mm;
+         } = (0, AU.p)(), pU = (0, Wd.z)() && UU;
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4836` → after: `L4906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4906) · [Before (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4836)

```diff
-         }), (0, LO.g)())
+         }), (0, sH.d)())
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4838-L4841` → after: `L4908-L4911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4908-L4911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4908-L4911) · [Before (L4838-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4838-L4841)

```diff
-     var HO = Qm(13570),
-       mn = Qm(13593),
-       xn = Qm(13581);
-     Qm(13631);
+     var vH = aU(13878),
+       AH = aU(13896),
+       nH = aU(13888);
+     aU(13944);
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4850` → after: `L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4920) · [Before (L4850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4850)

```diff
-           gm((0, xn.G)(mm, xm, nm.current))
+           HU((0, nH.x)(UU, pU, dU.current))
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4852-L4854` → after: `L4922-L4924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4922-L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4922-L4924) · [Before (L4852-L4854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4852-L4854)

```diff
-         return (0, Tm.useLayoutEffect)((() => (xm(Qm), (0, oO.w)(mm, Qm), cm.k.LK(oO.m), () => {
-           xm(!1), (0, oO.w)(mm, !1), cm.k.LK(oO.m)
-         })), [Qm, mm, xm]), (0, nX.d)("appManagerUpdated|activeInputDevice", (mm => {
+         return (0, zU.useLayoutEffect)((() => (pU(aU), (0, qd.u)(UU, aU), hU.n.Ov(qd.l), () => {
+           pU(!1), (0, qd.u)(UU, !1), hU.n.Ov(qd.l)
+         })), [aU, UU, pU]), (0, gc.c)("appManagerUpdated|activeInputDevice", (UU => {
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4856` → after: `L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4926) · [Before (L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4856)

```diff
-         })), (0, nX.d)("appManagerUpdated|gameState", (mm => {
+         })), (0, gc.c)("appManagerUpdated|gameState", (UU => {
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4858` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4928) · [Before (L4858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4858)

```diff
-         })), (0, nX.d)("appManagerUpdated|menuStack", (() => {
+         })), (0, gc.c)("appManagerUpdated|menuStack", (() => {
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4887-L4888` → after: `L4957-L4958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4957-L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4957-L4958) · [Before (L4887-L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4887-L4888)

```diff
-               width: 2 * xn.x + "rem",
-               height: 2 * xn.x + "rem"
+               width: 2 * nH.l + "rem",
+               height: 2 * nH.l + "rem"
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4892` → after: `L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4962) · [Before (L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4892)

```diff
-               viewBox: `0 0 ${xn.p} ${xn.p}`,
+               viewBox: `0 0 ${nH.h} ${nH.h}`,
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4894` → after: `L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4964) · [Before (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4894)

```diff
-                 d: (0, xn.y)(mm, Qm, xn.h, xn.k, xn.n),
+                 d: (0, nH.p)(UU, aU, nH.c, nH.e, nH.f),
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4902-L4904` → after: `L4972-L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4972-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4972-L4974) · [Before (L4902-L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4902-L4904)

```diff
-                 cx: xn.h,
-                 cy: xn.h,
-                 r: xn.n
+                 cx: nH.c,
+                 cy: nH.c,
+                 r: nH.f
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4907-L4909` → after: `L4977-L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4977-L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4977-L4979) · [Before (L4907-L4909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4907-L4909)

```diff
-                 cx: xn.h,
-                 cy: xn.h,
-                 r: xn.k
+                 cx: nH.c,
+                 cy: nH.c,
+                 r: nH.e
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4912` → after: `L4982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4982) · [Before (L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4912)

```diff
-                 d: (0, xn.y)(am, Qm, xn.h, xn.k, xn.n)
+                 d: (0, nH.p)(EU, aU, nH.c, nH.e, nH.f)
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4915` → after: `L4985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4985) · [Before (L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4915)

```diff
-               const xm = (0, xn.A)(mm, Qm);
+               const pU = (0, nH.u)(UU, aU);
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4921-L4922` → after: `L4991-L4992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR4991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L4991-L4992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L4991-L4992) · [Before (L4921-L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4921-L4922)

```diff
-                   left: `calc(50% + ${xn.e*Math.cos(xm)}rem)`,
-                   top: `calc(50% + ${xn.e*Math.sin(xm)}rem)`
+                   left: `calc(50% + ${nH.b*Math.cos(pU)}rem)`,
+                   top: `calc(50% + ${nH.b*Math.sin(pU)}rem)`
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4935` → after: `L5005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5005) · [Before (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4935)

```diff
-       Xn = HX.g.length,
+       VH = yX.f.length,
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4939-L4942` → after: `L5009-L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5009-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5009-L5012) · [Before (L4939-L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4939-L4942)

```diff
-         } = (0, Xm.A)(), xm = Qn("chat", TQ.m), Qm = (0, eO.p)(), am = (0, eO.l)(), Om = mm => void 0 !== am[HX.g[mm]];
-         return (0, nX.d)(TQ.l, (() => {
-           xm.open || (0, HO.d)() || (0, mn.t)() || "inGame" !== Ym.e.get("gameState") || (0, xQ.s)() || !(0, oQ.b)() || xm.show()
-         })), (0, nX.d)(TQ.f, (mm => {
+         } = (0, cU.J)(), pU = MH("chat", UE.s), aU = (0, hd.r)(), EU = (0, hd.n)(), XU = UU => void 0 !== EU[yX.f[UU]];
+         return (0, gc.c)(UE.o, (() => {
+           pU.open || (0, vH.d)() || (0, AH.t)() || "inGame" !== sU.e.get("gameState") || (0, la.s)() || !(0, wa.c)() || pU.show()
+         })), (0, gc.c)(UE.i, (UU => {
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4944` → after: `L5014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5014) · [Before (L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4944)

```diff
-         })), (0, nX.d)(TQ.h, (() => {
+         })), (0, gc.c)(UE.k, (() => {
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4948-L4949` → after: `L5018-L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5018-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5018-L5019) · [Before (L4948-L4949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4948-L4949)

```diff
-           null !== am ? HX.h.claim(performance.now()) && (xm.close(), null === (mm = (0, oQ.b)()) || void 0 === mm || mm.sendLine(Qm[am])) : xm.close()
-         })), (0, nX.d)(TQ.g, xm.close), xm.open ? (0, sm.jsx)(an, {
+           null !== EU ? yX.i.claim(performance.now()) && (pU.close(), null === (UU = (0, wa.c)()) || void 0 === UU || UU.sendLine(aU[EU])) : pU.close()
+         })), (0, gc.c)(UE.j, pU.close), pU.open ? (0, YU.jsx)(KH, {
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4965-L4968` → after: `L5035-L5038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5035-L5038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5035-L5038) · [Before (L4965-L4968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4965-L4968)

```diff
-         } = (0, Xm.A)(), xm = Qn("actionButton", mn.w), [Qm, am] = (0, Tm.useState)([]);
-         if ((0, nX.d)(mn.m, (mm => {
-             xm.open || (0, HO.d)() || (0, TQ.c)() || "inGame" !== Ym.e.get("gameState") || (0, xQ.s)() || (am(mm), xm.show())
-           })), (0, nX.d)(mn.d, (mm => {
+         } = (0, cU.J)(), pU = MH("actionButton", AH.v), [aU, EU] = (0, zU.useState)([]);
+         if ((0, gc.c)(AH.n, (UU => {
+             pU.open || (0, vH.d)() || (0, UE.e)() || "inGame" !== sU.e.get("gameState") || (0, la.s)() || (EU(UU), pU.show())
+           })), (0, gc.c)(AH.d, (UU => {
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4970` → after: `L5040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5040) · [Before (L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4970)

```diff
-           })), (0, nX.d)(mn.k, (() => {
+           })), (0, gc.c)(AH.j, (() => {
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4973-L4974` → after: `L5043-L5044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5043-L5044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5043-L5044) · [Before (L4973-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4973-L4974)

```diff
-             xm.close(), null !== mm && cm.k.LK(mn.q, Qm[mm])
-           })), (0, nX.d)(mn.h, xm.close), !xm.open) return null;
+             pU.close(), null !== UU && hU.n.Ov(AH.q, aU[UU])
+           })), (0, gc.c)(AH.f, pU.close), !pU.open) return null;
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4992` → after: `L5062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5062) · [Before (L4992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4992)

```diff
-     var gn = Qm(89);
+     var rH = aU(106);
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L4996-L5053` → after: `L5066-L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5066-L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5066-L5069) · [Before (L4996-L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L4996-L5053)

```diff
-           am = (0, Fm.e)(),
-           Xm = (() => {
-             const mm = [cm.k.subscribe(Wa.e, (() => {
-                 La("blockBreak")
-               })), cm.k.subscribe("damagedByOtherPlayer", (0, ia.k)((() => {
-                 La("damage")
-               }))), cm.k.subscribe("yourAttackHit", (0, ia.k)((mm => {
-                 let {
-                   hitSelf: xm
-                 } = mm;
-                 xm || La("hit")
-               })))],
-               xm = nm.i.onActivePadChanged((mm => {
-                 mm && La("connect")
-               }));
-             return () => {
- ... (42 more removed lines; see GitHub link above)
+           EU = (0, nU.g)(),
+           cU = Gc(),
+           XU = yc(),
+           HU = dU.d.onFrame(((UU, pU, aU) => {
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5055` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5071) · [Before (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5055)

```diff
-             ym.e.dispatch(mm, xm, am)
+             vU.d.dispatch(UU, pU, EU)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5057-L5058` → after: `L5073-L5074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5073-L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5073-L5074) · [Before (L5057-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5057-L5058)

```diff
-         let Km = null !== (mm = null === (xm = nm.i.getActivePad()) || void 0 === xm ? void 0 : xm.family) && void 0 !== mm ? mm : null;
-         const bm = nm.i.onActivePadChanged((mm => {
+         let DU = null !== (UU = null === (pU = dU.d.getActivePad()) || void 0 === pU ? void 0 : pU.family) && void 0 !== UU ? UU : null;
+         const MU = dU.d.onActivePadChanged((UU => {
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5060-L5061` → after: `L5076-L5077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5076-L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5076-L5077) · [Before (L5060-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5060-L5061)

```diff
-             (ym.e.reset(), (0, Fm.w)(), cm.k.LK(nm.e, mm), (null !== (xm = null === mm || void 0 === mm ? void 0 : mm.family) && void 0 !== xm ? xm : null) !== Km) && (Km = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.family) && void 0 !== Qm ? Qm : null, cm.k.LK(em. … [truncated]
-             !mm && (0, Fm.h)() && (0, Fm.x)(Ym.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
+             (vU.d.reset(), (0, nU.u)(), hU.n.Ov(dU.b, UU), (null !== (pU = null === UU || void 0 === UU ? void 0 : UU.family) && void 0 !== pU ? pU : null) !== DU) && (DU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.family) && void 0 !== aU ? aU : null, hU.n.Ov(AU. … [truncated]
+             !UU && (0, nU.k)() && (0, nU.w)(sU.e.get("isTouchScreen") ? "touch" : "keyboardMouse")
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5064` → after: `L5080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5080) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5064)

```diff
-             "visible" !== document.visibilityState && ym.e.clear()
+             "visible" !== document.visibilityState && vU.d.clear()
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5067` → after: `L5083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5083) · [Before (L5067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5067)

```diff
-             ym.e.clear()
+             vU.d.clear()
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5069` → after: `L5085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5085) · [Before (L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5069)

```diff
-         document.addEventListener("visibilitychange", Vm), window.addEventListener("blur", Dm), nm.i.start(), (0, Ca.k)();
+         document.addEventListener("visibilitychange", KU), window.addEventListener("blur", VU), dU.d.start(), (0, Sc.i)();
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5072` → after: `L5088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5088) · [Before (L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5072)

```diff
-           Qm(), am(), Xm(), Om(), gm(), bm(), document.removeEventListener("visibilitychange", Vm), window.removeEventListener("blur", Dm), nm.i.stop(), null === Pm || void 0 === Pm || Pm()
+           aU(), EU(), cU(), XU(), HU(), MU(), document.removeEventListener("visibilitychange", KU), window.removeEventListener("blur", VU), dU.d.stop(), null === CU || void 0 === CU || CU()
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5079-L5080` → after: `L5095-L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5095-L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5095-L5096) · [Before (L5079-L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5079-L5080)

```diff
-     var cn = Qm(12947),
-       Kn = Qm(13638);
+     var WH = aU(13254),
+       qH = aU(13949);
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5082` → after: `L5098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5098) · [Before (L5082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5082)

```diff
-       en = mm => `${Kn.i}${(0,em.k)()}/${mm}`,
+       RH = UU => `${qH.j}${(0,AU.l)()}/${UU}`,
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5084-L5086` → after: `L5100-L5102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5100-L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5100-L5102) · [Before (L5084-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5084-L5086)

```diff
-         if (!(0, Kn.e)(mm)) return null;
-         const [xm, Qm] = mm.slice(Kn.i.length).split("/");
-         return (0, cn.e)(xm) && yn.has(Qm) ? (0, Ca.f)(xm, Qm) : null
+         if (!(0, qH.h)(UU)) return null;
+         const [pU, aU] = UU.slice(qH.j.length).split("/");
+         return (0, WH.d)(pU) && lH.has(aU) ? (0, Sc.g)(pU, aU) : null
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5088` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5104) · [Before (L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5088)

```diff
-     var bn = Qm(13645);
+     var PH = aU(13953);
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5092` → after: `L5108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5108) · [Before (L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5092)

```diff
-         } = (0, Xm.A)(), xm = (0, Fm.y)(), {
+         } = (0, cU.J)(), pU = (0, nU.y)(), {
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5095` → after: `L5111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5111) · [Before (L5095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5095)

```diff
-         } = (0, Ym.s)(["gameState", "isUiHidden"]), {
+         } = (0, sU.o)(["gameState", "isUiHidden"]), {
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5098-L5099` → after: `L5114-L5115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5114-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5114-L5115) · [Before (L5098-L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5098-L5099)

```diff
-         } = (0, em.r)(), [gm, cm] = (0, Tm.useState)(bn.b);
-         return (0, nX.d)(tX.s, cm), xm && !am && "inGame" === Qm && gm ? (0, sm.jsxs)("div", {
+         } = (0, AU.p)(), [HU, hU] = (0, zU.useState)(PH.e);
+         return (0, gc.c)(DX.n, hU), pU && !EU && "inGame" === aU && HU ? (0, YU.jsxs)("div", {
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5102` → after: `L5118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5118) · [Before (L5102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5102)

```diff
-             glyph: (0, Km.k)("toggle" === nm ? "sneak" : "sneakToggle")
+             glyph: (0, DU.l)("toggle" === dU ? "sneak" : "sneakToggle")
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5118` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5154) · [Before (L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5118)

```diff
-           const Qm = (0, Sm.i)(xm, "y"),
+           const aU = (0, xU.g)(pU, "y"),
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5126-L5145` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5162) · [Before (L5126-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5126-L5145)

```diff
-               } = function(mm, xm, Qm) {
-                 let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-                   Xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-                 const Om = mm.left + mm.width / 2,
-                   nm = Math.max(Dn, Qm.width - Dn - xm.width),
-                   gm = Math.min(Math.max(Om - xm.width / 2, Dn), nm),
-                   Ym = Qm.height - am;
-                 let cm = 0,
-                   Km = Ym;
-                 if (Xm) {
-                   const mm = Math.max(0, Xm.top),
-                     am = Math.min(Ym, Xm.bottom);
-                   am - mm >= Math.max(Qm.height / 2, xm.height + 24) && (cm = mm, Km = am)
-                 }
-                 const ym = mm.top + mm.height / 2 < (cm + Km) / 2 ? Km - Dn - xm.height : cm + Dn;
-                 return {
- ... (4 more removed lines; see GitHub link above)
+               } = xH(pU.getBoundingClientRect(), {
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5152` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5169) · [Before (L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5152)

```diff
-               Om.style.transform = `translate3d(${Math.round(nm)}px, ${Math.round(gm)}px, 0)`, Om.style.visibility = "visible"
+               XU.style.transform = `translate3d(${Math.round(dU)}px, ${Math.round(HU)}px, 0)`, XU.style.visibility = "visible"
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5169-L5176` → after: `L5186-L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5186-L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5186-L5202) · [Before (L5169-L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5169-L5176)

```diff
-     var Pn = Qm(1835),
-       tn = Qm(13651),
-       Jn = Qm(1934),
-       An = Qm(2762),
-       Zn = Qm(5111),
-       kn = Qm(13657),
-       Sn = Qm(13660);
-     const Tn = {
+     var BH = aU(1932),
+       uH = aU(13960),
+       YH = aU(2018),
+       NH = aU(2820),
+       LH = aU(5138),
+       GH = aU(13963),
+       SH = aU(13972);
+     const iH = UU => {
+         let {
+           hasShop: pU,
+           hasTasksOrLeaderboards: aU,
+           canInvite: EU
+         } = UU;
+         const cU = [];
+         return pU && cU.push("shop"), aU && cU.push("tasks"), EU && cU.push("invite"), cU.push("leave"), cU
+       },
+ ... (1 more added lines; see GitHub link above)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5197` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5235) · [Before (L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5197)

```diff
-         } = (0, Xm.A)(), xm = (0, Fm.y)(), Qm = (0, tn.c)(), am = (0, SX.j)("_tasks"), Om = (0, SX.j)("_availableLeaderboards"), nm = (0, An.h)("connectedGame", Zn.b);
+         } = (0, cU.J)(), pU = (0, nU.y)(), aU = (0, uH.b)(), EU = (0, VX.h)("_tasks"), XU = (0, VX.h)("_availableLeaderboards"), dU = (0, NH.j)("connectedGame", LH.b);
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5199-L5207` → after: `L5237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5237) · [Before (L5199-L5207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5199-L5207)

```diff
-         const gm = (mm => {
-           let {
-             hasShop: xm,
-             hasTasksOrLeaderboards: Qm,
-             canInvite: am
-           } = mm;
-           const Xm = [];
-           return xm && Xm.push("shop"), Qm && Xm.push("tasks"), am && Xm.push("invite"), Xm.push("leave"), Xm
-         })({
+         const HU = iH({
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5218` → after: `L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5248) · [Before (L5218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5218)

```diff
-             } = Tn[xm], Xm = "leave" === xm ? Jn.T : Jn.f;
+             } = jH[pU], cU = "leave" === pU ? YH.K : YH.c;
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5222-L5233` → after: `L5252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5252) · [Before (L5222-L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5222-L5233)

```diff
-                 (mm => {
-                   switch (mm) {
-                     case "shop":
-                       return cm.k.LK(Sn.g), void QQ.d.openPage(mQ.r.SHOP);
-                     case "tasks":
-                       return void QQ.d.toggleDialog("retentionFeatures");
-                     case "invite":
-                       return void(0, Zn.i)();
-                     case "leave":
-                       (0, kn.d)()
-                   }
-                 })(xm)
+                 eH(pU)
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5247` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5266) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5247)

```diff
-     var dn = Qm(2662);
+     var tH = aU(2728);
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5253` → after: `L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5276) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5253)

```diff
-         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(bm.Z).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
+         this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(MU.R).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5278` → after: `L5301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5301) · [Before (L5278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5278)

```diff
-           continues: (0, Fm.g)(mm)
+           continues: (0, nU.h)(UU)
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5291-L5292` → after: `L5314-L5315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5314-L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5314-L5315) · [Before (L5291-L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5291-L5292)

```diff
-         const Xm = (0, bm.u)(mm.values, this.previousHeld),
-           Om = null === Qm ? -1 : (0, bm.n)(Qm),
+         const cU = (0, MU.s)(UU.values, this.previousHeld),
+           XU = null === aU ? -1 : (0, MU.m)(aU),
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5313-L5317` → after: `L5336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5336) · [Before (L5313-L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5313-L5317)

```diff
-     const Un = new Set([...dn.j, ...dn.D]),
-       Nn = mm => ((mm, xm, Qm) => {
-         const am = Object.keys(xm).filter((am => !Qm.has(am) && xm[am].includes(mm)));
-         return am.length > 0 && am.every((mm => Gn.includes(mm)))
-       })(mm, dn.t, Un),
+     const mH = new Set([...tH.m, ...tH.K]),
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5325-L5326` → after: `L5344-L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5344-L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5344-L5346) · [Before (L5325-L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5325-L5326)

```diff
-             } = am.onKeyDown(mm, !(0, Fm.D)(mm) || (0, Ma.i)() || (0, xQ.s)(), Nn(mm.code));
-             Qm && (mm.stopImmediatePropagation(), fn(mm) && mm.preventDefault()), Xm && ((0, Fm.x)("keyboardMouse"), xm())
+             } = EU.onKeyDown(UU, !(0, nU.D)(UU) || (0, Zc.e)() || (0, la.s)(), (XU = UU.code, kH(XU, tH.D, mH)));
+             var XU;
+             aU && (UU.stopImmediatePropagation(), oH(UU) && UU.preventDefault()), cU && ((0, nU.w)("keyboardMouse"), pU())
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5335-L5336` → after: `L5355-L5356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5355-L5356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5355-L5356) · [Before (L5335-L5336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5335-L5336)

```diff
-         const Ym = nm.i.onFrame((mm => {
-             const Xm = ym.e.getActiveConsumerName(),
+         const sU = dU.d.onFrame((UU => {
+             const cU = vU.d.getActiveConsumerName(),
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5338` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5358) · [Before (L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5338)

```diff
-               nm = Om ? (0, Km.k)("menuBack") : null,
+               dU = XU ? (0, DU.l)("menuBack") : null,
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5344` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5364) · [Before (L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5344)

```diff
-               } = am.onPadFrame(mm, gm, nm, (0, Fm.l)(mm));
+               } = EU.onPadFrame(UU, HU, dU, (0, nU.n)(UU));
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5346-L5347` → after: `L5366-L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5366-L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5366-L5367) · [Before (L5346-L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5346-L5347)

```diff
-               const mm = (0, em.g)().swapSticks ? "right" : "left";
-               ym.e.consumeAllHeld(am.consumeLeavesMoveStick() ? mm : null)
+               const UU = (0, AU.i)().swapSticks ? "right" : "left";
+               vU.d.consumeAllHeld(EU.consumeLeavesMoveStick() ? UU : null)
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5351` → after: `L5371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5371) · [Before (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5351)

```diff
-           cm = (0, Ma.l)(`pressToContinue:${mm}`, (() => am.blocksGameplay()));
+           hU = (0, Zc.f)(`pressToContinue:${UU}`, (() => EU.blocksGameplay()));
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5361-L5364` → after: `L5381-L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5381-L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5381-L5384) · [Before (L5361-L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5361-L5364)

```diff
-     var In = Qm(11133),
-       En = Qm(7080),
-       Bn = Qm(6111),
-       pn = Qm(12953);
+     var OH = aU(11293),
+       Us = aU(7228),
+       ps = aU(6170),
+       as = aU(13259);
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5384` → after: `L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5404) · [Before (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5384)

```diff
-         } = (0, Xm.A)();
+         } = (0, cU.J)();
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5398` → after: `L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5418) · [Before (L5398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5398)

```diff
-             }), (0, sm.jsx)(Bn.c, {
+             }), (0, YU.jsx)(ps.d, {
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5418-L5419` → after: `L5438-L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5438-L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5438-L5439) · [Before (L5418-L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5418-L5419)

```diff
-         const Om = (0, em.r)();
-         return (0, sm.jsx)(In.h, {
+         const XU = (0, AU.p)();
+         return (0, YU.jsx)(OH.f, {
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5428-L5429` → after: `L5448-L5449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5448-L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5448-L5449) · [Before (L5428-L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5428-L5429)

```diff
-             (0, em.n)({
-               [xm]: (0, pn.t)(mm, am)
+             (0, AU.m)({
+               [pU]: (0, as.D)(UU, EU)
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5434-L5435` → after: `L5454-L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5454-L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5454-L5455) · [Before (L5434-L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5434-L5435)

```diff
-     var qn = Qm(13665),
-       zn = Qm(13668);
+     var ds = aU(13978),
+       Hs = aU(13984);
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5444-L5445` → after: `L5464-L5465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5464-L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5464-L5465) · [Before (L5444-L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5444-L5445)

```diff
-         const [xm] = [...mm.controllers].sort(((mm, xm) => zn.k[mm] - zn.k[xm]));
-         return zn.j[xm]
+         const [pU] = [...UU.controllers].sort(((UU, pU) => Hs.p[UU] - Hs.p[pU]));
+         return Hs.l[pU]
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5448` → after: `L5468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5468) · [Before (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5448)

```diff
-         (0, qn.d)().allowPhoneMotion().catch((xm => {
+         (0, ds.e)().allowPhoneMotion().catch((pU => {
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5458` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5478) · [Before (L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5458)

```diff
-         } = (0, Xm.A)(), [am, Om] = (0, Tm.useState)(null), nm = `${xm.controllers.join(",")}|${xm.phoneMotion}`;
+         } = (0, cU.J)(), [EU, XU] = (0, zU.useState)(null), dU = `${pU.controllers.join(",")}|${pU.phoneMotion}`;
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5463` → after: `L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5483) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5463)

```diff
-           (0, qn.d)().connectController().then((mm => {
+           (0, ds.e)().connectController().then((UU => {
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5480` → after: `L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5500) · [Before (L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5480)

```diff
-               }), (0, sm.jsx)(Jn.f, {
+               }), (0, YU.jsx)(YH.c, {
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5494` → after: `L5514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5514) · [Before (L5494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5494)

```diff
-             }), (0, sm.jsx)(Jn.f, {
+             }), (0, YU.jsx)(YH.c, {
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5514` → after: `L5534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5534) · [Before (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5514)

```diff
-         } = (0, Xm.A)(), xm = (0, em.r)(), Qm = (0, qn.h)(), am = (0, Fm.C)(), Om = !Qm.hidSupported && Qm.phoneSupported && !Qm.padConnected, nm = (Qm.hidSupported || Qm.phoneSupported) && !Om, gm = (0, Km.k)("pause");
+         } = (0, cU.J)(), pU = (0, AU.p)(), aU = (0, ds.g)(), EU = (0, nU.C)(), XU = !aU.hidSupported && aU.phoneSupported && !aU.padConnected, dU = (aU.hidSupported || aU.phoneSupported) && !XU, HU = (0, DU.l)("pause");
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5524` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5544) · [Before (L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5524)

```diff
-           }), nm && (0, sm.jsx)(In.e, {
+           }), dU && (0, YU.jsx)(OH.b, {
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5529` → after: `L5549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5549) · [Before (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5529)

```diff
-               (0, em.n)({
+               (0, AU.m)({
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5534` → after: `L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5554) · [Before (L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5534)

```diff
-               const Xm = (0, qn.d)(),
+               const cU = (0, ds.e)(),
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5550-L5551` → after: `L5570-L5571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5570-L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5570-L5571) · [Before (L5550-L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5550-L5551)

```diff
-               range: pn.L,
-               format: pn.F
+               range: as.Z,
+               format: as.V
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5554` → after: `L5574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5574) · [Before (L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5554)

```diff
-               hint: "aiming" === xm.gyroActivation && (0, sm.jsx)(En.b, {
+               hint: "aiming" === pU.gyroActivation && (0, YU.jsx)(Us.e, {
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5558` → after: `L5578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5578) · [Before (L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5558)

```diff
-                 glyph: (0, Km.k)("use")
+                 glyph: (0, DU.l)("use")
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5560` → after: `L5580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5580) · [Before (L5560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5560)

```diff
-               options: pn.J,
+               options: as.Y,
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5563` → after: `L5583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5583) · [Before (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5563)

```diff
-                 (0, em.n)({
+                 (0, AU.m)({
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5570` → after: `L5590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5590) · [Before (L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5570)

```diff
-               options: pn.o.filter((mm => mm !== gm || mm === xm.gyroButton)).map((mm => ({
+               options: as.w.filter((UU => UU !== HU || UU === pU.gyroButton)).map((UU => ({
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5576` → after: `L5596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5596) · [Before (L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5576)

```diff
-                 (0, em.n)({
+                 (0, AU.m)({
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5584` → after: `L5604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5604) · [Before (L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5584)

```diff
-     var Qg = Qm(2196);
+     var Ms = aU(2265);
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5588` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5608) · [Before (L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5588)

```diff
-       } = (0, Xm.A)(), xm = (0, em.r)(), Qm = (0, Fm.C)();
+       } = (0, cU.J)(), pU = (0, AU.p)(), aU = (0, nU.C)();
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5592` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5612) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5592)

```diff
-         }), (0, sm.jsx)(In.e, {
+         }), (0, YU.jsx)(OH.b, {
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5594` → after: `L5614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5614) · [Before (L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5594)

```diff
-           checked: (0, Km.L)(xm.swapConfirmBack, Qm),
+           checked: (0, DU.P)(pU.swapConfirmBack, aU),
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5596-L5598` → after: `L5616-L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5616-L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5616-L5618) · [Before (L5596-L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5596-L5598)

```diff
-             (0, em.n)({
-               swapConfirmBack: mm === (0, Km.L)(null, Qm) ? null : mm
-             }), Qg.i.showMessage({
+             (0, AU.m)({
+               swapConfirmBack: UU === (0, DU.P)(null, aU) ? null : UU
+             }), Ms.k.showMessage({
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5606` → after: `L5626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5626) · [Before (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5606)

```diff
-           options: pn.m,
+           options: as.s,
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5609` → after: `L5629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5629) · [Before (L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5609)

```diff
-             (0, em.n)({
+             (0, AU.m)({
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5616` → after: `L5636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5636) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5616)

```diff
-           options: pn.mb,
+           options: as.zb,
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5619` → after: `L5639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5639) · [Before (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5619)

```diff
-             (0, em.n)({
+             (0, AU.m)({
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5626` → after: `L5646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5646) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5626)

```diff
-           options: pn.y,
+           options: as.N,
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5629` → after: `L5649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5649) · [Before (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5629)

```diff
-             (0, em.n)({
+             (0, AU.m)({
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5636` → after: `L5656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5656) · [Before (L5636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5636)

```diff
-           options: pn.k,
+           options: as.p,
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5639` → after: `L5659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5659) · [Before (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5639)

```diff
-             (0, em.n)({
+             (0, AU.m)({
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5643` → after: `L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5663) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5643)

```diff
-         }), (0, sm.jsx)(In.e, {
+         }), (0, YU.jsx)(OH.b, {
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5647` → after: `L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5667) · [Before (L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5647)

```diff
-             (0, em.n)({
+             (0, AU.m)({
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5655` → after: `L5675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5675) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5655)

```diff
-     var Xg = Qm(13670);
+     var Vs = aU(13986);
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5675` → after: `L5695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5695) · [Before (L5675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5675)

```diff
-       }(ym.e),
+       }(vU.d),
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5710` → after: `L5730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5730) · [Before (L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5710)

```diff
-         } = (0, Xm.A)();
+         } = (0, cU.J)();
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/controller.js` (Changed code · before: `L5727` → after: `L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49aR5747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-929226b38c66731b8c73a133d8584b6c95fe8e913f54f0be0f4b11464fcdb49a) · [After (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/controller.js#L5747) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/controller.js#L5727)

```diff
-                     glyph: "move" === xm.stick ? (0, Km.v)() : (0, Km.r)()
+                     glyph: "move" === pU.stick ? (0, DU.v)() : (0, DU.u)()
```
