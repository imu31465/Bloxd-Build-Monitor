# Changed — Bundle Modifications Report (Part 087 / 134)

- **Updated at**: `2026-12-23T04:51 JST`
- **Part**: `87 / 134` (**399** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 086](part-086.md) · [Part 088 →](part-088.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (txy4so.c1788b14 → 72s1ex.6adffc56 · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (1286 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8)

#### 1191. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17352` → after: `L17352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17352) · [Before (L17352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17352)

```diff
-             if (FF.eA(yF, EF, VF, pF), !FF.getClientOption(LF, "canPickUpItems")) return;
+             if (II.pT(eI, AI, XI, SI), !II.getClientOption(LI, "canPickUpItems")) return;
```

#### 1192. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17355` → after: `L17355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17355) · [Before (L17355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17355)

```diff
-             void 0 !== uF && (HF = FF.getInventoryItems(), NF = uF, rF = OC.g.maxItemStackSize, FF.getInventoryFreeSlotCount(LF) > 0 || HF.some((FF => null !== FF && FF.name === NF && null !== FF.amount && FF.amount < rF))) && FF.playSound(LF, (0, Wb.e)("pickUp"), .5, 1)
+             void 0 !== fI && (GI = II.getInventoryItems(), uI = fI, yI = tH.i.maxItemStackSize, II.getInventoryFreeSlotCount(LI) > 0 || GI.some((II => null !== II && II.name === uI && null !== II.amount && II.amount < yI))) && II.playSound(LI, (0, ZB.f)("pickUp"), .5, 1)
```

#### 1193. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17361` → after: `L17361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17361) · [Before (L17361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17361)

```diff
-           const uF = null !== (ZF = null === (pF = eF.LO(UF)) || void 0 === pF ? void 0 : pF.name) && void 0 !== ZF ? ZF : null,
+           const fI = null !== (KI = null === (SI = JI.tV(aI)) || void 0 === SI ? void 0 : SI.name) && void 0 !== KI ? KI : null,
```

#### 1194. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17364` → after: `L17364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17364) · [Before (L17364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17364)

```diff
-               return aF(yF) && LF !== lE && "Sky Pack" !== LF ? yF : null
+               return CI(eI) && LI !== RA && "Sky Pack" !== LI ? eI : null
```

#### 1195. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17372` → after: `L17372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17372) · [Before (L17372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17372)

```diff
-           null !== rF && NF && eF.eA(LF, yF, EF, rF)
+           null !== yI && uI && JI.pT(LI, eI, AI, yI)
```

#### 1196. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17387-L17388` → after: `L17387-L17388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17387-L17388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17387-L17388) · [Before (L17387-L17388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17387-L17388)

```diff
-               power: null !== (yF = FF.baf2MachinePower) && void 0 !== yF ? yF : null,
-               opLeftMs: null !== (EF = FF.baf2MachineOpLeftMs) && void 0 !== EF ? EF : null,
+               power: null !== (eI = II.baf2MachinePower) && void 0 !== eI ? eI : null,
+               opLeftMs: null !== (AI = II.baf2MachineOpLeftMs) && void 0 !== AI ? AI : null,
```

#### 1197. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17393-L17394` → after: `L17393-L17394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17393-L17394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17393-L17394) · [Before (L17393-L17394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17393-L17394)

```diff
-               powerCap: null !== (VF = FF.baf2MachinePowerCap) && void 0 !== VF ? VF : null,
-               powerRates: null !== (HF = FF.baf2MachinePowerRates) && void 0 !== HF ? HF : null,
+               powerCap: null !== (XI = II.baf2MachinePowerCap) && void 0 !== XI ? XI : null,
+               powerRates: null !== (GI = II.baf2MachinePowerRates) && void 0 !== GI ? GI : null,
```

#### 1198. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17396` → after: `L17396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17396) · [Before (L17396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17396)

```diff
-               couplerLevel: null !== (NF = FF.baf2MachineCoupler) && void 0 !== NF ? NF : 1,
+               couplerLevel: null !== (uI = II.baf2MachineCoupler) && void 0 !== uI ? uI : 1,
```

#### 1199. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17399-L17403` → after: `L17399-L17403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17399-L17403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17399-L17403) · [Before (L17399-L17403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17399-L17403)

```diff
-               tier: null !== (rF = FF.baf2MachineTier) && void 0 !== rF ? rF : null,
-               input: null !== (AF = FF.baf2MachineInput) && void 0 !== AF ? AF : null,
-               inertCoupler: null !== (JF = FF.baf2MachineInertCoupler) && void 0 !== JF ? JF : null,
-               inputShort: null !== (vF = FF.baf2MachineInputShort) && void 0 !== vF ? vF : null,
-               field: null !== (QF = FF.baf2MachineField) && void 0 !== QF ? QF : null,
+               tier: null !== (yI = II.baf2MachineTier) && void 0 !== yI ? yI : null,
+               input: null !== (TI = II.baf2MachineInput) && void 0 !== TI ? TI : null,
+               inertCoupler: null !== (vI = II.baf2MachineInertCoupler) && void 0 !== vI ? vI : null,
+               inputShort: null !== (hI = II.baf2MachineInputShort) && void 0 !== hI ? hI : null,
+               field: null !== (pI = II.baf2MachineField) && void 0 !== pI ? pI : null,
```

#### 1200. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17413-L17418` → after: `L17413-L17418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17413-L17418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17413-L17418) · [Before (L17413-L17418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17413-L17418)

```diff
-               fuelLeftMs: null !== (MF = FF.baf2MachineFuelLeftMs) && void 0 !== MF ? MF : null,
-               burning: null !== (aF = FF.baf2MachineBurning) && void 0 !== aF ? aF : null,
-               fuelKeep: null !== (gF = FF.baf2MachineFuelKeep) && void 0 !== gF ? gF : null,
-               water: null !== (tF = FF.baf2MachineWater) && void 0 !== tF ? tF : null,
-               farm: null !== (XF = FF.baf2MachineFarm) && void 0 !== XF ? XF : null,
-               cryo: null !== (kF = FF.baf2MachineCryo) && void 0 !== kF ? kF : null
+               fuelLeftMs: null !== (zI = II.baf2MachineFuelLeftMs) && void 0 !== zI ? zI : null,
+               burning: null !== (CI = II.baf2MachineBurning) && void 0 !== CI ? CI : null,
+               fuelKeep: null !== (UI = II.baf2MachineFuelKeep) && void 0 !== UI ? UI : null,
+               water: null !== (WI = II.baf2MachineWater) && void 0 !== WI ? WI : null,
+               farm: null !== (FI = II.baf2MachineFarm) && void 0 !== FI ? FI : null,
+               cryo: null !== (lI = II.baf2MachineCryo) && void 0 !== lI ? lI : null
```

#### 1201. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17427-L17428` → after: `L17427-L17428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17427-L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17427-L17428) · [Before (L17427-L17428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17427-L17428)

```diff
-             }), (0, EV.C)())
-           } else if (FF === UL.x) {
+             }), (0, AX.x)())
+           } else if (II === aL.t) {
```

#### 1202. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17432` → after: `L17432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17432) · [Before (L17432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17432)

```diff
-             }), (0, EV.C)())
+             }), (0, AX.x)())
```

#### 1203. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17436` → after: `L17436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17436) · [Before (L17436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17436)

```diff
-             mF.rA(FF);
+             QI.vT(II);
```

#### 1204. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17439` → after: `L17439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17439) · [Before (L17439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17439)

```diff
-               return `${LF},${yF},${EF}`
+               return `${LI},${eI},${AI}`
```

#### 1205. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17449` → after: `L17449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17449) · [Before (L17449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17449)

```diff
-             }), (0, EV.C)())
+             }), (0, AX.x)())
```

#### 1206. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17454-L17457` → after: `L17454-L17457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17454-L17457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17454-L17457) · [Before (L17454-L17457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17454-L17457)

```diff
-             }), (0, EV.C)())
-           } else if ("baf2RxAlarm" === FF) jF.rA(LF);
-           else if ("baf2Bomb" === FF) iF.rA(LF, eF.getPositionView(UF));
-           else if ("baf2Fallout" === FF) FL.rA(LF);
+             }), (0, AX.x)())
+           } else if ("baf2RxAlarm" === II) tI.vT(LI);
+           else if ("baf2Bomb" === II) kI.vT(LI, JI.getPositionView(aI));
+           else if ("baf2Fallout" === II) IL.vT(LI);
```

#### 1207. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17462` → after: `L17462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17462) · [Before (L17462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17462)

```diff
-             if (yL.onStatus(FF), FF.baf2ColOpen) yL.onOpen(null !== (hF = null === (zF = eF.LO(UF)) || void 0 === zF ? void 0 : zF.name) && void 0 !== hF ? hF : null), fL({
+             if (eL.onStatus(II), II.baf2ColOpen) eL.onOpen(null !== (iI = null === (VI = JI.tV(aI)) || void 0 === VI ? void 0 : VI.name) && void 0 !== iI ? iI : null), sL({
```

#### 1208. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17464` → after: `L17464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17464) · [Before (L17464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17464)

```diff
-             }), (0, EV.C)()
+             }), (0, AX.x)()
```

#### 1209. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17470-L17471` → after: `L17470-L17471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17470-L17471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17470-L17471) · [Before (L17470-L17471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17470-L17471)

```diff
-             }), (0, EV.C)());
-             else "terminal" === (null === (oF = pF.get()) || void 0 === oF ? void 0 : oF.kind) && (pF.set(null), (0, EV.k)())
+             }), (0, AX.x)());
+             else "terminal" === (null === (xI = SI.get()) || void 0 === xI ? void 0 : xI.kind) && (SI.set(null), (0, AX.m)())
```

#### 1210. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17477` → after: `L17477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17477) · [Before (L17477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17477)

```diff
-               }(pF.get(), FF)) return void(0, EV.k)();
+               }(SI.get(), II)) return void(0, AX.m)();
```

#### 1211. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17482` → after: `L17482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17482) · [Before (L17482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17482)

```diff
-             }), FF.baf2CoreRefresh || (0, EV.C)()
+             }), II.baf2CoreRefresh || (0, AX.x)()
```

#### 1212. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17488` → after: `L17488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17488) · [Before (L17488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17488)

```diff
-             eF.eA(FF[0], FF[1], FF[2], yF)
+             JI.pT(II[0], II[1], II[2], eI)
```

#### 1213. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17498` → after: `L17498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17498) · [Before (L17498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17498)

```diff
-               for (const [, , NF, , , , , , rF, AF] of FF.baf2QuestSteps) null !== NF && pF.push(NF), pF.push(...null !== rF && void 0 !== rF ? rF : [], ...null !== AF && void 0 !== AF ? AF : []);
+               for (const [, , uI, , , , , , yI, TI] of II.baf2QuestSteps) null !== uI && SI.push(uI), SI.push(...null !== yI && void 0 !== yI ? yI : [], ...null !== TI && void 0 !== TI ? TI : []);
```

#### 1214. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17501-L17502` → after: `L17501-L17502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17501-L17502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17501-L17502) · [Before (L17501-L17502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17501-L17502)

```diff
-               uF && pF.push(uF), pF.push(...null !== (EF = null === (VF = FF.baf2QuestSide) || void 0 === VF ? void 0 : VF[2][8]) && void 0 !== EF ? EF : [], ...null !== (UF = null === (ZF = FF.baf2QuestSide) || void 0 === ZF ? void 0 : ZF[2][9]) && void 0 !== UF ? UF : []);
-               for (const [NF] of null !== (HF = FF.baf2QuestAlso) && void 0 !== HF ? HF : []) {
+               fI && SI.push(fI), SI.push(...null !== (AI = null === (XI = II.baf2QuestSide) || void 0 === XI ? void 0 : XI[2][8]) && void 0 !== AI ? AI : [], ...null !== (aI = null === (KI = II.baf2QuestSide) || void 0 === KI ? void 0 : KI[2][9]) && void 0 !== aI ? aI : []);
+               for (const [uI] of null !== (GI = II.baf2QuestAlso) && void 0 !== GI ? GI : []) {
```

#### 1215. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17530` → after: `L17530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17530) · [Before (L17530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17530)

```diff
-           else if (FF === Uy.l) GF.onMoves(LF);
+           else if (II === ae.j) cI.onMoves(LI);
```

#### 1216. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17532` → after: `L17532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17532) · [Before (L17532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17532)

```diff
-           else if ("baf2Labels" === FF) IF.rA(LF);
+           else if ("baf2Labels" === II) OI.vT(LI);
```

#### 1217. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17536` → after: `L17536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17536) · [Before (L17536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17536)

```diff
-           }), (0, EV.C)();
+           }), (0, AX.x)();
```

#### 1218. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17543` → after: `L17543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17543) · [Before (L17543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17543)

```diff
-               const LF = ZV.e.stack(),
+               const LI = KX.h.stack(),
```

#### 1219. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17548-L17550` → after: `L17548-L17550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17548-L17550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17548-L17550) · [Before (L17548-L17550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17548-L17550)

```diff
-                   panel: null !== (xF = null === (TF = pF.get()) || void 0 === TF ? void 0 : TF.kind) && void 0 !== xF ? xF : null,
-                   inGameMenu: (0, pV.w)(LF),
-                   everythingMenu: (0, pV.j)(LF, Ly.m.SHOP) ? "shop" : (0, pV.f)(LF) ? "other" : null,
+                   panel: null !== (PI = null === (bI = SI.get()) || void 0 === bI ? void 0 : bI.kind) && void 0 !== PI ? PI : null,
+                   inGameMenu: (0, SX.t)(LI),
+                   everythingMenu: (0, SX.i)(LI, Le.r.SHOP) ? "shop" : (0, SX.f)(LI) ? "other" : null,
```

#### 1220. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17552` → after: `L17552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17552) · [Before (L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17552)

```diff
-                 }).everythingMenu && (!!NL.focusInvite || "islands" === NL.panel && "clientGame" === NL.inGameMenu || !(NL.nowMs - NL.reaskedAtMs < wV.c) && (NL.nowMs - NL.askedAtMs < wV.c ? "core" === NL.panel && "clientGame" === NL.inGameMenu && null === NL.everythingMenu : "sh … [truncated]
+                 }).everythingMenu && (!!uL.focusInvite || "islands" === uL.panel && "clientGame" === uL.inGameMenu || !(uL.nowMs - uL.reaskedAtMs < dX.b) && (uL.nowMs - uL.askedAtMs < dX.b ? "core" === uL.panel && "clientGame" === uL.inGameMenu && null === uL.everythingMenu : "sh … [truncated]
```

#### 1221. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17555` → after: `L17555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17555) · [Before (L17555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17555)

```diff
-             const yF = (ZL = FF.baf2IslandsOpen, pL = "islands" === (null === (YF = pF.get()) || void 0 === YF ? void 0 : YF.kind), uL = aL, HL = Date.now(), ZL && !pL && HL - uL < wV.c);
+             const eI = (KL = II.baf2IslandsOpen, SL = "islands" === (null === (gI = SI.get()) || void 0 === gI ? void 0 : gI.kind), fL = CL, GL = Date.now(), KL && !SL && GL - fL < dX.b);
```

#### 1222. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17564` → after: `L17564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17564) · [Before (L17564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17564)

```diff
-               })), FF.baf2IslandsOpen) "clientGame" !== (null === (dF = ZV.e.topDialog()) || void 0 === dF ? void 0 : dF.menu) && (0, UV.f)(), (0, EV.C)()
+               })), II.baf2IslandsOpen) "clientGame" !== (null === (oI = KX.h.topDialog()) || void 0 === oI ? void 0 : oI.menu) && (0, aX.l)(), (0, AX.x)()
```

#### 1223. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17572` → after: `L17572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17572) · [Before (L17572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17572)

```diff
-             }), (0, EV.C)()) : "transfer" === (null === (EL = pF.get()) || void 0 === EL ? void 0 : EL.kind) && (0, EV.k)()
+             }), (0, AX.x)()) : "transfer" === (null === (AL = SI.get()) || void 0 === AL ? void 0 : AL.kind) && (0, AX.m)()
```

#### 1224. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17575-L17576` → after: `L17575-L17576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17575-L17576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17575-L17576) · [Before (L17575-L17576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17575-L17576)

```diff
-             fF.dropHeld(), null !== pF.get() && tL(), "inventory" === (null === (VL = ZV.e.topDialog()) || void 0 === VL ? void 0 : VL.menu) && (0, UV.f)()
-           } else "baf2Arc" === FF ? AL.rA(eF, LF) : "baf2Blade" === FF ? CL.onBlade(eF, LF) : "baf2JetFlame" === FF ? JL.rA(eF, LF) : "baf2GearPower" === FF && GL.rA(LF);
+             sI.dropHeld(), null !== SI.get() && WL(), "inventory" === (null === (XL = KX.h.topDialog()) || void 0 === XL ? void 0 : XL.menu) && (0, aX.l)()
+           } else "baf2Arc" === II ? TL.vT(JI, LI) : "baf2Blade" === II ? HL.onBlade(JI, LI) : "baf2JetFlame" === II ? vL.vT(JI, LI) : "baf2GearPower" === II && cL.vT(LI);
```

#### 1225. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17583` → after: `L17583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17583) · [Before (L17583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17583)

```diff
-   65453: (FF, LF, yF) => {
+   65558: (II, LI, eI) => {
```

#### 1226. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17586` → after: `L17586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17586) · [Before (L17586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17586)

```diff
-       i: () => pF
+       h: () => SI
```

#### 1227. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17588-L17590` → after: `L17588-L17590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17588-L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17588-L17590) · [Before (L17588-L17590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17588-L17590)

```diff
-     var EF = yF(439),
-       VF = yF(39312),
-       UF = yF(6283);
+     var AI = eI(441),
+       XI = eI(39211),
+       aI = eI(6120);
```

#### 1228. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17593-L17594` → after: `L17593-L17594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17593-L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17593-L17594) · [Before (L17593-L17594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17593-L17594)

```diff
-       const LF = (0, UF.e)(FF);
-       return (0, EF.Gb)(FF, void 0 === LF ? void 0 : (0, VF.displayNameOf)(LF))
+       const LI = (0, aI.d)(II);
+       return (0, AI.Lb)(II, void 0 === LI ? void 0 : (0, XI.displayNameOf)(LI))
```

#### 1229. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17601` → after: `L17601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17601) · [Before (L17601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17601)

```diff
-   65486: (FF, LF, yF) => {
+   65602: (II, LI, eI) => {
```

#### 1230. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17640` → after: `L17640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17640) · [Before (L17640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17640)

```diff
-   65455: (FF, LF, yF) => {
+   65562: (II, LI, eI) => {
```

#### 1231. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17642` → after: `L17642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17642) · [Before (L17642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17642)

```diff
-       d: () => UF,
+       e: () => aI,
```

#### 1232. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17644` → after: `L17644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17644) · [Before (L17644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17644)

```diff
-       i: () => ZF
+       l: () => KI
```

#### 1233. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17646` → after: `L17646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17646) · [Before (L17646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17646)

```diff
-     var EF = yF(1087);
+     var AI = eI(1126);
```

#### 1234. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17654` → after: `L17654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17654) · [Before (L17654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17654)

```diff
-       return (0, EF.i)(VF, FF)
+       return (0, AI.h)(XI, II)
```

#### 1235. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17661` → after: `L17661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17661) · [Before (L17661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17661)

```diff
-   65492: (FF, LF, yF) => {
+   65611: (II, LI, eI) => {
```

#### 1236. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17665-L17666` → after: `L17665-L17666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17665-L17666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17665-L17666) · [Before (L17665-L17666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17665-L17666)

```diff
-     var EF = yF(870),
-       VF = yF(54216);
+     var AI = eI(896),
+       XI = eI(54248);
```

#### 1237. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17680-L17681` → after: `L17680-L17681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17680-L17681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17680-L17681) · [Before (L17680-L17681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17680-L17681)

```diff
-         Sp: .5,
-         xyF: !1
+         gS: .5,
+         ceI: !1
```

#### 1238. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17694-L17695` → after: `L17694-L17695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17694-L17695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17694-L17695) · [Before (L17694-L17695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17694-L17695)

```diff
-         Sp: .5,
-         xyF: !1
+         gS: .5,
+         ceI: !1
```

#### 1239. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17699-L17700` → after: `L17699-L17700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17699-L17700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17699-L17700) · [Before (L17699-L17700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17699-L17700)

```diff
-           width: EF.g.jC,
-           height: EF.g.YC
+           width: AI.i.bH,
+           height: AI.i.kH
```

#### 1240. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17703-L17704` → after: `L17703-L17704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17703-L17704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17703-L17704) · [Before (L17703-L17704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17703-L17704)

```diff
-           width: EF.g.jC + .4,
-           height: EF.g.YC + .6
+           width: AI.i.bH + .4,
+           height: AI.i.kH + .6
```

#### 1241. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17706-L17709` → after: `L17706-L17709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17706-L17709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17706-L17709) · [Before (L17706-L17709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17706-L17709)

```diff
-         eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
-         rideHeight: EF.g.YC - .3,
-         Sp: .5,
-         xyF: !1
+         eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
+         rideHeight: AI.i.kH - .3,
+         gS: .5,
+         ceI: !1
```

#### 1242. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17722-L17723` → after: `L17722-L17723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17722-L17723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17722-L17723) · [Before (L17722-L17723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17722-L17723)

```diff
-         Sp: .5,
-         xyF: !1
+         gS: .5,
+         ceI: !1
```

#### 1243. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17736-L17737` → after: `L17736-L17737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17736-L17737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17736-L17737) · [Before (L17736-L17737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17736-L17737)

```diff
-         Sp: .5,
-         xyF: !1
+         gS: .5,
+         ceI: !1
```

#### 1244. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17750-L17751` → after: `L17750-L17751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17750-L17751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17750-L17751) · [Before (L17750-L17751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17750-L17751)

```diff
-         Sp: .5,
-         xyF: !1
+         gS: .5,
+         ceI: !1
```

#### 1245. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17764-L17765` → after: `L17764-L17765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17764-L17765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17764-L17765) · [Before (L17764-L17765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17764-L17765)

```diff
-         Sp: .5,
-         xyF: !1
+         gS: .5,
+         ceI: !1
```

#### 1246. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17771-L17772` → after: `L17771-L17772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17771-L17772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17771-L17772) · [Before (L17771-L17772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17771-L17772)

```diff
-             width: EF.g.jC,
-             height: EF.g.YC
+             width: AI.i.bH,
+             height: AI.i.kH
```

#### 1247. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17775-L17776` → after: `L17775-L17776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17775-L17776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17775-L17776) · [Before (L17775-L17776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17775-L17776)

```diff
-             width: EF.g.jC + .4,
-             height: EF.g.YC + .6
+             width: AI.i.bH + .4,
+             height: AI.i.kH + .6
```

#### 1248. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17778-L17781` → after: `L17778-L17781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17778-L17781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17778-L17781) · [Before (L17778-L17781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17778-L17781)

```diff
-           eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
-           rideHeight: EF.g.YC - .1,
-           Sp: VF.d.Sp,
-           xyF: !0
+           eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
+           rideHeight: AI.i.kH - .1,
+           gS: XI.e.gS,
+           ceI: !0
```

#### 1249. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17797-L17798` → after: `L17797-L17798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17797-L17798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17797-L17798) · [Before (L17797-L17798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17797-L17798)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1250. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17811-L17812` → after: `L17811-L17812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17811-L17812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17811-L17812) · [Before (L17811-L17812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17811-L17812)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1251. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17825-L17826` → after: `L17825-L17826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17825-L17826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17825-L17826) · [Before (L17825-L17826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17825-L17826)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1252. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17839-L17840` → after: `L17839-L17840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17839-L17840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17839-L17840) · [Before (L17839-L17840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17839-L17840)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1253. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17854-L17855` → after: `L17854-L17855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17854-L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17854-L17855) · [Before (L17854-L17855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17854-L17855)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1254. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17868-L17869` → after: `L17868-L17869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17868-L17869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17868-L17869) · [Before (L17868-L17869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17868-L17869)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1255. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17885-L17886` → after: `L17885-L17886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17885-L17886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17885-L17886) · [Before (L17885-L17886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17885-L17886)

```diff
-             width: EF.g.jC,
-             height: EF.g.YC
+             width: AI.i.bH,
+             height: AI.i.kH
```

#### 1256. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17889` → after: `L17889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17889) · [Before (L17889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17889)

```diff
-             width: EF.g.jC + .4,
+             width: AI.i.bH + .4,
```

#### 1257. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17894-L17895` → after: `L17894-L17895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17894-L17895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17894-L17895) · [Before (L17894-L17895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17894-L17895)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1258. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17910-L17911` → after: `L17910-L17911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17910-L17911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17910-L17911) · [Before (L17910-L17911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17910-L17911)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1259. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17925-L17926` → after: `L17925-L17926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17925-L17926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17925-L17926) · [Before (L17925-L17926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17925-L17926)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1260. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17940-L17941` → after: `L17940-L17941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17940-L17941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17940-L17941) · [Before (L17940-L17941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17940-L17941)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1261. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17961-L17962` → after: `L17961-L17962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17961-L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17961-L17962) · [Before (L17961-L17962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17961-L17962)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1262. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17976-L17977` → after: `L17976-L17977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17976-L17977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17976-L17977) · [Before (L17976-L17977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17976-L17977)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1263. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17990-L17991` → after: `L17990-L17991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17990-L17991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17990-L17991) · [Before (L17990-L17991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17990-L17991)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1264. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17995-L17996` → after: `L17995-L17996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17995-L17996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17995-L17996) · [Before (L17995-L17996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17995-L17996)

```diff
-             width: EF.g.jC,
-             height: EF.g.YC
+             width: AI.i.bH,
+             height: AI.i.kH
```

#### 1265. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L17999-L18000` → after: `L17999-L18000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R17999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L17999-L18000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17999-L18000) · [Before (L17999-L18000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L17999-L18000)

```diff
-             width: EF.g.jC + .4,
-             height: EF.g.YC + .6
+             width: AI.i.bH + .4,
+             height: AI.i.kH + .6
```

#### 1266. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18002-L18005` → after: `L18002-L18005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18002-L18005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18002-L18005) · [Before (L18002-L18005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18002-L18005)

```diff
-           eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
-           rideHeight: EF.g.YC - .1,
-           Sp: .5,
-           xyF: !1
+           eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
+           rideHeight: AI.i.kH - .1,
+           gS: .5,
+           ceI: !1
```

#### 1267. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18018-L18019` → after: `L18018-L18019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18018-L18019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18018-L18019) · [Before (L18018-L18019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18018-L18019)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1268. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18023-L18024` → after: `L18023-L18024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18023-L18024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18023-L18024) · [Before (L18023-L18024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18023-L18024)

```diff
-             width: EF.g.jC,
-             height: EF.g.YC
+             width: AI.i.bH,
+             height: AI.i.kH
```

#### 1269. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18027-L18028` → after: `L18027-L18028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18027-L18028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18027-L18028) · [Before (L18027-L18028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18027-L18028)

```diff
-             width: EF.g.jC + .4,
-             height: EF.g.YC + .6
+             width: AI.i.bH + .4,
+             height: AI.i.kH + .6
```

#### 1270. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18030-L18033` → after: `L18030-L18033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18030-L18033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18030-L18033) · [Before (L18030-L18033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18030-L18033)

```diff
-           eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
-           rideHeight: EF.g.YC - .1,
-           Sp: .5,
-           xyF: !1
+           eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
+           rideHeight: AI.i.kH - .1,
+           gS: .5,
+           ceI: !1
```

#### 1271. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18046-L18047` → after: `L18046-L18047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18046-L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18046-L18047) · [Before (L18046-L18047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18046-L18047)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1272. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18060-L18061` → after: `L18060-L18061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18060-L18061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18060-L18061) · [Before (L18060-L18061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18060-L18061)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1273. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18074-L18075` → after: `L18074-L18075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18074-L18075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18074-L18075) · [Before (L18074-L18075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18074-L18075)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1274. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18088-L18089` → after: `L18088-L18089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18088-L18089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18088-L18089) · [Before (L18088-L18089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18088-L18089)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1275. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18102-L18103` → after: `L18102-L18103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18102-L18103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18102-L18103) · [Before (L18102-L18103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18102-L18103)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1276. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18116-L18117` → after: `L18116-L18117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18116-L18117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18116-L18117) · [Before (L18116-L18117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18116-L18117)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1277. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18130-L18131` → after: `L18130-L18131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18130-L18131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18130-L18131) · [Before (L18130-L18131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18130-L18131)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1278. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18144-L18145` → after: `L18144-L18145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18144-L18145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18144-L18145) · [Before (L18144-L18145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18144-L18145)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1279. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18167-L18168` → after: `L18167-L18168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18167-L18168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18167-L18168) · [Before (L18167-L18168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18167-L18168)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1280. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18181-L18182` → after: `L18181-L18182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18181-L18182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18181-L18182) · [Before (L18181-L18182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18181-L18182)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1281. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18195-L18196` → after: `L18195-L18196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18195-L18196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18195-L18196) · [Before (L18195-L18196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18195-L18196)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1282. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18209-L18210` → after: `L18209-L18210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18209-L18210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18209-L18210) · [Before (L18209-L18210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18209-L18210)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1283. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18223-L18224` → after: `L18223-L18224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18223-L18224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18223-L18224) · [Before (L18223-L18224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18223-L18224)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1284. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18238-L18239` → after: `L18238-L18239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18238-L18239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18238-L18239) · [Before (L18238-L18239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18238-L18239)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1285. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18261-L18262` → after: `L18261-L18262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18261-L18262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18261-L18262) · [Before (L18261-L18262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18261-L18262)

```diff
-           Sp: .5,
-           xyF: !1
+           gS: .5,
+           ceI: !1
```

#### 1286. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L18270` → after: `L18270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R18270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L18270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18270) · [Before (L18270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L18270)

```diff
-   9838: (FF, LF, yF) => {
+   9678: (II, LI, eI) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (188 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4)

```diff
-   65478: (FF, LF, yF) => {
+   65595: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6)

```diff
-       e: () => ZF
+       b: () => KI
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8)

```diff
-     var EF = yF(45386);
+     var AI = eI(45210);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L17)

```diff
-         const LF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.count++;
+         const LI = null !== (II = this.free.pop()) && void 0 !== II ? II : this.count++;
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L74)

```diff
-   65501: (FF, LF, yF) => {
+   65621: (II, LI, eI) => {
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L84)

```diff
-         UF = null !== (yF = VF.stripStart) && void 0 !== yF ? yF : 0;
+         aI = null !== (eI = XI.stripStart) && void 0 !== eI ? eI : 0;
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L131-L133` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L131-L133) · [Before (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L131-L133)

```diff
-     var AF = yF(70),
-       CF = yF(4263),
-       JF = yF(9845);
+     var TI = eI(73),
+       HI = eI(4155),
+       vI = eI(9683);
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L259)

```diff
-           const yF = null !== (LF = this.api.getDrawnHeading(this.playerId)) && void 0 !== LF ? LF : 0,
+           const eI = null !== (LI = this.api.getDrawnHeading(this.playerId)) && void 0 !== LI ? LI : 0,
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L294-L295` → after: `L294-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L294-L295) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L294-L295)

```diff
-                 const pF = JF.g[0] - FF * yF,
-                   uF = JF.g[2] - ZF * yF;
+                 const SI = vI.i[0] - II * eI,
+                   fI = vI.i[2] - KI * eI;
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L390)

```diff
-         for (const [EF, VF, UF] of null !== (LF = FF.add) && void 0 !== LF ? LF : []) {
+         for (const [AI, XI, aI] of null !== (LI = II.add) && void 0 !== LI ? LI : []) {
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L394)

```diff
-         for (const EF of null !== (yF = FF.del) && void 0 !== yF ? yF : []) {
+         for (const AI of null !== (eI = II.del) && void 0 !== eI ? eI : []) {
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L408)

```diff
-           for (const LF of FF) LF.tr();
+           for (const LI of II) LI.iy();
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L549)

```diff
-             const VF = 3 === Math.abs(LF) ? EF : yF;
+             const XI = 3 === Math.abs(LI) ? AI : eI;
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L572) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L572)

```diff
-           const pF = ZF % 2 === 0 ? LF : yF;
+           const SI = KI % 2 === 0 ? LI : eI;
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L891)

```diff
-         }), eF) && (eF.__carDashShadows = (null !== (ZF = eF.__carDashShadows) && void 0 !== ZF ? ZF : 0) + 1)
+         }), JI) && (JI.__carDashShadows = (null !== (KI = JI.__carDashShadows) && void 0 !== KI ? KI : 0) + 1)
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1100` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1100) · [Before (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1100)

```diff
-           rgb: uF ? aL : wL
+           rgb: fI ? CL : dL
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1254` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1254) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1254)

```diff
-         rgb: rF % 2 === 0 ? LF ? KF("#e03131") : uF : LF ? KF("#f8f9fa") : UF
+         rgb: yI % 2 === 0 ? LI ? ZI("#e03131") : fI : LI ? ZI("#f8f9fa") : aI
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1299` → after: `L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1299) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1299)

```diff
-         VF = FF < 0 ? 1.15 - EF : EF - 2.65;
+         XI = II < 0 ? 1.15 - AI : AI - 2.65;
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1314` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1314) · [Before (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1314)

```diff
-         const yF = FF < 0 ? .9 - LF : LF - 2.9;
+         const eI = II < 0 ? .9 - LI : LI - 2.9;
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1543` → after: `L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1543) · [Before (L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1543)

```diff
-                 const VF = LF < yF ? `${LF},${yF}` : `${yF},${LF}`;
+                 const XI = LI < eI ? `${LI},${eI}` : `${eI},${LI}`;
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1675` → after: `L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1675) · [Before (L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1675)

```diff
-         const FF = (null !== (UF = null === EF || void 0 === EF ? void 0 : EF[ZF]) && void 0 !== UF ? UF : yF) / 2,
+         const II = (null !== (aI = null === AI || void 0 === AI ? void 0 : AI[KI]) && void 0 !== aI ? aI : eI) / 2,
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1853` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1853) · [Before (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1853)

```diff
-               }(LF, VF.height, VF.ragged, EF, null !== (ZF = VF.skirt) && void 0 !== ZF ? ZF : 0), KF(VF.colour), VF.alpha);
+               }(LI, XI.height, XI.ragged, AI, null !== (KI = XI.skirt) && void 0 !== KI ? KI : 0), ZI(XI.colour), XI.alpha);
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1950` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1950) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1950)

```diff
-         if (this.nextMs -= yF, this.nextMs <= 0 && (this.nextMs = Fy[0] + this.random() * Fy[1], this.launch(this.EJ())), this.showerInMs -= yF, this.showerInMs <= 0 && !this.shower && this.startShower(), this.shower && (this.shower.nextMs -= yF, this.shower.nextMs <= 0)) {
+         if (this.nextMs -= eI, this.nextMs <= 0 && (this.nextMs = Ie[0] + this.random() * Ie[1], this.launch(this.Xv())), this.showerInMs -= eI, this.showerInMs <= 0 && !this.shower && this.startShower(), this.shower && (this.shower.nextMs -= eI, this.shower.nextMs <= 0)) {
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L1996-L1997` → after: `L1996-L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1996-L1997) · [Before (L1996-L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L1996-L1997)

```diff
-           UF = null !== (yF = null !== (EF = "fireball" === FF && this.fireball && !this.fireball.live ? this.fireball : void 0) && void 0 !== EF ? EF : "green" === FF ? VF(this.greens) : void 0) && void 0 !== yF ? yF : VF(this.whites);
-         UF && (UF.live = !0, UF.at = 0, UF.mirror = null !== LF && void 0 !== LF ? LF : this.random() < .5 ? -1 : 1, UF.offset = [(this.random() - .5) * (void 0 === LF ? 24 : 40), 6 * (this.random() - .5), 0])
+           aI = null !== (eI = null !== (AI = "fireball" === II && this.fireball && !this.fireball.live ? this.fireball : void 0) && void 0 !== AI ? AI : "green" === II ? XI(this.greens) : void 0) && void 0 !== eI ? eI : XI(this.whites);
+         aI && (aI.live = !0, aI.at = 0, aI.mirror = null !== LI && void 0 !== LI ? LI : this.random() < .5 ? -1 : 1, aI.offset = [(this.random() - .5) * (void 0 === LI ? 24 : 40), 6 * (this.random() - .5), 0])
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2721` → after: `L2721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2721) · [Before (L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2721)

```diff
-                   return [1.07 * LF, yF < 0 ? yF : yF + .004]
+                   return [1.07 * LI, eI < 0 ? eI : eI + .004]
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2913` → after: `L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2913) · [Before (L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2913)

```diff
-         FF.at[0] = LF[0] + VF * (20 + 130 * this.random()), FF.at[1] = 84 + (null !== (EF = Oy[this.kind].cloudLift) && void 0 !== EF ? EF : 0) + 24 * this.random(), FF.at[2] = yF
+         II.at[0] = LI[0] + XI * (20 + 130 * this.random()), II.at[1] = 84 + (null !== (AI = qe[this.kind].cloudLift) && void 0 !== AI ? AI : 0) + 24 * this.random(), II.at[2] = eI
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2932` → after: `L2932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2932) · [Before (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2932)

```diff
-     var Yy = yF(3889);
+     var ge = eI(3831);
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2957` → after: `L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2957) · [Before (L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2957)

```diff
-         blendMode: Yy.c.Add
+         blendMode: ge.d.Add
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L2983` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2983) · [Before (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L2983)

```diff
-     var FE = yF(65478);
+     var IA = eI(65595);
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3046` → after: `L3046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3046) · [Before (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3046)

```diff
-         VF = EF < 1 ? .45 + .3 * EF : EE + .25 * yF,
+         XI = AI < 1 ? .45 + .3 * AI : AA + .25 * eI,
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3290-L3292` → after: `L3290-L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3290-L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3290-L3292) · [Before (L3290-L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3290-L3292)

```diff
-         this.carZ = FF, this.boxes.length = 0, this.lamps.length = 0, this.eye = this.lampEye.next(LF), this.eye && (ZE(this.boxes, yF, EF - .1, FF, ...fE), ZE(this.boxes, yF, EF - .1, FF, ...tE)), this.heads.tr(), this.tails.tr(), this.headHalos.tr(), this.tailHalos.tr();
-         for (const VF of this.beams) VF.tr();
-         for (const VF of this.all()) VF.tr()
+         this.carZ = II, this.boxes.length = 0, this.lamps.length = 0, this.eye = this.lampEye.next(LI), this.eye && (KA(this.boxes, eI, AI - .1, II, ...sA), KA(this.boxes, eI, AI - .1, II, ...WA)), this.heads.iy(), this.tails.iy(), this.headHalos.iy(), this.tailHalos.iy();
+         for (const XI of this.beams) XI.iy();
+         for (const XI of this.all()) XI.iy()
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3295` → after: `L3295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3295) · [Before (L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3295)

```diff
-         for (const LF of this.ownPools) LF.tr();
+         for (const LI of this.ownPools) LI.iy();
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3352` → after: `L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3352) · [Before (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3352)

```diff
-         const [UF, ZF, pF] = FF.endsWith("Kart") ? gE : XE;
+         const [aI, KI, SI] = II.endsWith("Kart") ? UA : FA;
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3395` → after: `L3395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3395) · [Before (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3395)

```diff
-         for (const pF of UF) pF.tr();
+         for (const SI of aI) SI.iy();
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3456` → after: `L3456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3456) · [Before (L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3456)

```diff
-               return FF.endsWith("Kart") ? BE : "INTERNAL_MESH_Car" === FF ? oE : "INTERNAL_MESH_Truck" === FF ? sE : null
+               return II.endsWith("Kart") ? EA : "INTERNAL_MESH_Car" === II ? xA : "INTERNAL_MESH_Truck" === II ? YA : null
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3459-L3460` → after: `L3459-L3460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3459-L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3459-L3460) · [Before (L3459-L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3459-L3460)

```diff
-             ZF = (0, JF.n)(FF % 5),
-             pF = null !== (NF = null === UF || void 0 === UF ? void 0 : UF.kindOf(ZF)) && void 0 !== NF ? NF : null;
+             KI = (0, vI.q)(II % 5),
+             SI = null !== (uI = null === aI || void 0 === aI ? void 0 : aI.kindOf(KI)) && void 0 !== uI ? uI : null;
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3491` → after: `L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3491) · [Before (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3491)

```diff
-         const yF = `${FF?"o":"s"}${LF}`;
+         const eI = `${II?"o":"s"}${LI}`;
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3493` → after: `L3493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3493) · [Before (L3493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3493)

```diff
-         return EF || (EF = new FE.e(this.api, {
+         return AI || (AI = new IA.b(this.api, {
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3517` → after: `L3517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3517) · [Before (L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3517)

```diff
-       return uF < 4 ? uF : 1 / 0
+       return fI < 4 ? fI : 1 / 0
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3528` → after: `L3528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3528) · [Before (L3528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3528)

```diff
-         this.lane = -1, this.hold = 0, this.holdV = 0, this.UW = 0
+         this.lane = -1, this.hold = 0, this.holdV = 0, this.lD = 0
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3531` → after: `L3531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3531) · [Before (L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3531)

```diff
-         this.lane = -1, this.hold = 0, this.holdV = 0, this.UW = 0
+         this.lane = -1, this.hold = 0, this.holdV = 0, this.lD = 0
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3540` → after: `L3540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3540) · [Before (L3540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3540)

```diff
-           return !(HF < 2 && LF >= 2 && HF !== this.lane) || NF === 1 / 0 && pF ? NF : 0
+           return !(GI < 2 && LI >= 2 && GI !== this.lane) || uI === 1 / 0 && SI ? uI : 0
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3562-L3564` → after: `L3562-L3564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3562-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3562-L3564) · [Before (L3562-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3562-L3564)

```diff
-         this.UW += Math.max(-45 * EF, Math.min(45 * EF, VF - this.UW));
-         const UF = FF + this.UW * EF;
-         return (LF - FF) * (LF - UF) < 0 ? (this.UW = 0, LF) : UF
+         this.lD += Math.max(-45 * AI, Math.min(45 * AI, XI - this.lD));
+         const aI = II + this.lD * AI;
+         return (LI - II) * (LI - aI) < 0 ? (this.lD = 0, LI) : aI
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3659` → after: `L3659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3659) · [Before (L3659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3659)

```diff
-           cop: new FE.e(FF, {
+           cop: new IA.b(II, {
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3663` → after: `L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3663) · [Before (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3663)

```diff
-           ghost: new FE.e(FF, {
+           ghost: new IA.b(II, {
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3667` → after: `L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3667) · [Before (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3667)

```diff
-           guide: new FE.e(FF, {
+           guide: new IA.b(II, {
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3721) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3721)

```diff
-         !FF || this.state && this.state.kind === FF.kind || (this.x = "cop" === FF.kind ? LF : FF.x, this.resetPlacement(), this.release());
+         !II || this.state && this.state.kind === II.kind || (this.x = "cop" === II.kind ? LI : II.x, this.resetPlacement(), this.release());
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3724` → after: `L3724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3724) · [Before (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3724)

```diff
-         (this.ramAt = VF ? null !== (EF = this.ramAt) && void 0 !== EF ? EF : this.nowMs : null, FF && this.state && this.state.kind === FF.kind && null !== this.drawnZ && Math.abs(this.drawnZ - FF.z) < 25) ? this.offset = this.drawnZ - FF.z: (this.offset = 0, this.speed = null ! … [truncated]
+         (this.ramAt = XI ? null !== (AI = this.ramAt) && void 0 !== AI ? AI : this.nowMs : null, II && this.state && this.state.kind === II.kind && null !== this.drawnZ && Math.abs(this.drawnZ - II.z) < 25) ? this.offset = this.drawnZ - II.z: (this.offset = 0, this.speed = null ! … [truncated]
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3743` → after: `L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3743) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3743)

```diff
-           const FF = Math.min(1, (this.nowMs - (null !== (rF = this.ramAt) && void 0 !== rF ? rF : this.nowMs)) / (null !== (AF = NF.inMs) && void 0 !== AF ? AF : 2e3));
+           const II = Math.min(1, (this.nowMs - (null !== (yI = this.ramAt) && void 0 !== yI ? yI : this.nowMs)) / (null !== (TI = uI.inMs) && void 0 !== TI ? TI : 2e3));
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3765` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3765) · [Before (L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3765)

```diff
-           pF = this.dodge.steer(yF + VF(HF), uF, HF, GF, CF, EF, (FF => this.walled(yF + lE[FF], HF, VF)), 135 - (HF - LF[2]) >= 4 * (GF + .45 * (null !== (bF = null === JF || void 0 === JF ? void 0 : JF.v) && void 0 !== bF ? bF : GF))), this.x = this.dodge.moveX(this.x, pF, FF)
+           SI = this.dodge.steer(eI + XI(GI), fI, GI, cI, HI, AI, (II => this.walled(eI + RA[II], GI, XI)), 135 - (GI - LI[2]) >= 4 * (cI + .45 * (null !== (BI = null === vI || void 0 === vI ? void 0 : vI.v) && void 0 !== BI ? BI : cI))), this.x = this.dodge.moveX(this.x, SI, II)
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3811-L3812` → after: `L3811-L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3811-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3811-L3812) · [Before (L3811-L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3811-L3812)

```diff
-                 anchor: [this.x + 1.3 * (null !== (aF = UF.blink) && void 0 !== aF ? aF : 0), FF + 1.6, ZF - 2.6],
-                 visible: LF && 0 !== (null !== (RF = UF.blink) && void 0 !== RF ? RF : 0)
+                 anchor: [this.x + 1.3 * (null !== (CI = aI.blink) && void 0 !== CI ? CI : 0), II + 1.6, KI - 2.6],
+                 visible: LI && 0 !== (null !== (wI = aI.blink) && void 0 !== wI ? wI : 0)
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3914` → after: `L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3914) · [Before (L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3914)

```diff
-             const FF = this.kindsFor(ZF.ratio < 0, null !== (LF = ZF.scale) && void 0 !== LF ? LF : 1).kindOf(ZF.item);
+             const II = this.kindsFor(KI.ratio < 0, null !== (LI = KI.scale) && void 0 !== LI ? LI : 1).kindOf(KI.item);
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3938` → after: `L3938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3938) · [Before (L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3938)

```diff
-           this.carLights.lit = FF.on, this.carLights.shaded = FF.on && (null !== (yF = FF.shade) && void 0 !== yF ? yF : 1) >= 1, this.carLights.darkness = FF.on ? null !== (EF = FF.shade) && void 0 !== EF ? EF : 1 : 0
+           this.carLights.lit = II.on, this.carLights.shaded = II.on && (null !== (eI = II.shade) && void 0 !== eI ? eI : 1) >= 1, this.carLights.darkness = II.on ? null !== (AI = II.shade) && void 0 !== AI ? AI : 1 : 0
```

#### 54. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3941` → after: `L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3941) · [Before (L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3941)

```diff
-           const LF = null !== (VF = FF.slot) && void 0 !== VF ? VF : "cop" === (null === (UF = FF.rival) || void 0 === UF ? void 0 : UF.kind) ? "behind" : "ahead";
+           const LI = null !== (XI = II.slot) && void 0 !== XI ? XI : "cop" === (null === (aI = II.rival) || void 0 === aI ? void 0 : aI.kind) ? "behind" : "ahead";
```

#### 55. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3944` → after: `L3944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3944) · [Before (L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3944)

```diff
-         else if ("cones" === FF.op) this.coneLamps.rA(FF);
+         else if ("cones" === II.op) this.coneLamps.vT(II);
```

#### 56. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3976` → after: `L3976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3976) · [Before (L3976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3976)

```diff
-         this.blinkers.tr(), this.carLights.tr(LF, EF, this.me[0], this.me[1]), this.drivers.tr(EF);
+         this.blinkers.iy(), this.carLights.iy(LI, AI, this.me[0], this.me[1]), this.drivers.iy(AI);
```

#### 57. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L3989` → after: `L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3989) · [Before (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L3989)

```diff
-           if (null !== this.coastFromMs && null === wF.knockedAt && FF.ratio < 0) wF.holdFrom ??= RF, RF = Math.min(null !== (ZF = wF.heldAt) && void 0 !== ZF ? ZF : RF, eV(RF, GV(wF.holdFrom, LF))), wF.heldAt = RF;
+           if (null !== this.coastFromMs && null === dI.knockedAt && II.ratio < 0) dI.holdFrom ??= wI, wI = Math.min(null !== (KI = dI.heldAt) && void 0 !== KI ? KI : wI, JX(wI, cX(dI.holdFrom, LI))), dI.heldAt = wI;
```

#### 58. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4011` → after: `L4011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4011) · [Before (L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4011)

```diff
-           tF < 1 && (aF += .7 * Math.sin(tF * Math.PI)), this.drivers.place(MF, FF.item, null !== (UF = FF.scale) && void 0 !== UF ? UF : 1, FF.ratio < 0, QF, aF, RF, qF, !gF && null === wF.knockedAt && !fF);
+           WI < 1 && (CI += .7 * Math.sin(WI * Math.PI)), this.drivers.place(zI, II.item, null !== (aI = II.scale) && void 0 !== aI ? aI : 1, II.ratio < 0, pI, CI, wI, mI, !UI && null === dI.knockedAt && !sI);
```

#### 59. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4014` → after: `L4014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4014) · [Before (L4014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4014)

```diff
-             const LF = FF.item.endsWith("Kart") ? uV : FF.item.includes("Truck") ? NV : HV,
+             const LI = II.item.endsWith("Kart") ? fX : II.item.includes("Truck") ? uX : GX,
```

#### 60. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4024` → after: `L4024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4024) · [Before (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4024)

```diff
-           if (fF && !gF) null === XF || void 0 === XF || XF.kind.write(XF.slot, QF, aF + .35 + .09 * Math.sin(this.nowMs / 260 + MF), RF), null === (uF = this.water) || void 0 === uF || uF.hoverCar(QF, aF, RF, FF.ratio < 0, qF), this.carLights.box(FF.item, QF, aF, RF, null !== (A … [truncated]
+           if (sI && !UI) null === FI || void 0 === FI || FI.kind.write(FI.slot, pI, CI + .35 + .09 * Math.sin(this.nowMs / 260 + zI), wI), null === (fI = this.water) || void 0 === fI || fI.hoverCar(pI, CI, wI, II.ratio < 0, mI), this.carLights.box(II.item, pI, CI, wI, null !== (T … [truncated]
```

#### 61. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4027-L4028` → after: `L4027-L4028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4027-L4028) · [Before (L4027-L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4027-L4028)

```diff
-             if (EF.write(vF, QF, aF, RF), null === wF.knockedAt) this.carLights.car(FF.item, QF, aF, RF, null !== (CF = FF.scale) && void 0 !== CF ? CF : 1, FF.ratio < 0);
-             else this.carLights.silhouette(FF.item, QF, aF, RF, null !== (JF = FF.scale) && void 0 !== JF ? JF : 1);
+             if (AI.write(hI, pI, CI, wI), null === dI.knockedAt) this.carLights.car(II.item, pI, CI, wI, null !== (HI = II.scale) && void 0 !== HI ? HI : 1, II.ratio < 0);
+             else this.carLights.silhouette(II.item, pI, CI, wI, null !== (vI = II.scale) && void 0 !== vI ? vI : 1);
```

#### 62. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4030` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4030) · [Before (L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4030)

```diff
-               VF = null === wF.knockedAt ? rF(FF, yF, this.nowMs) || LF : 0;
+               XI = null === dI.knockedAt ? yI(II, eI, this.nowMs) || LI : 0;
```

#### 63. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4032` → after: `L4032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4032) · [Before (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4032)

```diff
-             if (0 !== VF) this.blinkers.pair(FF.item, QF, aF, RF, null !== (GF = FF.scale) && void 0 !== GF ? GF : 1, VF);
+             if (0 !== XI) this.blinkers.pair(II.item, pI, CI, wI, null !== (cI = II.scale) && void 0 !== cI ? cI : 1, XI);
```

#### 64. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4035` → after: `L4035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4035) · [Before (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4035)

```diff
-             if (null === wF.knockedAt && UF && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(FF.item, QF, aF, RF, null !== (eF = FF.scale) && void 0 !== eF ? eF : 1, -1), this.blinkers.pair(FF.item, QF, aF, RF, null !== (bF = FF.scale) && void 0 !== bF ? bF : 1, 1)
+             if (null === dI.knockedAt && aI && Math.floor(this.nowMs / 400) % 2 === 0) this.blinkers.pair(II.item, pI, CI, wI, null !== (JI = II.scale) && void 0 !== JI ? JI : 1, -1), this.blinkers.pair(II.item, pI, CI, wI, null !== (BI = II.scale) && void 0 !== BI ? BI : 1, 1)
```

#### 65. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4068` → after: `L4068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4068) · [Before (L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4068)

```diff
-         return EF || (EF = new FE.e(this.api, {
+         return AI || (AI = new IA.b(this.api, {
```

#### 66. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4091` → after: `L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4091) · [Before (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4091)

```diff
-       return FF >= LF + 8 ? FF : LF + 8 * Math.exp((FF - LF - 8) / 8)
+       return II >= LI + 8 ? II : LI + 8 * Math.exp((II - LI - 8) / 8)
```

#### 67. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4116` → after: `L4116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4116) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4116)

```diff
-         blendMode: Yy.c.Standard,
+         blendMode: ge.d.Standard,
```

#### 68. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4591` → after: `L4591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4591) · [Before (L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4591)

```diff
-         for (const [EF, VF, UF] of null !== (LF = FF.add) && void 0 !== LF ? LF : []) {
+         for (const [AI, XI, aI] of null !== (LI = II.add) && void 0 !== LI ? LI : []) {
```

#### 69. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4600` → after: `L4600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4600) · [Before (L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4600)

```diff
-         for (const [EF, VF, UF, ZF] of null !== (yF = FF.pickups) && void 0 !== yF ? yF : []) {
+         for (const [AI, XI, aI, KI] of null !== (eI = II.pickups) && void 0 !== eI ? eI : []) {
```

#### 70. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4636` → after: `L4636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4636) · [Before (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4636)

```diff
-         for (const ZF of null !== (VF = FF.took) && void 0 !== VF ? VF : []) {
+         for (const KI of null !== (XI = II.took) && void 0 !== XI ? XI : []) {
```

#### 71. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4641` → after: `L4641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4641) · [Before (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4641)

```diff
-         for (const ZF of null !== (UF = FF.del) && void 0 !== UF ? UF : []) {
+         for (const KI of null !== (aI = II.del) && void 0 !== aI ? aI : []) {
```

#### 72. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4753` → after: `L4753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4753) · [Before (L4753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4753)

```diff
-         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.yJ = !1, this.hold = new oV, this.link = void 0, this.link = {
+         }, this.listeners = new Set, this.nextId = 1, this.car = 0, this.carNav = -1, this.levelIndex = 0, this.levelNav = -1, this.levels = [], this.stepTimer = null, this.Av = !1, this.hold = new xX, this.link = void 0, this.link = {
```

#### 73. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4849` → after: `L4849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4849) · [Before (L4849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4849)

```diff
-         this.yJ || (this.hold.stop(), this.client.press(FF))
+         this.Av || (this.hold.stop(), this.client.press(II))
```

#### 74. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4853` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4853) · [Before (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4853)

```diff
-         if (this.yJ) return;
+         if (this.Av) return;
```

#### 75. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4870` → after: `L4870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4870) · [Before (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4870)

```diff
-         if (this.yJ || "level" !== yF.screen || yF.level.warn) return !1;
+         if (this.Av || "level" !== eI.screen || eI.level.warn) return !1;
```

#### 76. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4875-L4876` → after: `L4875-L4876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4875-L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4875-L4876) · [Before (L4875-L4876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4875-L4876)

```diff
-             pF = null !== (EF = ZF[0]) && void 0 !== EF ? EF : 0,
-             uF = null !== (VF = ZF[ZF.length - 1]) && void 0 !== VF ? VF : FF.length - 1,
+             SI = null !== (AI = KI[0]) && void 0 !== AI ? AI : 0,
+             fI = null !== (XI = KI[KI.length - 1]) && void 0 !== XI ? XI : II.length - 1,
```

#### 77. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4885` → after: `L4885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4885) · [Before (L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4885)

```diff
-         if (this.yJ) return;
+         if (this.Av) return;
```

#### 78. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4908` → after: `L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4908) · [Before (L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4908)

```diff
-         if (!this.yJ) {
+         if (!this.Av) {
```

#### 79. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4928` → after: `L4928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4928) · [Before (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4928)

```diff
-           level: "level" === FF.screen && this.levels.length > 0 ? VF(this.levels, this.levelIndex, null !== (LF = FF.level.warn) && void 0 !== LF ? LF : null) : null
+           level: "level" === II.screen && this.levels.length > 0 ? XI(this.levels, this.levelIndex, null !== (LI = II.level.warn) && void 0 !== LI ? LI : null) : null
```

#### 80. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4932` → after: `L4932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4932) · [Before (L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4932)

```diff
-         this.yJ = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
+         this.Av = !0, this.clearStepTimer(), this.hold.stop(), this.listeners.clear()
```

#### 81. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4964-L4969` → after: `L4964-L4969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4964-L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4964-L4969) · [Before (L4964-L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4964-L4969)

```diff
-     var OV = yF(2172),
-       jV = yF(5369),
-       YV = yF(2378),
-       xV = yF(2783),
-       TV = yF(1958),
-       iV = yF(1343);
+     var qX = eI(2089),
+       tX = eI(5250),
+       gX = eI(2294),
+       PX = eI(2706),
+       bX = eI(1880),
+       kX = eI(1336);
```

#### 82. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L4979` → after: `L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R4979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4979) · [Before (L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L4979)

```diff
-         className: `CdBig ${EF}`,
+         className: `CdBig ${AI}`,
```

#### 83. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5009` → after: `L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5009) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5009)

```diff
-           const EF = `+${yF.toLocaleString()}`;
+           const AI = `+${eI.toLocaleString()}`;
```

#### 84. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5036-L5037` → after: `L5036-L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5036-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5036-L5037) · [Before (L5036-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5036-L5037)

```diff
-         className: `CdCoin ${LF}`,
-         children: (0, iV.jsx)(xV.d, {
+         className: `CdCoin ${LI}`,
+         children: (0, kX.jsx)(PX.b, {
```

#### 85. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5053` → after: `L5053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5053) · [Before (L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5053)

```diff
-         className: `CdBar ${VF}`,
+         className: `CdBar ${XI}`,
```

#### 86. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5071` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5071) · [Before (L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5071)

```diff
-         className: `CdPips CdPips-${EF}`,
+         className: `CdPips CdPips-${AI}`,
```

#### 87. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5086) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5086)

```diff
-         className: `CdFStar ${LF}`,
+         className: `CdFStar ${LI}`,
```

#### 88. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5099` → after: `L5099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5099) · [Before (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5099)

```diff
-         className: `CdStarMini ${EF}`,
+         className: `CdStarMini ${AI}`,
```

#### 89. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5132` → after: `L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5132) · [Before (L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5132)

```diff
-       pF && null === NF.current && (NF.current = null !== (rF = null === ZF || void 0 === ZF ? void 0 : ZF.ui) && void 0 !== rF ? rF : null);
+       SI && null === uI.current && (uI.current = null !== (yI = null === KI || void 0 === KI ? void 0 : KI.ui) && void 0 !== yI ? yI : null);
```

#### 90. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5143` → after: `L5143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5143) · [Before (L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5143)

```diff
-       const JF = (0, TV.f)((() => {
+       const vI = (0, bX.c)((() => {
```

#### 91. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5145` → after: `L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5145) · [Before (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5145)

```diff
-         UF || (yF(), NF.current = null, uF(null !== (FF = null === ZF || void 0 === ZF ? void 0 : ZF.link.takeTicket()) && void 0 !== FF ? FF : null))
+         aI || (eI(), uI.current = null, fI(null !== (II = null === KI || void 0 === KI ? void 0 : KI.link.takeTicket()) && void 0 !== II ? II : null))
```

#### 92. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5148)

```diff
-         className: CF ? `${EF} CdWait` : EF,
+         className: HI ? `${AI} CdWait` : AI,
```

#### 93. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5175` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5175) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5175)

```diff
-         className: `CdPill CdPill-${EF} ${VF}`,
+         className: `CdPill CdPill-${AI} ${XI}`,
```

#### 94. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5279` → after: `L5279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5279) · [Before (L5279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5279)

```diff
-                 EF.press(`tab:${LF}`)
+                 AI.press(`tab:${LI}`)
```

#### 95. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5289` → after: `L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5289) · [Before (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5289)

```diff
-               className: `CdBoardRow CdRank${FF.rank}${FF.me?" CdBoardMe":""}`,
+               className: `CdBoardRow CdRank${II.rank}${II.me?" CdBoardMe":""}`,
```

#### 96. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5311` → after: `L5311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5311) · [Before (L5311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5311)

```diff
-               children: ZF.mine ? `${ZF.mine.metres.toLocaleString()} m` : "no run yet"
+               children: KI.mine ? `${KI.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5392` → after: `L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5392) · [Before (L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5392)

```diff
-           "--acc": uF ? GU : yF
+           "--acc": fI ? ca : eI
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5399` → after: `L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5399) · [Before (L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5399)

```diff
-             colour: uF ? GU : yF
+             colour: fI ? ca : eI
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5442` → after: `L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5442) · [Before (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5442)

```diff
-               children: ["NEXT: LEVEL ", null !== (LF = UF.campaignNext) && void 0 !== LF ? LF : 1]
+               children: ["NEXT: LEVEL ", null !== (LI = aI.campaignNext) && void 0 !== LI ? LI : 1]
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5449` → after: `L5449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5449) · [Before (L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5449)

```diff
-           }) : `PLAY LEVEL ${null!==(yF=UF.campaignNext)&&void 0!==yF?yF:1}`,
+           }) : `PLAY LEVEL ${null!==(eI=aI.campaignNext)&&void 0!==eI?eI:1}`,
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5460)

```diff
-           status: UF.pitOpen ? UF.pitReady ? `${UF.pitReady} READY` : "POWER-UPS" : null !== (VF = UF.pitNote) && void 0 !== VF ? VF : "LOCKED",
+           status: aI.pitOpen ? aI.pitReady ? `${aI.pitReady} READY` : "POWER-UPS" : null !== (XI = aI.pitNote) && void 0 !== XI ? XI : "LOCKED",
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5471` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5471) · [Before (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5471)

```diff
-           status: UF.todayRank ? `YOU #${UF.todayRank} ${EF[0]}` : "ALL-TIME BEST",
+           status: aI.todayRank ? `YOU #${aI.todayRank} ${AI[0]}` : "ALL-TIME BEST",
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5487` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5487) · [Before (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5487)

```diff
-         pF = null !== (LF = null === ZF || void 0 === ZF || null === (yF = ZF.mine) || void 0 === yF ? void 0 : yF.rank) && void 0 !== LF ? LF : null;
+         SI = null !== (LI = null === KI || void 0 === KI || null === (eI = KI.mine) || void 0 === eI ? void 0 : eI.rank) && void 0 !== LI ? LI : null;
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5515` → after: `L5515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5515) · [Before (L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5515)

```diff
-                 text: VF.best > 0 ? `${VF.best.toLocaleString()} M` : "SET A BEST!",
+                 text: XI.best > 0 ? `${XI.best.toLocaleString()} M` : "SET A BEST!",
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5562` → after: `L5562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5562) · [Before (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5562)

```diff
-       const ZF = null !== (LF = VF.play) && void 0 !== LF ? LF : null,
+       const KI = null !== (LI = XI.play) && void 0 !== LI ? LI : null,
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5642` → after: `L5642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5642) · [Before (L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5642)

```diff
-         children: [pF ? rF : HF(!0), (0, iV.jsxs)("div", {
+         children: [SI ? yI : GI(!0), (0, kX.jsxs)("div", {
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5655` → after: `L5655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5655) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5655)

```diff
-       const VF = null !== (LF = null === yF || void 0 === yF ? void 0 : yF.rows.slice(0, 3)) && void 0 !== LF ? LF : [],
+       const XI = null !== (LI = null === eI || void 0 === eI ? void 0 : eI.rows.slice(0, 3)) && void 0 !== LI ? LI : [],
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5680` → after: `L5680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5680) · [Before (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5680)

```diff
-             className: `CdTodayRow${1===FF.rank?" CdTodayFirst":""}${FF.rank<=3?` CdTodayRank${FF.rank}`:""}${FF.me?" CdTodayMe":""}`,
+             className: `CdTodayRow${1===II.rank?" CdTodayFirst":""}${II.rank<=3?` CdTodayRank${II.rank}`:""}${II.me?" CdTodayMe":""}`,
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5692` → after: `L5692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5692) · [Before (L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5692)

```diff
-             className: "CdTodayRow CdTodayMe" + (yF.mine && yF.mine.rank <= 3 ? ` CdTodayRank${yF.mine.rank}` : ""),
+             className: "CdTodayRow CdTodayMe" + (eI.mine && eI.mine.rank <= 3 ? ` CdTodayRank${eI.mine.rank}` : ""),
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5701` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5701) · [Before (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5701)

```diff
-               children: yF.mine ? `${yF.mine.metres.toLocaleString()} m` : "no run yet"
+               children: eI.mine ? `${eI.mine.metres.toLocaleString()} m` : "no run yet"
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5721` → after: `L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5721) · [Before (L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5721)

```diff
-         className: `CdQuest${yF?" CdQuestDaily":""}${VF?" CdQuestDone":""}${EF?" CdQuestExtra":""}`,
+         className: `CdQuest${eI?" CdQuestDaily":""}${XI?" CdQuestDone":""}${AI?" CdQuestExtra":""}`,
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5754` → after: `L5754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5754) · [Before (L5754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5754)

```diff
-           backgroundImage: `url(${EF})`
+           backgroundImage: `url(${AI})`
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5801` → after: `L5801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5801) · [Before (L5801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5801)

```diff
-                 animationDelay: `${fU[LF]}ms`
+                 animationDelay: `${sa[LI]}ms`
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5806` → after: `L5806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5806) · [Before (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5806)

```diff
-                 "--at": `${VF}ms`
+                 "--at": `${XI}ms`
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5817` → after: `L5817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5817) · [Before (L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5817)

```diff
-                   animationDelay: `${VF}ms`
+                   animationDelay: `${XI}ms`
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5825-L5827` → after: `L5825-L5827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5825-L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5825-L5827) · [Before (L5825-L5827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5825-L5827)

```diff
-                       "--a": `${yF}deg`,
-                       "--d": `${EF}em`,
-                       "--r": `${UF}deg`,
+                       "--a": `${eI}deg`,
+                       "--d": `${AI}em`,
+                       "--r": `${aI}deg`,
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5829` → after: `L5829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5829) · [Before (L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5829)

```diff
-                       animationDelay: `${VF+LF%3*40}ms`
+                       animationDelay: `${XI+LI%3*40}ms`
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5854` → after: `L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5854) · [Before (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5854)

```diff
-           "--land": `${fU[yF]+tU}ms`
+           "--land": `${sa[eI]+Wa}ms`
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5885` → after: `L5885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5885) · [Before (L5885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5885)

```diff
-       const pF = VF.stars >= 3 && null !== (LF = VF.maxed) && void 0 !== LF ? LF : null,
+       const SI = XI.stars >= 3 && null !== (LI = XI.maxed) && void 0 !== LI ? LI : null,
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5914` → after: `L5914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5914) · [Before (L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5914)

```diff
-         className: `CdResult CdFin${pF?" CdStarsMaxed":""}${"new"===pF?" CdResultMaxed":""}`,
+         className: `CdResult CdFin${SI?" CdStarsMaxed":""}${"new"===SI?" CdResultMaxed":""}`,
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5917` → after: `L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5917) · [Before (L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5917)

```diff
-           "--badge": `${XU}ms`
+           "--badge": `${Fa}ms`
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5943` → after: `L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5943) · [Before (L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5943)

```diff
-             animationDelay: `${GF}ms`
+             animationDelay: `${cI}ms`
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L5956` → after: `L5956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R5956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5956) · [Before (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L5956)

```diff
-                   animationDelay: `${XU}ms`
+                   animationDelay: `${Fa}ms`
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6124` → after: `L6124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6124) · [Before (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6124)

```diff
-             text: null !== (LF = null !== (yF = null === (EF = UF.gate) || void 0 === EF ? void 0 : EF.head) && void 0 !== yF ? yF : UF.head) && void 0 !== LF ? LF : pF.text,
+             text: null !== (LI = null !== (eI = null === (AI = aI.gate) || void 0 === AI ? void 0 : AI.head) && void 0 !== eI ? eI : aI.head) && void 0 !== LI ? LI : SI.text,
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6133` → after: `L6133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6133) · [Before (L6133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6133)

```diff
-               text: `${UF.metres.toLocaleString()}`,
+               text: `${aI.metres.toLocaleString()}`,
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6196` → after: `L6196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6196) · [Before (L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6196)

```diff
-                 ZF.press(`gate:${null!==(FF=null===(LF=UF.gate)||void 0===LF?void 0:LF.fix.id)&&void 0!==FF?FF:""}`)
+                 KI.press(`gate:${null!==(II=null===(LI=aI.gate)||void 0===LI?void 0:LI.fix.id)&&void 0!==II?II:""}`)
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6271` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6271) · [Before (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6271)

```diff
-             else if (zU.has(EF.code)) EF.repeat || yF.press(`warn:${LF.choices[UF.current].id}`);
+             else if (Va.has(AI.code)) AI.repeat || eI.press(`warn:${LI.choices[aI.current].id}`);
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6312` → after: `L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6312) · [Before (L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6312)

```diff
-                   yF.press(`warn:${FF.id}`)
+                   eI.press(`warn:${II.id}`)
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6341` → after: `L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6341) · [Before (L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6341)

```diff
-       return `rgb(${Math.round((yF>>16&255)*LF)}, ${Math.round((yF>>8&255)*LF)}, ${Math.round((255&yF)*LF)})`
+       return `rgb(${Math.round((eI>>16&255)*LI)}, ${Math.round((eI>>8&255)*LI)}, ${Math.round((255&eI)*LI)})`
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6351` → after: `L6351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6351) · [Before (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6351)

```diff
-         wr: pF
+         My: SI
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6356` → after: `L6356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6356) · [Before (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6356)

```diff
-           animationDuration: `${EF}s`
+           animationDuration: `${AI}s`
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6366` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6366) · [Before (L6366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6366)

```diff
-           "--carDashTilt": `${VF}deg`
+           "--carDashTilt": `${XI}deg`
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6370` → after: `L6370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6370) · [Before (L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6370)

```diff
-           children: void 0 === pF ? uF : (0, iV.jsx)("div", {
+           children: void 0 === SI ? fI : (0, kX.jsx)("div", {
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6373` → after: `L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6373) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6373)

```diff
-               transform: `rotateY(${pF}deg)`
+               transform: `rotateY(${SI}deg)`
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6387` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6387) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6387)

```diff
-         transform: `translate3d(${EF*yF}px, ${-VF*yF}px, ${UF*yF}px)`
+         transform: `translate3d(${AI*eI}px, ${-XI*eI}px, ${aI*eI}px)`
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6389-L6390` → after: `L6389-L6390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6389-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6389-L6390) · [Before (L6389-L6390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6389-L6390)

```diff
-         width: `${FF}px`,
-         height: `${yF}px`,
+         width: `${II}px`,
+         height: `${eI}px`,
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6400` → after: `L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6400) · [Before (L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6400)

```diff
-           style: NF(ZF, pF, `translateZ(${uF/2}px)`, sU)
+           style: uI(KI, SI, `translateZ(${fI/2}px)`, Ya)
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6402` → after: `L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6402) · [Before (L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6402)

```diff
-           style: NF(ZF, pF, `rotateY(180deg) translateZ(${uF/2}px)`, SU)
+           style: uI(KI, SI, `rotateY(180deg) translateZ(${fI/2}px)`, ra)
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6404` → after: `L6404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6404) · [Before (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6404)

```diff
-           style: NF(uF, pF, `rotateY(90deg) translateZ(${ZF/2}px)`, lU)
+           style: uI(fI, SI, `rotateY(90deg) translateZ(${KI/2}px)`, Ra)
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6406` → after: `L6406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6406) · [Before (L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6406)

```diff
-           style: NF(uF, pF, `rotateY(-90deg) translateZ(${ZF/2}px)`, OU)
+           style: uI(fI, SI, `rotateY(-90deg) translateZ(${KI/2}px)`, qa)
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6408` → after: `L6408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6408) · [Before (L6408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6408)

```diff
-           style: NF(ZF, uF, `rotateX(90deg) translateZ(${pF/2}px)`, oU)
+           style: uI(KI, fI, `rotateX(90deg) translateZ(${SI/2}px)`, xa)
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6410` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6410) · [Before (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6410)

```diff
-           style: NF(ZF, uF, `rotateX(-90deg) translateZ(${pF/2}px)`, jU)
+           style: uI(KI, fI, `rotateX(-90deg) translateZ(${SI/2}px)`, ta)
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6433` → after: `L6433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6433) · [Before (L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6433)

```diff
-         VF = [FZ([0, -3.2, 0], [7, 1, 9], "#33363b"), FZ([0, -1.4, 0], [8, 2.6, 10], "#868c94"), FZ([-2.6, .9, 0], [3.2, 2, 9.4], LF), FZ([2.6, .9, 0], [3.2, 2, 9.4], LF), FZ([0, 1.2, 0], [2, 2.4, 8], yF), FZ([0, 3, .6], [3.6, 1.4, FF >= 3 ? 5.4 : 4], FF >= 3 ? LF : "#2b2e33"), F … [truncated]
+         XI = [IK([0, -3.2, 0], [7, 1, 9], "#33363b"), IK([0, -1.4, 0], [8, 2.6, 10], "#868c94"), IK([-2.6, .9, 0], [3.2, 2, 9.4], LI), IK([2.6, .9, 0], [3.2, 2, 9.4], LI), IK([0, 1.2, 0], [2, 2.4, 8], eI), IK([0, 3, .6], [3.6, 1.4, II >= 3 ? 5.4 : 4], II >= 3 ? LI : "#2b2e33"), I … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6466` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6466) · [Before (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6466)

```diff
-                 text: `${LF.index+1}/${LF.total}`,
+                 text: `${LI.index+1}/${LI.total}`,
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6641` → after: `L6641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6641) · [Before (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6641)

```diff
-         className: `CdUpgrade CdUpgrade-${LF}`,
+         className: `CdUpgrade CdUpgrade-${LI}`,
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6649` → after: `L6649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6649) · [Before (L6649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6649)

```diff
-             wr: "speed" === LF ? void 0 : -58,
+             My: "speed" === LI ? void 0 : -58,
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6767` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6767) · [Before (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6767)

```diff
-                 children: [(0, iV.jsx)(HZ, {}), " ", yF.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(LF=yF.needs)&&void 0!==LF?LF:yF.index} FIRST`]
+                 children: [(0, kX.jsx)(GK, {}), " ", eI.soon ? "COMING SOON" : `BEAT LEVEL ${null!==(LI=eI.needs)&&void 0!==LI?LI:eI.index} FIRST`]
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6781` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6781) · [Before (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6781)

```diff
-             const UF = (null !== (VF = yF.stripStart) && void 0 !== VF ? VF : 0) + LF;
+             const aI = (null !== (XI = eI.stripStart) && void 0 !== XI ? XI : 0) + LI;
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6783` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6783) · [Before (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6783)

```diff
-               className: `CdLevelTile${UF===yF.index?" Current":""}${FF.open?"":" Locked"}${FF.open&&FF.stars>=3?" Maxed":""}`,
+               className: `CdLevelTile${aI===eI.index?" Current":""}${II.open?"":" Locked"}${II.open&&II.stars>=3?" Maxed":""}`,
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L6898-L6900` → after: `L6898-L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R6898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L6898-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6898-L6900) · [Before (L6898-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L6898-L6900)

```diff
-               VF.current.style.left = uF(NF), UF.current.style.left = uF(rF + LF.fix), "catch" === LF.phase ? (yF = "Coming", HF = "TRAIN COMING!") : NF > LF.zc + 2 ? (yF = "Won", HF = "YOU BEAT IT!") : FF >= 0 ? (yF = "Lead", HF = `YOU LEAD ${FF} m`) : (yF = "Behind", HF = `TRAI … [truncated]
-               const AF = `${yF}:${HF}`;
-               AF !== pF && (pF = AF, EF.current.className = `CdFreight CdFreight${yF}`, ZF.current.textContent = HF)
+               XI.current.style.left = fI(uI), aI.current.style.left = fI(yI + LI.fix), "catch" === LI.phase ? (eI = "Coming", GI = "TRAIN COMING!") : uI > LI.zc + 2 ? (eI = "Won", GI = "YOU BEAT IT!") : II >= 0 ? (eI = "Lead", GI = `YOU LEAD ${II} m`) : (eI = "Behind", GI = `TRAI … [truncated]
+               const TI = `${eI}:${GI}`;
+               TI !== SI && (SI = TI, AI.current.className = `CdFreight CdFreight${eI}`, KI.current.textContent = GI)
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7005` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7005) · [Before (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7005)

```diff
-         className: `CdLanes${rF?` CdLanes-${rF}`:""}${EF?" CdLanesOut":""}`,
+         className: `CdLanes${yI?` CdLanes-${yI}`:""}${AI?" CdLanesOut":""}`,
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7010` → after: `L7010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7010) · [Before (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7010)

```diff
-               className: `CdLanePip${yF}${FF===UF?" CdLaneMe":""}`
+               className: `CdLanePip${eI}${II===aI?" CdLaneMe":""}`
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7117` → after: `L7117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7117) · [Before (L7117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7117)

```diff
-                 keyLabel: `${EF+1}`,
+                 keyLabel: `${AI+1}`,
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7153` → after: `L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7153) · [Before (L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7153)

```diff
-         className: `CdUpgrade CdPerk-${LF.id}`,
+         className: `CdUpgrade CdPerk-${LI.id}`,
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7165` → after: `L7165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7165) · [Before (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7165)

```diff
-                 rotate: `${NF.tilt}deg`
+                 rotate: `${uI.tilt}deg`
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7180` → after: `L7180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7180) · [Before (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7180)

```diff
-             children: LF.next ? `Next: ${LF.next}` : LF.now
+             children: LI.next ? `Next: ${LI.next}` : LI.now
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7205-L7206` → after: `L7205-L7206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7205-L7206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205-L7206) · [Before (L7205-L7206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7205-L7206)

```diff
-     var QZ = yF(87),
-       MZ = yF(15);
+     var pK = eI(97),
+       zK = eI(26);
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7217` → after: `L7217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7217) · [Before (L7217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7217)

```diff
-           className: `CdCopPulse CdCopPulse-s${null!==(LF=yF.step)&&void 0!==LF?LF:0}${EF?" CdCopPulse-quiet":""}`,
+           className: `CdCopPulse CdCopPulse-s${null!==(LI=eI.step)&&void 0!==LI?LI:0}${AI?" CdCopPulse-quiet":""}`,
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7222` → after: `L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7222) · [Before (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7222)

```diff
-           className: `CdCopSide CdCopSide-${EF.kind} ${EF.side<0?"CdCopSide-L":"CdCopSide-R"}`
+           className: `CdCopSide CdCopSide-${AI.kind} ${AI.side<0?"CdCopSide-L":"CdCopSide-R"}`
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7235` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7235) · [Before (L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7235)

```diff
-         className: `CdRival CdRival-${yF.kind}${EF?" CdRivalHold":""}`,
+         className: `CdRival CdRival-${eI.kind}${AI?" CdRivalHold":""}`,
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7237` → after: `L7237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7237) · [Before (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7237)

```diff
-           "--hold": `${null!==(LF=yF.hold)&&void 0!==LF?LF:0}`
+           "--hold": `${null!==(LI=eI.hold)&&void 0!==LI?LI:0}`
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7239` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7239) · [Before (L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7239)

```diff
-         children: ["cop" === yF.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", yF.who, " ", EF ? "PULL OVER!" : VF ? "ram" === VF.kind ? "RAM!" : "BOX-IN!" : "cop" === yF.kind ? `${yF.gap} m behind` : yF.gap >= 0 ? `${yF.gap} m ahead` : `you lead by ${-yF.gap} m`]
+         children: ["cop" === eI.kind ? "\ud83d\udea8" : "\ud83d\udc7b", " ", eI.who, " ", AI ? "PULL OVER!" : XI ? "ram" === XI.kind ? "RAM!" : "BOX-IN!" : "cop" === eI.kind ? `${eI.gap} m behind` : eI.gap >= 0 ? `${eI.gap} m ahead` : `you lead by ${-eI.gap} m`]
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7266` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7266) · [Before (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7266)

```diff
-                 className: `CdKeyPip${yF}`
+                 className: `CdKeyPip${eI}`
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7272` → after: `L7272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7272) · [Before (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7272)

```diff
-                 children: null !== (LF = EF.label) && void 0 !== LF ? LF : "KEY"
+                 children: null !== (LI = AI.label) && void 0 !== LI ? LI : "KEY"
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7276` → after: `L7276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7276) · [Before (L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7276)

```diff
-             className: `CdFuel${ZF?" CdFuelCrit":VF<=.25?" CdFuelLow":VF<=.5&&VF>.4?" CdFuelHalf":""}${yF.fuelFast?" CdFuelFast":""}`,
+             className: `CdFuel${KI?" CdFuelCrit":XI<=.25?" CdFuelLow":XI<=.5&&XI>.4?" CdFuelHalf":""}${eI.fuelFast?" CdFuelFast":""}`,
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7283` → after: `L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7283) · [Before (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7283)

```diff
-                 "--p": `${Math.round(100*VF)}%`
+                 "--p": `${Math.round(100*XI)}%`
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7446` → after: `L7446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7446) · [Before (L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7446)

```diff
-       } = (0, MZ.k)(["isTouchScreen"]);
+       } = (0, zK.n)(["isTouchScreen"]);
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7491` → after: `L7491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7491) · [Before (L7491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7491)

```diff
-         ZF = null !== (LF = yF.finish) && void 0 !== LF ? LF : yF.best;
+         KI = null !== (LI = eI.finish) && void 0 !== LI ? LI : eI.best;
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7499` → after: `L7499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7499) · [Before (L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7499)

```diff
-           HF !== LF && VF.current && (LF = HF, VF.current.textContent = HF.toLocaleString(), VF.current.dataset.t = VF.current.textContent, null === (NF = UF.current) || void 0 === NF || NF.style.setProperty("--p", `${Math.min(100,ZF>0?HF/ZF*100:0)}%`));
+           GI !== LI && XI.current && (LI = GI, XI.current.textContent = GI.toLocaleString(), XI.current.dataset.t = XI.current.textContent, null === (uI = aI.current) || void 0 === uI || uI.style.setProperty("--p", `${Math.min(100,KI>0?GI/KI*100:0)}%`));
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7555` → after: `L7555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7555) · [Before (L7555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7555)

```diff
-       const [ZF, pF] = (0, AF.useState)([]), uF = (0, AF.useRef)(null), [HF, NF] = (0, AF.useState)(0), rF = (0, AF.useRef)(null !== (LF = null === EF || void 0 === EF ? void 0 : EF.id) && void 0 !== LF ? LF : 0);
+       const [KI, SI] = (0, TI.useState)([]), fI = (0, TI.useRef)(null), [GI, uI] = (0, TI.useState)(0), yI = (0, TI.useRef)(null !== (LI = null === AI || void 0 === AI ? void 0 : AI.id) && void 0 !== LI ? LI : 0);
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7622` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7622) · [Before (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7622)

```diff
-             transform: `translate(${pF}px, ${uF}px) scale(0.5)`,
+             transform: `translate(${SI}px, ${fI}px) scale(0.5)`,
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7625` → after: `L7625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7625) · [Before (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7625)

```diff
-             transform: `translate(${pF}px, ${uF-70}px) scale(1.4)`,
+             transform: `translate(${SI}px, ${fI-70}px) scale(1.4)`,
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7630` → after: `L7630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7630) · [Before (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7630)

```diff
-             transform: `translate(${HF}px, ${NF}px) scale(0.6)`,
+             transform: `translate(${GI}px, ${uI}px) scale(0.6)`,
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7745` → after: `L7745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7745) · [Before (L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7745)

```diff
-             }, `${yF.result.kind}${yF.result.metres}${yF.result.coins}`), EF && (0, iV.jsx)(VZ, {
+             }, `${eI.result.kind}${eI.result.metres}${eI.result.coins}`), AI && (0, kX.jsx)(XK, {
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7865` → after: `L7865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7865) · [Before (L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7865)

```diff
-             LF && !(0, YV.isTypingInInput)() && (FF.stopPropagation(), FF.repeat || EF || (0, OV.p)() || ("dir" in LF ? yF.browse(LF.dir, !0) : (yF.press(LF.button), yF.takeTicket())))
+             LI && !(0, gX.isTypingInInput)() && (II.stopPropagation(), II.repeat || AI || (0, qX.x)() || ("dir" in LI ? eI.browse(LI.dir, !0) : (eI.press(LI.button), eI.takeTicket())))
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7961` → after: `L7961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7961) · [Before (L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7961)

```diff
-           return null !== (FF = qF) && void 0 !== FF && FF.readDrawnPosition(VF, fF) ? fF[0] - (null !== (LF = null === (yF = UF) || void 0 === yF ? void 0 : yF.shiftAt(fF[2])) && void 0 !== LF ? LF : 0) : null
+           return null !== (II = mI) && void 0 !== II && II.readDrawnPosition(XI, sI) ? sI[0] - (null !== (LI = null === (eI = aI) || void 0 === eI ? void 0 : eI.shiftAt(sI[2])) && void 0 !== LI ? LI : 0) : null
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7997` → after: `L7997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7997) · [Before (L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7997)

```diff
-               null === (LF = wF) || void 0 === LF || LF.rA(FF)
+               null === (LI = dI) || void 0 === LI || LI.vT(II)
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L7999` → after: `L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R7999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7999) · [Before (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L7999)

```diff
-           }), UF.water = rF, FF.setCrosshairShown(!1), gF = (0, CF.N)((0, AF.createElement)(oZ, {
+           }), aI.water = yI, II.setCrosshairShown(!1), UI = (0, HI.I)((0, TI.createElement)(xK, {
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8066` → after: `L8066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8066) · [Before (L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8066)

```diff
-                   return null !== (FF = null === (LF = GF) || void 0 === LF ? void 0 : LF.freightFront()) && void 0 !== FF ? FF : null
+                   return null !== (II = null === (LI = cI) || void 0 === LI ? void 0 : LI.freightFront()) && void 0 !== II ? II : null
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8076` → after: `L8076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8076) · [Before (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8076)

```diff
-               if (null === (XF = GF) || void 0 === XF || XF.mr(lF.x, lF.y, lF.z, lF.size, lF.growMs), lF.ball) null === (xF = QF) || void 0 === xF || xF.ball(lF.x, lF.y, lF.z, lF.size, lF.growMs, !0 === lF.lava, !0 === lF.meteor);
+               if (null === (FI = cI) || void 0 === FI || FI.ky(RI.x, RI.y, RI.z, RI.size, RI.growMs), RI.ball) null === (PI = pI) || void 0 === PI || PI.ball(RI.x, RI.y, RI.z, RI.size, RI.growMs, !0 === RI.lava, !0 === RI.meteor);
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8088` → after: `L8088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8088) · [Before (L8088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8088)

```diff
-               null === (IF = wF) || void 0 === IF || IF.rA(lF), null === (WF = aF) || void 0 === WF || WF.rA(lF);
+               null === (OI = dI) || void 0 === OI || OI.vT(RI), null === (NI = CI) || void 0 === NI || NI.vT(RI);
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8091` → after: `L8091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8091) · [Before (L8091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8091)

```diff
-               null === (KF = aF) || void 0 === KF || KF.rA(lF);
+               null === (ZI = CI) || void 0 === ZI || ZI.vT(RI);
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8094` → after: `L8094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8094) · [Before (L8094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8094)

```diff
-               null === (cF = wF) || void 0 === cF || cF.setLights(lF.on, null !== (mF = lF.shade) && void 0 !== mF ? mF : 1), null === (hF = UF) || void 0 === hF || hF.rA(lF);
+               null === (jI = dI) || void 0 === jI || jI.setLights(RI.on, null !== (QI = RI.shade) && void 0 !== QI ? QI : 1), null === (iI = aI) || void 0 === iI || iI.vT(RI);
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8097` → after: `L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8097) · [Before (L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8097)

```diff
-               DF.freight(null), null === (zF = GF) || void 0 === zF || zF.clear(), null === (BF = QF) || void 0 === BF || BF.clear(), null === (oF = MF) || void 0 === oF || oF.clear(), null === (sF = UF) || void 0 === sF || sF.rA(lF);
+               MI.freight(null), null === (VI = cI) || void 0 === VI || VI.clear(), null === (EI = pI) || void 0 === EI || EI.clear(), null === (xI = zI) || void 0 === xI || xI.clear(), null === (YI = aI) || void 0 === YI || YI.vT(RI);
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8106` → after: `L8106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8106) · [Before (L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8106)

```diff
-               null === (SF = UF) || void 0 === SF || SF.rA(lF)
+               null === (rI = aI) || void 0 === rI || rI.vT(RI)
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8109` → after: `L8109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8109) · [Before (L8109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8109)

```diff
-         Kr: () => {
+         gy: () => {
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8111` → after: `L8111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8111) · [Before (L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8111)

```diff
-           null === (FF = aF) || void 0 === FF || FF.Kr()
+           null === (II = CI) || void 0 === II || II.gy()
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js` (Changed code · before: `L8119` → after: `L8119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-144143c8c9677d66deeb1ac608a04039e84a8703a7c98e8d440e02fbed9eb7c8) · [After (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8119) · [Before (L8119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-carDash-carDashClient.js#L8119)

```diff
-               XF = Math.abs(yF) > 120 ? XF : XF + (Math.max(0, yF) - XF) * Math.min(1, FF / 120)
+               FI = Math.abs(eI) > 120 ? FI : FI + (Math.max(0, eI) - FI) * Math.min(1, II / 120)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L4)

```diff
-   65478: (FF, LF, yF) => {
+   65595: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L6)

```diff
-       e: () => ZF
+       b: () => KI
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L8)

```diff
-     var EF = yF(45386);
+     var AI = eI(45210);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L17)

```diff
-         const LF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.count++;
+         const LI = null !== (II = this.free.pop()) && void 0 !== II ? II : this.count++;
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L74)

```diff
-   65509: (FF, LF, yF) => {
+   65623: (II, LI, eI) => {
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L81)

```diff
-     var ZF = yF(65478);
+     var KI = eI(65595);
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L84)

```diff
-         this.api = FF, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new ZF.e(FF, {
+         this.api = II, this.items = new Map, this.unshown = new Set, this.kinds = void 0, this.kinds = new KI.b(II, {
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L90)

```diff
-         if (FF.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${FF.id} with < 2 waypoints`);
+         if (II.waypoints.length < 2) return void console.warn(`[PipeItemVisualizer] Ignoring pipe item ${II.id} with < 2 waypoints`);
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L92)

```diff
-         if (!LF) return void(this.unshown.has(FF.itemName) || (this.unshown.add(FF.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${FF.itemName}"`)));
+         if (!LI) return void(this.unshown.has(II.itemName) || (this.unshown.add(II.itemName), console.warn(`[PipeItemVisualizer] No model for pipe item "${II.itemName}"`)));
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L162)

```diff
-         null === (FF = this.pipeVisualizer) || void 0 === FF || FF.rM()
+         null === (II = this.pipeVisualizer) || void 0 === II || II.eC()
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L167)

```diff
-         const uF = null === (pF = this.api.LO(FF)) || void 0 === pF ? void 0 : pF.name;
+         const fI = null === (SI = this.api.tV(II)) || void 0 === SI ? void 0 : SI.name;
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L171) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L171)

```diff
-     var rF = yF(65514);
+     var yI = eI(65626);
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L188-L189` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L188-L189) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L188-L189)

```diff
-         Kr: () => {
-           EF.rM()
+         gy: () => {
+           AI.eC()
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L196)

```diff
-   65522: (FF, LF, yF) => {
+   65634: (II, LI, eI) => {
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L198-L200` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L198-L200) · [Before (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L198-L200)

```diff
-       e: () => UF,
-       h: () => ZF,
-       l: () => pF
+       b: () => aI,
+       f: () => KI,
+       h: () => SI
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L202-L203` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L202-L203) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L202-L203)

```diff
-     var EF = yF(65527),
-       VF = yF(22);
+     var AI = eI(65637),
+       XI = eI(29);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L218)

```diff
-         const UF = EF.d[LF];
+         const aI = AI.i[LI];
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L223-L224` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L223-L224) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L223-L224)

```diff
-         } = EF.c[UF];
-         this.Hr({
+         } = AI.e[aI];
+         this.zy({
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L236` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L236) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L236)

```diff
-         const VF = EF.g[LF];
+         const XI = AI.l[LI];
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L242)

```diff
-             }), null === this.view.reward) this.Hr({
+             }), null === this.view.reward) this.zy({
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L244)

```diff
-             reward: null !== (UF = this.queued.shift()) && void 0 !== UF ? UF : null
+             reward: null !== (aI = this.queued.shift()) && void 0 !== aI ? aI : null
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L258)

```diff
-           this.rewardTimer = null, this.Hr({
+           this.rewardTimer = null, this.zy({
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L260)

```diff
-             reward: null !== (FF = this.queued.shift()) && void 0 !== FF ? FF : null
+             reward: null !== (II = this.queued.shift()) && void 0 !== II ? II : null
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L268)

```diff
-         this.view = FF, VF.j.Hr(UF, FF)
+         this.view = II, XI.i.zy(aI, II)
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L272)

```diff
-   65514: (FF, LF, yF) => {
+   65626: (II, LI, eI) => {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L276)

```diff
-     var EF = yF(70);
+     var AI = eI(73);
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L280-L283` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L280-L283) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L280-L283)

```diff
-     var pF = yF(2266),
-       uF = yF(4504),
-       HF = yF(4263),
-       NF = yF(65522);
+     var SI = eI(2183),
+       fI = eI(4419),
+       GI = eI(4155),
+       uI = eI(65634);
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L291) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L291)

```diff
-           !FF || LF || AF || "loading" === rF || (LF = !0, (0, pF.d)({
+           !II || LI || TI || "loading" === yI || (LI = !0, (0, SI.f)({
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L296)

```diff
-         JF = new NF.l;
+         vI = new uI.h;
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L300)

```diff
-           yF.e(225).then((() => yF(68013))).then((FF => {
+           eI.e(225).then((() => eI(68102))).then((II => {
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L304)

```diff
-             AF || (GF = (0, HF.N)((0, EF.createElement)(LF, {
+             TI || (cI = (0, GI.I)((0, AI.createElement)(LI, {
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L308)

```diff
-             AF || (rF = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, uF.c)(FF) ? " (chunk load failed)" : ""), FF))
+             TI || (yI = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, fI.f)(II) ? " (chunk load failed)" : ""), II))
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L321)

```diff
-   65527: (FF, LF, yF) => {
+   65637: (II, LI, eI) => {
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L323-L326` → after: `L323-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L323-L326) · [Before (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L323-L326)

```diff
-       c: () => UF,
-       d: () => EF,
-       g: () => pF,
-       j: () => ZF
+       e: () => aI,
+       i: () => AI,
+       l: () => SI,
+       m: () => KI
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L393)

```diff
-       text: `A free ${VF} is waiting for you`,
+       text: `A free ${XI} is waiting for you`,
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L397)

```diff
-       text: `Here's your ${VF}`,
+       text: `Here's your ${XI}`,
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0dR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-33677e44c95a2a832b98531481ed5f661b8c721e4f66f4cec51680d028dd4f0d) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-classicClient.js#L404)

```diff
-     EF.flatMap((FF => [...UF[FF].steps.map((LF => `${FF}:${LF.key}`)), `${FF}:done`]))
+     AI.flatMap((II => [...aI[II].steps.map((LI => `${II}:${LI.key}`)), `${II}:done`]))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L4)

```diff
-   65522: (FF, LF, yF) => {
+   65634: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L6-L8` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L6-L8) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L6-L8)

```diff
-       e: () => UF,
-       h: () => ZF,
-       l: () => pF
+       b: () => aI,
+       f: () => KI,
+       h: () => SI
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L10-L11)

```diff
-     var EF = yF(65527),
-       VF = yF(22);
+     var AI = eI(65637),
+       XI = eI(29);
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L26)

```diff
-         const UF = EF.d[LF];
+         const aI = AI.i[LI];
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L31-L32` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L31-L32) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L31-L32)

```diff
-         } = EF.c[UF];
-         this.Hr({
+         } = AI.e[aI];
+         this.zy({
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L44)

```diff
-         const VF = EF.g[LF];
+         const XI = AI.l[LI];
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L50)

```diff
-             }), null === this.view.reward) this.Hr({
+             }), null === this.view.reward) this.zy({
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L52)

```diff
-             reward: null !== (UF = this.queued.shift()) && void 0 !== UF ? UF : null
+             reward: null !== (aI = this.queued.shift()) && void 0 !== aI ? aI : null
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L66)

```diff
-           this.rewardTimer = null, this.Hr({
+           this.rewardTimer = null, this.zy({
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L68)

```diff
-             reward: null !== (FF = this.queued.shift()) && void 0 !== FF ? FF : null
+             reward: null !== (II = this.queued.shift()) && void 0 !== II ? II : null
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L76)

```diff
-         this.view = FF, VF.j.Hr(UF, FF)
+         this.view = II, XI.i.zy(aI, II)
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L80)

```diff
-   65514: (FF, LF, yF) => {
+   65626: (II, LI, eI) => {
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L84)

```diff
-     var EF = yF(70);
+     var AI = eI(73);
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L88-L91` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L88-L91)

```diff
-     var pF = yF(2266),
-       uF = yF(4504),
-       HF = yF(4263),
-       NF = yF(65522);
+     var SI = eI(2183),
+       fI = eI(4419),
+       GI = eI(4155),
+       uI = eI(65634);
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L99)

```diff
-           !FF || LF || AF || "loading" === rF || (LF = !0, (0, pF.d)({
+           !II || LI || TI || "loading" === yI || (LI = !0, (0, SI.f)({
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L104)

```diff
-         JF = new NF.l;
+         vI = new uI.h;
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L108)

```diff
-           yF.e(225).then((() => yF(68013))).then((FF => {
+           eI.e(225).then((() => eI(68102))).then((II => {
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L112)

```diff
-             AF || (GF = (0, HF.N)((0, EF.createElement)(LF, {
+             TI || (cI = (0, GI.I)((0, AI.createElement)(LI, {
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L116)

```diff
-             AF || (rF = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, uF.c)(FF) ? " (chunk load failed)" : ""), FF))
+             TI || (yI = "no_cards", console.error("SMP: couldn't load the onboarding cards" + ((0, fI.f)(II) ? " (chunk load failed)" : ""), II))
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L129)

```diff
-   65527: (FF, LF, yF) => {
+   65637: (II, LI, eI) => {
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L131-L134` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L131-L134) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L131-L134)

```diff
-       c: () => UF,
-       d: () => EF,
-       g: () => pF,
-       j: () => ZF
+       e: () => aI,
+       i: () => AI,
+       l: () => SI,
+       m: () => KI
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L201)

```diff
-       text: `A free ${VF} is waiting for you`,
+       text: `A free ${XI} is waiting for you`,
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L205)

```diff
-       text: `Here's your ${VF}`,
+       text: `Here's your ${XI}`,
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-31b2dcb4cb0f27ecae6103095f93084026011c6a4c06ec3e79dc886eda0a06e0) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-classic-smp2-smp2Client.js#L212)

```diff
-     EF.flatMap((FF => [...UF[FF].steps.map((LF => `${FF}:${LF.key}`)), `${FF}:done`]))
+     AI.flatMap((II => [...aI[II].steps.map((LI => `${II}:${LI.key}`)), `${II}:done`]))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34d)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-eeb3b53be8699263a5de364c41917d293c0e1d0df56dbd5d17bae99777c2e34d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-clutch-clutchClient.js#L4)

```diff
-   65535: (FF, LF, yF) => {
+   65644: (II, LI, eI) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (txy4so.c1788b14 → 72s1ex.6adffc56)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (186 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0)

#### 1. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L4)

```diff
-   39335: (FF, LF, yF) => {
+   39228: (II, LI, eI) => {
```

#### 2. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L6)

```diff
-       d: () => ZF
+       b: () => KI
```

#### 3. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L8)

```diff
-     var EF = yF(1302),
+     var AI = eI(1309),
```

#### 4. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L10)

```diff
-       UF = yF(1343);
+       aI = eI(1336);
```

#### 5. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L29)

```diff
-   39043: (FF, LF, yF) => {
+   38957: (II, LI, eI) => {
```

#### 6. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L31-L32` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L31) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L31-L32)

```diff
-       c: () => qF,
-       g: () => aF,
+       e: () => mI,
```

#### 7. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L33-L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L34)

```diff
-       k: () => JF
+       m: () => wI,
+       o: () => vI
```

#### 8. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L36)

```diff
-     var EF = yF(1302),
+     var AI = eI(1309),
```

#### 9. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L38-L46` → after: `L38-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L38-L46) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L38-L46)

```diff
-       UF = yF(70),
-       ZF = yF(87),
-       pF = yF(1808),
-       uF = yF(1936),
-       HF = yF(1803),
-       NF = yF(1563),
-       rF = yF(1469),
-       AF = yF(39047),
-       CF = yF(1343);
+       aI = eI(73),
+       KI = eI(97),
+       SI = eI(1750),
+       fI = eI(1853),
+       GI = eI(1745),
+       uI = eI(1543),
+       yI = eI(1438),
+       TI = eI(38961),
+       HI = eI(1336);
```

#### 10. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L50)

```diff
-       return (0, UF.useEffect)((() => (yF((0, AF.m)(FF)), (0, AF.I)((() => {
+       return (0, aI.useEffect)((() => (eI((0, TI.m)(II)), (0, TI.F)((() => {
```

#### 11. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L72)

```diff
-       return !yF.slice(EF + 1).some((LF => (0, AF.v)(FF, LF)))
+       return !eI.slice(AI + 1).some((LI => (0, TI.t)(II, LI)))
```

#### 12. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L82)

```diff
-       const uF = LF && (0, AF.s)(VF, UF),
+       const fI = LI && (0, TI.r)(XI, aI),
```

#### 13. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L84)

```diff
-         rF = ZF ? EF : yF;
+         yI = KI ? AI : eI;
```

#### 14. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L87)

```diff
-         null === pF || void 0 === pF || pF(), (0, AF.q)(VF, UF)
+         null === SI || void 0 === SI || SI(), (0, TI.p)(XI, aI)
```

#### 15. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L89-L90` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L89-L90) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L89-L90)

```diff
-         (0, AF.k)(VF)
-       }), (0, NF.p)("popup", null !== rF && void 0 !== rF ? rF : yF, CF, LF && null !== rF, null, uF ? void 0 : "controller:menusSkipTutorial")
+         (0, TI.l)(XI)
+       }), (0, uI.p)("popup", null !== yI && void 0 !== yI ? yI : eI, HI, LI && null !== yI, null, fI ? void 0 : "controller:menusSkipTutorial")
```

#### 16. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L103)

```diff
-       } = (0, rF.H)(), pF = bF(LF, yF);
+       } = (0, yI.C)(), SI = BI(LI, eI);
```

#### 17. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L110)

```diff
-           children: [(0, AF.s)(LF, yF) && (0, CF.jsx)(uF.e, {
+           children: [(0, TI.r)(LI, eI) && (0, HI.jsx)(fI.g, {
```

#### 18. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L113) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L113)

```diff
-               null === UF || void 0 === UF || UF(), (0, AF.q)(LF, yF)
+               null === aI || void 0 === aI || aI(), (0, TI.p)(LI, eI)
```

#### 19. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L116)

```diff
-           }), !VF && (0, CF.jsx)(uF.d, {
+           }), !XI && (0, HI.jsx)(fI.f, {
```

#### 20. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L119)

```diff
-               (0, AF.d)(yF)
+               (0, TI.f)(eI)
```

#### 21. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L123)

```diff
-           }), !pF && (0, CF.jsx)(uF.e, {
+           }), !SI && (0, HI.jsx)(fI.g, {
```

#### 22. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L126)

```diff
-               (0, AF.k)(LF)
+               (0, TI.l)(LI)
```

#### 23. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L257)

```diff
-       }), (0, HF.l)())
+       }), (0, GI.h)())
```

#### 24. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L298)

```diff
-       }), (0, HF.l)()) : null
+       }), (0, GI.h)()) : null
```

#### 25. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L301)

```diff
-   65654: (FF, LF, yF) => {
+   65792: (II, LI, eI) => {
```

#### 26. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L303)

```diff
-       e: () => EF
+       c: () => AI
```

#### 27. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L307-L308` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L307-L308) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L307-L308)

```diff
-         this.Hr = FF, this.beforeOpen = LF, this.afterClose = yF, this.open = !1, this.yJ = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
-           this.isEnabled() && !this.yJ && (this.open = !0, this.beforeOpen(this), this.emit())
+         this.zy = II, this.beforeOpen = LI, this.afterClose = eI, this.open = !1, this.Av = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.Av && (this.open = !0, this.beforeOpen(this), this.emit())
```

#### 28. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L326)

```diff
-         this.open = !1, this.emit(), this.yJ = !0
+         this.open = !1, this.emit(), this.Av = !0
```

#### 29. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L332)

```diff
-         this.yJ || (this.snapshot = this.buildSnapshot(), this.Hr(this.snapshot))
+         this.Av || (this.snapshot = this.buildSnapshot(), this.zy(this.snapshot))
```

#### 30. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L336` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L336) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L336)

```diff
-   65544: (FF, LF, yF) => {
+   65648: (II, LI, eI) => {
```

#### 31. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L340-L345` → after: `L340-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L340-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L340-L345) · [Before (L340-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L340-L345)

```diff
-     var EF = yF(70);
-     var VF = yF(15),
-       UF = yF(2781),
-       ZF = yF(22),
-       pF = yF(4263),
-       uF = yF(1302),
+     var AI = eI(73);
+     var XI = eI(26),
+       aI = eI(2700),
+       KI = eI(29),
+       SI = eI(4155),
+       fI = eI(1309),
```

#### 32. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L347-L357` → after: `L347-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L347-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L347-L357) · [Before (L347-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L347-L357)

```diff
-       NF = yF(1920),
-       rF = yF(1469),
-       AF = yF(6983),
-       CF = yF(1952),
-       JF = yF(1936),
-       GF = yF(2783),
-       eF = yF(1803),
-       bF = yF(2597),
-       vF = yF(2687),
-       QF = yF(144);
-     const MF = yF(65551),
+       uI = eI(1840),
+       yI = eI(1438),
+       TI = eI(6828),
+       HI = eI(1871),
+       vI = eI(1853),
+       cI = eI(2706),
+       JI = eI(1745),
+       BI = eI(2492),
+       hI = eI(2593),
+       pI = eI(162);
+     const zI = eI(65654),
```

#### 33. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L362)

```diff
-       const yF = LF ? FF : `${FF}-uncaught`,
+       const eI = LI ? II : `${II}-uncaught`,
```

#### 34. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L364)

```diff
-       return void 0 !== EF || aF.has(yF) || (aF.add(yF), console.warn(`Containment Breach has no mugshot ${yF}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), EF
+       return void 0 !== AI || CI.has(eI) || (CI.add(eI), console.warn(`Containment Breach has no mugshot ${eI}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), AI
```

#### 35. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L366)

```diff
-     var qF = yF(1343);
+     var mI = eI(1336);
```

#### 36. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L382-L383` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L382-L383) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L382-L383)

```diff
-       const rF = `${VF}Title`;
-       return (0, qF.jsx)(AF.c, {
+       const yI = `${XI}Title`;
+       return (0, mI.jsx)(TI.b, {
```

#### 37. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L403)

```diff
-             }), ZF, (0, qF.jsx)(JF.h, {
+             }), KI, (0, mI.jsx)(vI.i, {
```

#### 38. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L423)

```diff
-       return (0, qF.jsx)(GF.d, {
+       return (0, mI.jsx)(cI.b, {
```

#### 39. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L455` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L455) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L455)

```diff
-       return (0, qF.jsx)(eF.e, {
+       return (0, mI.jsx)(JI.c, {
```

#### 40. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L489) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L489)

```diff
-       } = (0, rF.H)(), ZF = (0, vF.f)("itemInfo", (FF => FF[yF])), {
+       } = (0, yI.C)(), KI = (0, hI.i)("itemInfo", (II => II[eI])), {
```

#### 41. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L516)

```diff
-             text: null !== (LF = null === ZF || void 0 === ZF ? void 0 : ZF.displayName) && void 0 !== LF ? LF : yF,
+             text: null !== (LI = null === KI || void 0 === KI ? void 0 : KI.displayName) && void 0 !== LI ? LI : eI,
```

#### 42. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L528) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L528)

```diff
-               children: UF(`${gF}:chipDroppedBy`)
+               children: aI(`${UI}:chipDroppedBy`)
```

#### 43. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L537)

```diff
-             children: UF(`${gF}:chipYouHave`)
+             children: aI(`${UI}:chipYouHave`)
```

#### 44. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L543` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L543) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L543)

```diff
-             }), ` / ${EF.toLocaleString()}`]
+             }), ` / ${AI.toLocaleString()}`]
```

#### 45. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L621)

```diff
-     var cF = yF(65654);
+     var jI = eI(65792);
```

#### 46. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L623)

```diff
-     class hF extends cF.e {
+     class iI extends jI.c {
```

#### 47. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L641-L643` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L641-L643) · [Before (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L641-L643)

```diff
-         codexAnyDifficulty: `${gF}:codexNeedsAny`,
-         codexNormalOnly: `${gF}:codexNeedsNormal`,
-         codexHardOnly: `${gF}:codexNeedsHard`
+         codexAnyDifficulty: `${UI}:codexNeedsAny`,
+         codexNormalOnly: `${UI}:codexNeedsNormal`,
+         codexHardOnly: `${UI}:codexNeedsHard`
```

#### 48. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L651-L653` → after: `L651-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L651-L653) · [Before (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L651-L653)

```diff
-         codexContained: `${gF}:codexContainedBadge`,
-         codexEncountered: `${gF}:codexEncounteredBadge`,
-         codexUnidentified: `${gF}:codexUnidentifiedBadge`
+         codexContained: `${UI}:codexContainedBadge`,
+         codexEncountered: `${UI}:codexEncounteredBadge`,
+         codexUnidentified: `${UI}:codexUnidentifiedBadge`
```

#### 49. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L663)

```diff
-       } = (0, rF.H)();
+       } = (0, yI.C)();
```

#### 50. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L673-L674` → after: `L673-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L673-L674) · [Before (L673-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L673-L674)

```diff
-       } = (0, rF.H)();
-       return "codexUnidentified" === FF.codexEntryState ? LF(`${gF}:codexUnidentifiedName`) : FF.codexEntryName
+       } = (0, yI.C)();
+       return "codexUnidentified" === II.codexEntryState ? LI(`${UI}:codexUnidentifiedName`) : II.codexEntryName
```

#### 51. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L755` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L755) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L755)

```diff
-       } = (0, rF.H)();
+       } = (0, yI.C)();
```

#### 52. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L758` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L758) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L758)

```diff
-         children: [EF(`${gF}:codexProgress`, {
+         children: [AI(`${UI}:codexProgress`, {
```

#### 53. `bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fbf8399c5c83611b3f50b97dbb22248959b414e4...build/bloxd.io/72s1ex.6adffc56#diff-87d4a8d807e725a4f6f2ac16b0d4ac9014ebdcd4bccbfbf3b8c4076d9dbd7dd0) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/72s1ex.6adffc56/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L779) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fbf8399c5c83611b3f50b97dbb22248959b414e4/bundles/bloxd.io/chunks/js/clientGame-containmentBreach-containmentBreachClient.js#L779)

```diff
-       } = (0, rF.H)(), VF = "codexContained" === LF.codexEntryState;
+       } = (0, yI.C)(), XI = "codexContained" === LI.codexEntryState;
```
