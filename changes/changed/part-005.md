# Changed — Bundle Modifications Report (Part 005 / 087)

- **Updated at**: `2026-12-04T01:13 JST`
- **Part**: `5 / 87` (**246** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (rnibpp.06cc369f → gn1nl.b9ab5dee · continued)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (420 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 157. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8225-L8229` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4398) · [Before (L8225-L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L8225-L8229)

```diff
-           } catch (RU) {
-             console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", RU), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
-           } finally {
-             this.applying = !1, this.settleAfterApplying()
-           }
+           }))
```

#### 158. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8231-L8235` → after: `L4400-L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4400-L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4400-L4403) · [Before (L8231-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L8231-L8235)

```diff
-       }
-       async persistEntryRepair(UU, oU) {
-         if (this.handle) {
-           for (const yU of Object.keys(UU)) yU in oU || await (0, RD.u)(this.handle, yU);
-           for (const [yU, qU] of Object.entries(oU)) UU[yU] !== qU && await (0, RD.J)(this.handle, yU, qU)
+         const Qa = 300;
+ 
+         function ra(UU, uU) {
+           return "" === UU ? uU("general:default") : UU === OF ? uU("studioBloxdCategory:label") : UU
```

#### 159. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8237-L8272` → after: `L4405-L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4405-L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4405-L4422) · [Before (L8237-L8272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L8237-L8272)

```diff
-       }
-       async applyRemoteTreeToDisk(UU) {
-         if (!this.handle) return;
-         const oU = this.lastLobbySeen;
-         if (null === oU) return void(this.lastLobbySeen = {
-           ...UU
-         });
-         const yU = Object.keys(UU).filter((yU => oU[yU] !== UU[yU])),
-           qU = Object.keys(oU).filter((oU => !(oU in UU)));
-         if (0 !== yU.length || 0 !== qU.length) {
-           this.applying = !0;
-           try {
-             for (const oU of [...qU, ...yU]) try {
-               if (oU in UU) await (0, RD.J)(this.handle, oU, UU[oU]), this.lastSynced = {
-                 ...this.lastSynced,
-                 [oU]: UU[oU]
- ... (20 more removed lines; see GitHub link above)
+         const Ia = {
+           gameCategory: null,
+           eventType: null,
+           eventValue: null
+         };
+ 
+         function ka(UU, uU) {
+           const FU = (UU, uU) => null !== uU && Object.hasOwn(UU, uU) ? uU : Object.keys(UU).sort()[0];
+           if (null === UU) return null;
+           const tU = FU(UU, uU.gameCategory);
+           if (void 0 === tU) return null;
+           const aU = FU(UU[tU], uU.eventType);
+           if (void 0 === aU) return null;
+           const gU = FU(UU[tU][aU], uU.eventValue);
+           return void 0 === gU ? null : {
+             gameCategory: tU,
+ ... (2 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8275-L8305` → after: `L4425-L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4425-L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4425-L4430) · [Before (L8275-L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L8275-L8305)

```diff
-       }
-       async renameLobbyEntryIfSwitched(UU, oU) {
-         const yU = function(UU, oU) {
-           const yU = (0, gR.d)(UU),
-             qU = (0, gR.d)(oU);
-           return yU && qU && yU !== qU ? {
-             from: yU,
-             to: qU
-           } : null
-         }(UU, oU);
-         return !!yU && (this.bridge.renameFile(yU.from, yU.to), await this.bridge.waitForLobbyPath(yU.to, !0), !0)
-       }
-       async applyLocalTreeToLobby(UU) {
-         var oU;
-         const yU = this.bridge.getActivePath();
-         await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), UU);
- ... (15 more removed lines; see GitHub link above)
+ 
+         function Ba(UU, uU) {
+           return null === UU ? [] : Object.keys(UU).sort().map((UU => ({
+             value: UU,
+             label: uU(UU)
+           })))
```

#### 161. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8307-L8448` → after: `L4432-L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4432-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4432-L4465) · [Before (L8307-L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L8307-L8448)

```diff
-         const VU = this.bridge.getLobbyFiles();
-         for (const ZU of Object.keys(UU))(0, uR.d)(ZU) || VU[ZU] !== UU[ZU] && await ZD(this.bridge, ZU, UU[ZU]);
-         const kU = this.bridge.getLobbyFiles(),
-           MU = yU in kU ? yU : null !== (oU = (0, gR.d)(kU)) && void 0 !== oU ? oU : vR.i;
-         await this.bridge.ensureJoined(MU)
-       }
-       async pushDiskDeltaToLobby(UU, oU) {
-         const yU = this.bridge.getActivePath(),
-           qU = await this.renameLobbyEntryIfSwitched(oU, UU) ? this.bridge.getLobbyFiles() : oU,
-           RU = VD(this.lastSynced, UU),
-           DU = MD(RU.deletes, qU).filter((UU => UU in qU));
-         for (const VU of RU.creates)(0, uR.d)(VU) || (VU in this.bridge.getLobbyFiles() || (this.bridge.createFile(VU, {
-           focus: !1
-         }), await this.bridge.waitForLobbyPath(VU, !0)), await ZD(this.bridge, VU, UU[VU]));
-         for (const VU of DU)(0, uR.d)(VU) ? await this.bridge.deleteSchematic(VU) : (this.bridge.deleteFile(VU), await this.bridge.waitForLobbyPath(VU, !1));
-         for (const VU of RU.updates)(0, uR.d)(VU) || await ZD(this.bridge, VU, UU[VU]);
- ... (126 more removed lines; see GitHub link above)
+ 
+         function Ma(UU, uU, FU, tU) {
+           var aU;
+           const gU = UU.find((UU => UU.value === uU));
+           return void 0 !== gU ? gU : FU && null !== uU ? {
+             value: uU,
+             label: tU(uU)
+           } : null !== (aU = UU[0]) && void 0 !== aU ? aU : null
+         }
+ 
+         function Xa(UU) {
+           var uU, FU;
+           let {
+             events: aU,
+             picks: gU,
+             onPicksChange: pU,
+ ... (18 more added lines; see GitHub link above)
```

#### 162. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8453-L8512` → after: `L4468-L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4468-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4468-L4514) · [Before (L8453-L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L8453-L8512)

```diff
-         }
-       }
-       return (0, nU.jsxs)("div", {
-         className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
-         children: [(0, nU.jsx)("div", {
-           className: "PromptGenericPopupTitle SmallTextBold",
-           children: VU ? "New schematic" : hU ? "Rename schematic" : "Schematic"
-         }), lU && (0, nU.jsx)("div", {
-           className: "InputGenericPopupError SmallTextLight",
-           role: "alert",
-           children: lU
-         }), !kU && !lU && (0, nU.jsx)("div", {
-           className: "SmallTextLight",
-           children: "Loading schematic\u2026"
-         }), (0, nU.jsxs)("fieldset", {
-           disabled: HU,
- ... (44 more removed lines; see GitHub link above)
+           const iU = nU || null !== KU,
+             sU = (0, tU.useMemo)((() => Ba(aU, qU)), [aU, qU]),
+             GU = (0, tU.useMemo)((() => Ma(sU, vU.gameCategory, iU, qU)), [sU, vU.gameCategory, iU, qU]),
+             PU = null === GU ? null : null !== (uU = null === aU || void 0 === aU ? void 0 : aU[GU.value]) && void 0 !== uU ? uU : null,
+             hU = (0, tU.useMemo)((() => Ba(PU, bU)), [PU, bU]),
+             EU = (0, tU.useMemo)((() => Ma(hU, vU.eventType, iU, bU)), [hU, vU.eventType, iU, bU]),
+             yU = null === EU ? null : null !== (FU = null === PU || void 0 === PU ? void 0 : PU[EU.value]) && void 0 !== FU ? FU : null,
+             cU = (0, tU.useMemo)((() => Ba(yU, bU)), [yU, bU]),
+             JU = (0, tU.useMemo)((() => Ma(cU, vU.eventValue, nU, bU)), [cU, vU.eventValue, nU, bU]);
+           let SU = null;
+           null !== GU && null !== EU && null !== JU && (SU = {
+             gameCategory: GU.value,
+             eventType: EU.value,
+             eventValue: JU.value
+           });
+           const ZU = null === GU || null === EU ? [] : cU.map((UU => ({
+ ... (31 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8514-L8522` → after: `L4516-L4525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4516-L4525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4516-L4525) · [Before (L8514-L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L8514-L8522)

```diff
-               }), (0, nU.jsx)("div", {
-                 className: "InputGenericPopupButtons",
-                 children: (0, nU.jsx)(PU.e, {
-                   className: "InputGenericPopupButton",
-                   disabled: HU,
-                   onClick: () => {
-                     CU(!1)
-                   },
-                   children: "Back"
+               }
+             })), jU(hU, vU.eventType, iU) && QU((0, zU.jsx)(VU.c, {
+               options: hU,
+               value: EU,
+               disabled: null !== KU,
+               onChange: UU => {
+                 pU({
+                   ...vU,
+                   eventType: UU.value,
+                   eventValue: nU ? null : vU.eventValue
```

#### 164. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8524-L8556` → after: `L4527-L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4527-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4527-L4530) · [Before (L8524-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L8524-L8556)

```diff
-               })]
-             }) : (0, nU.jsxs)("div", {
-               className: "InputGenericPopupButtons",
-               children: [(0, nU.jsx)(PU.e, {
-                 className: "InputGenericPopupButton",
-                 disabled: HU || !AU,
-                 onClick: () => {
-                   (0, CD.f)(rU.current)
-                 },
-                 children: "Upload Schematic"
-               }), (0, nU.jsx)(PU.e, {
-                 className: "InputGenericPopupButton",
-                 disabled: HU || !AU,
-                 onClick: () => {
-                   !async function() {
-                     if (CU(!0), sU(""), !wU) try {
- ... (17 more removed lines; see GitHub link above)
+               }
+             })), jU(cU, vU.eventValue, nU) && (0, zU.jsx)(VU.c, {
+               options: cU,
+               value: JU,
```

#### 165. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L8558-L8573` → after: `L4532-L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4532-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4532-L4535) · [Before (L8558-L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L8558-L8573)

```diff
-                 var oU;
-                 const yU = null === (oU = UU.target.files) || void 0 === oU ? void 0 : oU[0];
-                 if (UU.target.value = "", !yU) return;
-                 if (yU.size > uR.i) return void sU("The schematic file is too large.");
-                 const qU = YU;
-                 eU(!0);
-                 const RU = new FileReader;
-                 RU.onload = () => {
-                   bU({
-                     action: "upload",
-                     path: qU,
-                     base64: String(RU.result).split(",")[1]
-                   })
-                 }, RU.onerror = () => {
-                   console.error("Could not read schematic file", RU.error), OU.current && (eU(!1), sU("Could not read the selected file."))
-                 }, RU.readAsDataURL(yU)
+                 pU({
+                   ...vU,
+                   eventValue: UU.value
+                 })
```

#### 166. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9052-L9074` → after: `L4555-L4561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4555-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4555-L4561) · [Before (L9052-L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9052-L9074)

```diff
-       }
-       const RU = .3 * qU.height;
-       return {
-         left: qU.left,
-         top: "top" === UU ? qU.top : qU.top + qU.height - RU,
-         width: qU.width,
-         height: RU
-       }
-     }
- 
-     function kV(UU, oU, yU, qU) {
-       return zD(UU) ? yU.codeWidth + qU - oU.width < 280 : yU.code.height + qU - oU.height < 160
-     }
- 
-     function MV(UU, oU, yU) {
-       const [qU, RU] = qV(oU), DU = UU.filter((UU => "worldView" !== UU));
- ... (7 more removed lines; see GitHub link above)
+ 
+         function Ra(UU) {
+           return {
+             game_category_id: UU.gameCategory,
+             event_type: UU.eventType,
+             event_value: UU.eventValue
+           }
```

#### 167. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9076-L9162` → after: `L4563-L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4563-L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4563-L4569) · [Before (L9076-L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9076-L9162)

```diff
-       }
-       return VU
-     }
- 
-     function ZV(UU, oU, yU, qU) {
-       const RU = jD(UU, oU),
-         DU = bD.flatMap((UU => RU[UU].filter((UU => !UU.ids.includes(yU))).map((UU => UU.active)))),
-         VU = UU => RU[UU].filter((UU => UU.ids.some((UU => UU !== yU)))).length + 1,
-         kU = vD(UU, yU),
-         MU = 1 === RU[kU].length && 1 === RU[kU][0].ids.length && !!qU.docks[kU],
-         ZU = UU => MU && zD(UU) === zD(kU) ? zD(UU) ? qU.docks[kU].width : qU.docks[kU].height : 0,
-         nU = RU[kU].some((UU => 1 === UU.ids.length && UU.ids[0] === yU)),
-         TU = UU => {
-           const oU = qU.docks[UU];
-           if (!oU || UU === kU && nU) return !1;
-           const DU = ((UU, oU) => {
- ... (71 more removed lines; see GitHub link above)
+         const fa = .01,
+           la = .1;
+ 
+         function Oa(UU) {
+           return Math.min(1, UU).toLocaleString(void 0, {
+             style: "percent",
+             maximumFractionDigits: 0
```

#### 168. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9169-L9339` → after: `L4573-L4585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4573-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4573-L4585) · [Before (L9169-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9169-L9339)

```diff
-     function nV(UU, oU, yU) {
-       var qU, RU;
-       return null !== (qU = null !== (RU = UU.find((UU => Math.abs(oU - UU.x) <= 20 && Math.abs(yU - UU.y) <= 20))) && void 0 !== RU ? RU : UU.find((UU => "tab" === UU.kind && (UU => {
-         let {
-           left: qU,
-           top: RU,
-           width: DU,
-           height: VU
-         } = UU;
-         return oU >= qU && oU <= qU + DU && yU >= RU && yU <= RU + VU
-       })(UU.preview)))) && void 0 !== qU ? qU : null
-     }
-     const TV = {
-       left: {
-         name: "arrow-left"
-       },
- ... (155 more removed lines; see GitHub link above)
+         function Ta(UU) {
+           let {
+             gameName: uU,
+             gameAnalyticsId: FU,
+             enabled: aU,
+             playerTotalsState: gU,
+             includesPlayersFromBeforeTracking: pU,
+             setIncludesPlayersFromBeforeTracking: nU,
+             shape: dU,
+             setShape: AU,
+             picks: oU,
+             onPicksChange: WU,
+             openedEvent: KU = null
```

#### 169. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9341-L9359` → after: `L4587-L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4587-L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4587-L4650) · [Before (L9341-L9359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9341-L9359)

```diff
-         let TU = null;
-         MU.current = !1;
-         const hU = oU => {
-             if (oU.pointerId === RU) {
-               if (!TU) {
-                 if (Math.hypot(oU.clientX - ZU, oU.clientY - nU) < 6) return;
-                 const {
-                   layout: yU,
-                   shown: RU
-                 } = VU.current, DU = wV(qU);
-                 TU = {
-                   id: UU,
-                   x: 0,
-                   y: 0,
-                   main: DU.main,
-                   code: DU.code,
- ... (3 more removed lines; see GitHub link above)
+           const {
+             t: eU
+           } = (0, xU.C)(), {
+             userContext: bU
+           } = (0, LU.b)(), qU = function(UU) {
+             let {
+               gameAnalyticsId: uU,
+               shape: FU,
+               includesPlayersFromBeforeTracking: aU,
+               enabled: gU
+             } = UU;
+             const {
+               userContext: pU
+             } = (0, LU.b)(), nU = (0, tU.useMemo)((() => ca(uU, FU, aU)), [uU, FU, aU]), [NU, dU] = (0, tU.useState)(new Map), [AU, oU] = (0, tU.useState)(null), WU = (0, tU.useRef)(new Set), [KU, xU] = (0, tU.useState)(0), eU = (0, tU.useRef)(nU), bU = (0, tU.useRef)(null);
+             (0, tU.useEffect)((() => {
+               if (eU.current = nU, dU((UU => Ja(nU, UU))), !gU || AU === nU) return;
+ ... (48 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9368-L9471` → after: `L4653-L4665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4653-L4665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4653-L4665) · [Before (L9368-L9471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9368-L9471)

```diff
-           },
-           PU = oU => {
-             if (oU.pointerId !== RU) return;
-             const yU = TU && nV(TU.guides, oU.clientX, oU.clientY);
-             CU(), mU(), yU && VU.current.onDrop(UU, yU.place, yU.keepsCodeRoom)
-           },
-           pU = UU => {
-             UU.pointerId === RU && wU()
-           },
-           mU = () => {
-             setTimeout((() => {
-               MU.current = !1
-             }))
-           },
-           CU = () => {
-             kU.current = null, window.removeEventListener("pointermove", hU), window.removeEventListener("pointerup", PU), window.removeEventListener("lostpointercapture", pU), yU.isConnected && yU.hasPointerCapture(RU) && yU.releasePointerCapture(RU), DU(null)
- ... (88 more removed lines; see GitHub link above)
+           }({
+             gameAnalyticsId: FU,
+             shape: dU,
+             includesPlayersFromBeforeTracking: pU,
+             enabled: aU
+           }), [iU, sU] = (0, tU.useState)({
+             status: "idle"
+           }), GU = (0, tU.useRef)(dU);
+           GU.current = dU;
+           const PU = (0, tU.useRef)(FU);
+           PU.current = FU, (0, tU.useEffect)((() => {
+             sU({
+               status: "idle"
```

#### 171. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9473-L9526` → after: `L4667-L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4667-L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4667-L4677) · [Before (L9473-L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9473-L9526)

```diff
-           })
-         }), [DU]),
-         FU = (0, RU.useCallback)(((UU, oU, yU) => {
-           MU(ID(dD.get(), UU, oU)), yU && "join" in oU && KU(UU, oU.join)
-         }), [MU, KU]),
-         {
-           drag: eU,
-           press: lU,
-           consumeClick: sU
-         } = KV(kU, TU, FU),
-         rU = (0, RU.useRef)(null);
-       rU.current = (UU, oU) => {
-         const yU = oU.target;
-         ZU && yU.closest("[data-panel-drag]") && !yU.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && lU(UU, oU)
-       };
-       const aU = UU => {
- ... (38 more removed lines; see GitHub link above)
+           }), [FU]);
+           const hU = dU.nodes[0],
+             EU = void 0 === hU ? null : {
+               gameCategory: hU.game_category_id,
+               eventType: hU.event_type,
+               hoverInfo: eU("studioEventFlow:lockedInfo")
+             },
+             yU = null !== EU && dU.nodes.some((UU => UU.game_category_id !== EU.gameCategory || UU.event_type !== EU.eventType)),
+             cU = dU.nodes.some((UU => UU.game_category_id === tt)),
+             JU = Xa({
+               events: (0, tU.useMemo)((() => "loaded" !== gU.status ? null : Object.fromEntries(Object.entries(gU.data).filter((UU => {
```

#### 172. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9528-L9529` → after: `L4679-L4912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4679-L4912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4679-L4912) · [Before (L9528-L9529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9528-L9529)

```diff
-                 return yU.includes(oU)
-               }))[1] : "0px"
+                 return uU !== tt && uU !== OF
+               })))), [gU]),
+               picks: oU,
+               onPicksChange: WU,
+               keepMissingPick: !0,
+               addLabel: eU("studioEventFlow:addEvent"),
+               canAdd: UU => xa(dU, Ra(UU)),
+               vy: UU => {
+                 AU((uU => ea(uU, [Ra(UU)])))
+               },
+               addAllLabel: eU("studioEventFlow:addAll"),
+               onAddAll: UU => {
+                 AU((uU => ea(uU, UU.map(Ra))))
+               },
+               lockedTo: EU
+             }),
+ ... (218 more added lines; see GitHub link above)
```

#### 173. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9531-L9602` → after: `L4914-L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4914-L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4914-L4931) · [Before (L9531-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9531-L9602)

```diff
-             qU = oU("left").some((UU => "chat" !== UU));
-           return {
-             left: yU("left"),
-             right: qU ? `min(${yU("right")}, calc(70% - ${yU("left")}))` : yU("right"),
-             top: iD(oU("top")),
-             bottom: iD(oU("bottom"))
-           }
-         }(QU),
-         bU = UU => QU[UU].length > 0 && (0, nU.jsx)(UV, {
-           dock: UU,
-           groups: QU[UU],
-           groupKey: AU,
-           size: HU[UU],
-           hostFor: aU,
-           closers: YU,
-           worldExpanded: yU,
- ... (56 more removed lines; see GitHub link above)
+             csvExport: {
+               fileNameParts: [uU, eU("Event Flow")],
+               getTable: () => function(UU, uU) {
+                 const FU = Za(UU);
+                 return [
+                   ["starteventid", "endeventid", "time", "fraction_completed"], ...ja(UU, uU).map((UU => {
+                     var uU;
+                     let {
+                       edge: tU,
+                       fromCounts: aU,
+                       edgeCounts: gU
+                     } = UU;
+                     const pU = null === gU || null === aU || aU.playerCount <= 0 ? null : Math.min(1, gU.playerCount / aU.playerCount);
+                     return [FU(tU.from), FU(tU.to), null !== (uU = null === gU || void 0 === gU ? void 0 : gU.medianDeltaMs) && void 0 !== uU ? uU : null, pU]
+                   }))
+                 ]
+ ... (2 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9604-L9717` → after: `L4933-L4935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4933-L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4933-L4935) · [Before (L9604-L9717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9604-L9717)

```diff
-             disabled: !1
-           })
-         })]
-       })
-     }
- 
-     function aV() {
-       const {
-         t: UU
-       } = (0, WU.J)(), {
-         reset: oU
-       } = FV();
-       return oU ? (0, nU.jsxs)("div", {
-         className: "CodeEditorMoreOptionsRow",
-         children: [(0, nU.jsx)(sV, {
-           label: UU("codeEditorPanels:panelLayout"),
- ... (98 more removed lines; see GitHub link above)
+             onImport: UU => {
+               const uU = va(UU, eU);
+               return null !== uU.shape && AU(uU.shape), uU.error
```

#### 175. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9719-L9764` → after: `L4937-L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4937-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4937-L4944) · [Before (L9719-L9764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9719-L9764)

```diff
-             children: UU.name
-           }, UU.tutorial)))
-         })]
-       })
-     }
- 
-     function QV() {
-       const {
-         t: UU
-       } = (0, WU.J)();
-       return (0, nU.jsxs)("div", {
-         className: "WinterGameJamDescription",
-         children: [(0, nU.jsx)("p", {
-           children: UU("winterGameJam:category")
-         }), (0, nU.jsx)("p", {
-           children: UU("winterGameJam:enter")
- ... (30 more removed lines; see GitHub link above)
+             onAddEdge: (UU, uU) => {
+               AU((FU => function(UU, uU, FU) {
+                 return UU.edges.length >= pt ? UU : {
+                   ...UU,
+                   edges: [...UU.edges, {
+                     from: uU,
+                     to: FU
+                   }]
```

#### 176. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9766-L9904` → after: `L4946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4946) · [Before (L9766-L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9766-L9904)

```diff
-               }
-             }),
-             unlockPointerKey: "winterGameJam",
-             middleScreenPopupContainerClassName: WR.c
-           })
-         }({
-           onPublish: () => {
-             DU.current("Holiday")
-           }
-         })
-       };
-       return (0, RU.useEffect)((() => {
-         const UU = () => {
-           !0 === bU.k.getItem(AV) || HV.some((UU => null !== (0, GV.l)(UU))) || nR.NotificationProvider.hasPopup() || VU()
-         };
-         let oU = setTimeout(UU, 0);
- ... (123 more removed lines; see GitHub link above)
+               }(FU, UU, uU)))
```

#### 177. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9906-L9907` → after: `L4948-L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4948-L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4948-L4954) · [Before (L9906-L9907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9906-L9907)

```diff
-             onClick: () => {
-               zV.b.selectNextChannel(), oU.current.focus()
+             onRemoveEdge: (UU, uU) => {
+               AU((FU => function(UU, uU, FU) {
+                 return {
+                   ...UU,
+                   edges: UU.edges.filter((UU => !qt(UU.from, uU) || !qt(UU.to, FU)))
+                 }
+               }(FU, UU, uU)))
```

#### 178. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9909-L9919` → after: `L4956-L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4956-L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4956-L4962) · [Before (L9909-L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9909-L9919)

```diff
-             children: (0, nU.jsx)(rU.c, {
-               text: VU.elementContent
-             })
-           }),
-           onKeyDown: UU => {
-             const oU = kU === ZU.current.text;
-             if ("ArrowUp" !== UU.key && "ArrowDown" !== UU.key || !oU && "" !== kU) "Tab" === UU.key && !UU.shiftKey && VU && (UU.preventDefault(), zV.b.selectNextChannel());
-             else {
-               UU.preventDefault();
-               const yU = oU ? ZU.current.stepsBack : 0;
-               ZU.current = (0, zV.i)(yU + ("ArrowUp" === UU.key ? 1 : -1)), MU(ZU.current.text)
+             onRemoveNode: UU => {
+               AU((uU => function(UU, uU) {
+                 return {
+                   nodes: UU.nodes.filter((UU => !qt(UU, uU))),
+                   edges: UU.edges.filter((UU => !qt(UU.from, uU) && !qt(UU.to, uU)))
+                 }
+               }(uU, UU)))
```

#### 179. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9921-L9938` → after: `L4964-L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4964-L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4964-L4974) · [Before (L9921-L9938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9921-L9938)

```diff
-           }
-         })]
-       })
-     }
-     var gV = yU(2390),
-       LV = yU(1569);
-     class IV {
-       constructor(UU, oU, yU) {
-         this.measure = UU, this.apply = oU, this.now = yU, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
-       }
-       get rect() {
-         var UU, oU;
-         return null !== (UU = null === (oU = this.last) || void 0 === oU ? void 0 : oU.rect) && void 0 !== UU ? UU : null
-       }
-       sync() {
-         const UU = function(UU) {
- ... (2 more removed lines; see GitHub link above)
+           })
+         }
+         const Ha = 30;
+         const ma = 100,
+           wa = .05;
+ 
+         function Ya(UU, uU) {
+           const FU = UU.percentiles[uU.indexOf(.05)],
+             tU = UU.percentiles[uU.indexOf(.95)],
+             aU = ma * (gU = FU, pU = tU, Math.max(pU - gU, wa * Math.max(Math.abs(gU), Math.abs(pU)), 1));
+           var gU, pU;
```

#### 180. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9940-L9943` → after: `L4976-L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4976-L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4976-L4979) · [Before (L9940-L9943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9940-L9943)

```diff
-             left: oU,
-             top: yU,
-             width: Math.round(UU.right) - oU,
-             height: Math.round(UU.bottom) - yU
+             p5: FU,
+             p95: tU,
+             below: FU - aU,
+             above: tU + aU
```

#### 181. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9945-L9955` → after: `L4981-L5008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4981-L5008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L4981-L5008) · [Before (L9945-L9955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9945-L9955)

```diff
-         }(this.measure());
-         if (UU.width <= 0 || UU.height <= 0) return;
-         const oU = this.now(),
-           yU = this.last;
-         let qU = {
-           width: UU.width,
-           height: UU.height
-         };
-         null === yU || UU.width === yU.rect.width && UU.height === yU.rect.height || (this.resizing = oU - this.resizedAt < 100, this.resizedAt = oU);
-         const RU = null !== yU && this.resizing && oU - this.resizedAt < 100 && (UU.width !== yU.bufferSize.width || UU.height !== yU.bufferSize.height);
-         RU && (this.stretchedAt ??= oU), RU && oU - this.stretchedAt < 250 ? qU = yU.bufferSize : this.stretchedAt = null;
+         }
+         const Va = [
+           [1e9, 1e9, "B"],
+           [1e6, 1e6, "M"],
+           [1e4, 1e3, "K"]
+         ];
+ 
+         function Da(UU) {
+           const uU = Number(UU.toPrecision(3));
+           for (const [FU, tU, aU] of Va)
+             if (Math.abs(uU) >= FU) return `${Number((uU/tU).toPrecision(3)).toLocaleString("en-GB")}${aU}`;
+           return uU.toLocaleString("en-GB", {
+             maximumSignificantDigits: 3
+           })
+         }
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 182. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L9957-L10074` → after: `L5010-L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5010-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5010-L5012) · [Before (L9957-L10074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L9957-L10074)

```diff
-           rect: UU,
-           bufferSize: qU
-         };
-         var VU, kU;
-         null !== yU && (kU = DU, (VU = yU).rect.left === kU.rect.left && VU.rect.top === kU.rect.top && VU.rect.width === kU.rect.width && VU.rect.height === kU.rect.height && VU.bufferSize.width === kU.bufferSize.width && VU.bufferSize.height === kU.bufferSize.height) || (this.l … [truncated]
-       }
-       stop() {
-         null !== this.last && (this.last = null, this.apply(null))
-       }
-     }
- 
-     function BV(UU) {
-       const {
-         style: oU
-       } = document.documentElement;
-       for (const [yU, qU] of [
- ... (102 more removed lines; see GitHub link above)
+             line: "StudioEventValuesSwatchLine",
+             band: "StudioStatsChartLegendSwatchComparisonBand",
+             dashed: "StudioStatsChartLegendSwatchComparison"
```

#### 183. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10076-L10209` → after: `L5014-L5078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5014-L5078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5014-L5078) · [Before (L10076-L10209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10076-L10209)

```diff
-           onPointerMove: UU => {
-             VU.current = EV(UU)
-           },
-           onPointerLeave: () => {
-             VU.current = null
-           },
-           onPointerUp: null === nU || void 0 === nU ? void 0 : nU.onPointerUp,
-           onClick: UU => {
-             "pointerType" in UU.nativeEvent && "touch" === UU.nativeEvent.pointerType || MU(UU)
-           }
-         };
-       return {
-         picking: oU,
-         setPicking: yU,
-         hovered: qU,
-         slotHandlers: TU
- ... (118 more removed lines; see GitHub link above)
+           gg = 6;
+ 
+         function pg(UU, uU) {
+           if (void 0 !== uU) return (0, au.x)(uU, Da);
+           const FU = UU.some((UU => UU < 0)),
+             tU = UU.map((UU => ({
+               dateMs: 0,
+               value: Math.abs(UU)
+             })));
+           return (0, au.y)(tU, Da, !0) + (FU ? gg : 0)
+         }
+ 
+         function ng(UU) {
+           let {
+             legend: uU,
+             notes: FU = [],
+ ... (49 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10212-L10269` → after: `L5081-L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5081-L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5081-L5089) · [Before (L10212-L10269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10212-L10269)

```diff
-       }(), YU = (0, MU.g)("hideCoordinates"), QU = (0, JU.i)("localPlayerAlive"), AU = !QU || KU;
-       (0, RU.useEffect)((() => {
-         QU || wU()
-       }), [QU, wU]), (0, RU.useEffect)((() => {
-         !AU && DU && yU || lU(!1)
-       }), [AU, DU, yU, lU]);
-       const HU = GU.on ? PU.l : PU.e,
-         bU = eU ? PU.l : PU.e;
-       return (0, nU.jsxs)("div", {
-         className: "WorldPanel",
-         children: [(0, nU.jsxs)("div", {
-           className: "WorldPanelHeader",
-           "data-panel-drag": !0,
-           children: [(0, nU.jsx)("span", {
-             className: "WorldPanelTitle",
-             children: VU("codeEditorWorld:title")
- ... (42 more removed lines; see GitHub link above)
+         var Ag = FU(7885);
+ 
+         function og(UU) {
+           return UU
+         }
+         const Wg = {
+             toPlot: og,
+             fromPlot: og,
+             isLog: !1
```

#### 185. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10271-L10289` → after: `L5091-L5112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5091-L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5091-L5112) · [Before (L10271-L10289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10271-L10289)

```diff
-           ...OU,
-           children: [!AU && !eU && (0, nU.jsx)("div", {
-             className: "WorldPanelCrosshair",
-             children: "+"
-           }), !AU && "touch" !== hU && (0, nU.jsxs)("div", {
-             className: "WorldPanelHint",
-             children: [eU && VU(kU ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !eU && "none" === hU && !GU.on && VU(kU ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !eU && "none" === hU && GU.on && VU("codeEditorWorld:clickToFly"), "mouse" == … [truncated]
-               children: [(0, nU.jsx)(gV.d, {
-                 noaAction: "OpenLobbyLeaderboard"
-               }), VU("codeEditorWorld:backToCode")]
-             })]
-           }), AU && (0, nU.jsxs)("div", {
-             className: "WorldPanelWaiting",
-             children: [(0, nU.jsx)("span", {
-               children: VU(QU ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
-             }), (0, nU.jsx)(PU.e, {
- ... (3 more removed lines; see GitHub link above)
+           Kg = Array.from({
+             length: 13
+           }, ((UU, uU) => 0 === uU ? 0 : 10 ** (uU - 1)));
+         const xg = .25,
+           Lg = .5,
+           eg = 5,
+           bg = {
+             top: 8,
+             right: 16,
+             bottom: 0,
+             left: 0
+           };
+ 
+         function qg(UU) {
+           const {
+             t: uU
+ ... (6 more added lines; see GitHub link above)
```

#### 186. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10291-L10393` → after: `L5114-L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5114-L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5114-L5145) · [Before (L10291-L10393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10291-L10393)

```diff
-         })]
-       })
-     }
-     var fV = yU(4802);
- 
-     function Uk(UU) {
-       let {
-         gT: oU,
-         setWorld: yU,
-         toggleWorld: qU,
-         aiShown: RU,
-         closeAi: DU
-       } = UU;
-       const {
-         t: VU
-       } = (0, WU.J)(), kU = RU ? "ai" : "hidden" !== oU ? "world" : "code", MU = [{
- ... (87 more removed lines; see GitHub link above)
+         }
+ 
+         function Cg(UU, uU) {
+           return [uU, UU("Median"), UU("25th percentile"), UU("75th percentile")]
+         }
+ 
+         function vg(UU) {
+           var uU, FU, tU;
+           return [null !== (uU = null === UU || void 0 === UU ? void 0 : UU.median) && void 0 !== uU ? uU : null, null !== (FU = null === UU || void 0 === UU ? void 0 : UU.p25) && void 0 !== FU ? FU : null, null !== (tU = null === UU || void 0 === UU ? void 0 : UU.p75) && void 0  … [truncated]
+         }
+ 
+         function ig(UU) {
+           const uU = UU.flatMap((UU => null === UU.point ? [] : [UU.point]));
+           return function(UU, uU) {
+             var FU, tU;
+             const aU = Math.min(...uU),
+ ... (16 more added lines; see GitHub link above)
```

#### 187. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10395-L10420` → after: `L5147-L5170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5147-L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5147-L5170) · [Before (L10395-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10395-L10420)

```diff
-           tU && jU.current && (jU.current = !1, null === (UU = BU.current) || void 0 === UU || UU.focus())
-         }), [tU]);
-         const SU = (0, yk.b)(),
-           dU = (0, RU.useRef)(null),
-           uU = (0, RU.useRef)(null),
-           {
-             openInGameMenuName: EU,
-             openEverythingMenuName: cU,
-             worldPanelHud: iU
-           } = (0, LU.q)(["openInGameMenuName", "openEverythingMenuName", "worldPanelHud"]),
-           fU = UU => {
-             qU && (dU.current = UU, Go.current = !0)
-           };
-         (0, aU.i)("OpenReportMenu", (() => {
-           fU("CT")
-         })), (0, aU.i)("OpenStoreFromCodeEditor", (() => {
- ... (10 more removed lines; see GitHub link above)
+           let {
+             points: FU,
+             scale: tU,
+             partialLabel: aU
+           } = UU;
+           const {
+             t: gU
+           } = (0, xU.C)(), pU = [{
+             label: gU("Median"),
+             kind: "line",
+             colour: ug
+           }, {
+             label: gU("Middle half"),
+             kind: "band",
+             colour: ug
+           }];
+ ... (8 more added lines; see GitHub link above)
```

#### 188. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10422-L10462` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5172) · [Before (L10422-L10462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10422-L10462)

```diff
-         }), [qU]);
-         const [Uo, oo] = function() {
-           const [UU, oU] = (0, RU.useState)(hk);
-           return (0, aU.i)("CodeEditorAiHelperShown", (UU => {
-             oU(UU)
-           })), [UU, (0, RU.useCallback)((UU => {
-             hk = UU, pU.m.MT("CodeEditorAiHelperShown", UU)
-           }), [])]
-         }(), [yo, qo] = (0, RU.useState)(null), [Ro, Do] = (0, RU.useState)([]), [Vo, ko] = (0, RU.useState)(0), [Mo, Zo] = (0, RU.useState)(0), [no, To] = (0, RU.useState)(""), ho = (0, RU.useRef)(null), [po, mo] = (0, RU.useState)(TU ? Dk.h : null), Co = TU || null !== mU, wo = … [truncated]
-           [vR.i]: ""
-         }), [So, Xo] = (0, RU.useState)(void 0), Eo = `${vo.gameNameWithVariation}/${vo.lobbyName}`;
-         (0, RU.useEffect)((() => {
-           Xo(void 0)
-         }), [Eo]);
-         const [Wo, co] = (0, RU.useState)({
-           assets: {},
- ... (25 more removed lines; see GitHub link above)
+         }
```

#### 189. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10465-L10565` → after: `L5175-L5198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5175-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5175-L5198) · [Before (L10465-L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10465-L10565)

```diff
-           eU(UU), clearTimeout(Qo.current), Qo.current = setTimeout((() => {
-             eU({
-               message: null,
-               type: null
-             })
-           }), 3e3)
-         }
-         const Oy = (0, RU.useCallback)((function() {
-             let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             Vy.current && ky.current && (ZU.gameBridge.send("sendCodeCollab", {
-               JR: tR.d.Leave,
-               GR: (0, tR.s)(ky.current),
-               Qn: !!UU || null
-             }), Vy.current = !1, ky.current = null), Lo(null)
-           }), []),
-           Jy = (0, RU.useCallback)((UU => {
- ... (85 more removed lines; see GitHub link above)
+           var uU;
+           let {
+             points: FU,
+             scale: tU,
+             isLastPartial: aU = !1,
+             labelEvery: gU
+           } = UU;
+           const {
+             t: pU
+           } = (0, xU.C)(), nU = FU.length - 1, NU = FU.map(((UU, uU) => {
+             const {
+               point: FU
+             } = UU, gU = null === FU ? null : tU.toPlot(FU.median), pU = null === FU ? null : [tU.toPlot(FU.p25), tU.toPlot(FU.p75)], NU = null === gU || null === pU ? null : [gU - pU[0], pU[1] - gU], dU = aU && uU === nU;
+             return {
+               index: uU,
+               label: UU.label,
+ ... (8 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10567-L10569` → after: `L5200-L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5200-L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5200-L5322) · [Before (L10567-L10569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10567-L10569)

```diff
-             null === (oU = ey.current) || void 0 === oU || oU.onLobbyFilesChanged({
-               ...RU,
-               ...(0, uR.j)(io.current.assets)
+           })), dU = NU.findLastIndex((UU => null !== UU.median && !UU.isPartial)), AU = UU => !UU.isPartial, oU = UU => UU.isPartial || UU.index === dU;
+           return (0, zU.jsx)(RU.e, {
+             width: "100%",
+             height: "100%",
+             children: (0, zU.jsxs)(fU.c, {
+               data: NU,
+               margin: bg,
+               children: [(0, zU.jsx)(lU.d, {
+                 stroke: Fu.grid,
+                 strokeOpacity: .3,
+                 strokeDasharray: "3 3",
+                 vertical: !1
+               }), (0, zU.jsx)(OU.d, {
+                 dataKey: "label",
+                 stroke: Fu.axis,
+                 Bo: {
+ ... (107 more added lines; see GitHub link above)
```

#### 191. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10571-L10580` → after: `L5324-L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5324-L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5324-L5358) · [Before (L10571-L10580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10571-L10580)

```diff
-           }), [Ay]),
-           xy = (0, RU.useCallback)((() => Tk(My.current).then((async UU => {
-             if (!Vy.current || !UU.files) return null;
-             by(UU.files);
-             const oU = await PD({
-               action: "state"
-             });
-             return fo(oU), {
-               ...UU.files,
-               ...(0, uR.j)(oU.assets)
+           })
+         }
+         const Pg = {
+           minute: 5,
+           fiveMinutes: 3
+         };
+ 
+         function hg(UU) {
+           let {
+             stats: uU,
+             eventLabel: FU,
+             isPerPlayer: aU,
+             includesPlayersFromBeforeTracking: gU,
+             setIncludesPlayersFromBeforeTracking: pU
+           } = UU;
+           const {
+ ... (19 more added lines; see GitHub link above)
```

#### 192. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10582-L10602` → after: `L5360-L5369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5360-L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5360-L5369) · [Before (L10582-L10602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10582-L10602)

```diff
-           })).catch((UU => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", UU), ay({
-             message: "Could not refresh the file list",
-             type: "warning"
-           }), null)))), [by, fo]),
-           Ny = () => {
-             kU()
-           };
-         (0, RU.useEffect)((() => {
-           if (sU(""), !qU || !TU) return;
-           let UU = !1;
-           return io.current = {
-             assets: {},
-             revision: 0
-           }, co(io.current), PD({
-             action: "state"
-           }).then((oU => {
- ... (5 more removed lines; see GitHub link above)
+           }(WU);
+           let iU = nU("Too few players in each band of playtime to compare them yet.");
+           if (null !== vU) {
+             const [UU, uU] = [WU[vU.first], WU[vU.last]];
+             null !== UU && null !== uU && (iU = nU("studioEventValues:playtime", {
+               from: Da(UU.median),
+               fromBand: KU[vU.first],
+               to: Da(uU.median),
+               toBand: KU[vU.last]
+             }))
```

#### 193. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10604-L10638` → after: `L5371-L5420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5371-L5420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5371-L5420) · [Before (L10604-L10638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10604-L10638)

```diff
-         }), [qU, TU, fo]);
-         const zy = (0, RU.useCallback)((function() {
-             let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-             ky.current && ZU.gameBridge.send("sendCodeCollab", {
-               JR: tR.d.Submit,
-               GR: (0, tR.s)(ky.current),
-               ...UU ? {
-                 HR: "keepOpen"
-               } : {}
-             })
-           }), []),
-           vy = function() {
-             let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-             "exportButton" === Fo && ((0, GV.e)("exportButton"), Go.current = !0), (0, xR.f)(UU), Yo.current = !0, Ny()
-           },
-           ty = (0, RU.useCallback)((() => {
- ... (19 more removed lines; see GitHub link above)
+           const sU = {
+             fileNameParts: [nU("As players play on"), FU, nU(aU ? "Per player" : "Overall"), nU("minute" === NU ? "20 min" : "1 hour")],
+             getTable: () => [Cg(nU, nU("Playtime (min)")), ...WU.map(((UU, uU) => [uU * oU, ...vg(UU)]))]
+           };
+           return (0, zU.jsx)(zu, {
+             title: nU("As players play on"),
+             hoverInfo: nU(aU ? "The median of players' latest values by how long they had played your game in all when they got it, with the middle half shaded. Only players who stay reach the later bands, so those come from fewer, keener players." : "The median for players by ho … [truncated]
+             status: "ready",
+             hasData: WU.some((UU => null !== UU)),
+             csvExport: sU,
+             className: "StudioEventValuesChart",
+             headerActions: (0, zU.jsxs)(zU.Fragment, {
+               children: [(0, zU.jsx)(CU.bb, {
+                 active: "minute" === NU,
+                 onClick: () => {
+                   dU("minute")
+ ... (34 more added lines; see GitHub link above)
```

#### 194. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10640-L10656` → after: `L5422-L5449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5422-L5449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5422-L5449) · [Before (L10640-L10656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10640-L10656)

```diff
-           }), []),
-           Ly = (0, RU.useCallback)((UU => {
-             if (!Zy.current && wo && (KU.current || TU)) {
-               if (TU) {
-                 var oU;
-                 const yU = (0, gR.r)(Py.current, My.current),
-                   qU = Math.min(jo.A, Math.max(0, jo.G - yU)),
-                   RU = UU.slice(0, qU);
-                 return hU.current = RU, Bo((UU => ({
-                   ...UU,
-                   [My.current]: RU
-                 }))), void(null === (oU = ey.current) || void 0 === oU || oU.onDocTextChanged(My.current, RU))
-               }
-               hU.current = UU, To(UU)
-             }
-           }), [wo, TU]);
- ... (1 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function Eg(UU) {
+           return Number(UU.toPrecision(12))
+         }
+ 
+         function yg(UU, uU) {
+           const FU = [];
+           for (let tU = Math.floor(Math.log10(UU)); tU <= Math.ceil(Math.log10(uU)); tU++)
+             for (const UU of [1, 2, 5]) FU.push(Eg(UU * 10 ** tU));
+           return FU
+         }
+ 
+         function cg(UU) {
+           let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+ ... (12 more added lines; see GitHub link above)
```

#### 195. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10663-L10664` → after: `L5452-L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5452-L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5452-L5455) · [Before (L10663-L10664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10663-L10664)

```diff
-             pos: oU,
-             canChangePos: yU
+             gameAnalyticsId: FU,
+             selection: tU,
+             eventLabel: aU,
+             isPerPlayer: gU
```

#### 196. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10666-L10695` → after: `L5457-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5457-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5457-L5475) · [Before (L10666-L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10666-L10695)

```diff
-           if (HU.featureFlags.canSeePlayerWrittenText && !TU)
-             if (Oy(), null !== oU && (oU = [...oU]), wU(oU), KU.current = yU, null !== oU) {
-               hU.current = "", To(""), DU();
-               const UU = {
-                   kind: "codeBlock",
-                   pos: oU
-                 },
-                 qU = (0, tR.s)(UU);
-               ho.current !== qU && (ho.current = qU, Do([]), Zo(Vo)), mo((0, Dk.e)(qU, [oU[0], oU[1], oU[2]], !!yU)), ky.current = UU, ZU.gameBridge.send("sendCodeCollab", {
-                 JR: tR.d.Join,
-                 GR: (0, tR.s)(UU)
-               }), Vy.current = !0
-             } else qU && kU()
-         })), (0, aU.i)("codeCollabRejoin", (UU => {
-           const oU = ky.current ? (0, tR.s)(ky.current) : null;
-           oU && UU.docKey === oU && (hU.current = UU.doc, TU || To(UU.doc), Lo((oU => oU ? {
- ... (14 more removed lines; see GitHub link above)
+           const {
+             t: pU
+           } = (0, xU.C)(), {
+             userContext: nU,
+             isUserContextUpdating: NU
+           } = (0, LU.b)(), dU = gU ? "latest" : "total", AU = YF((() => MU.c.getGameEventValueSpread(nU, {
+             gameAnalyticsId: FU,
+             gameCategoryId: tU.gameCategory,
+             eventType: tU.eventType,
+             eventValue: tU.eventValue,
+             measure: dU
+           })), [FU, tU.gameCategory, tU.eventType, tU.eventValue, dU], !NU, "Failed to load game event value spread"), oU = "loaded" === AU.status ? AU.data : null, WU = (null !== (uU = null === oU || void 0 === oU ? void 0 : oU.bins) && void 0 !== uU ? uU : []).map(((UU, uU) =>  … [truncated]
+             let FU = `${Da(UU.from)} \u2013 ${Da(UU.to)}`;
+             return UU.isTop ? FU = pU("studioEventValues:spreadOver", {
+               value: Da(UU.from)
+             }) : UU.from === UU.to && (FU = Da(UU.from)), {
+ ... (3 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10697-L10726` → after: `L5477-L5534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5477-L5534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5477-L5534) · [Before (L10697-L10726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10697-L10726)

```diff
-             return
-           }
-           if (UU.type === tR.f.EngineSettings && TU) return void zo(KD(UU.engineSettings));
-           const RU = UU.type === tR.f.Joined ? (0, tR.i)(UU.docKey) : null,
-             DU = TU && "lobby" === (null === (oU = ky.current) || void 0 === oU ? void 0 : oU.kind) && (0, gR.h)(ky.current.path) && "lobby" === (null === RU || void 0 === RU ? void 0 : RU.kind) && (0, gR.h)(RU.path);
-           if (!yU || UU.docKey === yU || DU)
-             if (UU.type !== tR.f.ForceClose) {
-               if (qU)
-                 if (UU.type === tR.f.Joined) {
-                   var VU;
-                   const nU = JSON.parse(UU.peers),
-                     PU = UU.existingCursors ? JSON.parse(UU.existingCursors) : [],
-                     CU = (0, jR.e)(),
-                     wU = hD(),
-                     {
-                       gsUrl: KU,
- ... (14 more removed lines; see GitHub link above)
+           })), KU = WU.find((UU => UU.isTop)), eU = function(UU) {
+             const uU = UU <= 4 ? 1 : cg(UU / 4);
+             return Array.from({
+               length: Math.ceil(UU / uU) + 1
+             }, ((UU, FU) => FU * uU))
+           }(Math.max(0, ...WU.map((UU => UU.players))));
+           let bU = "";
+           null !== oU && 1 === oU.playerCount ? bU = pU(gU ? "studioEventValues:spreadOnePlayerLatest" : "studioEventValues:spreadOnePlayerTotal", {
+             event: aU,
+             value: Da(oU.median)
+           }) : null !== oU && (bU = pU(gU ? "studioEventValues:spreadLatest" : "studioEventValues:spreadTotal", {
+             players: Fg(oU.playerCount),
+             event: aU,
+             median: Da(oU.median),
+             p90: Da(oU.p90)
+           })), void 0 !== KU && (bU += ` ${pU("studioEventValues:spreadTop",{from:Da(KU.from),to:Da(KU.to)})}`);
+ ... (42 more added lines; see GitHub link above)
```

#### 198. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10728-L10997` → after: `L5536-L5594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5536-L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5536-L5594) · [Before (L10728-L10997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10728-L10997)

```diff
-                     if (oU.schematicId && Xo(oU.schematicId), !Vy.current) return;
-                     const RU = null !== (yU = oU.code) && void 0 !== yU ? yU : "",
-                       DU = null !== (qU = oU.collabVersion) && void 0 !== qU ? qU : 0;
-                     hU.current = RU, TU || To(RU), TU && oU.files ? Bo(oU.files) : TU && Bo((UU => ({
-                       ...UU,
-                       [My.current]: RU
-                     })));
-                     const VU = {
-                       doc: RU,
-                       version: DU,
-                       clientID: CU,
-                       docKey: rU,
-                       peers: nU,
-                       editorCount: UU.editorCount,
-                       existingCursors: PU,
-                       httpConfig: wU
- ... (254 more removed lines; see GitHub link above)
+                     return null !== (uU = null === (FU = WU[UU]) || void 0 === FU ? void 0 : FU.label) && void 0 !== uU ? uU : ""
+                   },
+                   minTickGap: 6
+                 }), (0, zU.jsx)(TU.d, {
+                   stroke: Fu.axis,
+                   Bo: {
+                     fontSize: 11
+                   },
+                   ticks: eU,
+                   domain: [0, eU[eU.length - 1]],
+                   tickFormatter: UU => Da(UU),
+                   width: 40
+                 }), (0, zU.jsx)(HU.c, {
+                   cursor: {
+                     fill: Fu.grid,
+                     fillOpacity: .15
+ ... (43 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L10999-L11113` → after: `L5596-L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5596-L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5596-L5625) · [Before (L10999-L11113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L10999-L11113)

```diff
-           }), [zy, TU]),
-           qq = (0, RU.useCallback)((UU => {
-             const oU = mU,
-               yU = KU.current;
-             TU || !oU || ZU.gameBridge.lookup("codeBlockClickable", oU) ? (0, Rk.p)(UU, {
-               submit: () => {
-                 zy(), pU.m.MT("chat", {
-                   content: [{
-                     str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
-                     style: {
-                       color: OU.O.cyanUiText
-                     }
-                   }]
-                 }), !TU && oU && setTimeout((() => {
-                   ZU.gameBridge.send("clickCodeBlock", oU)
-                 }), 1e3)
- ... (99 more removed lines; see GitHub link above)
+           })
+         }
+         const Sg = 1.5;
+ 
+         function Zg(UU, uU) {
+           const FU = kU(UU.summary, uU),
+             tU = Ya(UU.summary, uU),
+             aU = [];
+           FU.playerCount < Ha && aU.push({
+             kind: "fewPlayers",
+             players: FU.playerCount
+           }), FU.max > tU.above && aU.push({
+             kind: "biggest",
+             biggest: FU.max,
+             p95: tU.p95
+           }), FU.min < tU.below && aU.push({
+ ... (14 more added lines; see GitHub link above)
```

#### 200. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11115` → after: `L5627-L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5627-L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5627-L5630) · [Before (L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11115)

```diff
-             content: oU
+             byEventType: uU,
+             percentiles: FU,
+             selection: aU,
+             onPick: gU
```

#### 201. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11117-L11292` → after: `L5632-L5667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5632-L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5632-L5667) · [Before (L11117-L11292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11117-L11292)

```diff
-           if (!TU && null === ho.current) return;
-           const yU = Array.isArray(oU) ? oU : [oU],
-             qU = yU.some((UU => {
-               var oU;
-               return (null === UU || void 0 === UU || null === (oU = UU.style) || void 0 === oU ? void 0 : oU.color) === OU.O.redUiText
-             })),
-             RU = yU.map((UU => {
-               var oU;
-               const yU = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.str) && void 0 !== oU ? oU : UU;
-               return "string" === typeof yU ? yU : ""
-             })).join("");
-           qU && /world code|error/i.test(RU) && (Do((UU => [...UU, RU].slice(-10))), ko((UU => UU + 1)), (0, Rk.h)(RU))
-         })), (0, RU.useEffect)((() => {
-           if (!qU || !TU || !Ky) return;
-           let UU = !1;
-           return (async (oU, yU) => {
- ... (160 more removed lines; see GitHub link above)
+           const {
+             t: nU
+           } = (0, xU.C)(), NU = function(UU, uU) {
+             const FU = Object.values(UU).some((UU => Object.values(UU).some((UU => UU.summary.playerCount >= Ha))));
+             return Object.keys(UU).sort().flatMap((tU => Object.keys(UU[tU]).sort().flatMap((aU => Zg(UU[tU][aU], uU).filter((UU => function(UU) {
+               return "averageLifted" !== UU.kind
+             }(UU) && ("fewPlayers" !== UU.kind || FU))).map((UU => ({
+               eventType: tU,
+               eventValue: aU,
+               flag: UU
+             })))))))
+           }(uU, FU);
+           return 0 === NU.length ? null : (0, zU.jsxs)("div", {
+             className: "StudioEventValuesWorthALook",
+             children: [(0, zU.jsx)("span", {
+               className: "StudioEventValuesWorthALookLabel",
+ ... (20 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11294-L11330` → after: `L5669-L5687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5669-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5669-L5687) · [Before (L11294-L11330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11294-L11330)

```diff
-                 })
-               }), Ko && Date.now() < Date.UTC(2027, 0, 1) && (0, nU.jsx)(bV, {
-                 onExport: vy
-               }), (0, nU.jsx)(Uk, {
-                 gT: Tq,
-                 setWorld: hq,
-                 toggleWorld: Pq,
-                 aiShown: Cq,
-                 closeAi: Rq
-               })]
-             }), (0, nU.jsxs)("div", {
-               className: "CodeEditorTopRight",
-               children: [wo && (0, nU.jsx)(XU.h, {
-                 tooltipInner: Sy("codeEditor:helpTooltip"),
-                 hideTooltip: "helpButton" === Fo,
-                 children: (0, nU.jsx)(JV.i, {
- ... (21 more removed lines; see GitHub link above)
+                 }
+               }, (0, zU.jsx)(vU.c, {
+                 name: "triangle-exclamation"
+               }), function(UU, uU, FU) {
+                 switch (UU.kind) {
+                   case "fewPlayers":
+                     return 1 === UU.players ? FU("studioEventValues:flagOnePlayer", {
+                       event: uU
+                     }) : FU("studioEventValues:flagFewPlayers", {
+                       event: uU,
+                       players: Fg(UU.players)
+                     });
+                   case "biggest":
+                     return FU("studioEventValues:flagBiggest", {
+                       event: uU
+                     });
+ ... (3 more added lines; see GitHub link above)
```

#### 203. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11332-L11360` → after: `L5689-L5774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5689-L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5689-L5774) · [Before (L11332-L11360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11332-L11360)

```diff
-                   })
-                 })
-               }), (0, nU.jsx)(XU.h, {
-                 tooltipInner: Sy("codeEditor:closeTooltip"),
-                 children: (0, nU.jsx)("div", {
-                   className: "CodeEditorCloseButtonClickZone",
-                   onClick: () => {
-                     Ny()
-                   },
-                   children: (0, nU.jsx)(PU.i, {
-                     className: "CodeEditorCloseButton"
-                   })
-                 })
-               })]
-             })]
-           }), (0, nU.jsx)(BR, {
- ... (13 more removed lines; see GitHub link above)
+                 }
+               }(NU, dU, nU))
+             }))]
+           })
+         }
+ 
+         function Qg(UU, uU) {
+           switch (UU.kind) {
+             case "fewPlayers":
+               return 1 === UU.players ? uU("studioEventValues:fewPlayersOne") : uU("studioEventValues:fewPlayers", {
+                 players: Fg(UU.players)
+               });
+             case "biggest":
+               return uU("studioEventValues:biggestFarOut", {
+                 biggest: Da(UU.biggest),
+                 p95: Da(UU.p95)
+ ... (70 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11362-L11364` → after: `L5776-L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5776-L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5776-L5781) · [Before (L11362-L11364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11362-L11364)

```diff
-                 worldView: Oq.worldView && {
-                   content: bq,
-                   close: pq
+                 interval: "preserveStartEnd",
+                 minTickGap: 6
+               }), (0, zU.jsx)(TU.d, {
+                 stroke: Fu.axis,
+                 Bo: {
+                   fontSize: 11
```

#### 205. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11366-L11368` → after: `L5783-L5788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5783-L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5783-L5788) · [Before (L11366-L11368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11366-L11368)

```diff
-                 docs: Oq.docs && {
-                   content: xq,
-                   close: Mq ? void 0 : By
+                 tickFormatter: UU => Da(UU),
+                 width: pg(FU)
+               }), (0, zU.jsx)(HU.c, {
+                 cursor: {
+                   stroke: Fu.axis,
+                   strokeDasharray: "3 3"
```

#### 206. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11370-L11372` → after: `L5790-L5800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5790-L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5790-L5800) · [Before (L11370-L11372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11370-L11372)

```diff
-                 ai: Oq.ai && {
-                   content: Nq,
-                   close: Zq ? void 0 : Rq
+                 content: UU => {
+                   var uU;
+                   let {
+                     active: FU,
+                     payload: tU
+                   } = UU;
+                   const aU = null === tU || void 0 === tU || null === (uU = tU[0]) || void 0 === uU ? void 0 : uU.payload;
+                   return FU && void 0 !== aU && null !== aU.total ? (0, zU.jsx)(Ng, {
+                     title: aU.tooltipTitle,
+                     rows: [Da(aU.total), ...aU.tooltipNotes]
+                   }) : null
```

#### 207. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11374-L11421` → after: `L5802-L5819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5802-L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5802-L5819) · [Before (L11374-L11421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11374-L11421)

```diff
-               },
-               worldExpanded: "expanded" === Tq,
-               children: [TU && (0, nU.jsx)(cR, {
-                 schematics: Wo.assets,
-                 onManageSchematic: UU => {
-                   wo && nR.NotificationProvider.showCustomPopup({
-                     body: oU => (0, nU.jsx)(wD, {
-                       initialPath: UU,
-                       onChanged: fo,
-                       onClose: oU
-                     }),
-                     unlockPointerKey: "worldCodeSchematics",
-                     middleScreenPopupContainerClassName: WR.c
-                   })
-                 },
-                 files: Io,
- ... (32 more removed lines; see GitHub link above)
+               }), (0, zU.jsx)(wU.d, {
+                 dataKey: "todayTotal",
+                 stroke: ug,
+                 strokeOpacity: Lg,
+                 strokeWidth: 2,
+                 strokeDasharray: "4 4",
+                 dot: Ig,
+                 activeDot: !1,
+                 connectNulls: !0,
+                 isAnimationActive: !1
+               }), (0, zU.jsx)(wU.d, {
+                 dataKey: "solidTotal",
+                 stroke: ug,
+                 strokeWidth: 2,
+                 dot: {
+                   r: 3,
+ ... (2 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11423-L11436` → after: `L5821-L5823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5821-L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5821-L5823) · [Before (L11423-L11436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11423-L11436)

```diff
-                 onRenameFolder: (UU, oU) => {
-                   const [yU] = (0, gR.n)([My.current], UU, oU);
-                   yU && (my.current = {
-                     fromPath: yU[0],
-                     toPath: yU[1]
-                   }, oy(yU[1])), ZU.gameBridge.send("sendCodeCollab", {
-                     JR: tR.d.RenameFolder,
-                     GR: (0, tR.s)({
-                       kind: "lobby",
-                       path: My.current
-                     }),
-                     Hn: UU,
-                     bn: oU
-                   })
+                 activeDot: {
+                   r: 4,
+                   strokeWidth: 0
```

#### 209. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11438-L11469` → after: `L5825-L5826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5825-L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5825-L5826) · [Before (L11438-L11469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11438-L11469)

```diff
-                 onDelete: Qy
-               }), (0, nU.jsx)(RU.Suspense, {
-                 fallback: (0, nU.jsx)("div", {
-                   className: "CodeEditorContent",
-                   children: (0, nU.jsx)(GU.b, {})
-                 }),
-                 children: (0, nU.jsx)(Vk, {
-                   isLobbyCode: TU,
-                   code: go ? go.doc : hU.current,
-                   files: TU ? Io : void 0,
-                   activePath: TU ? Uy : void 0,
-                   pluginName: yy,
-                   pluginFile: Ry,
-                   pluginSource: yy && Ry ? null === (yU = SR.e[yy]) || void 0 === yU ? void 0 : yU.files[Ry] : void 0,
-                   onChange: Ly,
-                   canEditCode: wo,
- ... (16 more removed lines; see GitHub link above)
+                 connectNulls: !0,
+                 isAnimationActive: !1
```

#### 210. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11471-L11494` → after: `L5828-L5908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5828-L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5828-L5908) · [Before (L11471-L11494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11471-L11494)

```diff
-             }), (0, nU.jsx)("div", {
-               className: ry()("CodeEditorMessage", {
-                 CodeEditorMessageHidden: !rU.message,
-                 CodeEditorMessageSuccess: "success" === rU.type
-               }),
-               children: rU.message && (0, nU.jsx)("div", {
-                 className: "CodeEditorMessageText",
-                 children: rU.message
-               })
-             })]
-           }), !TU && wo && KU.current && (0, nU.jsx)(FD, {
-             length: no.length
-           }), (null === ny || void 0 === ny ? void 0 : ny.fallback) && (0, nU.jsx)(eD, {
-             fallback: ny.fallback,
-             onGoToLine: Xy
-           }), (0, nU.jsxs)("div", {
- ... (8 more removed lines; see GitHub link above)
+             })
+           })
+         }
+ 
+         function Bg(UU) {
+           var uU;
+           let {
+             stats: FU,
+             dayMs: aU,
+             percentiles: gU,
+             eventLabel: pU,
+             isPerPlayer: nU
+           } = UU;
+           const {
+             t: NU
+           } = (0, xU.C)(), [dU, AU] = (0, tU.useState)(!1), oU = dg(aU), WU = qg(nU), KU = FU.byDay.length - 1, LU = FU.byDay.map(((UU, uU) => ({
+ ... (65 more added lines; see GitHub link above)
```

#### 211. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11496` → after: `L5910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5910) · [Before (L11496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11496)

```diff
-                   bU(!AU)
+                   AU(!1)
```

#### 212. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11498-L11506` → after: `L5912-L5914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5912-L5914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5912-L5914) · [Before (L11498-L11506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11498-L11506)

```diff
-                 children: (0, nU.jsx)(CU.c, {
-                   name: AU ? "moon" : "sun-bright"
-                 })
-               })
-             }), (0, nU.jsx)(XU.h, {
-               tooltipInner: Sy(zq ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
-               placement: "top",
-               children: (0, nU.jsx)(PU.l, {
-                 className: "CodeEditorButton",
+                 children: NU("Total")
+               }), (0, zU.jsx)(CU.bb, {
+                 active: dU,
```

#### 213. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11508` → after: `L5916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5916) · [Before (L11508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11508)

```diff
-                   zy(zq), zq && uD("worldView")
+                   AU(!0)
```

#### 214. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L11510-L12104` → after: `L5918-L5931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5918-L5931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5918-L5931) · [Before (L11510-L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L11510-L12104)

```diff
-                 padDefaultFocus: !0,
-                 children: Sy("codeEditor:submitCode")
-               })
-             }), (0, nU.jsx)(XU.h, {
-               tooltipInner: Gq("docs") ? Sy("codeEditor:hideDocsTooltip") : Sy("codeEditor:showDocsTooltip"),
-               placement: "top",
-               hideTooltip: "docsButton" === ro || "hideDocsButton" === ro,
-               children: (0, nU.jsx)(JV.i, {
-                 tutorial: so,
-                 step: zU ? "hideDocsButton" : "docsButton",
-                 text: Sy(zU ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
-                 enabled: !!wo,
-                 placement: "top",
-                 waitForClick: !0,
-                 onPrevious: zU && "welcome" === so ? By : void 0,
-                 children: (0, nU.jsx)(PU.y, {
- ... (579 more removed lines; see GitHub link above)
+                 children: NU("Spread")
+               })]
+             }),
+             legend: (0, zU.jsx)(ng, {
+               legend: dU ? bU.legend : PU,
+               notes: dU ? bU.notes : [],
+               reading: yU
+             }),
+             children: [dU && (0, zU.jsx)(Gg, {
+               points: LU,
+               scale: eU,
+               isLastPartial: !0
+             }), !dU && (0, zU.jsx)(kg, {
+               data: GU
```

#### 215. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12228-L12440` → after: `L5935-L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5935-L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5935-L5940) · [Before (L12228-L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12228-L12440)

```diff
-       }), [oU, qU, UU])
-     }
-     var uU = yU(1760);
-     const XU = (0, uU.i)((UU => UU.PadSneakChip));
- 
-     function EU(UU) {
-       const [oU, yU, qU] = function(UU) {
-         const oU = parseInt(UU.substring(1), 16),
-           yU = (oU >> 16) / 255,
-           qU = (oU >> 8 & 255) / 255,
-           RU = (255 & oU) / 255,
-           DU = Math.max(yU, qU, RU),
-           VU = Math.min(yU, qU, RU),
-           kU = (DU + VU) / 2,
-           MU = DU - VU;
-         if (0 === MU) return [0, 0, kU];
- ... (197 more removed lines; see GitHub link above)
+         var Mg = FU(6497);
+         const Xg = 2e3,
+           Rg = 2e4;
+ 
+         function fg(UU) {
+           return UU.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
```

#### 216. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12442-L12483` → after: `L5942-L5944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5942-L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5942-L5944) · [Before (L12442-L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12442-L12483)

```diff
-       }), [UU]), (0, IU.c)("localPlayerAliveSet", (() => {
-         qU.current && yU.current({
-           cause: "aliveSet"
-         })
-       }))
-     }
- 
-     function eo(UU, oU) {
-       const yU = (0, RU.useRef)(null),
-         qU = (0, RU.useRef)(oU);
-       return qU.current = oU, (0, RU.useEffect)((() => {
-         if (!UU) return;
-         const {
-           create: oU,
-           elementRef: RU,
-           ringRef: DU,
- ... (26 more removed lines; see GitHub link above)
+ 
+         function lg(UU) {
+           return UU.replace(/\$/g, "\\$")
```

#### 217. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12485-L12564` → after: `L5946-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5946-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5946-L5951) · [Before (L12485-L12564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12485-L12564)

```diff
-       }), [UU]), Fo(UU, (UU => {
-         const oU = yU.current;
-         if (null === oU) return;
-         const {
-           keptBehindMovementPanels: RU,
-           resizeEnds: DU
-         } = qU.current;
-         "unlock" === UU.cause && UU.keepsMovement && RU || "resize" === UU.cause && !(DU && UU.widthChanged) ? oU.suspendArming() : oU.suspend()
-       })), yU
-     }
-     var so = yU(1823);
-     const ro = "data-joystick-tap";
- 
-     function ao(UU) {
-       var oU, yU;
-       const qU = null === (oU = (yU = UU).closest) || void 0 === oU ? void 0 : oU.call(yU, `[${ro}]`);
- ... (64 more removed lines; see GitHub link above)
+         const Og = /[.!?](?=\s|\*|_|$)|\n|$/g;
+ 
+         function Tg(UU, uU) {
+           Og.lastIndex = uU;
+           const FU = Og.exec(UU);
+           return FU.index + FU[0].length
```

#### 218. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12748-L12751` → after: `L5954-L5956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5954-L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5954-L5956) · [Before (L12748-L12751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12748-L12751)

```diff
-       function zU() {
-         const UU = ZU.current.getBoundingClientRect();
-         KU.current = Vo(wU.current, UU, 80, ko(`.TouchInventoryKey, .TouchSprintKey, ${Qo.e}`)), FU.current = null !== KU.current && Mo(lU.current, KU.current)
-       }
+         function Hg(UU) {
+           return (0, Mg.A)(UU, /\s+/g, (0, Mg.t)(".!?")).flatMap((UU => UU.split("\n")))
+         }
```

#### 219. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12753-L12760` → after: `L5958-L5963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5958-L5963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5958-L5963) · [Before (L12753-L12760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12753-L12760)

```diff
-       function tU() {
-         const {
-           innerWidth: UU,
-           innerHeight: oU
-         } = window, yU = (0, Qo.E)(bU, UU, oU, (0, Qo.I)(OU, UU, oU), GU.current);
-         return {
-           left: yU[3],
-           bottom: yU[2]
+         function mg(UU, uU) {
+           let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uU;
+           const tU = [...UU.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((UU => UU.index)),
+             aU = tU.filter((UU => UU < uU)),
+             gU = tU.find((UU => UU >= FU));
+           return [0 === aU.length ? 0 : aU.at(-1) + 1, void 0 === gU ? UU.length : gU + 1]
```

#### 220. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12764-L12771` → after: `L5966-L5968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5966-L5968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5966-L5968) · [Before (L12764-L12771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12764-L12771)

```diff
-       function gU() {
-         const {
-           innerWidth: UU,
-           innerHeight: oU
-         } = window, yU = tU(), qU = JU * UU / 100 + yU.left, RU = kU.current.offsetHeight || oU, DU = ((0, Go.c)(UU, oU) ? to.f : to.b) + yU.bottom;
-         return {
-           x: Math.min(UU - xU, Math.max(xU, qU + to.g + QU * UU)),
-           y: Math.min(RU - xU, Math.max(xU, RU - DU + AU * RU))
+         function wg(UU, uU) {
+           const FU = UU.charCodeAt(uU - 1);
+           return UU.slice(0, uU > 0 && uU < UU.length && FU >= 55296 && FU <= 56319 ? uU - 1 : uU)
```

#### 221. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12775-L12777` → after: `L5971-L5973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5971-L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5971-L5973) · [Before (L12775-L12777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12775-L12777)

```diff
-       function LU(UU) {
-         ZU.current.style.transform = `translate(${UU.x-xU}px, ${UU.y-xU}px)`
-       }
+         function Yg(UU, uU) {
+           return `${uU}${UU.replace(/\\/g,"\\\\").split(uU).join(`\\${uU}`)}${uU}`
+         }
```

#### 222. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12779-L12782` → after: `L5975-L5977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5975-L5977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5975-L5977) · [Before (L12779-L12782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12779-L12782)

```diff
-       function IU(UU) {
-         const oU = ZU.current;
-         oU.classList.add("Resting"), oU.classList.toggle("Returning", UU), oU.style.display = "fixed_hidden" === yU ? "none" : "block", LU(gU())
-       }
+         function Vg(UU) {
+           return UU.charAt(0).toUpperCase() + UU.slice(1)
+         }
```

#### 223. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12784-L12794` → after: `L5979-L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5979-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5979-L5981) · [Before (L12784-L12794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12784-L12794)

```diff
-       function BU() {
-         var UU;
-         if (null !== (UU = NU.current) && void 0 !== UU && UU.locked) {
-           const UU = ZU.current;
-           UU.classList.remove("Resting", "Returning"), UU.style.display = "block", LU(gU())
-         } else IU(!1)
-       }
-       const jU = (0, RU.useRef)({
-         rehomeFixed: BU,
-         release: uU
-       });
+         function Dg(UU) {
+           return Math.round(UU).toLocaleString("en-US")
+         }
```

#### 224. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12796-L12801` → after: `L5983-L5985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5983-L5985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5983-L5985) · [Before (L12796-L12801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12796-L12801)

```diff
-       function SU() {
-         aU ? IU("fixed_shown" === yU) : "floating" === yU && (ZU.current.style.display = "none"), oU({
-           x: 0,
-           y: 0
-         })
-       }
+         function Up(UU) {
+           return UU.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((UU => "" !== UU))
+         }
```

#### 225. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12803-L12805` → after: `L5987-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5987-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5987-L5989) · [Before (L12803-L12805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12803-L12805)

```diff
-       function dU() {
-         PU.current = null, hU.current = null, TU.current.style.transform = "translate(-50%, -50%)"
-       }
+         function Fp(UU, uU) {
+           return Up(UU).filter((UU => UU.length >= 3 && !/\d/.test(UU))).map((UU => `${UU} ${uU}`))
+         }
```

#### 226. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12807-L12814` → after: `L5991-L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5991-L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5991-L5993) · [Before (L12807-L12814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12807-L12814)

```diff
-       function uU(UU) {
-         dU();
-         const yU = NU.current;
-         UU && null !== yU && void 0 !== yU && yU.lift() ? oU({
-           x: 0,
-           y: -yU.lockedSpeed
-         }) : (null === yU || void 0 === yU || yU.cancel(), SU())
-       }
+         function tp(UU) {
+           return UU.split(/[\s:_]+/).filter((UU => "" !== UU)).map(fg).join("[`:_\\s]+")
+         }
```

#### 227. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12816-L12836` → after: `L5995-L5996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5995-L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5995-L5996) · [Before (L12816-L12836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12816-L12836)

```diff
-       function XU(UU) {
-         var oU;
-         if (null === (oU = NU.current) || void 0 === oU || oU.startTouch(), "pinned" === yU) {
-           const UU = ZU.current.getBoundingClientRect();
-           hU.current = {
-             x: UU.left + UU.width / 2,
-             y: UU.top + UU.height / 2
-           }
-         } else {
-           hU.current = {
-             x: UU.clientX,
-             y: UU.clientY
-           }, ZU.current.classList.remove("Resting", "Returning"), ZU.current.style.display = "block";
-           const oU = kU.current.getBoundingClientRect();
-           LU({
-             x: UU.clientX - oU.left,
- ... (5 more removed lines; see GitHub link above)
+         function ap(UU) {
+           return Up(UU.split(".").pop())
```

#### 228. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12840-L12866` → after: `L5999-L6000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR5999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L5999-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L5999-L6000) · [Before (L12840-L12866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12840-L12866)

```diff
-       function EU(UU) {
-         const yU = mU.slidFrom(Array.from(UU.touches));
-         yU && null === PU.current && (PU.current = yU.identifier, XU(yU));
-         const RU = Array.from(UU.touches).find((UU => UU.identifier === PU.current));
-         if (null === hU.current || null === PU.current || (0, Do.P)(RU)) return;
-         const DU = NU.current,
-           VU = RU.clientX - hU.current.x,
-           kU = RU.clientY - hU.current.y,
-           MU = Math.hypot(VU, kU),
-           ZU = MU > 0 ? Math.min(1, xU / MU) : 0,
-           nU = VU * ZU,
-           pU = kU * ZU,
-           CU = Math.hypot(nU, pU) / xU,
-           wU = qU && CU > 0 ? qU(CU) / CU : 1;
-         TU.current.style.transform = `translate(calc(-50% + ${nU}px), calc(-50% + ${pU}px))`;
-         const eU = nU / xU,
- ... (11 more removed lines; see GitHub link above)
+         function gp(UU) {
+           return UU.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
```

#### 229. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12868-L12955` → after: `L6002-L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6002-L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6002-L6009) · [Before (L12868-L12955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12868-L12955)

```diff
-       }
-       return jU.current = {
-         rehomeFixed: BU,
-         release: uU
-       }, (0, RU.useLayoutEffect)((() => {
-         if (!aU) return;
-         const UU = () => {
-           GU.current = (0, Qo.L)(document)
-         };
-         UU(), null === PU.current && jU.current.rehomeFixed();
-         const oU = new ResizeObserver((() => {
-           UU(), null === PU.current && jU.current.rehomeFixed()
-         }));
-         oU.observe(kU.current);
-         const yU = ZU.current;
-         return () => {
- ... (72 more removed lines; see GitHub link above)
+ 
+         function pp(UU) {
+           let uU = null;
+           return () => {
+             const FU = uU ??= UU();
+             return FU.catch((() => {
+               uU === FU && (uU = null)
+             })), FU
```

#### 230. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12957-L12976` → after: `L6011-L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6011-L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6011-L6019) · [Before (L12957-L12976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12957-L12976)

```diff
-           const yU = oU.find((UU => null === ao(UU.target)));
-           yU && null === PU.current && (PU.current = yU.identifier, XU(yU), EU(UU))
-         },
-         onTouchMove: EU,
-         children: [(0, nU.jsx)("div", {
-           ref: MU,
-           className: "JoystickTouchLayer"
-         }), (0, nU.jsxs)("div", {
-           ref: ZU,
-           className: "Joystick",
-           style: {
-             width: 2 * xU + "px",
-             height: 2 * xU + "px",
-             transform: "pinned" === yU ? "translate(4vw, calc(50vh - 50%))" : void 0
-           },
-           children: [(0, nU.jsx)("div", {
- ... (4 more removed lines; see GitHub link above)
+         }
+ 
+         function np(UU, uU) {
+           for (const tU of Object.values(null !== uU && void 0 !== uU ? uU : {}))
+             for (const [uU, aU] of Object.entries(tU)) {
+               var FU;
+               const tU = null !== (FU = UU.get(uU)) && void 0 !== FU ? FU : new Set;
+               for (const UU of Object.keys(aU)) "" !== UU && tU.add(UU);
+               UU.set(uU, tU)
```

#### 231. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L12978-L13031` → after: `L6021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6021) · [Before (L12978-L13031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L12978-L13031)

```diff
-           }), DU && (0, nU.jsxs)(nU.Fragment, {
-             children: [(0, nU.jsx)("svg", {
-               className: "AutorunRing",
-               viewBox: "0 0 100 100",
-               children: (0, nU.jsx)("circle", {
-                 ref: CU,
-                 cx: "50",
-                 cy: "50",
-                 r: "48",
-                 pathLength: 1
-               })
-             }), (0, nU.jsxs)("div", {
-               ref: wU,
-               className: "AutorunTarget",
-               children: [(0, nU.jsx)(vU.c, {
-                 name: "lock"
- ... (38 more removed lines; see GitHub link above)
+         }
```

#### 232. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13033-L13058` → after: `L6023-L6054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6023-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6023-L6054) · [Before (L13033-L13058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13033-L13058)

```diff
-     function jo(UU) {
-       return function(UU, oU) {
-         const {
-           deadZone: yU,
-           creepEnd: qU,
-           fullSpeedAt: RU,
-           creepMin: DU,
-           creepMax: VU
-         } = UU;
-         if (oU < yU) return 0;
-         if (oU < qU) {
-           const UU = (oU - yU) / (qU - yU);
-           return DU + (VU - DU) * UU * UU
-         }
-         return oU < RU ? VU + (1 - VU) * (oU - qU) / (RU - qU) : 1
-       }(Bo[Lo.b.mobile_walk_curve_v1], UU)
- ... (10 more removed lines; see GitHub link above)
+         function Np(UU) {
+           var uU, FU, tU;
+           const aU = new Map;
+           np(aU, null === (uU = UU.playerTotals) || void 0 === uU ? void 0 : uU.playerTotals), np(aU, null === (FU = UU.customEvents) || void 0 === FU ? void 0 : FU.byEvent), np(aU, null === (tU = UU.eventValues) || void 0 === tU ? void 0 : tU.eventValues);
+           const gU = UU.heatmaps.flatMap((UU => {
+             const uU = new Map;
+             for (const tU of UU.events) {
+               var FU;
+               const UU = null !== (FU = uU.get(tU.eventType)) && void 0 !== FU ? FU : new Set;
+               "" !== tU.eventValue && UU.add(tU.eventValue), uU.set(tU.eventType, UU)
+             }
+             return [...uU].map((uU => {
+               var FU;
+               let [tU, gU] = uU;
+               const pU = null !== (FU = aU.get(tU)) && void 0 !== FU ? FU : new Set;
+               return aU.set(tU, new Set([...pU, ...gU])), {
+ ... (16 more added lines; see GitHub link above)
```

#### 233. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13060-L13066` → after: `L6056-L6060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6056-L6060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6056-L6060) · [Before (L13060-L13066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13060-L13066)

```diff
-       }
-     }
-     if ("undefined" !== typeof window)
-       for (const AM of ["touchstart", "touchmove"]) window.addEventListener(AM, uo, {
-         capture: !0,
-         passive: !0
-       });
+         const dp = "(?![\\w-]|[.,]\\d)",
+           Ap = "[`'\"\u201c\u201d\u2018\u2019]?",
+           op = new RegExp(`^${Ap}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${Ap}\\d|(?:and|or|,)\\s*${Ap}\\d+${Ap}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
+           Wp = /\d\s*(?:->|\u2192|\u2013|-)\s*[`'"\u201c\u2018]?$/;
+         const Kp = /(?:^| )(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part|phase|lap|day|night|area|section|tier)s?(?: |$)/;
```

#### 234. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13068-L13079` → after: `L6062-L6075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6062-L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6062-L6075) · [Before (L13068-L13079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13068-L13079)

```diff
-     function Xo(UU) {
-       let {
-         pressesOnPointerDown: oU = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const yU = (0, RU.useRef)(UU);
-       yU.current = UU;
-       const qU = (0, RU.useRef)({
-         ids: new Set,
-         element: null,
-         pressesOnPointerDown: oU,
-         release: () => {
-           yU.current()
+         function xp(UU, uU, FU) {
+           var tU;
+           const aU = fg(FU),
+             gU = uU.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(),
+             pU = /^\d+$/.test(FU) && !Kp.test(gU) ? "\\s*:\\s*" : "(?:\\s*:\\s*|\\s+)",
+             nU = /^[A-Za-z]{1,2}$/.test(FU) ? "g" : "gi",
+             NU = new RegExp(`${fg(uU)}${Ap}${pU}${Ap}${aU}${dp}`, nU),
+             dU = (0, Mg.l)("\\w-"),
+             AU = (0, Mg.e)(UU, NU, dU),
+             oU = /^\d+$/.test(FU) ? null === (tU = Kp.exec(gU)) || void 0 === tU ? void 0 : tU[0].trim() : void 0;
+           return void 0 !== oU && oU !== gU && AU.push(...(0, Mg.e)(UU, new RegExp(`${oU}s?${Ap}\\s+${Ap}${aU}${dp}`, "gi"), dU)), /[A-Za-z]/.test(FU) && AU.push(...UU.matchAll(new RegExp(`[\`'"\u201c\u2018]${aU}[\`'"\u201d\u2019]`, "gi"))),
+             function(UU) {
+               return /[A-Za-z]/.test(UU) && (/_|[a-z][A-Z]/.test(UU) || /\d/.test(UU) && /\s/.test(UU))
+             }(FU) && AU.push(...(0, Mg.e)(UU, new RegExp(`${aU}${dp}`, "gi"), dU)), AU
```

#### 235. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13081-L13193` → after: `L6077-L6086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6077-L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6077-L6086) · [Before (L13081-L13193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13081-L13193)

```diff
-       });
-       (0, RU.useEffect)((() => {
-         const UU = qU.current;
-         return () => {
-           So.delete(UU), UU.ids.clear()
-         }
-       }), []);
-       const DU = UU => {
-         const oU = qU.current;
-         for (const yU of Array.from(UU.changedTouches)) oU.ids.delete(yU.identifier);
-         0 === oU.ids.size && So.delete(oU)
-       };
-       return {
-         onTouchStart: UU => {
-           const oU = qU.current;
-           oU.element = UU.currentTarget;
- ... (97 more removed lines; see GitHub link above)
+ 
+         function Lp(UU, uU, FU) {
+           var tU, aU;
+           const gU = (null !== (tU = null === FU || void 0 === FU || null === (aU = FU.events.find((UU => UU.eventType === uU))) || void 0 === aU ? void 0 : aU.values) && void 0 !== tU ? tU : []).filter((FU => xp(UU, uU, FU).length > 0));
+           if (1 !== gU.length) return null;
+           return xp(UU, uU, gU[0]).some((uU => function(UU, uU) {
+             var FU;
+             const tU = null !== (FU = uU.index) && void 0 !== FU ? FU : 0;
+             return op.test(UU.slice(tU + uU[0].length)) || Wp.test(UU.slice(0, tU))
+           }(UU, uU))) ? null : gU[0]
```

#### 236. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13195-L13281` → after: `L6088-L6101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6088-L6101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6088-L6101) · [Before (L13195-L13281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13195-L13281)

```diff
-       }
-     }
-     var My = yU(39530);
-     class Zy extends To {
-       constructor() {
-         super(...arguments), this.start = {
-           x: 0,
-           y: 0
-         }, this.moved = !1
-       }
-       press(UU, oU) {
-         this.start = {
-           x: UU,
-           y: oU
-         }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
-       }
- ... (71 more removed lines; see GitHub link above)
+ 
+         function ep(UU, uU) {
+           if (null === UU || null === UU.eventValue) return UU;
+           const {
+             gameCategory: FU,
+             eventType: tU,
+             eventValue: aU
+           } = UU, gU = null !== FU && null !== tU && function(UU, uU, FU, tU) {
+             var aU;
+             return (null !== (aU = null === tU || void 0 === tU ? void 0 : tU.heatmaps) && void 0 !== aU ? aU : []).some((tU => tU.gameCategory === UU && tU.eventType === uU && tU.values.includes(FU)))
+           }(FU, tU, aU, uU);
+           return gU ? UU : {
+             ...UU,
+             eventValue: null
```

#### 237. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13283-L13302` → after: `L6103-L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6103-L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6103-L6106) · [Before (L13283-L13302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13283-L13302)

```diff
-         }),
-         CU = UU => {
-           var oU;
-           MU.current = null, null === (oU = mU.current) || void 0 === oU || oU.cancel(), pU(UU)
-         },
-         wU = Xo((() => {
-           CU()
-         })),
-         KU = UU => {
-           const oU = MU.current;
-           var yU;
-           return null === oU ? null !== (yU = mU.current) && void 0 !== yU && yU.locked ? null : "lifted" : ny(UU, oU) ? "lifted" : (0, My.c)(UU.nativeEvent.touches, oU.id) ? null : "dropped"
-         };
-       return (0, nU.jsxs)(Ry, {
-         ref: DU,
-         slot: co,
- ... (4 more removed lines; see GitHub link above)
+         }
+         const bp = new Set(["playersPerEvent", "eventsPerGame", "eventValues", "heatmap", "eventFlow"]);
+ 
+         function qp(UU, uU) {
```

#### 238. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13304-L13322` → after: `L6108-L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6108-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6108-L6147) · [Before (L13304-L13322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13304-L13322)

```diff
-           null === MU.current && oU && (MU.current = {
-             id: oU.identifier,
-             x: oU.clientX,
-             y: oU.clientY
-           }, null === (yU = mU.current) || void 0 === yU || yU.press(oU.clientX, oU.clientY));
-           qU.current || PU(!0, UU.nativeEvent)
-         },
-         onTouchMove: UU => {
-           const oU = MU.current,
-             yU = ny(UU, oU);
-           if (!yU) return;
-           const qU = mU.current;
-           if (null === qU || void 0 === qU || qU.move(yU.clientX, yU.clientY, TU.current), null !== qU && void 0 !== qU && qU.offered) {
-             const UU = Mo(yU, ZU.current);
-             UU !== hU.current && (hU.current = UU, qU.target(UU))
-           }
- ... (3 more removed lines; see GitHub link above)
+           const tU = FU => Object.hasOwn(uU, FU) && (null === UU.eventType || Object.hasOwn(uU[FU], UU.eventType));
+           return null !== UU.gameCategory ? tU(UU.gameCategory) ? UU.gameCategory : null : null === UU.eventType ? null : tU(tt) ? tt : null !== (FU = Object.keys(uU).sort().find(tU)) && void 0 !== FU ? FU : null
+         }
+ 
+         function Cp(UU, uU) {
+           if (null !== UU.gameCategory) return UU;
+           const FU = UU.eventType,
+             tU = (null !== uU && void 0 !== uU ? uU : []).filter((UU => null !== FU && UU.eventTypes.includes(FU)));
+           return 1 === tU.length ? {
+             ...UU,
+             gameCategory: tU[0].gameCategory
+           } : null
+         }
+         const vp = /[.!?](?=\s)|\n/g;
+ 
+         function ip(UU, uU) {
+ ... (24 more added lines; see GitHub link above)
```

#### 239. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13324-L13507` → after: `L6149-L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6149-L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6149-L6158) · [Before (L13324-L13507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13324-L13507)

```diff
-           wU.onTouchEnd(UU);
-           const yU = KU(UU);
-           null !== yU && ("dropped" !== yU ? (MU.current = null, null !== (oU = mU.current) && void 0 !== oU && oU.lift() ? (0, so.j)(UU.currentTarget, !1) : pU(UU.nativeEvent)) : CU(UU.nativeEvent))
-         },
-         onTouchCancel: UU => {
-           wU.onTouchCancel(UU), null !== KU(UU) && CU(UU.nativeEvent)
-         },
-         children: [(0, nU.jsx)(vU.c, {
-           name: "arrow-up-from-line"
-         }), oU && (0, nU.jsxs)(nU.Fragment, {
-           children: [(0, nU.jsx)("span", {
-             className: "JumpLockBadge",
-             children: (0, nU.jsx)(vU.c, {
-               name: "lock"
-             })
-           }), (0, nU.jsx)(wo, {
- ... (168 more removed lines; see GitHub link above)
+           if (null === FU) return null;
+           const gU = [...new Set(FU.events.flatMap((UU => UU.isLiteralType && "" !== UU.eventType ? [UU.eventType] : [])))],
+             pU = ip(UU, uU),
+             nU = `${UU.slice(UU.lastIndexOf("\n")+1)} ${uU.split("\n")[0]}`,
+             NU = Gp(pU, gU),
+             dU = void 0 === NU ? null !== (aU = Gp(nU, gU)) && void 0 !== aU ? aU : null : NU;
+           return null === dU ? null : {
+             gameCategory: null,
+             eventType: dU,
+             eventValue: Lp(void 0 === NU ? nU : pU, dU, tU)
```

#### 240. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13514-L13520` → after: `L6161-L6171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6161-L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6161-L6171) · [Before (L13514-L13520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13514-L13520)

```diff
-       }
-       start() {
-         const UU = {
-           passive: !0
-         };
-         return document.addEventListener("touchstart", this.onStart, UU), document.addEventListener("touchmove", this.onMove, UU), document.addEventListener("touchend", this.onEnd, UU), document.addEventListener("touchcancel", this.onEnd, UU), document.addEventListener("visibilit … [truncated]
-           document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychang … [truncated]
+         var hp = FU(5079);
+         const Ep = 1500,
+           yp = 1e4,
+           cp = 3e3,
+           zp = "StudioOpenedStat",
+           Jp = ["wheel", "touchstart", "keydown", "pointerdown"];
+ 
+         function Sp(UU) {
+           let uU = UU.getBoundingClientRect().top;
+           for (let FU = UU.parentElement; null !== FU; FU = FU.parentElement) uU += FU.scrollTop;
+           return uU
```

#### 241. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13522-L13615` → after: `L6173-L6176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6173-L6176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6173-L6176) · [Before (L13522-L13615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13522-L13615)

```diff
-       }
-       releaseMissing(UU) {
-         for (const oU of [...this.followed.keys()])(0, My.c)(UU, oU) || this.release(oU)
-       }
-       releaseAll() {
-         for (const UU of [...this.followed.keys()]) this.release(UU)
-       }
-       release(UU) {
-         const oU = this.followed.get(UU);
-         if (!oU) return;
-         this.followed.delete(UU);
-         for (const RU of this.followed.values())
-           if (RU.key === oU.key) return;
-         (0, so.j)(oU.hit, !1);
-         const {
-           key: yU
- ... (78 more removed lines; see GitHub link above)
+         const Zp = {
+           gameCategory: null,
+           eventType: null,
+           eventValue: null
```

#### 242. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13617-L13901` → after: `L6178-L6201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6178-L6201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6178-L6201) · [Before (L13617-L13901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13617-L13901)

```diff
-       return document.addEventListener("touchstart", DU, ZU), document.addEventListener("touchcancel", VU, ZU), document.addEventListener("visibilitychange", kU), window.addEventListener("blur", MU), window.addEventListener("resize", kU), window.addEventListener("orientationchang … [truncated]
-         document.removeEventListener("touchstart", DU, ZU), document.removeEventListener("touchcancel", VU, ZU), document.removeEventListener("visibilitychange", kU), window.removeEventListener("blur", MU), window.removeEventListener("resize", kU), window.removeEventListener("ori … [truncated]
-       }
-     }
-     var Yy = yU(5327);
-     const Qy = () => {
-       const UU = (0, fU.l)(),
-         oU = (0, Uo.A)(),
-         yU = (0, Yy.h)();
-       return UU || oU || yU
-     };
- 
-     function Ay(UU) {
-       (0, qo.l)(UU.x, UU.y), 0 === UU.x && 0 === UU.y || PU.m.MT("stickMoved")
-     }
-     const Hy = (0, RU.memo)((function() {
- ... (269 more removed lines; see GitHub link above)
+ 
+         function jp() {
+           let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+           const [uU, FU] = (0, tU.useState)(null), [aU, gU] = (0, tU.useState)(0), pU = (0, tU.useRef)(0), nU = (0, tU.useCallback)((UU => {
+             FU((uU => (null === uU || void 0 === uU ? void 0 : uU.id) === UU ? null : uU))
+           }), []), NU = (0, tU.useCallback)((UU => {
+             FU(UU), window.clearTimeout(pU.current), null !== UU && (pU.current = window.setTimeout((() => {
+               nU(UU.id)
+             }), yp))
+           }), [nU]);
+           (0, tU.useEffect)((() => () => {
+             window.clearTimeout(pU.current)
+           }), []), (0, tU.useEffect)((() => {
+             window.clearTimeout(pU.current), FU(null)
+           }), [UU]);
+           const dU = (0, tU.useCallback)((() => {
+ ... (8 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13944-L13946` → after: `L6205-L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6205-L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6205-L6209) · [Before (L13944-L13946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13944-L13946)

```diff
-       function kU(oU) {
-         UU.current = UU.current.filter((UU => UU.id !== oU))
-       }
+         function Qp(UU, uU, FU) {
+           (0, tU.useEffect)((() => {
+             null !== UU && FU(UU) && uU(UU.id)
+           }))
+         }
```

#### 244. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L13948-L14018` → after: `L6211-L6269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6211-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6211-L6269) · [Before (L13948-L14018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L13948-L14018)

```diff
-       function TU(yU, qU, RU, DU, VU) {
-         if (VU && Rq(yU)) {
-           const oU = UU.current.filter((UU => UU.isMessage && Rq(UU.content)));
-           oU.length >= 6 && (clearTimeout(oU[0].removeTimeout), kU(oU[0].id))
-         }
-         const MU = (0, Wy.e)(),
-           ZU = setTimeout((() => {
-             kU(MU), oU()
-           }), DU);
-         pU.gameBridge.send("recordFlyingMiddleText", {
-           content: yU,
-           jU: qU,
-           angle: RU,
-           SU: DU
-         }), UU.current.push({
-           id: MU,
- ... (55 more removed lines; see GitHub link above)
+         function rp(UU, uU) {
+           const FU = (0, tU.useRef)(null),
+             aU = (0, tU.useRef)(0);
+           return (0, tU.useEffect)((() => () => {
+             var UU;
+             null === (UU = FU.current) || void 0 === UU || UU.call(FU)
+           }), []), (0, tU.useCallback)((function(tU) {
+             var gU;
+             let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+             const nU = hF(tU);
+             if (null === nU) return;
+             null === (gU = FU.current) || void 0 === gU || gU.call(FU), null === uU || void 0 === uU || uU(bp.has(tU) ? {
+               key: tU,
+               selection: null !== pU && void 0 !== pU ? pU : Zp,
+               id: ++aU.current
+             } : null), UU(nU.tab);
+ ... (43 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L14020-L14028` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6271) · [Before (L14020-L14028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L14020-L14028)

```diff
-             return VU
-           }(qU.current);
-           qU.current = VU, yU.current = Date.now(), TU(UU, oU, VU, RU, !0)
-         };
-         if (!VU.current) {
-           const UU = () => {
-             DU.current.length > 0 && ZU(), 0 === DU.current.length && (clearInterval(VU.current), VU.current = null)
-           };
-           VU.current = setInterval(UU, 200), yU.current + 200 < Date.now() && UU()
+           }), [UU, uU])
```

#### 246. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L14030-L14050` → after: `L6273-L6283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6273-L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6273-L6283) · [Before (L14030-L14050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L14030-L14050)

```diff
-         for (; DU.current.length > 4;) ZU()
-       })), (0, MU.i)("forceFlyingMiddleMessage", (UU => {
-         let {
-           content: oU,
-           jU: yU,
-           angle: qU,
-           SU: RU
-         } = UU;
-         TU(oU, yU, qU, RU, !0)
-       })), (0, RU.useEffect)((() => () => {
-         clearInterval(VU.current), VU.current = null;
-         for (const oU of UU.current) clearTimeout(oU.removeTimeout)
-       }), []), (0, cy.e)(UU.current.some((UU => UU.isMessage))), (0, nU.jsx)("div", {
-         className: "FlyingMiddleTextWrapper",
-         children: UU.current.map((UU => {
-           const {
- ... (5 more removed lines; see GitHub link above)
+ 
+         function Ip(UU) {
+           var uU, FU, aU, gU;
+           let {
+             gameAnalyticsId: pU,
+             picks: nU,
+             onPicksChange: NU,
+             includesPlayersFromBeforeTracking: dU,
+             setIncludesPlayersFromBeforeTracking: AU,
+             statRequest: oU,
+             onStatRequestApplied: WU
```

#### 247. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L14052-L14210` → after: `L6285-L6327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6285-L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6285-L6327) · [Before (L14052-L14210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L14052-L14210)

```diff
-           return UU.pos || (UU.pos = function(UU, oU) {
-             const yU = 50 / (UU ** .7 * .35);
-             return {
-               x: yU * Math.sin(oU),
-               y: -yU * Math.cos(oU)
-             }
-           }(qU, DU)), (0, nU.jsx)(Vq, {
-             className: "FlyingMiddleText",
-             classNames: "FlyingMiddleText",
-             timeout: RU,
-             enterActiveStyle: {
-               transform: `translate(${UU.pos.x}vw, ${UU.pos.y}vh)`,
-               transition: `transform ${RU}ms ease-out`
-             },
-             children: (0, nU.jsx)("div", {
-               children: (0, nU.jsx)(ZU.c, {
- ... (143 more removed lines; see GitHub link above)
+           const {
+             t: KU
+           } = (0, xU.C)(), {
+             userContext: eU,
+             isUserContextUpdating: bU
+           } = (0, LU.b)(), [qU, vU] = (0, tU.useState)(!1), sU = YF((() => MU.c.getGameEventValues(eU, pU)), [pU], !bU, "Failed to load game event values"), GU = YF((() => MU.c.getGamePlayerEventValues(eU, pU)), [pU], !bU, "Failed to load game player event values"), PU = "loaded" … [truncated]
+             events: null !== (uU = null === PU || void 0 === PU ? void 0 : PU.eventValues) && void 0 !== uU ? uU : null,
+             picks: nU,
+             onPicksChange: NU,
+             keepMissingPick: !1
+           }), cU = ka(null !== (FU = null === PU || void 0 === PU ? void 0 : PU.eventValues) && void 0 !== FU ? FU : null, nU);
+           Qp(oU, WU, (UU => {
+             if ("eventValues" !== UU.key || "loading" === sU.status) return !1;
+             const uU = null === PU ? null : function(UU, uU) {
+               const FU = qp(UU, uU);
+               if (null === FU || null === UU.eventType) return null;
+ ... (27 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L14212-L14233` → after: `L6329-L6345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6329-L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6329-L6345) · [Before (L14212-L14233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L14212-L14233)

```diff
-             children: [(0, nU.jsx)(Aq.f, {
-               reward: (0, Qq.e)(oU, {
-                 tier: UU,
-                 track: yU
-               }),
-               tileState: RU(UU),
-               track: yU,
-               size: "small",
-               ownedSuperGems: (0, bq.j)(oU, {
-                 tier: UU,
-                 track: yU
-               }, kU)
-             }), (0, nU.jsx)(Hq.c, {
-               tier: UU,
-               state: UU === TU ? "earning" : UU <= MU ? "reached" : "locked",
-               progress: wU,
- ... (6 more removed lines; see GitHub link above)
+             SU = (0, zU.jsxs)("div", {
+               className: "StudioEventValuesHeader",
+               children: [null !== PU && null !== cU ? JU : (0, zU.jsx)("div", {}), yU]
+             }),
+             ZU = UU => (0, zU.jsx)("div", {
+               className: "StudioEventValuesMessage SmallTextLight",
+               children: UU
+             }),
+             jU = (0, zU.jsx)("div", {
+               className: "StudioEventValuesMessage",
+               children: (0, zU.jsx)(iU.d, {})
+             });
+           if (null === PU || null === cU) {
+             let UU = ZU(KU("No events have carried a number yet. Pass one as the last argument of registerAnalyticsEvent, such as the coins a player earned, to see it here."));
+             return "loading" === sU.status ? UU = jU : "error" === sU.status && (UU = ZU(KU("studio:statsUnavailable"))), (0, zU.jsxs)("div", {
+               className: "StudioEventValues",
+ ... (1 more added lines; see GitHub link above)
```

#### 249. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L14463-L14694` → after: `L6348-L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6348-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6348-L6354) · [Before (L14463-L14694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L14463-L14694)

```diff
-         }), [Vo]);
-         const no = qo || Vo && !TU,
-           To = (TU && PU || no) && !kU,
-           ho = ZU && WU && null !== (UU = null === (oU = (0, uU.g)()) || void 0 === oU ? void 0 : oU.getBoundButton("menuConfirm")) && void 0 !== UU ? UU : null,
-           Po = UU => oo ? UU : DU("respawnPage:actionInSeconds", {
-             action: UU,
-             seconds: HU.current
-           }),
-           po = (0, nU.jsxs)(jq, {
-             enabled: LU,
-             children: [null === ho && (bU.current ? DU("respawnPage:pressAnywhereToContinue") : oo ? DU("respawnPage:respawning") : Po(DU("general:respawn"))), null !== ho && (0, nU.jsx)(vq.d, {
-               text: DU("controller:screensPressToContinue", {
-                 button: vq.f
-               }),
-               glyph: ho,
-               className: "AutoRespawnContinueGlyph"
- ... (216 more removed lines; see GitHub link above)
+           const QU = null !== (aU = null === EU || void 0 === EU ? void 0 : EU.eventValues[cU.gameCategory]) && void 0 !== aU ? aU : null,
+             rU = null === QU || void 0 === QU || null === (gU = QU[cU.eventType]) || void 0 === gU ? void 0 : gU[cU.eventValue];
+           if (null === EU || null === QU || void 0 === rU) {
+             let UU = ZU(KU("No player has a latest value for this event yet."));
+             return "loading" === hU.status ? UU = jU : "error" === hU.status && (UU = ZU(KU("studio:statsUnavailable"))), (0, zU.jsxs)("div", {
+               className: "StudioEventValues",
+               children: [SU, UU]
```

#### 250. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L14696-L14766` → after: `L6356-L6360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6356-L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6356-L6360) · [Before (L14696-L14766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L14696-L14766)

```diff
-           }), (0, nU.jsx)("tbody", {
-             children: qU.map((UU => {
-               const oU = DU.has(UU.key);
-               return (0, nU.jsxs)(RU.Fragment, {
-                 children: [(0, nU.jsx)("tr", {
-                   className: "PostMatchAdvancedSection",
-                   children: (0, nU.jsx)("th", {
-                     colSpan: MU.length + 1,
-                     children: (0, nU.jsxs)("button", {
-                       type: "button",
-                       className: "PostMatchAdvancedSectionToggle SmallTextBold",
-                       "aria-expanded": !oU,
-                       onClick: () => {
-                         const yU = new Set(DU);
-                         oU ? yU.delete(UU.key) : yU.add(UU.key), kU(yU)
-                       },
- ... (55 more removed lines; see GitHub link above)
+           }
+           let IU = KU(1 === rU.summary.playerCount ? "studioEventValues:basisOnePlayer" : "studioEventValues:basis", {
+             values: Fg(rU.summary.count),
+             events: Fg(rU.eventCount),
+             players: Fg(rU.summary.playerCount)
```

#### 251. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L14768-L14833` → after: `L6362-L6379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6362-L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6362-L6379) · [Before (L14768-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L14768-L14833)

```diff
-         return null !== MU && ZU.current.key !== MU && (ZU.current = {
-           key: MU,
-           at: performance.now()
-         }), (0, RU.useEffect)((() => {
-           null === MU ? (0, Lq.f)() : (0, Lq.e)(MU)
-         }), [MU]), (0, yR.m)(kU), (0, yR.b)(kU), (0, nU.jsx)(nq.b, {
-           showing: kU,
-           globallyUniqueKey: "PostMatchScreen",
-           children: kU && null !== oU && (0, nU.jsx)(VR, {
-             CT: oU,
-             arrivedAt: ZU.current.at,
-             close: () => {
-               DU(oU.matchKey)
-             }
-           }, oU.matchKey)
-         })
- ... (50 more removed lines; see GitHub link above)
+           qU && (IU = KU(1 === rU.summary.playerCount ? "studioEventValues:basisPerPlayerOne" : "studioEventValues:basisPerPlayer", {
+             players: Fg(rU.summary.playerCount),
+             events: Fg(rU.eventCount)
+           }));
+           const kU = tg(cU.eventType, cU.eventValue, KU("general:default"));
+           return (0, zU.jsxs)("div", {
+             className: "StudioEventValues",
+             children: [SU, (0, zU.jsx)(jg, {
+               byEventType: QU,
+               percentiles: EU.percentiles,
+               selection: cU,
+               onPick: NU
+             }), (0, zU.jsx)("div", {
+               className: "StudioEventValuesBasis SmallTextLight",
+               children: IU
+             }), (0, zU.jsx)(rg, {
+ ... (2 more added lines; see GitHub link above)
```

#### 252. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L14835-L14840` → after: `L6381-L6386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6381-L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6381-L6386) · [Before (L14835-L14840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L14835-L14840)

```diff
-               className: "PostMatchHeaderSide",
-               children: [(0, nU.jsx)("div", {
-                 className: "PostMatchCountdown SmallTextBold",
-                 children: (0, nU.jsx)(kR, {
-                   seconds: MU
-                 })
+               className: "StudioEventValuesCharts",
+               children: [(0, zU.jsx)(Jg, {
+                 gameAnalyticsId: pU,
+                 selection: cU,
+                 eventLabel: kU,
+                 isPerPlayer: qU
```

#### 253. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L14842-L14849` → after: `L6388-L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6388-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6388-L6398) · [Before (L14842-L14849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L14842-L14849)

```diff
-                 enabled: TU,
-                 close: qU,
-                 advancedToggle: pU ? {
-                   open: hU,
-                   toggle: () => {
-                     PU(!hU)
-                   }
-                 } : null
+                 stats: rU,
+                 dayMs: EU.dayMs,
+                 percentiles: EU.percentiles,
+                 eventLabel: kU,
+                 isPerPlayer: qU
+               }), (0, zU.jsx)(hg, {
+                 stats: rU,
+                 eventLabel: kU,
+                 isPerPlayer: qU,
+                 includesPlayersFromBeforeTracking: dU,
+                 setIncludesPlayersFromBeforeTracking: AU
```

#### 254. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L14926-L15031` → after: `L6402-L6456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6402-L6456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6402-L6456) · [Before (L14926-L15031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L14926-L15031)

```diff
-         });
-         if (RU.length < 2) return null
-       }
-       return null !== qU && RU.length > 2 && (0, Eq.h)(oU.CT) ? (0, nU.jsxs)("span", {
-         children: [yU("postMatch:yourPlace", {
-           place: String((0, Eq.j)(qU)),
-           count: String(RU.length)
-         }), !qU.won && void 0 !== DU && ` \xb7 ${yU("postMatch:playerWins",{name:DU.name})}`]
-       }) : void 0 !== DU ? (0, nU.jsx)("span", {
-         children: yU("postMatch:playerWins", {
-           name: DU.name
-         })
-       }) : null
-     }
- 
-     function nR(UU) {
- ... (90 more removed lines; see GitHub link above)
+         }
+         const kp = [Fu.ccu, Fu.plays, Fu.sessionsPerPlayer, Fu.avgSession, Fu.dropoff];
+ 
+         function Bp(UU, uU) {
+           const FU = [uU, ...kp.filter((UU => UU !== uU))],
+             tU = FU[UU % FU.length],
+             aU = Math.floor(UU / FU.length);
+           if (0 === aU) return tU;
+           return function(UU, uU, FU) {
+             return `#${[1,3,5].map((tU=>{const aU=parseInt(UU.slice(tU,tU+2),16),gU=parseInt(uU.slice(tU,tU+2),16);return Math.round(aU+(gU-aU)*FU).toString(16).padStart(2,"0")})).join("")}`
+           }(tU, aU % 2 === 1 ? "#ffffff" : "#000000", Math.min(.2 * Math.ceil(aU / 2), .8))
+         }
+ 
+         function Mp(UU, uU) {
+           const FU = uU("general:default");
+           return [ra(UU.gameCategory, uU), ...[UU.eventType, UU.eventValue].map((UU => "" === UU ? FU : UU))].join(" / ")
+ ... (39 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15035-L15043` → after: `L6460-L6569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6460-L6569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6460-L6569) · [Before (L15035-L15043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15035-L15043)

```diff
-           let {
-             fR: RU,
-             screenPos: DU
-           } = yU;
-           const VU = UU.current;
-           null === (qU = oU.current) || void 0 === qU || qU.cancel(), VU.classList.remove("HitmarkerCrit"), DU ? (VU.style.left = `${DU.x}%`, VU.style.top = `${DU.y}%`) : (VU.style.left = "50%", VU.style.top = "50%"), VU.style.rotate = 16 * (Math.random() - .5) + "deg", RU && VU. … [truncated]
-           const kU = VU.animate(RU ? pR : PR, RU ? CR : mR);
-           oU.current = kU, kU.onfinish = () => {
-             VU.classList.remove("HitmarkerCrit")
+           if (UU.length <= 1) return null !== (uU = UU[0]) && void 0 !== uU ? uU : null;
+           const FU = {},
+             tU = [1 / 0, 1 / 0, 1 / 0],
+             aU = [-1 / 0, -1 / 0, -1 / 0];
+           let gU = 0,
+             pU = 0;
+           for (const NU of UU) {
+             for (const [UU, uU] of Object.entries(NU.frequencies)) {
+               const tU = FU[Number(UU)] ??= {};
+               for (const [UU, FU] of Object.entries(uU)) {
+                 const uU = tU[Number(UU)] ??= {};
+                 for (const [UU, tU] of Object.entries(FU)) {
+                   var nU;
+                   const FU = (null !== (nU = uU[Number(UU)]) && void 0 !== nU ? nU : 0) + tU;
+                   uU[Number(UU)] = FU, pU = Math.max(pU, FU)
+                 }
+ ... (94 more added lines; see GitHub link above)
```

#### 256. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15046` → after: `L6572-L6593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6572-L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6572-L6593) · [Before (L15046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15046)

```diff
-         return (0, MU.i)("localGunHitmarker", (UU => {
+ 
+         function tn(UU) {
+           let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "positions";
+           if (UU.max <= 0) return [];
+           if ("positions" !== uU) return [{
+             count: 0,
+             position: 0
+           }, {
+             count: (FU = UU.max / 4, FU >= 10 ? Math.round(FU) : Number(FU.toPrecision(2))),
+             position: .5
+           }, {
+             count: "perPosition" === uU ? Number(UU.max.toPrecision(2)) : UU.max,
+             position: 1
+           }];
+           var FU;
+           return [...new Set([1, Math.max(1, Math.round(UU.max / 4)), UU.max])].map((uU => ({
+ ... (6 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15048` → after: `L6595-L6597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6595-L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6595-L6597) · [Before (L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15048)

```diff
-             fR: oU
+             chip: uU,
+             onPick: FU,
+             buttonRef: tU
```

#### 258. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15050-L15051` → after: `L6599-L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6599-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6599-L6614) · [Before (L15050-L15051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15050-L15051)

```diff
-           yU({
-             fR: oU
+           return (0, zU.jsxs)(CU.bb, {
+             ref: tU,
+             className: "StudioHeatmapChip",
+             active: uU.isPicked,
+             pressed: uU.isPicked,
+             onClick: () => {
+               FU(uU.selection)
+             },
+             children: [(0, zU.jsx)("span", {
+               className: "StudioHeatmapChipName",
+               title: uU.label,
+               children: uU.label
+             }), null !== uU.count && (0, zU.jsx)("span", {
+               className: "StudioHeatmapChipCount",
+               children: (0, NU.P)(uU.count)
+             })]
```

#### 259. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15053` → after: `L6616-L6618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6616-L6618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6616-L6618) · [Before (L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15053)

```diff
-         })), (0, MU.i)("yourAttackHit", (UU => {
+         }
+ 
+         function gn(UU) {
```

#### 260. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15055-L15056` → after: `L6620-L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6620-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6620-L6622) · [Before (L15055-L15056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15055-L15056)

```diff
-             fR: oU,
-             screenPos: qU
+             eventTypes: uU,
+             selection: FU,
+             onPick: aU
```

#### 261. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15058-L15060` → after: `L6624-L6707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6624-L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6624-L6707) · [Before (L15058-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15058-L15060)

```diff
-           yU({
-             fR: oU,
-             screenPos: eU.e.get("isTouchScreen") ? qU : void 0
+           const {
+             t: gU
+           } = (0, xU.C)(), pU = (0, tU.useRef)(null), {
+             chips: nU,
+             moreTypes: dU
+           } = function(UU, uU) {
+             let FU = UU,
+               tU = [];
+             if (UU.length > Tp) {
+               const aU = UU.slice(0, Tp - 1),
+                 gU = UU.slice(Tp - 1),
+                 pU = gU.find((UU => UU.eventType === (null === uU || void 0 === uU ? void 0 : uU.eventType)));
+               FU = void 0 === pU ? aU : [...aU, pU], tU = gU.filter((UU => UU !== pU))
+             }
+             return {
+               chips: FU.map((UU => ({
+ ... (68 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15062` → after: `L6709-L6711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6709-L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6709-L6711) · [Before (L15062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15062)

```diff
-         })), (0, MU.i)("sendHitmarker", (UU => {
+         }
+ 
+         function pn(UU) {
```

#### 263. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15064-L15065` → after: `L6713-L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6713-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6713-L6715) · [Before (L15064-L15065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15064-L15065)

```diff
-             fR: oU,
-             screenPos: qU
+             eventType: uU,
+             selection: FU,
+             onPick: tU
```

#### 264. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15067-L15069` → after: `L6717-L6750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6717-L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6717-L6750) · [Before (L15067-L15069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15067-L15069)

```diff
-           yU({
-             fR: oU,
-             screenPos: qU
+           const {
+             t: aU
+           } = (0, xU.C)(), gU = function(UU, uU, FU) {
+             return 0 === UU.values.length ? [] : [{
+               selection: {
+                 eventType: UU.eventType,
+                 eventValue: null
+               },
+               label: FU,
+               count: null,
+               isPicked: null === uU.eventValue
+             }, ...UU.values.map((FU => ({
+               selection: {
+                 eventType: UU.eventType,
+                 eventValue: FU.eventValue
+               },
+ ... (18 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15177-L15182` → after: `L6753-L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6753-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6753-L6755) · [Before (L15177-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15177-L15182)

```diff
-       }), []);
-       const qU = (0, OR.j)();
-       return (0, nU.jsx)("div", {
-         className: "Killfeed",
-         children: oU.current.map((UU => {
-           var oU, yU, RU;
+ 
+         function nn(UU) {
+           var uU;
```

#### 266. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15184-L15198` → after: `L6757-L6759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6757-L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6757-L6759) · [Before (L15184-L15198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15184-L15198)

```diff
-             kill: DU,
-             arrivedAt: kU,
-             deadName: MU,
-             killerName: ZU,
-             withItem: TU,
-             wasHeadshot: hU,
-             killstreak: PU,
-             killstreakLabel: pU,
-             isLocal: mU,
-             killerBackground: CU,
-             deadBackground: wU,
-             killerColour: KU,
-             deadColour: FU,
-             reactId: eU,
-             isFriend: lU
+             eventTypes: FU,
+             selection: tU,
+             onPick: aU
```

#### 267. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15200` → after: `L6761-L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6761-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6761-L6763) · [Before (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15200)

```diff
-           const sU = null !== (oU = null === qU || void 0 === qU || null === (yU = qU.mark) || void 0 === yU ? void 0 : yU.call(qU, DU, kU)) && void 0 !== oU ? oU : null;
+           const {
+             t: gU
+           } = (0, xU.C)(), pU = null !== (uU = FU.find((UU => UU.eventType === (null === tU || void 0 === tU ? void 0 : tU.eventType)))) && void 0 !== uU ? uU : null;
```

#### 268. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15202-L15390` → after: `L6765-L6774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6765-L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6765-L6774) · [Before (L15202-L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15202-L15390)

```diff
-             className: VU()("IndividualKillWrapper SmallTextLight", null === sU || void 0 === sU ? void 0 : sU.className, {
-               Local: mU
-             }),
-             style: {
-               "--killfeedBackground": `linear-gradient(90deg, ${CU} calc(100% - 10rem), ${wU} 100%)`,
-               "--killfeedKillerColour": null !== KU && void 0 !== KU ? KU : void 0,
-               "--killfeedDeadColour": null !== FU && void 0 !== FU ? FU : void 0
-             },
-             children: [PU >= 2 && null === pU && (0, nU.jsx)("div", {
-               className: "KillfeedKillstreak",
-               children: (0, rq.ab)(PU)
-             }), (0, nU.jsx)("div", {
-               className: "KillfeedKillerName",
-               children: ZU
-             }), lU.killer && (0, nU.jsx)(sR.b, {}), null !== pU && (0, nU.jsx)("div", {
-               className: "KillfeedKillstreak",
- ... (173 more removed lines; see GitHub link above)
+             className: "StudioHeatmapLayerBar",
+             children: [(0, zU.jsxs)("div", {
+               className: "StudioHeatmapLayerTitle",
+               children: [(0, zU.jsx)("span", {
+                 className: "SmallTextLight",
+                 children: gU("Events")
+               }), null !== tU && (0, zU.jsx)(CU.bb, {
+                 className: "StudioHeatmapClear",
+                 onClick: () => {
+                   aU(null)
```

#### 269. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15392-L15396` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6776) · [Before (L15392-L15396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15392-L15396)

```diff
-                 style: {
-                   color: DU,
-                   fontWeight: RU.style.fontWeight,
-                   fontStyle: RU.style.fontStyle
-                 }
+                 children: gU("Clear")
```

#### 270. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15398-L15450` → after: `L6778-L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6778-L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6778-L6820) · [Before (L15398-L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15398-L15450)

```diff
-             }, qU)
-           }))
-         })
-       })),
-       BR = .5;
-     const jR = (0, RU.memo)((function(UU) {
-         let {
-           isTouchScreen: oU
-         } = UU;
-         return (0, nU.jsxs)("div", {
-           className: "BottomRightElements",
-           "data-camera-keeper-host": "",
-           children: [(0, nU.jsx)(XR, {}), oU && (0, nU.jsx)(by, {})]
-         })
-       })),
-       SR = {
- ... (37 more removed lines; see GitHub link above)
+             }), (0, zU.jsx)(gn, {
+               eventTypes: FU,
+               selection: tU,
+               onPick: aU
+             }), (0, zU.jsx)("div", {
+               className: "StudioHeatmapLayerLine",
+               children: null !== tU && null !== pU && (0, zU.jsx)(pn, {
+                 eventType: pU,
+                 selection: tU,
+                 onPick: aU
+               })
+             })]
+           })
+         }
+         FU(8125);
+         var Nn = FU(4527);
+ ... (27 more added lines; see GitHub link above)
```

#### 271. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15452-L15453` → after: `L6822-L6832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6822-L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6822-L6832) · [Before (L15452-L15453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15452-L15453)

```diff
-             toFraction: qU,
-             toDuration: RU
+             grid: aU,
+             area: gU,
+             fitArea: nU = gU,
+             scale: dU,
+             fullyOpaqueFrom: AU = Op.d,
+             backdrop: oU = null,
+             background: WU = null,
+             controls: KU = null,
+             getReadout: LU = null,
+             canPan: eU = !1,
+             canZoom: bU = !1
```

#### 272. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15455-L15523` → after: `L6834-L6851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6834-L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6834-L6851) · [Before (L15455-L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15455-L15523)

```diff
-           UU.current.push({
-             toFraction: qU,
-             toDuration: RU
-           }), oU.current === SR.readyForNext && uR(DU.current)
-         })), !VU) return null;
-       return (0, nU.jsx)("div", {
-         className: "ProgressBarBackground",
-         children: (0, nU.jsx)("div", {
-           className: "ProgressBarForeground",
-           ref: qU,
-           style: {
-             width: "15vw",
-             transformOrigin: "left center",
-             transform: "scaleX(0)"
-           }
-         })
- ... (53 more removed lines; see GitHub link above)
+           const {
+             t: qU
+           } = (0, xU.C)(), iU = (0, tU.useRef)(null), sU = (0, tU.useRef)(null), GU = (0, Nn.b)(iU), [PU, hU] = (0, tU.useState)(null), [EU, yU] = (0, tU.useState)({
+             maxX: gU.maxX,
+             minZ: gU.minZ
+           });
+           EU.maxX === gU.maxX && EU.minZ === gU.minZ || (yU({
+             maxX: gU.maxX,
+             minZ: gU.minZ
+           }), null !== PU && hU({
+             ...PU,
+             x: PU.x + (EU.maxX - gU.maxX) * PU.scale,
+             y: PU.y + (gU.minZ - EU.minZ) * PU.scale
+           }));
+           const [cU, JU] = (0, tU.useState)(null), SU = eU || bU, [ZU, jU] = (0, tU.useState)(null), QU = (0, tU.useRef)(null), rU = (0, tU.useMemo)((() => function(UU, uU) {
+             const FU = {
+ ... (2 more added lines; see GitHub link above)
```

#### 273. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15525-L15552` → after: `L6853-L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6853-L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6853-L6863) · [Before (L15525-L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15525-L15552)

```diff
-             oU();
-             const RU = new ResizeObserver(oU);
-             RU.observe(UU), RU.observe(qU), window.addEventListener("resize", oU);
-             const DU = () => cR.map((UU => document.documentElement.style.getPropertyValue(UU))).join();
-             let VU = DU();
-             const kU = new MutationObserver((() => {
-               const UU = DU();
-               UU !== VU && (VU = UU, oU())
-             }));
-             kU.observe(document.documentElement, {
-               attributes: !0,
-               attributeFilter: ["style"]
-             });
-             const MU = (0, PU.o)(Qo.h, oU),
-               ZU = new MutationObserver((() => {
-                 (function(UU) {
- ... (12 more removed lines; see GitHub link above)
+             if (1 === FU.blocksPerPixel) return {
+               whole: FU,
+               fitted: null
+             };
+             const tU = Jn(uU, Math.max(Ln, Math.ceil(Gn(uU) * xn)), Math.max(Ln, Math.ceil(Pn(uU) * xn)), UU);
+             return {
+               whole: FU,
+               fitted: {
+                 region: tU,
+                 blocksPerPixel: Sn(tU)
+               }
```

#### 274. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15554-L15603` → after: `L6865-L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6865-L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6865-L6869) · [Before (L15554-L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15554-L15603)

```diff
-           },
-           DU = () => qU.querySelector(".TopRightIconsContainer"),
-           VU = DU();
-         let kU;
-         if (VU) kU = RU(VU);
-         else {
-           const UU = new MutationObserver((() => {
-             const oU = DU();
-             oU && (UU.disconnect(), kU = RU(oU))
-           }));
-           UU.observe(qU, {
-             childList: !0,
-             subtree: !0
-           }), kU = () => {
-             UU.disconnect()
-           }
- ... (34 more removed lines; see GitHub link above)
+           }(gU, nU)), [gU, nU]), IU = (0, tU.useMemo)((() => {
+             if (null === oU) return null;
+             return {
+               grid: Fn(oU, aU, (UU => (0, Op.r)(UU, dU, AU) > 0)),
+               scale: (0, Op.t)((0, Op.j)(oU))
```

#### 275. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15605-L15614` → after: `L6871-L6928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6871-L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6871-L6928) · [Before (L15605-L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15605-L15614)

```diff
-             if (!yU || (0, ZD.r)(yU.name, Date.now())) return;
-             const qU = yU;
-             ! function(UU, oU) {
-               const yU = Date.now() + hD;
-               let qU = Date.now(),
-                 RU = 0;
-               const DU = () => {
-                 const VU = Date.now(),
-                   kU = pU.gameBridge.latest("connectedGame");
-                 kU.lobbyName !== UU || VU > yU || (null === kU.websocketUrl ? qU = 1 / 0 : qU === 1 / 0 && !eU.e.get("loadingOverlayVisible") && pU.gameBridge.latest("localPlayerAlive") && (qU = VU + TD), RU = VU < qU || !pU.gameBridge.latest("localPlayerAlive") || eU.e.get("isUi … [truncated]
+           }), [oU, aU, dU, AU]), kU = yn(gU, nU, GU, SU), BU = null !== PU && void 0 !== PU ? PU : kU, MU = 0 === GU.width || 0 === GU.height ? null : function(UU, uU) {
+             const FU = {
+               minX: Math.max(UU.minX, uU.minX),
+               maxX: Math.min(UU.maxX, uU.maxX),
+               minZ: Math.max(UU.minZ, uU.minZ),
+               maxZ: Math.min(UU.maxZ, uU.maxZ)
+             };
+             return FU.minX > FU.maxX || FU.minZ > FU.maxZ ? null : FU
+           }(function(UU, uU, FU) {
+             return {
+               minX: UU.maxX - Math.ceil((FU.width - uU.x) / uU.scale) + 1,
+               maxX: UU.maxX - Math.floor(-uU.x / uU.scale),
+               minZ: UU.minZ + Math.floor(-uU.y / uU.scale),
+               maxZ: UU.minZ + Math.ceil((FU.height - uU.y) / uU.scale) - 1
+             }
+           }(gU, BU, GU), gU);
+ ... (42 more added lines; see GitHub link above)
```

#### 276. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15616-L15665` → after: `L6930-L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6930-L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6930-L6971) · [Before (L15616-L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15616-L15665)

```diff
-               DU()
-             }(UU, (() => {
-               (0, ZD.h)(VD.c.getSocialState().friends, qU.name) || ((0, ZD.n)(qU.name, Date.now()), kD.g.showWorldOwnerOffer(qU), (0, ey.reportAnalyticsClick)({
-                 id: "social.world_owner_offer",
-                 value: "shown"
-               }))
-             }))
-           }(VU).catch((UU => {
-             console.error("Failed to offer the world's owner as a friend", UU)
-           }))
-         }), TD);
-         return () => {
-           clearTimeout(oU)
-         }
-       }), [UU, VU, yU]), null
-     }
- ... (34 more removed lines; see GitHub link above)
+               return UU.images.set(uU, gU), gU
+             }), [XU, ZU, rU, aU, oU, IU, dU, AU]),
+             lU = .5 * Math.min(kU.scale, yn(gU, gU, GU, SU).scale),
+             OU = Math.max(kU.scale, An),
+             {
+               isDragging: TU,
+               pointerHandlers: HU
+             } = function(UU, uU) {
+               const FU = (0, tU.useRef)(uU);
+               FU.current = uU;
+               const aU = (0, tU.useRef)(new Map),
+                 [gU, pU] = (0, tU.useState)(!1),
+                 nU = null !== uU.onDrag || null !== uU.onZoom;
+               (0, tU.useEffect)((() => {
+                 const uU = UU.current;
+                 if (!uU) return;
+ ... (26 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15667-L15669` → after: `L6973-L7003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L6973-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L6973-L7003) · [Before (L15667-L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15667-L15669)

```diff
-                 signIn: !UU.isLoggedIn() && (0, eD.e)().length > 0 && await (0, CD.g)(),
-                 appDownload: null !== (0, CD.l)(),
-                 dailyDrop: "ready" === (null === (oU = (0, KD.j)(UU.dailyDrop, Date.now())) || void 0 === oU ? void 0 : oU.kind)
+                 isDragging: gU,
+                 pointerHandlers: {
+                   onPointerDown: UU => {
+                     nU && (UU.currentTarget.setPointerCapture(UU.pointerId), aU.current.set(UU.pointerId, NU(UU)), pU(!0), uU.onHover(null))
+                   },
+                   onPointerMove: UU => {
+                     const FU = NU(UU),
+                       tU = aU.current,
+                       gU = tU.get(UU.pointerId);
+                     if (void 0 !== gU) {
+                       var pU;
+                       if (1 === tU.size) null === (pU = uU.onDrag) || void 0 === pU || pU.call(uU, FU.x - gU.x, FU.y - gU.y);
+                       else if (2 === tU.size && null !== uU.onZoom) {
+                         const aU = Array.from(tU.entries()).find((uU => {
+                           let [FU] = uU;
+                           return FU !== UU.pointerId
+ ... (15 more added lines; see GitHub link above)
```

#### 278. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15671-L15686` → after: `L7005-L7032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7005-L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7005-L7032) · [Before (L15671-L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15671-L15686)

```diff
-             }(oU.current).then((UU => {
-               (0, FD.N)(UU),
-               function(UU) {
-                 rD(UU) || UU.dailyDrop && (0, FD.t)("daily_drop_ingame_v1")
-               }(UU)
-             }), (UU => {
-               console.error("Couldn't read who the in-game prompts may ask", UU)
-             })), UU = (0, FD.A)(yU) ? 0 : UU + 1,
-             function(UU, oU, yU, qU) {
-               var RU;
-               const DU = (0, FD.u)();
-               if (null === DU || (0, FD.x)()) return;
-               const VU = !UU.isLoggedIn(),
-                 kU = Lo.b.save_prompt_where_v1;
-               if (DU.signIn && VU && "hud_chip" === kU && oU >= 3e5 && !(0, FD.f)() && (0, FD.j)("signIn", "hud")) return void(0, FD.P)(!0);
-               if (VU && rD(DU)) return;
+             }(sU, {
+               onDrag: eU ? (UU, uU) => {
+                 hU((FU => {
+                   const tU = null !== FU && void 0 !== FU ? FU : kU;
+                   return {
+                     ...tU,
+                     x: tU.x + UU,
+                     y: tU.y + uU
+                   }
+                 }))
+               } : null,
+               onZoom: bU ? (UU, uU) => {
+                 hU((FU => cn(null !== FU && void 0 !== FU ? FU : kU, UU, uU, lU, OU)))
+               } : null,
+               onHover: UU => {
+                 JU(null === UU ? null : (UU => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 279. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15688-L15794` → after: `L7034-L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7034-L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7034-L7116) · [Before (L15688-L15794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15688-L15794)

```diff
-               const MU = UU.dailyDrop;
-               if (null !== MU && DU.dailyDrop && "toast" === Lo.b.daily_drop_ingame_v1 && oU >= 18e4 && "ready" === (null === (RU = (0, KD.j)(MU, qU)) || void 0 === RU ? void 0 : RU.kind) && sU.k.getItem(sD) !== MU.collected.length && (0, FD.n)()) return sU.k.setItem(sD, MU.colle … [truncated]
-               if (oU < 6e5) return;
-               const ZU = DU.signIn && VU && (0, CD.e)("signIn");
-               ZU && (0, FD.t)("save_prompt_where_v1"), ZU && "in_game" === kU && (0, FD.j)("signIn", "in_game") ? kD.g.showInGamePrompt("signIn") : DU.appDownload && !ZU && ((0, FD.t)("app_prompt_ingame_v1"), "in_game" === Lo.b.app_prompt_ingame_v1 && (0, FD.j)("appDownload", "in … [truncated]
-             }(oU.current, qU, UU >= 2, yU)
-         }), 1e3);
-         return () => {
-           clearInterval(yU)
-         }
-       }), []), (0, RU.useEffect)((() => (0, lD.f)()), []);
-       const [DU, VU] = (0, RU.useState)(FD.C);
-       return (0, RU.useEffect)((() => (VU((0, FD.C)()), (0, FD.H)((() => {
-         VU((0, FD.C)())
-       })))), []), !DU || UU.isLoggedIn() ? null : (0, nU.jsx)(JD, {})
-     }
- ... (91 more removed lines; see GitHub link above)
+               AU.setTransform(dU, 0, 0, dU, 0, 0), AU.clearRect(0, 0, FU.width, FU.height), AU.imageSmoothingEnabled = !1, AU.fillStyle = Op.E, AU.fillRect(0, 0, FU.width, FU.height), null !== aU && AU.drawImage(aU.canvas, hn(gU, pU, aU.maxX), pU.y + (aU.minZ - gU.minZ) * pU.scal … [truncated]
+               for (const oU of null === tU ? [] : [tU.backdropImage, tU.image])
+                 if (null !== oU) {
+                   const UU = oU.blocksPerPixel * pU.scale;
+                   AU.drawImage(oU.canvas, hn(gU, pU, oU.region.maxX), pU.y + (oU.region.minZ - gU.minZ) * pU.scale, oU.canvas.width * UU, oU.canvas.height * UU)
+                 } if (pU.scale >= Cn) {
+                 AU.strokeStyle = "rgba(0, 40, 80, 0.1)", AU.lineWidth = 1, AU.beginPath();
+                 for (let UU = Math.floor(-pU.x / pU.scale); UU <= Math.ceil((FU.width - pU.x) / pU.scale); UU++) {
+                   const uU = Math.round(pU.x + UU * pU.scale) + .5;
+                   AU.moveTo(uU, 0), AU.lineTo(uU, FU.height)
+                 }
+                 for (let UU = Math.floor(-pU.y / pU.scale); UU <= Math.ceil((FU.height - pU.y) / pU.scale); UU++) {
+                   const uU = Math.round(pU.y + UU * pU.scale) + .5;
+                   AU.moveTo(0, uU), AU.lineTo(FU.width, uU)
+                 }
+                 AU.stroke()
+ ... (67 more added lines; see GitHub link above)
```

#### 280. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15797-L15885` → after: `L7127-L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7127-L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7127-L7140) · [Before (L15797-L15885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15797-L15885)

```diff
-             }, oU)
-           })), (0, nU.jsx)(kq.c, {
-             placement: "bottomLeft"
-           })]
-         })
-       }));
-     var AD = yU(39612),
-       HD = yU(39812),
-       bD = yU(224),
-       xD = yU(4417);
-     var ND = yU(4627);
- 
-     function zD(UU, oU) {
-       (0, RU.useLayoutEffect)((() => {
-         let oU, yU;
-         const qU = requestAnimationFrame((() => {
- ... (73 more removed lines; see GitHub link above)
+             })]
+           })
+         }
+ 
+         function yn(UU, uU, FU, tU) {
+           const aU = tU ? sn : 0,
+             gU = tU ? vn : 0,
+             pU = Math.max(1, FU.width - aU - (tU ? vn : 0)),
+             nU = Math.max(1, FU.height - 2 * gU),
+             NU = Math.min(pU / Gn(uU), nU / Pn(uU));
+           return {
+             x: aU + (pU - Gn(uU) * NU) / 2 - (UU.maxX - uU.maxX) * NU,
+             y: gU + (nU - Pn(uU) * NU) / 2 - (uU.minZ - UU.minZ) * NU,
+             scale: NU
```

#### 281. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15887-L15892` → after: `L7142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7142) · [Before (L15887-L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15887-L15892)

```diff
-         }));
-         let DU = performance.now();
-         oU = 0;
-         let MU = null,
-           ZU = !document.hidden,
-           nU = !1;
+         }
```

#### 282. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15894-L15897` → after: `L7144-L7151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7144-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7144-L7151) · [Before (L15894-L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15894-L15897)

```diff
-         function TU() {
-           const UU = performance.now() - DU,
-             yU = 1e3 * oU / UU;
-           ZU && !nU && (null === MU && (MU = yU), xD.e.setFps(yU, MU)), oU = 0, DU = performance.now()
+         function cn(UU, uU, FU, tU, aU) {
+           const gU = Math.min(aU, Math.max(tU, UU.scale * uU)),
+             pU = gU / UU.scale;
+           return {
+             x: FU.x - (FU.x - UU.x) * pU,
+             y: FU.y - (FU.y - UU.y) * pU,
+             scale: gU
+           }
```

#### 283. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15901-L15902` → after: `L7154-L7155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7154-L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7154-L7155) · [Before (L15901-L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15901-L15902)

```diff
-         function mU() {
-           oU = 0, DU = performance.now(), clearInterval(hU), hU = setInterval(TU, ND.e)
+         function zn(UU, uU) {
+           return UU.minX <= uU.minX && UU.maxX >= uU.maxX && UU.minZ <= uU.minZ && UU.maxZ >= uU.maxZ
```

#### 284. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15905-L15929` → after: `L7158-L7163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7158-L7163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7158-L7163) · [Before (L15905-L15929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15905-L15929)

```diff
-         function CU() {
-           const UU = ZU;
-           ZU = !document.hidden, !UU && ZU && mU()
-         }
-         document.addEventListener("visibilitychange", CU);
-         const wU = (0, PU.o)(wq.s, (UU => {
-           const oU = nU;
-           nU = (0, wq.w)(UU), oU && !nU && mU()
-         }));
-         return () => {
-           RU(), document.removeEventListener("visibilitychange", CU), wU(), clearInterval(hU)
-         }
-       }))), [MU]), zD((() => {
-         var UU;
-         if (yU) {
-           const UU = document.createTextNode("");
- ... (9 more removed lines; see GitHub link above)
+         function Jn(UU, uU, FU, tU) {
+           return {
+             minX: Math.max(tU.minX, UU.minX - uU),
+             maxX: Math.min(tU.maxX, UU.maxX + uU),
+             minZ: Math.max(tU.minZ, UU.minZ - FU),
+             maxZ: Math.min(tU.maxZ, UU.maxZ + FU)
```

#### 285. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L15932-L16017` → after: `L7166-L7201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7166-L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7166-L7201) · [Before (L15932-L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L15932-L16017)

```diff
-         if (!oU || kU.current) return;
-         const RU = qU.current,
-           MU = window.getComputedStyle(RU.parentElement),
-           ZU = null !== (UU = window.devicePixelRatio) && void 0 !== UU ? UU : 1,
-           nU = parseFloat(MU.fontSize) * ZU,
-           TU = Math.round(3 * nU),
-           hU = Math.round(nU),
-           PU = LD(RU, MU, TU, hU, nU);
-         if (!PU) return;
-         const {
-           ctx: pU,
-           reset: mU
-         } = PU, CU = UU => {
-           mU(), pU.fillText(UU.toString(), RU.width / 2, RU.height / 2)
-         };
-         kU.current = CU, null !== VU.current && CU(VU.current)
- ... (70 more removed lines; see GitHub link above)
+ 
+         function Sn(UU) {
+           const uU = Gn(UU),
+             FU = Pn(UU);
+           return Math.max(1, Math.ceil(uU / Wn), Math.ceil(FU / Wn), Math.ceil(Math.sqrt(uU * FU / Kn)))
+         }
+ 
+         function Zn(UU) {
+           let {
+             region: uU,
+             blocksPerPixel: FU
+           } = UU;
+           return `${uU.minX},${uU.maxX},${uU.minZ},${uU.maxZ},${FU}`
+         }
+ 
+         function jn(UU, uU, FU) {
+ ... (20 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L16019-L16030` → after: `L7203-L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7203-L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7203-L7211) · [Before (L16019-L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L16019-L16030)

```diff
-           const HU = null !== (UU = null === (DU = AU) || void 0 === DU ? void 0 : DU[0]) && void 0 !== UU ? UU : 0,
-             bU = null !== (VU = null === (kU = AU) || void 0 === kU ? void 0 : kU[1]) && void 0 !== VU ? VU : 0,
-             xU = null !== (ZU = null === (nU = AU) || void 0 === nU ? void 0 : nU[2]) && void 0 !== ZU ? ZU : 0;
-           if (!mU && GU === CU && YU === wU && QU === KU && HU === FU && bU === eU && xU === lU) return;
-           mU = !1, CU = GU, wU = YU, KU = QU, FU = HU, eU = bU, lU = xU;
-           const NU = [(GU / 100).toFixed(2), (YU / 100).toFixed(2), (QU / 100).toFixed(2)];
-           AU && NU.unshift(`${HU} ${bU} ${xU}`), hU.clearRect(0, 0, RU.width, RU.height);
-           const zU = RU.height / 2;
-           let vU = 0;
-           for (let oU = 0; oU < NU.length; oU++) {
-             const UU = MU * qU[oU];
-             hU.fillText(NU[oU], vU + UU / 2, zU, UU), vU += UU
+           const AU = NU.createImageData(gU, pU);
+           return dU.forEach(((UU, uU) => {
+             const tU = UU > 0 ? FU(UU) : null;
+             if (null === tU) return;
+             const [aU, gU, pU, nU] = tU;
+             AU.data[4 * uU] = aU, AU.data[4 * uU + 1] = gU, AU.data[4 * uU + 2] = pU, AU.data[4 * uU + 3] = Math.round(255 * nU)
+           })), NU.putImageData(AU, 0, 0), {
+             ...uU,
+             canvas: nU
```

#### 287. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L16032-L16104` → after: `L7213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7213) · [Before (L16032-L16104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L16032-L16104)

```diff
-         }));
-         return () => {
-           OU(), RU.removeEventListener("contextrestored", rU)
-         }
-       }), [oU, yU, qU]), (0, nU.jsx)("div", {
-         className: "CoordinateUI",
-         children: (0, nU.jsx)("canvas", {
-           ref: DU,
-           className: "CoordinateCanvas",
-           width: 16 * gD(qU),
-           height: 16
-         })
-       })
-     }
-     const SD = (0, RU.memo)((function() {
-         const UU = (0, RU.useCallback)((() => {
- ... (57 more removed lines; see GitHub link above)
+         }
```

#### 288. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L16106-L16455` → after: `L7215-L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7215-L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7215-L7227) · [Before (L16106-L16455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L16106-L16455)

```diff
-       function wU() {
-         if (null !== mU.current) return;
-         if (0 === hU.current.length) return;
-         const {
-           width: UU,
-           level: oU
-         } = hU.current.shift();
-         let yU;
-         if (oU !== PU.current.level && oU > PU.current.level !== UU > PU.current.width) {
-           const qU = oU > PU.current.level;
-           yU = qU ? UU : 100 - UU, TU.current.style.transition = "none", TU.current.style.width = qU ? "0%" : "100%", TU.current.offsetWidth
-         } else yU = Math.abs(UU - PU.current.width);
-         const qU = 100 * yU / 20;
-         TU.current.style.transition = `width ${qU}ms linear`, kU(UU), PU.current = {
-           width: UU,
-           level: oU
- ... (334 more removed lines; see GitHub link above)
+         function Qn(UU) {
+           let {
+             categories: uU,
+             getCategoryLabel: FU,
+             onPick: tU
+           } = UU;
+           return (0, zU.jsx)("div", {
+             className: "StudioHeatmapOverview",
+             children: uU.map((UU => (0, zU.jsx)(rn, {
+               category: UU,
+               label: FU(UU.gameCategoryId),
+               onPick: () => {
+                 tU(UU.gameCategoryId)
```

#### 289. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L16457-L16562` → after: `L7229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7229) · [Before (L16457-L16562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L16457-L16562)

```diff
-             })()
-           },
-           children: (0, nU.jsx)(vU.c, {
-             name: "camera-alt"
-           })
-         }), null !== VU ? (0, nU.jsx)("div", {
-           className: "ScreenshotModeNote",
-           role: "status",
-           children: VU
-         }) : MU.length > 0 && (0, nU.jsxs)("button", {
-           type: "button",
-           className: "ScreenshotModeNote ScreenshotModeSaveNote",
-           onClick: () => {
-             if (TU.current) return;
-             TU.current = !0;
-             const [UU] = lV;
- ... (90 more removed lines; see GitHub link above)
+             }, UU.gameCategoryId)))
```

#### 290. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L16564-L16715` → after: `L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7231) · [Before (L16564-L16715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L16564-L16715)

```diff
-         })
-       })
-     }));
-     var xV = yU(10549),
-       NV = yU(36580),
-       zV = yU(39839),
-       vV = yU(36401),
-       tV = yU(39848),
-       gV = yU(10724);
-     let LV = !1;
-     async function IV(UU, oU) {
-       var yU, qU;
-       const {
-         files: RU
-       } = oU, DU = RU.replayKey();
-       if (null === DU) return "none";
- ... (136 more removed lines; see GitHub link above)
+         }
```

#### 291. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L16717-L16771` → after: `L7233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7233) · [Before (L16717-L16771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L16717-L16771)

```diff
-     function nk(UU, oU, yU, qU, RU) {
-       return {
-         x: (0, qk.s)(UU, yU, RU),
-         y: (0, qk.s)(oU, qU, RU)
-       }
-     }
-     const Tk = (0, RU.memo)((function(UU) {
-       let {
-         value: oU,
-         onChange: yU
-       } = UU;
-       const qU = (0, RU.useRef)(null),
-         DU = (0, RU.useRef)(null),
-         [VU, kU] = (0, RU.useState)(null),
-         MU = (0, RU.useCallback)((() => {
-           const UU = qU.current;
- ... (39 more removed lines; see GitHub link above)
+         function rn(UU) {
```

#### 292. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L16773-L16867` → after: `L7235-L7245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7235-L7245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7235-L7245) · [Before (L16773-L16867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L16773-L16867)

```diff
-             x: VU,
-             y: MU
-           } = Zk(UU.clientX, UU.clientY, RU);
-           VU = rq.d.clamp(VU, 0, 1), MU = rq.d.clamp(MU, 0, 1);
-           const [nU, TU, hU, PU] = oU.map((UU => rq.d.clamp(UU, 0, 1))), pU = Math.hypot(VU - nU, MU - TU), mU = Math.hypot(VU - hU, MU - PU), CU = pU <= mU ? "p1" : "p2";
-           ("p1" === CU ? pU : mU) > .12 || (DU.current = CU, kU(CU), yU.setPointerCapture(UU.pointerId), ZU(UU.clientX, UU.clientY))
-         }), [ZU, oU]),
-         hU = (0, RU.useCallback)((UU => {
-           DU.current && ZU(UU.clientX, UU.clientY)
-         }), [ZU]),
-         PU = (0, RU.useCallback)((UU => {
-           DU.current = null, kU(null), UU.currentTarget.hasPointerCapture(UU.pointerId) && UU.currentTarget.releasePointerCapture(UU.pointerId)
-         }), []);
-       return (0, nU.jsxs)("div", {
-         className: "CubicBezierEasingEditor",
-         children: [(0, nU.jsx)("canvas", {
- ... (79 more removed lines; see GitHub link above)
+             category: uU,
+             label: FU,
+             onPick: aU
+           } = UU;
+           const gU = (0, tU.useMemo)((() => (0, Op.N)(uU.heatmap)), [uU.heatmap]),
+             pU = (0, tU.useMemo)((() => Yp(uU.heatmap)), [uU]),
+             nU = (0, tU.useMemo)((() => (0, Op.h)(gU)), [gU]),
+             NU = (0, tU.useMemo)((() => (0, Op.t)((0, Op.j)(gU))), [gU]);
+           return (0, zU.jsxs)("button", {
+             className: "StudioHeatmapTile",
+             onClick: aU,
```

#### 293. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L16871-L16873` → after: `L7279-L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7279-L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7279-L7282) · [Before (L16871-L16873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L16871-L16873)

```diff
-               type: "number",
-               step: "any",
-               value: yU[oU],
+               ref: nU,
+               type: "file",
+               accept: ".bloxdschem",
+               hidden: !0,
```

#### 294. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L16875-L16878` → after: `L7284-L7287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7284-L7287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7284-L7287) · [Before (L16875-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L16875-L16878)

```diff
-                 const RU = Number.parseFloat(UU.target.value);
-                 if (Number.isNaN(RU)) return;
-                 const DU = [yU[0], yU[1], yU[2]];
-                 DU[oU] = RU, qU(DU)
+                 var uU;
+                 const FU = UU.currentTarget,
+                   tU = null === (uU = FU.files) || void 0 === uU ? void 0 : uU[0];
+                 FU.value = "", void 0 !== tU && aU(tU)
```

#### 295. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L16880-L16977` → after: `L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7289) · [Before (L16880-L16977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L16880-L16977)

```diff
-             })]
-           }, UU)))
-         })]
-       })
-     }
-     const Fk = (0, RU.memo)((function(UU) {
-         var oU, yU, qU;
-         let {
-           keyframe: DU,
-           anchor: kU,
-           hasOutgoingSegment: MU,
-           onClose: ZU,
-           onApply: TU,
-           onDelete: hU,
-           onUseCurrentCamera: PU
-         } = UU;
- ... (82 more removed lines; see GitHub link above)
+             }), uU && (0, zU.jsxs)(CU.bb, {
```

#### 296. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L16979-L17062` → after: `L7291-L7294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7291-L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7291-L7294) · [Before (L16979-L17062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L16979-L17062)

```diff
-               children: "Use current view"
-             }), (0, nU.jsx)(pq.l, {
-               className: "ReplayViewerCompactButton",
-               onClick: sU,
-               children: "Apply"
-             }), (0, nU.jsx)(pq.L, {
-               className: "ReplayViewerCompactButton",
-               onClick: rU,
-               children: "Delete"
-             })]
-           })]
-         })
-       })),
-       ek = (0, RU.memo)((function(UU) {
-         var oU, yU, qU;
-         let {
- ... (68 more removed lines; see GitHub link above)
+               children: [(0, zU.jsx)(vU.c, {
+                 name: "xmark"
+               }), pU("Remove schematic")]
+             }), (0, zU.jsxs)(CU.bb, {
```

#### 297. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17064` → after: `L7296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7296) · [Before (L17064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17064)

```diff
-                 pU()
+                 (0, xt.d)(nU.current)
```

#### 298. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17066-L17068` → after: `L7298-L7300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7298-L7300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7298-L7300) · [Before (L17066-L17068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17066-L17068)

```diff
-               children: (0, nU.jsx)("span", {
-                 children: " Clear range "
-               })
+               children: [(0, zU.jsx)(vU.c, {
+                 name: "upload"
+               }), pU("Upload schematic")]
```

#### 299. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17071-L17151` → after: `L7303-L7341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7303-L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7303-L7341) · [Before (L17071-L17151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17071-L17151)

```diff
-         })
-       }));
-     var lk = yU(4802);
- 
-     function sk(UU) {
-       UU.stopPropagation()
-     }
- 
-     function rk(UU) {
-       let {
-         cluster: oU,
-         yw: yU,
-         onSeek: qU
-       } = UU;
-       const [RU] = oU.markers, DU = oU.markers.length, VU = oU.markers.every((UU => UU.tone === RU.tone));
-       return (0, nU.jsx)(zU.h, {
- ... (65 more removed lines; see GitHub link above)
+         }
+ 
+         function kn(UU) {
+           const uU = Math.floor(UU / 3600),
+             FU = Math.floor(UU % 3600 / 60),
+             tU = String(UU % 60).padStart(2, "0");
+           return uU > 0 ? `${uU}:${String(FU).padStart(2,"0")}:${tU}` : `${FU}:${tU}`
+         }
+ 
+         function Bn(UU, uU, FU) {
+           return null === FU ? function(UU, uU) {
+             return 1 === uU ? UU("studio:heatmapPositionCountOne") : UU("studio:heatmapPositionCount", {
+               count: (0, NU.P)(uU)
+             })
+           }(UU, uU) : function(UU, uU) {
+             return 1 === uU ? UU("studio:heatmapEventCountOne") : UU("studio:heatmapEventCount", {
+ ... (23 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17154-L17183` → after: `L7344-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7344-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7344-L7361) · [Before (L17154-L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17154-L17183)

```diff
-           return DU.flatMap((UU => {
-             const qU = UU.markers.filter((UU => UU.NT >= oU)),
-               RU = 0 === qU.length ? -1 : XV(qU[0].NT, oU, yU);
-             return RU >= 0 && RU <= 100 ? [{
-               left: RU,
-               markers: qU
-             }] : []
-           }))
-         }(oU.markers, yU, qU, MU.track, MU.marker) : []), [oU.markers, qU, yU, MU]);
-         return (0, nU.jsx)("div", {
-           ref: kU,
-           className: "ReplayTimelineMoments",
-           children: TU.map((UU => (0, nU.jsx)(rk, {
-             cluster: UU,
-             yw: DU,
-             onSeek: VU
- ... (14 more removed lines; see GitHub link above)
+         }
+ 
+         function Rn(UU, uU) {
+           return (FU, tU, aU, gU) => {
+             var pU, nU, dU;
+             if (null === uU) return UU("studio:heatmapEventBlockReadout", {
+               x: FU,
+               y: tU,
+               z: aU,
+               count: (0, NU.P)(gU)
+             });
+             const AU = null !== (pU = null === (nU = uU.frequencies[FU]) || void 0 === nU || null === (dU = nU[tU]) || void 0 === dU ? void 0 : dU[aU]) && void 0 !== pU ? pU : 0;
+             return UU("studio:heatmapEventBlockReadoutWithPlayers", {
+               x: FU,
+               y: tU,
+               z: aU,
+ ... (2 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17322-L17328` → after: `L7364-L7374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7364-L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7364-L7374) · [Before (L17322-L17328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17322-L17328)

```diff
-         }), [qo, dU]);
-         const Zo = (0, RU.useCallback)(((UU, oU) => {
-             qo(), PU(), hU(UU, {
-               ignorePlaybackMark: !0
-             }), BU({
-               NT: UU,
-               rect: oU.getBoundingClientRect()
+         }
+ 
+         function fn(UU, uU, FU) {
+           return (tU, aU, gU) => {
+             var pU, nU, dU, AU;
+             return UU("studio:heatmapPerPositionColumnReadout", {
+               x: tU,
+               z: aU,
+               share: Mn(gU),
+               count: (0, NU.P)(null !== (pU = null === (nU = uU.values[tU]) || void 0 === nU ? void 0 : nU[aU]) && void 0 !== pU ? pU : 0),
+               players: (0, NU.P)(null !== (dU = null === (AU = FU.values[tU]) || void 0 === AU ? void 0 : AU[aU]) && void 0 !== dU ? dU : 0)
```

#### 302. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17330-L17356` → after: `L7376-L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7376-L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7376-L7388) · [Before (L17330-L17356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17330-L17356)

```diff
-           }), [qo, PU, hU]),
-           no = (0, RU.useCallback)(((UU, oU) => yU => {
-             0 === yU.button && (yU.stopPropagation(), BU(null), qo(), PU(), AU.current = {
-               fromTick: UU,
-               startX: yU.clientX,
-               startY: yU.clientY,
-               didDrag: !1,
-               track: oU
-             }, LU({
-               fromTick: UU,
-               previewTick: UU,
-               track: oU
-             }), yU.currentTarget.setPointerCapture(yU.pointerId))
-           }), [qo, PU]),
-           To = (0, RU.useCallback)((UU => {
-             if (!gU) return;
- ... (11 more removed lines; see GitHub link above)
+           }
+         }
+ 
+         function On(UU, uU, FU) {
+           return (tU, aU, gU, pU) => {
+             var nU, dU, AU, oU, WU, KU;
+             return UU("studio:heatmapPerPositionBlockReadout", {
+               x: tU,
+               y: aU,
+               z: gU,
+               share: Mn(pU),
+               count: (0, NU.P)(null !== (nU = null === (dU = uU.frequencies[tU]) || void 0 === dU || null === (AU = dU[aU]) || void 0 === AU ? void 0 : AU[gU]) && void 0 !== nU ? nU : 0),
+               players: (0, NU.P)(null !== (oU = null === (WU = FU.frequencies[tU]) || void 0 === WU || null === (KU = WU[aU]) || void 0 === KU ? void 0 : KU[gU]) && void 0 !== oU ? oU : 0)
```

#### 303. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17488-L17528` → after: `L7391-L7416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7391-L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7391-L7416) · [Before (L17488-L17528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17488-L17528)

```diff
-         }), [qU, aU, cU, WU, rU]);
-         const Yo = XV(EU, WU, cU),
-           Qo = Uk(EU, qU),
-           Ao = Uk(WU, qU),
-           Ho = qU > 0 ? Uk(cU, qU) : 100,
-           bo = null !== ZU,
-           xo = null !== (oU = null === ZU || void 0 === ZU ? void 0 : ZU.inTick) && void 0 !== oU ? oU : 0,
-           No = null !== (yU = null === ZU || void 0 === ZU ? void 0 : ZU.outTick) && void 0 !== yU ? yU : qU,
-           zo = Uk(xo, qU),
-           vo = Math.max(Uk(No, qU) - zo, 0),
-           to = XV(Math.max(xo, WU), WU, cU),
-           go = XV(Math.min(No, cU), WU, cU),
-           Lo = Math.max(go - to, 0),
-           Io = bo && No >= WU && xo <= cU,
-           Bo = XV(xo, WU, cU),
-           jo = XV(No, WU, cU),
- ... (25 more removed lines; see GitHub link above)
+         }
+ 
+         function Tn(UU, uU) {
+           return null !== uU && void 0 !== uU ? uU : UU("Positions per Block")
+         }
+ 
+         function Hn(UU, uU, FU, tU, aU) {
+           return UU("studio:heatmapTimeSliderText", {
+             time: kn(uU * FU),
+             count: Bn(UU, tU, aU)
+           })
+         }
+ 
+         function mn(UU) {
+           let {
+             title: uU,
+ ... (10 more added lines; see GitHub link above)
```

#### 304. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17530-L17603` → after: `L7418-L7424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7418-L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7418-L7424) · [Before (L17530-L17603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17530-L17603)

```diff
-                 left: `${RU}%`
-               },
-               onPointerDown: no(yU, oU),
-               onPointerMove: To,
-               onPointerUp: ho,
-               onPointerCancel: ho,
-               "aria-label": `Camera keyframe at tick ${yU}`
-             }, `cam-${oU}-${yU}`)
-           }), [no, IU, ho, gU, qU, To, cU, WU]),
-           Dy = (0, RU.useCallback)((UU => gU && UU === gU.previewTick ? gU.fromTick : UU), [gU]);
-         return qU <= 0 ? null : (0, nU.jsxs)("div", {
-           className: "ReplayTimeline",
-           children: [IU && ko && (0, mD.createPortal)((0, nU.jsx)(Fk, {
-             keyframe: ko,
-             anchor: IU,
-             hasOutgoingSegment: Mo,
- ... (58 more removed lines; see GitHub link above)
+                 background: (0, Op.q)()
+               }
+             }), null !== FU && FU.max > 0 && (0, zU.jsx)("div", {
+               className: "StudioHeatmapLegendTicks",
+               children: tn(FU, tU).map((UU => {
+                 const uU = 100 * UU.position + "%";
+                 return (0, zU.jsx)("span", {
```

#### 305. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17605` → after: `L7426-L7427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7426-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7426-L7427) · [Before (L17605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17605)

```diff
-                     left: `${Eo}%`
+                     left: uU,
+                     transform: `translateX(-${uU})`
```

#### 306. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17607-L17628` → after: `L7429-L7431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7429-L7431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7429-L7431) · [Before (L17607-L17628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17607-L17628)

```diff
-                   "aria-hidden": !0
-                 })]
-               }), Vo.map((UU => Ry(UU, "overview", Dy(UU)))), (0, nU.jsx)("div", {
-                 className: "ReplayTimelineViewport",
-                 style: {
-                   left: `${Ao}%`,
-                   width: `${Math.max(Ho-Ao,.5)}%`
-                 }
-               }), (0, nU.jsx)("button", {
-                 type: "button",
-                 className: VU()("ReplayTimelinePlayhead Overview", {
-                   Scrubbing: null !== NU
-                 }),
-                 style: {
-                   left: `${Qo}%`
-                 },
- ... (6 more removed lines; see GitHub link above)
+                   children: "perPosition" === tU ? Mn(UU.count) : (0, NU.P)(UU.count)
+                 }, UU.count)
+               }))
```

#### 307. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17630-L17646` → after: `L7433-L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7433-L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7433-L7524) · [Before (L17630-L17646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17630-L17646)

```diff
-           }), (0, nU.jsxs)("div", {
-             className: "ReplayTimelineDetailSection",
-             children: [(0, nU.jsxs)("div", {
-               className: "ReplayTimelineDetailHeader",
-               children: [(0, nU.jsx)("span", {
-                 className: "ReplayTimelineSectionLabel",
-                 children: "Timeline"
-               }), TU && (0, nU.jsx)(Ok, {
-                 moments: TU
-               }), (0, nU.jsxs)("span", {
-                 className: "ReplayTimelineDetailRange",
-                 children: [WV(WU, kU), " \u2013 ", WV(cU, kU), rU > 1 && (0, nU.jsx)("span", {
-                   className: "ReplayTimelineZoomBadge",
-                   children: cV(rU)
-                 })]
-               })]
- ... (1 more removed lines; see GitHub link above)
+           })
+         }
+ 
+         function wn() {
+           const {
+             t: UU
+           } = (0, xU.C)();
+           return (0, zU.jsxs)("div", {
+             className: "StudioHeatmapLegendKey StudioHeatmapPlayersKey",
+             children: [(0, zU.jsx)("span", {
+               className: "StudioHeatmapLegendTitle",
+               children: UU("Where players were")
+             }), (0, zU.jsx)("div", {
+               className: "StudioHeatmapLegendGradient",
+               style: {
+                 background: (0, Op.k)()
+ ... (76 more added lines; see GitHub link above)
```

#### 308. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17648-L17671` → after: `L7526-L7535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7526-L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7526-L7535) · [Before (L17648-L17671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17648-L17671)

```diff
-               className: "ReplayTimelineDetailTrack",
-               onPointerDown: Po,
-               onPointerMove: po,
-               onPointerUp: mo,
-               onPointerCancel: mo,
-               role: "slider",
-               "aria-label": "Recording timeline",
-               "aria-valuemin": WU,
-               "aria-valuemax": cU,
-               "aria-valuenow": EU,
-               tabIndex: 0,
-               children: [yy.map((UU => {
-                 const oU = XV(UU, WU, cU);
-                 return (0, nU.jsx)("div", {
-                   className: "ReplayTimelineSecondMarker Detail",
-                   style: {
- ... (8 more removed lines; see GitHub link above)
+               children: [(0, zU.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLine"
+               }), (0, zU.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisPicked",
+                 style: null === nU ? {
+                   left: "0%",
+                   right: "0%"
+                 } : {
+                   left: nU / eU * 100 + "%",
+                   right: 100 * (1 - (nU + 1) / eU) + "%"
```

#### 309. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17673-L17674` → after: `L7537-L7538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7537-L7538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7537-L7538) · [Before (L17673-L17674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17673-L17674)

```diff
-               }), So && (0, nU.jsx)("div", {
-                 className: "ReplayTimelineMarkMarker In Detail",
+               }), GU.map((UU => (0, zU.jsx)("div", {
+                 className: "StudioHeatmapTimeAxisLabel SmallTextLight",
```

#### 310. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17676` → after: `L7540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7540) · [Before (L17676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17676)

```diff
-                   left: `${Bo}%`
+                   left: UU / bU * 100 + "%"
```

#### 311. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17678-L17700` → after: `L7542-L7545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7542-L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7542-L7545) · [Before (L17678-L17700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17678-L17700)

```diff
-                 "aria-label": `Play range start at tick ${xo}`
-               }), uo && (0, nU.jsx)("div", {
-                 className: "ReplayTimelineMarkMarker Out Detail",
-                 style: {
-                   left: `${jo}%`
-                 },
-                 "aria-label": `Play range end at tick ${No}`
-               }), Uy && Wo && (0, nU.jsx)("div", {
-                 className: "ReplayTimelineSelectionRegion Detail",
-                 style: {
-                   left: `${co}%`,
-                   width: `${fo}%`
-                 }
-               }), TU && (0, nU.jsx)(ak, {
-                 moments: TU,
-                 viewStart: WU,
- ... (7 more removed lines; see GitHub link above)
+                 children: kn(UU)
+               }, UU))), (0, zU.jsx)("div", {
+                 className: pU()("StudioHeatmapTimeAxisPoint", {
+                   StudioHeatmapTimeAxisPointIdle: null === nU
```

#### 312. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17703` → after: `L7548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7548) · [Before (L17703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17703)

```diff
-                   left: `${Yo}%`
+                   left: 100 * PU + "%"
```

#### 313. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17705-L17815` → after: `L7550-L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7550-L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7550-L7566) · [Before (L17705-L17815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17705-L17815)

```diff
-                 onPointerDown: Co("detail"),
-                 onPointerMove: wo,
-                 onPointerUp: Ko,
-                 onPointerCancel: Ko,
-                 "aria-label": "Scrub playhead"
-               })]
-             }), (0, nU.jsxs)("div", {
-               className: "ReplayTimelineWheelHint",
-               children: [(0, nU.jsx)("span", {
-                 className: "Select",
-                 children: "Drag timeline to select"
-               }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
-             })]
-           })]
-         })
-       }));
- ... (95 more removed lines; see GitHub link above)
+                 role: "slider",
+                 tabIndex: 0,
+                 "aria-label": dU("Time into the game"),
+                 "aria-valuemin": 0,
+                 "aria-valuemax": LU * KU,
+                 "aria-valuenow": null === nU ? void 0 : nU * KU,
+                 "aria-valuetext": null === nU ? dU("Whole game") : Hn(dU, nU, KU, CU, gU),
+                 onKeyDown: UU => {
+                   const uU = {
+                     ArrowRight: UN(nU, 1, LU),
+                     ArrowUp: UN(nU, 1, LU),
+                     ArrowLeft: UN(nU, -1, LU),
+                     ArrowDown: UN(nU, -1, LU),
+                     Home: 0,
+                     End: LU
+                   } [UU.key];
+ ... (1 more added lines; see GitHub link above)
```

#### 314. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L17909-L18059` → after: `L7571-L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7571-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7571-L7659) · [Before (L17909-L18059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L17909-L18059)

```diff
-         }), (0, nU.jsxs)("div", {
-           className: "ReplayFreecamVerticalButtons",
-           children: [(0, nU.jsx)("button", {
-             type: "button",
-             className: "ReplayFreecamVerticalButton",
-             "aria-label": "Freecam up",
-             ...oU("freeCamUp"),
-             children: (0, nU.jsx)(vU.c, {
-               name: "angle-up",
-               className: "ReplayFreecamVerticalIcon"
-             })
-           }), (0, nU.jsx)("button", {
-             type: "button",
-             className: "ReplayFreecamVerticalButton",
-             "aria-label": "Freecam down",
-             ...oU("freeCamDown"),
- ... (135 more removed lines; see GitHub link above)
+         }
+         var FN = FU(8133);
+         const tN = 500;
+         const aN = (0, tU.lazy)((() => Promise.all([FU.e(292), FU.e(291), FU.e(316), FU.e(317), FU.e(314), FU.e(324), FU.e(318), FU.e(323), FU.e(321), FU.e(313), FU.e(326), FU.e(320), FU.e(289), FU.e(312)]).then((() => FU(43601)))));
+ 
+         function gN(UU) {
+           var uU, FU;
+           let {
+             category: aU,
+             eventName: gU,
+             timelineState: nU,
+             timelineProgress: NU,
+             playersTimeline: dU,
+             pickedInterval: AU,
+             onPickInterval: oU,
+             is3D: WU,
+ ... (73 more added lines; see GitHub link above)
```

#### 315. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18061-L18104` → after: `L7661-L7679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7661-L7679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7661-L7679) · [Before (L18061-L18104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18061-L18104)

```diff
-             const yU = null === (oU = UU.target.files) || void 0 === oU ? void 0 : oU[0];
-             if (UU.target.value = "", !yU) return;
-             const qU = new FileReader;
-             qU.onload = () => {
-               To(new Uint8Array(qU.result), {
-                 fileName: yU.name
-               })
-             }, qU.onerror = () => {
-               (0, tk.g)(qU.error)
-             }, qU.readAsArrayBuffer(yU)
-           }), [To]),
-           Po = (0, RU.useCallback)((() => {
-             const UU = () => {
-               null !== wU.current && (0, vk.f)(wU.current)
-             };
-             (0, tV.h)() ? (0, tV.d)().then((UU => {
- ... (28 more removed lines; see GitHub link above)
+             return Dp(null === AU || null === ZU ? kU : null !== (UU = ZU.allHeightsGrids[AU]) && void 0 !== UU ? UU : {
+               ...MU,
+               values: {}
+             }, MU)
+           }), [kU, ZU, AU, MU]), lU = (0, tU.useMemo)((() => {
+             var UU;
+             if (null === AU || null === ZU) return Un(JU, RU);
+             return Un(null !== (UU = ZU.heatmapsByInterval[AU]) && void 0 !== UU ? UU : {
+               min: JU.min,
+               max: JU.max,
+               frequencies: {},
+               totalCount: 0,
+               maxCount: 0
+             }, RU)
+           }), [JU, ZU, AU, RU]), OU = LU && null !== SU && (null === AU || null !== dU), TU = (0, tU.useMemo)((() => {
+             var UU;
+ ... (3 more added lines; see GitHub link above)
```

#### 316. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18106-L18137` → after: `L7681-L7688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7681-L7688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7681-L7688) · [Before (L18106-L18137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18106-L18137)

```diff
-             "written" !== oU && "downloaded" !== oU || (() => {
-               const UU = sy.NotificationProvider.showAlertPopup({
-                 title: "Recording saved",
-                 disableBackground: !0
-               });
-               setTimeout((() => {
-                 UU.tearDownNotification()
-               }), 1e3)
-             })()
-           }), []),
-           mo = (0, RU.useCallback)((UU => {
-             pU.gameBridge.send("replayAction", UU)
-           }), []),
-           Co = (0, RU.useCallback)((UU => {
-             FU((oU => iV(oU, UU)))
-           }), []),
- ... (16 more removed lines; see GitHub link above)
+           }), [BU, dU, AU, MU]), HU = (0, tU.useMemo)((() => {
+             var UU;
+             return null === AU ? IU : null !== (UU = null === dU || void 0 === dU ? void 0 : dU.heatmapsByInterval[AU]) && void 0 !== UU ? UU : {
+               min: IU.min,
+               max: IU.max,
+               frequencies: {},
+               totalCount: 0,
+               maxCount: 0
```

#### 317. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18139-L18159` → after: `L7690-L7737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7690-L7737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7690-L7737) · [Before (L18139-L18159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18139-L18159)

```diff
-           }), [Po, po, Co]);
-         (0, IU.c)("replayUiActionRequested", wo);
-         const Ko = (0, RU.useCallback)((UU => {
-             pU.gameBridge.send("setReplayCameraMode", UU)
-           }), []),
-           Fo = YU ? pq.e : pq.l,
-           eo = uU && !XU ? pq.l : pq.e,
-           so = uU && XU ? pq.l : pq.e;
-         return (0, nU.jsxs)("div", {
-           className: "ReplayViewerOverlay",
-           children: [(0, nU.jsx)(Yk, {
-             enabled: WU
-           }), cU && (0, nU.jsx)(zk, {}), (0, nU.jsx)("input", {
-             ref: wU,
-             type: "file",
-             accept: vV.d,
- ... (5 more removed lines; see GitHub link above)
+           }), [IU, dU, AU]), mU = (0, tU.useMemo)((() => OU ? function(UU, uU) {
+             const FU = {};
+             for (const [gU, pU] of Object.entries(UU.values)) {
+               const UU = Number(gU),
+                 nU = {};
+               for (const [FU, gU] of Object.entries(pU)) {
+                 var tU, aU;
+                 const pU = Number(FU);
+                 nU[pU] = un(gU, null !== (tU = null === (aU = uU.values[UU]) || void 0 === aU ? void 0 : aU[pU]) && void 0 !== tU ? tU : 0)
+               }
+               FU[UU] = nU
+             }
+             return {
+               ...UU,
+               values: FU
+             }
+ ... (32 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18161-L18335` → after: `L7739-L7829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7739-L7829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7739-L7829) · [Before (L18161-L18335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18161-L18335)

```diff
-             children: [(0, nU.jsx)("button", {
-               type: "button",
-               className: "ReplayViewerCollapseTab",
-               onClick: () => {
-                 rU ? aU(!1) : YU ? aU(!0) : (0, fU.c)()
-               },
-               "aria-expanded": !rU,
-               "aria-label": rU ? "Expand replay viewer" : "Collapse replay viewer",
-               children: (0, nU.jsx)(vU.c, {
-                 name: rU ? "angle-up" : "angle-down"
-               })
-             }), !rU && (0, nU.jsxs)("div", {
-               className: "ReplayViewerBarBody",
-               children: [YU && AU > 0 && (0, nU.jsx)(Jk, {
-                 maxTick: HU,
-                 displayTick: tU,
- ... (159 more removed lines; see GitHub link above)
+             children: [(0, zU.jsxs)("div", {
+               className: "StudioHeatmapExpandedHeader",
+               children: [(0, zU.jsx)(CU.bb, {
+                 onClick: EU,
+                 children: cU("Back to all categories")
+               }), (0, zU.jsxs)("span", {
+                 className: "StudioHeatmapExpandedName",
+                 children: [hU, (0, zU.jsx)(XU.b, {
+                   hoverInfo: null === gU ? au : `${cU("Counts only include events recorded with a position.")} ${au}`,
+                   placement: "bottom"
+                 })]
+               }), (0, zU.jsxs)("div", {
+                 className: "StudioHeatmapExpandedViews",
+                 children: [(0, zU.jsx)(CU.bb, {
+                   active: !WU,
+                   onClick: () => {
+ ... (75 more added lines; see GitHub link above)
```

#### 319. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18337-L18403` → after: `L7831-L7840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7831-L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7831-L7840) · [Before (L18337-L18403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18337-L18403)

```diff
-                 }), (0, nU.jsxs)("div", {
-                   className: "ReplayViewerControlsGroup TimeGroup",
-                   children: [(0, nU.jsxs)("div", {
-                     className: "ReplayViewerTimecodeContainer",
-                     children: [(0, nU.jsxs)("span", {
-                       className: "ReplayViewerTimecode",
-                       children: [(0, nU.jsx)("span", {
-                         className: "ReplayViewerTimecodeNow",
-                         children: WV(tU, NU)
-                       }), (0, nU.jsx)("span", {
-                         className: "ReplayViewerTimecodeDivider",
-                         children: "/"
-                       }), (0, nU.jsx)("span", {
-                         className: "ReplayViewerTimecodeTotal",
-                         children: WV(HU, NU)
-                       })]
- ... (51 more removed lines; see GitHub link above)
+                 }), null !== SU && (0, zU.jsxs)("label", {
+                   className: "StudioHeatmapPerPositionToggle",
+                   children: [(0, zU.jsx)("input", {
+                     type: "checkbox",
+                     checked: LU,
+                     onChange: UU => {
+                       eU(UU.target.checked)
+                     }
+                   }), (0, zU.jsx)("span", {
+                     children: cU("Divide by player positions")
```

#### 320. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18405-L18496` → after: `L7842-L7867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7842-L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7842-L7867) · [Before (L18405-L18496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18405-L18496)

```diff
-                 }), (0, nU.jsxs)("div", {
-                   className: "ReplayViewerControlsRightSide",
-                   children: [(0, nU.jsxs)("div", {
-                     className: "ReplayViewerControlsGroup RecordKeyframeGroup",
-                     children: [(0, nU.jsxs)(pq.l, {
-                       className: "ReplayViewerActionButton",
-                       onClick: () => {
-                         mo("replayRecordKeyframe")
-                       },
-                       disabled: !YU,
-                       children: [(0, nU.jsx)(TV.d, {
-                         noaAction: "replayRecordKeyframe",
-                         padHidesKey: !0
-                       }), (0, nU.jsx)("span", {
-                         children: " Record keyframe "
-                       })]
- ... (76 more removed lines; see GitHub link above)
+                 })]
+               })]
+             }), (0, zU.jsxs)("div", {
+               className: "StudioHeatmapExpandedTimeline",
+               children: [(0, zU.jsx)(CU.bb, {
+                 active: null === AU,
+                 onClick: rU,
+                 children: cU("Show all")
+               }), null !== ZU && (0, zU.jsxs)(zU.Fragment, {
+                 children: [(0, zU.jsx)(CU.bb, {
+                   className: "StudioHeatmapExpandedPlay",
+                   pressed: jU,
+                   onClick: QU,
+                   children: (0, zU.jsx)(vU.c, {
+                     name: jU ? "pause" : "play"
+                   })
+ ... (10 more added lines; see GitHub link above)
```

#### 321. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18499-L18501` → after: `L7873-L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7873-L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7873-L7875) · [Before (L18499-L18501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18499-L18501)

```diff
-               }), (0, nU.jsx)("div", {
-                 className: "ReplayViewerEmptyState",
-                 children: !YU && "Load a recording to begin playback"
+               }), null === ZU && (0, zU.jsxs)("span", {
+                 className: "StudioHeatmapExpandedTimelineStatus SmallTextLight",
+                 children: ["loading" === nU.status && cU("Loading times into the game..."), "error" === nU.status && cU("Times into the game are unavailable right now."), "loaded" === nU.status && cU("No times into the game were recorded.")]
```

#### 322. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18503-L18517` → after: `L7877-L7883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7877-L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7877-L7883) · [Before (L18503-L18517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18503-L18517)

```diff
-             })]
-           })]
-         })
-       }));
-     var dk = yU(1667);
- 
-     function uk() {
-       const [, UU] = (0, RU.useState)(0);
-       return (0, MU.i)("replayViewer|uiVisibilityChanged", (() => {
-           UU((UU => UU + 1))
-         })), (0, MU.i)("replayViewer|replayLoaded", (() => {
-           UU((UU => UU + 1))
-         })),
-         function() {
-           if (!(0, dk.f)()) return {};
+             }), yU]
+           });
+           var gu, pu
+         }
+ 
+         function pN(UU, uU, FU) {
+           var tU, aU, gU, pU;
```

#### 323. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18519` → after: `L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7885) · [Before (L18519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18519)

```diff
-               [Qk.b]: "true"
+               ...null === UU || void 0 === UU ? void 0 : UU.heatmapsByInterval
```

#### 324. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18521-L18566` → after: `L7887-L7921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7887-L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7887-L7921) · [Before (L18521-L18566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18521-L18566)

```diff
-             oU = (0, Ak.b)();
-           for (const {
-               group: yU,
-               dataAttr: qU
-             }
-             of Qk.f) qU && !oU[yU] && (UU[qU] = "true");
-           return UU
-         }()
-     }
-     var Xk = yU(36398),
-       Ek = yU(2558),
-       Wk = yU(10498);
-     const ck = new Set(Object.values(zR.s));
-     var ik = yU(10487),
-       fk = yU(2567);
-     const UM = (0, RU.memo)((function() {
- ... (30 more removed lines; see GitHub link above)
+             NU = {
+               ...null === UU || void 0 === UU ? void 0 : UU.allHeightsGrids
+             };
+           let dU = null !== (tU = null === UU || void 0 === UU ? void 0 : UU.lastInterval) && void 0 !== tU ? tU : -1,
+             AU = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.area) && void 0 !== aU ? aU : null,
+             oU = null !== (gU = null === UU || void 0 === UU ? void 0 : UU.gF) && void 0 !== gU ? gU : 1 / 0,
+             WU = null !== (pU = null === UU || void 0 === UU ? void 0 : UU.pF) && void 0 !== pU ? pU : -1 / 0;
+           for (const [KU, xU] of Object.entries(uU)) {
+             if (xU.totalCount <= 0) continue;
+             const UU = Number(KU),
+               uU = (0, Op.N)(xU);
+             nU[UU] = xU, NU[UU] = uU, dU = Math.max(dU, UU);
+             const FU = Yp(xU);
+             AU = null === AU ? FU : Vp(AU, FU), oU = Math.min(oU, xU.min[1]), WU = Math.max(WU, xU.max[1])
+           }
+           return null === AU ? null : {
+ ... (19 more added lines; see GitHub link above)
```

#### 325. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18568-L18577` → after: `L7923-L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7923-L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7923-L7934) · [Before (L18568-L18577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18568-L18577)

```diff
-         yU();
-         const qU = new ResizeObserver(yU);
-         return qU.observe(UU), qU.observe(UU.parentElement), () => {
-           qU.disconnect(), oU.style.removeProperty("--custom-buttons-top")
-         }
-       }), [TU]), (0, nU.jsx)("div", {
-         ref: hU,
-         className: "" + ((0, ly.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
-         children: VU.map((UU => {
-           var oU, yU;
+           const gU = Math.max(aU.lastInterval, FU.lastInterval);
+           return {
+             ...aU,
+             lastInterval: null === tU ? gU : Math.min(gU, tU - 1),
+             area: Vp(aU.area, FU.area),
+             gF: Math.min(aU.gF, FU.gF),
+             pF: Math.max(aU.pF, FU.pF)
+           }
+         }
+         const NN = 2e4;
+ 
+         function dN(UU) {
```

#### 326. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18579-L18655` → after: `L7936-L7947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7936-L7947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7936-L7947) · [Before (L18579-L18655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18579-L18655)

```diff
-             button: UU,
-             padGlyph: UU.id === ZU && null !== (oU = null === (yU = (0, uU.g)()) || void 0 === yU ? void 0 : yU.getBoundButton("actionButton")) && void 0 !== oU ? oU : null
-           }, UU.id)
-         }))
-       })
-     }));
- 
-     function oM(UU) {
-       let {
-         button: oU,
-         padGlyph: yU
-       } = UU;
-       const qU = (0, RU.useRef)(null),
-         DU = () => {
-           null !== qU.current && (qU.current = null, pU.gameBridge.send("pressCustomButton", {
-             id: oU.id,
- ... (61 more removed lines; see GitHub link above)
+             ...UU
+           }, UU.game.gameAnalyticsId)
+         }
+ 
+         function AN(UU) {
+           var uU;
+           let {
+             game: aU,
+             statRequest: gU,
+             onStatRequestApplied: nU
+           } = UU;
+           const {
```

#### 327. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18657-L18667` → after: `L7949-L8126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR7949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L7949-L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L7949-L8126) · [Before (L18657-L18667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18657-L18667)

```diff
-           } = (0, rU.J)();
-         return UU ? (0, nU.jsx)("div", {
-           className: "SpectatorBannerLayer",
-           "data-spectator-view": DM(UU),
-           children: (0, nU.jsx)("div", {
-             className: "SpectatorRibbon",
-             children: (0, nU.jsxs)("div", {
-               className: "SpectatorRibbonTitle FullyFancyText",
-               children: [(0, nU.jsx)(vU.c, {
-                 name: "eye"
-               }), oU("sessionBasedGame:spectatingTitle")]
+           } = (0, xU.C)(), {
+             userContext: dU,
+             isUserContextUpdating: AU
+           } = (0, LU.b)(), [oU, WU] = (0, tU.useState)(null), [KU, eU] = (0, tU.useState)(null), bU = YF((() => MU.c.getGamePlayerHeatmap(dU, aU.gameAnalyticsId).then((UU => UU.heatmapsByCategory))), [dU, aU.gameAnalyticsId], !AU, "Failed to load player heatmaps"), qU = YF((() => … [truncated]
+             gameCategoryId: oU,
+             response: UU
+           })))), [dU, aU.gameAnalyticsId, oU], null !== oU && !AU, "Failed to load event heatmaps"), CU = "loaded" === qU.status && null !== qU.data && qU.data.gameCategoryId === oU ? qU.data.response : null, {
+             timelineState: vU,
+             progress: iU,
+             loadedUntil: sU
+           } = function(UU, uU) {
+             const {
+               userContext: FU,
+               isUserContextUpdating: aU
+             } = (0, LU.b)(), [gU, pU] = (0, tU.useState)({
+               gameCategoryId: null,
+ ... (162 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18669-L18692` → after: `L8128-L8146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8128-L8146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8128-L8146) · [Before (L18669-L18692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18669-L18692)

```diff
-           })
-         }) : null
-       })),
-       kM = (0, RU.memo)((function() {
-         const UU = (0, lU.g)("_spectatorHud");
-         return UU && null !== UU.watching ? (0, nU.jsx)(MM, {}) : null
-       }));
- 
-     function MM() {
-       const UU = (0, RU.useRef)(null);
-       return (0, RU.useEffect)((() => {
-         const oU = UU.current,
-           yU = (0, xo.l)(oU);
-         let qU = null;
-         const RU = UU => {
-             const oU = 0 === UU.button || 2 === UU.button && "mouse" === UU.pointerType;
- ... (8 more removed lines; see GitHub link above)
+           }, OU = "loaded" === XU.status ? XU.schematic : null, TU = "loading" === XU.status ? NU("Reading the schematic...") : "error" === XU.status ? XU.message : null;
+           (0, tU.useEffect)((() => {
+             const UU = fU;
+             return () => {
+               UU.current++
+             }
+           }), []);
+           const HU = UU => {
+               WU(UU), eU(null), ZU(null), lU()
+             },
+             mU = UU => {
+               mp(UU) !== mp(KU) && (eU(UU), ZU(null))
+             },
+             wU = PU.some((UU => UU.gameCategoryId === oU));
+           (0, tU.useEffect)((() => {
+             "ready" !== GU || null === oU || wU || (WU(null), eU(null), ZU(null), lU())
+ ... (3 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18694-L18827` → after: `L8148-L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8148-L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8148-L8235) · [Before (L18694-L18827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18694-L18827)

```diff
-             if ((null === (oU = qU) || void 0 === oU ? void 0 : oU.pointerId) !== UU.pointerId || qU.button !== UU.button) return;
-             const yU = Math.hypot(UU.clientX - qU.x, UU.clientY - qU.y),
-               {
-                 button: RU
-               } = qU;
-             qU = null, yU <= 12 && TM(2 === RU ? zR.s.previous : zR.s.view)
-           },
-           VU = () => {
-             qU = null
-           };
-         return oU.addEventListener("pointerdown", RU), oU.addEventListener("pointerup", DU), oU.addEventListener("pointercancel", VU), () => {
-           yU(), oU.removeEventListener("pointerdown", RU), oU.removeEventListener("pointerup", DU), oU.removeEventListener("pointercancel", VU)
-         }
-       }), []), (0, nU.jsx)("div", {
-         ref: UU,
-         className: "SpectatorViewCatcher"
- ... (118 more removed lines; see GitHub link above)
+             if ("heatmap" !== UU.key || "loading" === GU) return !1;
+             const FU = function(UU, uU) {
+                 const FU = UU.gameCategory;
+                 return null !== FU && uU.includes(FU) ? {
+                   gameCategoryId: FU,
+                   event: null === UU.eventType ? null : {
+                     eventType: UU.eventType,
+                     eventValue: UU.eventValue
+                   }
+                 } : null
+               }(UU.selection, PU.map((UU => UU.gameCategoryId))),
+               tU = null !== (uU = null === FU || void 0 === FU ? void 0 : FU.event) && void 0 !== uU ? uU : null;
+             return null !== FU && FU.gameCategoryId !== oU ? (HU(FU.gameCategoryId), eU(tU)) : null === tU && YU.current !== mp(KU) || mU(tU), YU.current = null === tU ? null : mp(tU), !0
+           }));
+           const VU = UU => "" === UU ? NU("general:default") : UU,
+             DU = null !== (uU = PU.find((UU => UU.gameCategoryId === oU))) && void 0 !== uU ? uU : null,
+ ... (72 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18829-L18833` → after: `L8237-L8240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8237-L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8237-L8240) · [Before (L18829-L18833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18829-L18833)

```diff
-       },
-       afterFrame: UU => {
-         const oU = setTimeout(UU, 0);
-         return () => {
-           clearTimeout(oU)
+         var oN = FU(34);
+ 
+         function WN(UU) {
+           return `studioEventFlow:${UU}`
```

#### 331. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18835-L18872` → after: `L8242-L8247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8242-L8247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8242-L8247) · [Before (L18835-L18872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18835-L18872)

```diff
-       }
-     };
-     class CM {
-       constructor() {
-         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pM.b,
-           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mM,
-           yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
-         this.idle = UU, this.frames = oU, this.onHiddenMount = yU, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.shown = !1
-       }
-       request(UU) {
-         let oU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return this.shown ? (UU(), () => {}) : (oU ? this.waiting.unshift(UU) : this.waiting.push(UU), this.schedule(), () => {
-           const oU = this.waiting.indexOf(UU);
-           oU >= 0 && (this.waiting.splice(oU, 1), this.settle())
-         })
-       }
- ... (22 more removed lines; see GitHub link above)
+ 
+         function KN(UU) {
+           var uU;
+           const FU = oN.g.getItem(WN(UU));
+           if ("object" !== typeof FU || null === FU) return Ka;
+           return null !== (uU = va(JSON.stringify(FU), (UU => UU)).shape) && void 0 !== uU ? uU : Ka
```

#### 332. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18874-L18940` → after: `L8249-L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8249-L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8249-L8269) · [Before (L18874-L18940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18874-L18940)

```diff
-       }
-       settle() {
-         0 === this.waiting.length && this.stop()
-       }
-       stop() {
-         var UU, oU, yU;
-         null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.cancelIdle = null, null === (oU = this.cancelFrame) || void 0 === oU || oU.call(this), this.cancelFrame = null, null === (yU = this.cancelAfterFrame) || void 0 === yU || yU.call(this), this.cancelAfte … [truncated]
-       }
-     }
-     const wM = (0, RU.createContext)(null);
- 
-     function KM(UU) {
-       let {
-         children: oU,
-         first: yU = !1
-       } = UU;
- ... (51 more removed lines; see GitHub link above)
+ 
+         function xN(UU) {
+           const [uU, FU] = (0, tU.useState)((() => ({
+             gameAnalyticsId: UU,
+             shape: KN(UU)
+           })));
+           let aU = uU;
+           uU.gameAnalyticsId !== UU && (aU = {
+             gameAnalyticsId: UU,
+             shape: KN(UU)
+           }, FU(aU)), (0, tU.useEffect)((() => {
+             ! function(UU, uU) {
+               0 !== uU.nodes.length ? oN.g.setItem(WN(UU), uU) : oN.g.removeItem(WN(UU))
+             }(uU.gameAnalyticsId, uU.shape)
+           }), [uU]);
+           const gU = (0, tU.useCallback)((UU => {
+ ... (5 more added lines; see GitHub link above)
```

#### 333. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18942-L18992` → after: `L8271-L8492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8271-L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8271-L8492) · [Before (L18942-L18992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18942-L18992)

```diff
-             }), [UU])
-           }(), (0, RU.useLayoutEffect)((() => TU.whenShown((() => {
-             var UU;
-             null === (UU = hU.current) || void 0 === UU || UU.classList.remove("PreMounted")
-           }))), [TU]), (0, nU.jsxs)(nU.Fragment, {
-             children: [(0, nU.jsxs)("div", {
-               ref: hU,
-               className: VU()("InGameUi", {
-                 PreMounted: !TU.shown,
-                 Hidden: UU,
-                 HiddenByCamera: oU,
-                 HiddenByPostMatch: yU,
-                 ChatFoldedByPostMatch: qU,
-                 HiddenByWorldPanel: null !== DU,
-                 WorldPanelTouchControl: "touchControls" === DU
-               }),
- ... (35 more removed lines; see GitHub link above)
+             }))
+           }), []);
+           return [aU.shape, gU]
+         }
+         const LN = "24h",
+           eN = {
+             "1h": "studio:ccuPeriod1h",
+             "24h": "studio:ccuPeriod24h",
+             "7d": "studio:ccuPeriod7d",
+             "30d": "studio:ccuPeriod30d"
+           };
+ 
+         function bN(UU) {
+           var uU, FU, aU, gU;
+           let {
+             game: pU,
+ ... (206 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18994-L18995` → after: `L8494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8494) · [Before (L18994-L18995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18994-L18995)

```diff
-                     className: "TopRightElementsLeft",
-                     "data-holds-camera-keeper": "",
+                     className: "StudioMetricsCharts",
```

#### 335. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L18997-L19009` → after: `L8496-L8511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8496-L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8496-L8511) · [Before (L18997-L19009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L18997-L19009)

```diff
-                       children: (0, nU.jsx)(uD.c, {})
-                     }), (0, nU.jsxs)(KM, {
-                       children: [(0, nU.jsx)(tU, {}), (0, nU.jsx)(yD.b, {})]
-                     }), ly.featureFlags.useSocialFeatures && (0, nU.jsx)(CU.k, {
-                       children: (0, nU.jsx)(qD.b, {
-                         placement: "inGame"
-                       })
-                     }), ly.featureFlags.useSocialFeatures && (0, nU.jsx)(CU.k, {
-                       children: (0, nU.jsx)(pD, {})
-                     }), ly.featureFlags.useSocialFeatures && (0, nU.jsx)(CU.k, {
-                       children: (0, nU.jsx)(aD, {})
-                     }), PU && (0, nU.jsx)(CU.k, {
-                       children: (0, nU.jsx)(AR, {})
+                       title: oU("Events over Time"),
+                       hoverInfo: oU("How many custom events happened over time."),
+                       status: VF(Uu),
+                       points: ou,
+                       interval: "1m",
+                       colour: Fu.ccu,
+                       formatValue: NU.P,
+                       lines: Wu,
+                       headerActions: QU.map((UU => (0, zU.jsx)(CU.bb, {
+                         active: qU === UU,
+                         onClick: () => {
+                           vU(UU)
+                         },
+                         children: oU(eN[UU])
+                       }, UU))),
+                       filters: Au
```

#### 336. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19011` → after: `L8513-L8518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8513-L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8513-L8518) · [Before (L19011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19011)

```diff
-                       children: (0, nU.jsx)(Xk.c, {})
+                       title: oU("Event Dropoff"),
+                       hoverInfo: oU("The dropoff of custom events that happened at least X minutes into a game. For example, a bed destroyed event would produce a graph showing the % of beds remaining."),
+                       status: VF(uu),
+                       curve: null,
+                       lines: eu,
+                       filters: Lu
```

#### 337. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19013-L19014` → after: `L8520-L8522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8520-L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8520-L8522) · [Before (L19013-L19014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19013-L19014)

```diff
-                   }), ly.featureFlags.useSocialFeatures && (0, nU.jsx)("div", {
-                     className: "TopRightElementsRight",
+                   }), (0, zU.jsx)("div", {
+                     className: "StudioMetricsCharts",
+                     id: vF.eventFlow,
```

#### 338. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19016` → after: `L8524-L8534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8524-L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8524-L8534) · [Before (L19016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19016)

```diff
-                       children: (0, nU.jsx)(yV.d, {})
+                       gameName: pU.name,
+                       gameAnalyticsId: pU.gameAnalyticsId,
+                       enabled: bU,
+                       playerTotalsState: DU,
+                       includesPlayersFromBeforeTracking: HU,
+                       setIncludesPlayersFromBeforeTracking: mU,
+                       shape: JU,
+                       setShape: SU,
+                       picks: ZU,
+                       onPicksChange: jU,
+                       openedEvent: nu
```

#### 339. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19038-L19051` → after: `L8538-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8538-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8538-L8553) · [Before (L19038-L19051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19038-L19051)

```diff
-                   children: (0, nU.jsx)(rM, {})
-                 }), (0, nU.jsxs)("div", {
-                   className: "BottomElements",
-                   "data-holds-camera-keeper": kU ? "" : void 0,
-                   children: [(0, nU.jsx)("div", {
-                     className: VU()("BottomLeftElements", {
-                       Touch: kU
-                     }),
-                     children: (0, nU.jsxs)(KM, {
-                       children: [(0, nU.jsx)(QD, {}), !kU && (0, nU.jsx)(PM.e, {})]
-                     })
-                   }), (0, nU.jsx)(KM, {
-                     children: (0, nU.jsx)(GM, {})
-                   }), (0, nU.jsx)(KM, {
+                   title: oU("Event Values"),
+                   id: vF.eventValues,
+                   children: (0, zU.jsx)(Ip, {
+                     gameAnalyticsId: pU.gameAnalyticsId,
+                     picks: rU,
+                     onPicksChange: IU,
+                     includesPlayersFromBeforeTracking: wU,
+                     setIncludesPlayersFromBeforeTracking: YU,
+                     statRequest: nU,
+                     onStatRequestApplied: dU
+                   })
+                 }), (0, zU.jsx)(BF, {
+                   title: oU("Heatmaps"),
+                   id: vF.heatmaps,
+                   children: (0, zU.jsx)("div", {
+                     className: "StudioMetricsCharts",
```

#### 340. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19053` → after: `L8555-L8557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8555-L8557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8555-L8557) · [Before (L19053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19053)

```diff
-                       isTouchScreen: kU
+                       game: pU,
+                       statRequest: nU,
+                       onStatRequestApplied: dU
```

#### 341. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19055` → after: `L8559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8559) · [Before (L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19055)

```diff
-                   })]
+                   })
```

#### 342. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19065-L19074` → after: `L8562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8562) · [Before (L19065-L19074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19065-L19074)

```diff
-             }), (0, nU.jsx)(CU.k, {
-               children: (0, nU.jsx)(xV.b, {})
-             }), (0, nU.jsx)(CU.k, {
-               children: (0, nU.jsx)(aV, {})
-             }), (0, nU.jsx)(KM, {
-               first: !0,
-               children: (0, nU.jsx)(AD.d, {})
-             }), (0, nU.jsx)(CU.k, {
-               children: (0, nU.jsx)(sM, {})
-             })]
+             })
```

#### 343. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19076-L19142` → after: `L8564-L8617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8564-L8617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8564-L8617) · [Before (L19076-L19142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19076-L19142)

```diff
-       }));
- 
-     function sM() {
-       return (0, RU.useEffect)((() => {
-         const UU = setTimeout((() => {
-           (0, PU.k)()
-         }), 0);
-         return () => {
-           clearTimeout(UU), PU.m.rK(!1)
-         }
-       }), []), null
-     }
-     const rM = (0, RU.memo)((function() {
-         const UU = (0, MU.l)("aimingOverlay", "none");
-         (0, GU.c)();
-         const oU = (0, lU.h)("middleTextUpper"),
- ... (51 more removed lines; see GitHub link above)
+         }
+         var qN = FU(1448);
+         const CN = [{
+             key: "goingWell",
+             heading: "Going well",
+             gentleHeading: "Going well",
+             icon: "star",
+             matches: /(?:^[\s\S]{0,3}|(?!\bnot |n't )[\s\S]{4})\b(going|doing|went|working) ?well\b|\bgood news\b|\bstrengths?\b|\bwhat.?s working\b|^wins?$/
+           }, {
+             key: "fixFirst",
+             heading: "Fix first",
+             gentleHeading: "Make it even better",
+             icon: "wrench",
+             matches: /\bfix|problem|issue|blocker|needs? work|uh.?oh|improve first|even better/
+           }, {
+             key: "tryNext",
+ ... (38 more added lines; see GitHub link above)
```

#### 344. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19144-L19159` → after: `L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8619) · [Before (L19144-L19159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19144-L19159)

```diff
-               VU = kU(oU), DU = qU.getBoundingClientRect().width
-             };
-           MU();
-           let ZU = 0;
-           const nU = () => {
-               cancelAnimationFrame(ZU), ZU = requestAnimationFrame(MU)
-             },
-             TU = new ResizeObserver((() => {
-               const {
-                 width: UU,
-                 height: oU
-               } = qU.getBoundingClientRect();
-               UU === DU && oU === VU || nU()
-             }));
-           return TU.observe(qU), window.addEventListener("resize", nU), () => {
-             TU.disconnect(), window.removeEventListener("resize", nU), cancelAnimationFrame(ZU), RU.style.removeProperty("zoom")
+             }))
```

#### 345. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19161-L19225` → after: `L8621-L8703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8621-L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8621-L8703) · [Before (L19161-L19225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19161-L19225)

```diff
-         }), [UU, oU, yU, qU])
-       }(VU, kU, qU, oU.content), (0, cy.e)(DU && oU.hasText, kU, oU.content), (0, nU.jsx)("div", {
-         ref: VU,
-         className: "MiddleTextFit",
-         children: (0, nU.jsx)(YV, {
-           ref: kU,
-           text: oU,
-           className: yU
-         })
-       })
-     }
-     const GM = (0, RU.memo)((function() {
-         const UU = (0, MU.l)("aimingOverlay", "none");
-         (0, GU.c)();
-         const oU = (0, lU.g)("useInventory"),
-           yU = (0, RU.useRef)(null);
- ... (49 more removed lines; see GitHub link above)
+         }
+         const PN = 3;
+ 
+         function hN(UU) {
+           const uU = UU.trimEnd(),
+             FU = /^ {0,3}(#{1,6})(?:\s+(.*))?$/.exec(uU);
+           var tU;
+           if (null !== FU) return {
+             text: EN(null !== (tU = FU[2]) && void 0 !== tU ? tU : ""),
+             isBold: !1,
+             style: FU[1]
+           };
+           const aU = /^\s*(\*\*|__)(.+?)\1(?:\s*:)?$/.exec(uU);
+           return null !== aU && (aU[2].trim().split(/\s+/).length <= PN || JN.has(zN(aU[2]))) ? {
+             text: aU[2],
+             isBold: !0,
+ ... (67 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19227-L19412` → after: `L8705-L8710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8705-L8710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8705-L8710) · [Before (L19227-L19412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19227-L19412)

```diff
-         }), []), oD(YU), (0, nU.jsxs)(nU.Fragment, {
-           children: [(0, nU.jsxs)("div", {
-             className: VU()(ER.e, {
-               Touchscreen: kU
-             }),
-             ref: YU,
-             children: [(0, nU.jsxs)("div", {
-               className: "InGameHeader",
-               children: [(0, nU.jsxs)("div", {
-                 className: "InGameHeaderLogo",
-                 onMouseDown: UU => {
-                   UU.stopPropagation(), UU.preventDefault()
-                 },
-                 onClick: () => {
-                   eU.e.set({
-                     openEverythingMenuName: zR.p.SETTINGS
- ... (170 more removed lines; see GitHub link above)
+           const gU = (1 === FU ? UU.slice(uU, aU) : UU.slice(aU + 1, uU + 1)).trim();
+           return "" === gU || gU.includes("\u2026") || 0 !== tU ? null : gU
+         }
+         const ON = {
+             bigger: "bigger = lasts longer",
+             smaller: "smaller = ends sooner"
```

#### 347. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19414-L19517` → after: `L8712-L8761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8712-L8761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8712-L8761) · [Before (L19414-L19517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19414-L19517)

```diff
-           qU = KU.current ? 0 : nU;
-         let DU;
-         qU > 0 ? DU = setTimeout(yU, qU) : yU();
-         const VU = setTimeout((() => {
-           ZU(RU.id)
-         }), qU + TU + 50);
-         return () => {
-           clearTimeout(DU), cancelAnimationFrame(UU), cancelAnimationFrame(oU), clearTimeout(VU)
-         }
-       }), [RU.id, RU.to.x, RU.to.y, ZU, nU, TU]), (0, kU.jsx)("div", {
-         className: DU()("CraftItemFlyAnimation", {
-           Ingredient: "ingredient" === RU.kind,
-           Waiting: !pU,
-           Arrived: CU
-         }),
-         style: {
- ... (88 more removed lines; see GitHub link above)
+           TN = {
+             bigger: "bigger = waits longer",
+             smaller: "smaller = waits less"
+           },
+           HN = {
+             bigger: "bigger = happens more often",
+             smaller: "smaller = happens less often"
+           },
+           mN = /^Math\.random\(\)(?:\s*\*\s*[\w$.]+)?$/;
+ 
+         function wN(UU) {
+           return UU.split(".").pop().replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/)
+         }
+ 
+         function YN(UU) {
+           const uU = wN(UU);
+ ... (34 more added lines; see GitHub link above)
```

#### 348. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19520-L19598` → after: `L8774-L8777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8774-L8777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8774-L8777) · [Before (L19520-L19598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19520-L19598)

```diff
-             aU(MU), JU(null !== (yU = null === (qU = TU.attributes.customAttributes) || void 0 === qU ? void 0 : qU.enchantmentTier) && void 0 !== yU ? yU : null)
-           } else aU(null), JU(null);
-           CU(!0), QU();
-           const kU = null === TU || void 0 === TU ? void 0 : TU.attributes.customAttributes;
-           void 0 === (null === kU || void 0 === kU ? void 0 : kU.shotsLeft) && (wU.current = setTimeout((() => {
-             CU(!1)
-           }), 2e3))
-         }), [null === TU || void 0 === TU ? void 0 : TU.name, MU, null === TU || void 0 === TU ? void 0 : TU.instance, null === TU || void 0 === TU ? void 0 : TU.displayName]);
-       (0, qU.useEffect)((() => (AU(), () => {
-         clearTimeout(wU.current), CU(!1)
-       })), [null === TU || void 0 === TU ? void 0 : TU.name, MU, null === TU || void 0 === TU ? void 0 : TU.instance, AU]);
-       const HU = null === TU || void 0 === TU || null === (oU = TU.attributes.customAttributes) || void 0 === oU ? void 0 : oU.shotsLeft,
-         bU = void 0 === HU ? null : (0, sU.jsx)("div", {
-           className: "SelectedItemShotsLeft",
-           children: `${HU}|${TU.requiresAmmo?`${PU}x${TU.clipSize}`:TU.clipSize}`
-         }),
- ... (63 more removed lines; see GitHub link above)
+           } : {
+             hint: `${nU}: ${NU.bigger}${NU.example}`,
+             bigger: NU.bigger,
+             smaller: NU.smaller
```

#### 349. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19622-L19668` → after: `L8780-L8836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8780-L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8780-L8836) · [Before (L19622-L19668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19622-L19668)

```diff
-       }));
-       const gU = UU => {
-           JU.gameBridge.send("selectHotbarSlot", UU), oU(UU)
-         },
-         LU = UU => {
-           gU((YU + UU + GU.p) % GU.p)
-         };
-       let SU, dU = null,
-         XU = null,
-         EU = UU => UU => {},
-         WU = UU => oU => {
-           gU(UU)
-         },
-         cU = UU => UU => {},
-         iU = [];
-       if (PU) {
- ... (31 more removed lines; see GitHub link above)
+ 
+         function Fd(UU, uU) {
+           const FU = fg(UU);
+           if (function(UU, uU) {
+               const FU = new RegExp(`^\\s*${fg(UU)}\\s*(?:\\*\\s*\\d+\\s*)?$`);
+               return [...uU.matchAll(/\bsetTimeout\s*\(/g)].some((UU => {
+                 const tU = function(UU, uU) {
+                   let FU = 0,
+                     tU = null,
+                     aU = -1;
+                   for (let gU = uU; gU < UU.length; gU++) {
+                     const uU = UU[gU];
+                     if (null !== tU) "\\" === uU ? gU++ : uU === tU && (tU = null);
+                     else if ('"' === uU || "'" === uU || "`" === uU) tU = uU;
+                     else if ("([{".includes(uU)) FU++;
+                     else if (")]}".includes(uU)) {
+ ... (41 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19747-L19904` → after: `L8839-L8858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8839-L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8839-L8858) · [Before (L19747-L19904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19747-L19904)

```diff
-           }), [UU, yU])
-         }(DU, nU, yU), (0, zU.d)(DU, nU, yU), (0, sU.jsxs)("div", {
-           ref: DU,
-           className: mU()("TouchInventoryKeys", {
-             NoAuraBar: 0 === RU,
-             InventoryOpen: yU
-           }),
-           children: [(0, sU.jsx)(jU, {
-             touchKey: !0
-           }), (0, sU.jsx)("div", {
-             className: mU()("TouchInventoryKey BagKey", {
-               Hidden: !oU
-             }),
-             ...vU.g,
-             children: (0, sU.jsx)(uU, {
-               touchKey: !0
- ... (142 more removed lines; see GitHub link above)
+             return null
+           }(UU, uU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) && void 0 !== FU ? FU : Fd(UU, uU)
+         }
+ 
+         function gd(UU, uU) {
+           var FU, tU;
+           return null !== (FU = null === (tU = td(UU, uU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)) || void 0 === tU ? void 0 : tU.hint) && void 0 !== FU ? FU : null
+         }
+         const pd = /\b(?:on[A-Z]\w*|tick)\b/g,
+           nd = /tick|loop|update/i;
+ 
+         function Nd(UU) {
+           return UU.split(" > ")[0].trim()
+         }
+ 
+         function dd(UU) {
+ ... (4 more added lines; see GitHub link above)
```

#### 351. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19906-L19933` → after: `L8860-L8872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8860-L8872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8860-L8872) · [Before (L19906-L19933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19906-L19933)

```diff
-           QU = YU.name, AU = YU.icon, HU = null !== (xU = YU.amount) && void 0 !== xU ? xU : 0, bU = YU.attributes
-         }
-         const NU = null === (oU = bU) || void 0 === oU || null === (yU = oU.customAttributes) || void 0 === yU ? void 0 : yU.enchantmentTier,
-           zU = (0, VU.f)(bU),
-           {
-             displayedAmt: vU,
-             shown: tU
-           } = pU(RU, HU, [KU, FU, eU]),
-           gU = QU && tU,
-           LU = void 0 !== sU && function(UU, oU) {
-             const {
-               enchantable: yU,
-               salvageable: qU
-             } = MU.gameBridge.latest("stationItems");
-             return "Enchanting Table" === UU ? !0 === yU[oU] : "Salvaging Table" === UU && !0 === qU[oU]
-           }(sU, QU);
- ... (12 more removed lines; see GitHub link above)
+           const FU = UU.trim(),
+             tU = null === (uU = /^\((.*)\)$/.exec(FU)) || void 0 === uU ? void 0 : uU[1];
+           if (void 0 === tU) return FU;
+           let aU = 0;
+           for (const gU of tU)
+             if (aU += "(" === gU ? 1 : ")" === gU ? -1 : 0, aU < 0) return FU;
+           return tU.trim()
+         }
+         const od = {
+             sendMessage: 1,
+             broadcastMessage: 0,
+             sendFlyingMiddleMessage: 1,
+             sendTopRightHelper: 2
```

#### 352. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L19935-L20014` → after: `L8874-L8961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8874-L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8874-L8961) · [Before (L19935-L20014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L19935-L20014)

```diff
-           onPointerDown: CU,
-           onPointerUp: wU,
-           "data-inven-idx": RU,
-           children: [gU && (0, PU.jsx)(kU.d, {
-             itemName: null !== (qU = AU) && void 0 !== qU ? qU : QU,
-             amount: vU,
-             enchantmentTier: NU,
-             bar: zU
-           }), gU && GU && (0, PU.jsx)("div", {
-             className: "InvenItemNewDot"
-           }), JU && (0, PU.jsx)(mU, {
-             idx: RU
-           }), lU && !gU && (0, PU.jsx)("div", {
-             className: "InvenItemUnfilled",
-             style: {
-               backgroundImage: `url(${lU})`
- ... (64 more removed lines; see GitHub link above)
+           Wd = new Set(["giveItem", "applyEffect"]);
+ 
+         function Kd(UU) {
+           return UU.toLowerCase().replace(/\s+/g, " ").replace(/[\s.!]+$/, "").trim()
+         }
+ 
+         function xd(UU, uU) {
+           const FU = [];
+           let tU = 0,
+             aU = null,
+             gU = uU;
+           for (let pU = uU; pU < UU.length; pU++) {
+             const uU = UU[pU];
+             if (null !== aU) "\\" === uU ? pU++ : uU === aU && (aU = null);
+             else if ('"' === uU || "'" === uU || "`" === uU) aU = uU;
+             else if ("([{".includes(uU)) tU++;
+ ... (72 more added lines; see GitHub link above)
```

#### 353. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20016-L20034` → after: `L8963-L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8963-L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8963-L8973) · [Before (L20016-L20034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20016-L20034)

```diff
-             const PU = Object.keys(UU);
-             PU.sort(((oU, yU) => UU[oU].sortPriority - UU[yU].sortPriority)), qU.sort(((oU, yU) => {
-               if (!ZU[oU] || !ZU[yU]) return 0;
-               for (const qU of PU) {
-                 const RU = ZU[oU][qU],
-                   DU = ZU[yU][qU];
-                 let VU = 0;
-                 if ("string" == typeof RU && "string" == typeof DU ? VU = RU.localeCompare(DU) : "number" == typeof RU && "number" == typeof DU ? VU = RU - DU : "number" == typeof RU && "string" == typeof DU ? VU = 1 : "string" == typeof RU && "number" == typeof DU && (VU = -1),  … [truncated]
-               }
-               return 0
-             }));
-             for (const UU of qU) {
-               var pU, mU, CU;
-               const {
-                 name: qU,
-                 ranks: RU,
- ... (3 more removed lines; see GitHub link above)
+             if (!Wd.has(uU)) continue;
+             const KU = aU.flatMap((UU => {
+                 const uU = Ld(UU, nU);
+                 return null === uU ? [] : [uU]
+               })),
+               xU = 0 === KU.length ? void 0 : (null !== (NU = FU.calls) && void 0 !== NU ? NU : []).find((UU => UU.name === uU && Nd(UU.where) === pU && UU.strings.join("\n") === KU.join("\n") && (void 0 === UU.line || bd(aU[0], UU.line, pU, FU)) && (tU || void 0 === UU.line || E … [truncated]
+             var oU;
+             if (void 0 !== xU) return {
+               where: xU.where,
+               line: null !== (oU = xU.line) && void 0 !== oU ? oU : null,
+               text: xU.strings.join(", ")
```

#### 354. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20037-L20058` → after: `L8981-L8998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR8981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L8981-L8998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L8981-L8998) · [Before (L20037-L20058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20037-L20058)

```diff
-             function wU(UU, yU) {
-               if (ZU[UU] && void 0 !== ZU[UU][yU]) {
-                 if ("name" === yU) {
-                   const {
-                     name: qU,
-                     cosmetics: RU
-                   } = oU.byId[UU];
-                   return (0, aU.jsxs)("div", {
-                     className: "PlayerPfpAndName",
-                     children: [RU && (0, aU.jsx)(FU.b, {
-                       cosmetics: RU
-                     }), " ", (0, aU.jsx)(DU.c, {
-                       text: ZU[UU][yU],
-                       friendBadgeFor: (0, KU.e)(qU, kU) ? qU : void 0
-                     })]
-                   })
- ... (6 more removed lines; see GitHub link above)
+         function sd(UU) {
+           const uU = Cd.exec(UU);
+           if (null === uU) return !1;
+           const FU = Gd(UU, uU[0].length);
+           return null !== FU && /^\s*;?\s*(?:\/\/.*)?$/.test(UU.slice(FU + 1))
+         }
+ 
+         function Gd(UU, uU) {
+           let FU = 0,
+             tU = null;
+           for (let aU = uU; aU < UU.length; aU++) {
+             const uU = UU[aU];
+             if (null !== tU) "\\" === uU ? aU++ : uU === tU && (tU = null);
+             else if ('"' === uU || "'" === uU || "`" === uU) tU = uU;
+             else if ("([{".includes(uU)) FU++;
+             else if (")]}".includes(uU)) {
+ ... (2 more added lines; see GitHub link above)
```

#### 355. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20060` → after: `L9000-L9023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9000-L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9000-L9023) · [Before (L20060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20060)

```diff
-             const sU = Object.keys(UU).filter((oU => !0 !== UU[oU].hidden)).map((oU => {
+           }
+           return null
+         }
+ 
+         function Pd(UU) {
+           const uU = UU.replace(/\/\/.*$/, "").trim();
+           return vd.test(uU) && !/[{;]$/.test(uU)
+         }
+ 
+         function hd(UU, uU, FU) {
+           var tU, aU;
+           if (!Wd.has(null !== (tU = Md(UU)) && void 0 !== tU ? tU : "") || null === uU.line) return !0;
+           const gU = ed(UU),
+             pU = ld(null !== (aU = null === FU || void 0 === FU ? void 0 : FU.constants) && void 0 !== aU ? aU : []);
+           return null !== gU && Ed(gU, uU.line, pU)
+         }
+ ... (8 more added lines; see GitHub link above)
```

#### 356. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20062-L20121` → after: `L9025-L9032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9025-L9032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9025-L9032) · [Before (L20062-L20121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20062-L20121)

```diff
-               return {
-                 key: oU,
-                 header: (0, aU.jsx)("div", {
-                   className: "LobbyLeaderboardHeaderText",
-                   children: (0, aU.jsx)(DU.c, {
-                     text: null !== (yU = UU[oU].displayName) && void 0 !== yU ? yU : ""
-                   })
-                 })
-               }
-             }));
-             return (0, aU.jsx)("div", {
-               ref: MU,
-               className: "LobbyLeaderboard",
-               children: (0, aU.jsx)(lU.e, {
-                 columns: sU,
-                 rows: qU,
- ... (44 more removed lines; see GitHub link above)
+               return null !== (uU = Ld(UU, FU)) && void 0 !== uU ? uU : UU.replace(/\s+/g, "").replace(/'/g, '"')
+             };
+           for (let oU = 1; oU < Math.max(UU.length, pU.length); oU++) {
+             var dU, AU;
+             const uU = null !== (dU = UU[oU]) && void 0 !== dU ? dU : nU[oU],
+               tU = null !== (AU = pU[oU]) && void 0 !== AU ? AU : nU[oU];
+             if (void 0 === uU || void 0 === tU) return !1;
+             if ((!gU || null === Ld(uU, FU)) && NU(uU) !== NU(tU)) return !1
```

#### 357. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20123-L20197` → after: `L9034-L9037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9034-L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9034-L9037) · [Before (L20123-L20197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20123-L20197)

```diff
-         },
-         lU = () => ({
-           ...(0, hU.e)(oU, yU),
-           showLocation: !1,
-           status: null,
-           extraActions: [eU],
-           moderationActions: null === yU ? [] : (0, CU.c)(yU),
-           friendRequestSource: "leaderboard"
-         });
-       return (0, aU.jsxs)("tr", {
-         ref: FU,
-         "data-pad-focusable": DU || void 0,
-         [TU.e]: DU || void 0,
-         onClick: DU ? () => {
-           var UU;
-           TU.d.toggle(FU, {
- ... (59 more removed lines; see GitHub link above)
+           return !0
+         }
+         const yd = {
+             giveItem: [void 0, void 0, "1"]
```

#### 358. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20199-L20202` → after: `L9039-L9041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9039-L9041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9039-L9041) · [Before (L20199-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20199-L20202)

```diff
-           next: yU
-         } : {
-           message: {
-             fromServer: oU.message
+           cd = {
+             giveItem: 1,
+             applyEffect: 1
```

#### 359. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20204-L20241` → after: `L9043-L9065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9043-L9065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9043-L9065) · [Before (L20204-L20241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20204-L20241)

```diff
-           next: null
-         }
-       }(UU, await (0, DU.f)(UU), oU())
-     }
- 
-     function ZU(UU) {
-       return {
-         kind: "act",
-         icon: "gavel",
-         text: "lobbyManageEntry:ban",
-         destructive: !0,
-         confirm: "lobbyManageEntry:banConfirm",
-         analyticsClick: {
-           id: "lobby_manage.ban",
-           value: "profile_card"
-         },
- ... (22 more removed lines; see GitHub link above)
+           zd = /\bjoin|\bnew players?\b|\bstarter\b|\bspawn|\bstart with\b|\bat the start\b(?!\s+of\b)/i,
+           Jd = /`([^`\n]+)`/g,
+           Sd = 1e3;
+         const Zd = 4,
+           jd = 2,
+           Qd = 50;
+ 
+         function rd(UU) {
+           var uU;
+           return UU.length <= 1 ? null !== (uU = UU[0]) && void 0 !== uU ? uU : "" : `${UU.slice(0,-1).join(", ")} and ${UU[UU.length-1]}`
+         }
+         const Id = new Set("a an the to and or of in on at for is are be been you your youre u ur it its this that these with now just get gets got all so do does if then here there will can from by as i we our my me lol now let lets go up out into more very really".split(" "));
+ 
+         function kd(UU) {
+           return new Set(UU.toLowerCase().replace(/'/g, "").replace(/([+-])(\d)/g, " $1$2").split(/(?:[^a-z\d+-]|[+-](?!\d))+/).flatMap((UU => "" === UU || Id.has(UU) ? [] : /^(?:minutes?|mins?)$/.test(UU) ? ["min"] : /^(?:seconds?|secs?)$/.test(UU) ? ["sec"] : [UU.length > 3 &&  … [truncated]
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20243-L20246` → after: `L9067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9067) · [Before (L20243-L20246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20243-L20246)

```diff
-     function nU(UU, oU) {
-       if (null === UU) return [];
-       const yU = [],
-         qU = function(UU, oU) {
+         function Md(UU) {
```

#### 361. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20248-L20278` → after: `L9069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9069) · [Before (L20248-L20278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20248-L20278)

```diff
-           return null !== (yU = null !== (qU = UU.here.find((UU => UU.name === oU))) && void 0 !== qU ? qU : UU.away.find((UU => UU.name === oU))) && void 0 !== yU ? yU : null
-         }(UU, oU);
-       var DU, kU;
-       null !== qU && void 0 !== qU && qU.can.kick && yU.push((DU = oU, kU = qU.can.ban, {
-         kind: "act",
-         icon: "person-falling-burst",
-         text: "lobbyManageEntry:kick",
-         destructive: !1,
-         confirm: null,
-         analyticsClick: {
-           id: "lobby_manage.kick",
-           value: "profile_card"
-         },
-         run: MU({
-           type: "kick",
-           name: DU
- ... (15 more removed lines; see GitHub link above)
+           return void 0 === UU ? null : null !== (uU = null === (FU = /\bapi\.(\w+)/.exec(UU)) || void 0 === FU ? void 0 : FU[1]) && void 0 !== uU ? uU : null
```

#### 362. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20280-L20364` → after: `L9071-L9086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9071-L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9071-L9086) · [Before (L20280-L20364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20280-L20364)

```diff
-       }), yU
-     }
- 
-     function TU(UU) {
-       var oU;
-       return nU(null !== (oU = qU.d.get("lobbyManage")) && void 0 !== oU ? oU : null, UU)
-     }
-   },
-   39500: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => nU,
-       f: () => MU
-     });
-     var qU = yU(1833),
-       RU = yU(2367),
-       DU = yU(2335);
- ... (69 more removed lines; see GitHub link above)
+         const Xd = .7,
+           Rd = /\b(?:change|changes|changing|replace|update|rewrite|edit|reword)\b[^.\n]{0,40}\b(?:message|text|welcome)\b/i,
+           fd = /\b(?:starter|starting|items?|kits?|loot|gear)\b/i;
+ 
+         function ld(UU) {
+           return new Map(UU.flatMap((UU => {
+             var uU;
+             let {
+               name: FU,
+               value: tU
+             } = UU;
+             const aU = null === (uU = /^(["'`])(.*)\1$/.exec(tU)) || void 0 === uU ? void 0 : uU[2];
+             return void 0 === aU ? [] : [
+               [FU, aU]
+             ]
+           })))
```

#### 363. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20366-L20372` → after: `L9088-L9129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9088-L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9088-L9129) · [Before (L20366-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20366-L20372)

```diff
-         return UU
-       }
-       statusOf(UU, oU) {
-         const yU = this.statuses.get(UU);
-         return !yU || yU.until <= oU ? null : {
-           ok: yU.ok,
-           text: yU.text
+         const Od = [{
+             call: 'api.sendMessage(playerId, "Text", { color: "gold" })',
+             does: "chat to one player"
+           }, {
+             call: 'api.broadcastMessage("Text", { color: "gold" })',
+             does: "chat to all"
+           }, {
+             call: 'api.sendFlyingMiddleMessage(playerId, ["Text"], 100)',
+             does: "big text on screen"
+           }, {
+             call: 'api.giveItem(playerId, "Item Name", 1)',
+             does: "an item my code or data names, by its Bloxd name"
+           }, {
+             call: "api.setPosition(playerId, x, y, z)",
+             does: "teleport"
+           }, {
+ ... (26 more added lines; see GitHub link above)
```

#### 364. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20424-L20792` → after: `L9132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9132) · [Before (L20424-L20792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20424-L20792)

```diff
-     function kU(UU, oU) {
-       const yU = UU.here.find((UU => UU.name === oU));
-       if (yU) return {
-         section: "here",
-         player: yU
-       };
-       const qU = UU.banned.find((UU => UU.name === oU));
-       if (qU) return {
-         section: "banned",
-         bannedAt: qU.at
-       };
-       const RU = UU.away.find((UU => UU.name === oU));
-       return RU ? {
-         section: "away",
-         player: RU
-       } : {
- ... (353 more removed lines; see GitHub link above)
+         function wd(UU) {
```

#### 365. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20794-L20803` → after: `L9134-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9134-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9134-L9140) · [Before (L20794-L20803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20794-L20803)

```diff
-           for (const qU of UU) {
-             var yU;
-             const UU = null !== (yU = qU.team) && void 0 !== yU ? yU : "";
-             let RU = oU.get(UU);
-             void 0 === RU && (RU = {
-               team: UU,
-               colour: qU.colour,
-               won: !1,
-               rows: []
-             }, oU.set(UU, RU)), RU.won ||= qU.won, RU.rows.push(qU)
+           for (const {
+               name: gU
+             }
+             of UU) {
+             var FU, tU, aU;
+             const UU = null !== (FU = null === (tU = md(gU)) || void 0 === tU ? void 0 : tU.key) && void 0 !== FU ? FU : gU;
+             uU.set(UU, (null !== (aU = uU.get(UU)) && void 0 !== aU ? aU : 0) + 1)
```

#### 366. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20805-L20861` → after: `L9142-L9145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9142-L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9142-L9145) · [Before (L20805-L20861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20805-L20861)

```diff
-           return [...oU.values()]
-         }(VU) : [{
-           team: "",
-           colour: null,
-           won: !1,
-           rows: VU
-         }];
-       return {
-         CT: UU,
-         result: MU(UU, kU),
-         rows: VU,
-         local: kU,
-         groups: ZU,
-         winners: VU.filter((UU => UU.won)),
-         winningGroup: UU.teams ? ZU.find((UU => UU.won)) : void 0,
-         advanced: PU(UU, VU)
- ... (41 more removed lines; see GitHub link above)
+           return uU
+         }
+ 
+         function Yd(UU, uU) {
```

#### 367. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20863-L20973` → after: `L9147-L9181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9147-L9181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9147-L9181) · [Before (L20863-L20973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20863-L20973)

```diff
-           return 0 !== (null !== (yU = oU.stats[UU.key]) && void 0 !== yU ? yU : 0)
-         }))))
-       }))).filter((UU => UU.columns.length > 0))
-     }
-   },
-   6265: (UU, oU, yU) => {
-     yU.d(oU, {
-       c: () => KU,
-       b: () => wU
-     });
-     var qU = yU(68),
-       RU = yU(1793),
-       DU = yU(2306),
-       VU = yU(6270),
-       kU = yU(1548);
-     const MU = (0, qU.memo)((function(UU) {
- ... (95 more removed lines; see GitHub link above)
+           const tU = null === (FU = md(UU)) || void 0 === FU ? void 0 : FU.key;
+           return void 0 !== tU && 1 === uU.get(tU) ? tU : null
+         }
+ 
+         function Vd(UU) {
+           const uU = UU.trim();
+           return /^[-+]?\d[\d_]*(?:\.\d+)?$/.test(uU) ? Number(uU.replace(/_/g, "")) : null
+         }
+ 
+         function Dd(UU) {
+           const {
+             name: uU,
+             value: FU,
+             declaredWith: tU,
+             isOwnLine: aU
+           } = UU;
+ ... (19 more added lines; see GitHub link above)
```

#### 368. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20975-L20984` → after: `L9183-L9245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9183-L9245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9183-L9245) · [Before (L20975-L20984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20975-L20984)

```diff
-         }), [wU, PU]), (0, kU.jsxs)("div", {
-           className: "QTETimedClick",
-           ref: yU,
-           style: {
-             ...null !== pU && {
-               "--scale": pU
-             },
-             ...null !== mU && {
-               "--rotation": `${mU}deg`
-             }
+         }
+         const aA = /replace the line `([A-Za-z_$][\w$]*)\s*:[^`]*`/i,
+           gA = /replace the line `(const|let|var)\s+([A-Za-z_$][\w$]*)\s*=[^`]*`/i,
+           pA = /\binside `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)`/i,
+           nA = /replace the line `([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)+)\s*=\s*([^`;]+?)\s*;?\s*`/i,
+           NA = /[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*/g;
+ 
+         function dA(UU, uU) {
+           return UU === uU || uU.startsWith(`${UU}.`)
+         }
+         const AA = /[\u00ad\u061c\u180e\u200b-\u200f\u202a-\u202e\u2060-\u2064\u2066-\u2069\ufeff]/g,
+           oA = /[\u0000-\u001f\u007f-\u009f]/g;
+ 
+         function WA(UU, uU) {
+           const FU = UU.replace(AA, "").replace(oA, " ").replace(/\s+/g, " ").trim();
+           return FU.length > uU ? `${KA(FU,uU-1).trimEnd()}\u2026` : FU
+ ... (47 more added lines; see GitHub link above)
```

#### 369. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L20986-L21081` → after: `L9247-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9247-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9247-L9357) · [Before (L20986-L21081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L20986-L21081)

```diff
-           children: [(0, kU.jsxs)("div", {
-             className: "QTETimedClickCircleContainer",
-             children: [(0, kU.jsxs)("svg", {
-               className: "QTETimedClickCircularProgress",
-               viewBox: "0 0 200 200",
-               children: [(0, kU.jsx)("circle", {
-                 className: "QTETimedClickProgressTrack",
-                 cx: "100",
-                 cy: "100",
-                 r: 90,
-                 fill: "none",
-                 strokeWidth: "12"
-               }), (0, kU.jsx)("circle", {
-                 className: "QTETimedClickProgressArc",
-                 cx: "100",
-                 cy: "100",
- ... (80 more removed lines; see GitHub link above)
+           PA = .15,
+           hA = 100,
+           EA = "Messages my game sends";
+ 
+         function yA(UU) {
+           return UU.map((UU => {
+                   let {
+                     text: uU,
+                     where: FU,
+                     line: tU
+                   } = UU;
+                   return void 0 === tU ? `- ${FU}: ${JSON.stringify(xA(uU,hA))}` : `- ${FU}, current line ${aU=tU,aU.includes("`")?`\`\` ${aU} \`\``: `\`${aU}\``
+                 }
+                 `;var aU}))}const cA=/[<>*/%+]|-\s*[\w(]|[!=]==?/,zA=.2;function JA(UU){return UU>=1e3?Math.round(UU/100)/10+"k":String(UU)}function SA(UU,uU){return UU.length>uU?`
+                 $ {
+                   KA(UU, uU - 2)
+ ... (95 more added lines; see GitHub link above)
```

#### 370. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L21083-L21455` → after: `L9359-L9500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9359-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9359-L9500) · [Before (L21083-L21455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L21083-L21455)

```diff
-                   }]
-                 })
-               })
-             })]
-           })]
-         })
-       }));
-     var pU = yU(734);
-     const mU = (0, qU.memo)((function(UU) {
-         let {
-           initialParameters: oU
-         } = UU;
-         const yU = (0, qU.useRef)(null),
-           RU = oU.label,
-           MU = oU.Wq,
-           {
- ... (357 more removed lines; see GitHub link above)
+                     of uU.slice(aU)) xU(PU);
+                   LU.length > 0 && pU.push("Events in my data, and where my code sends them:", ...ZA(LU, gU("events"), (UU => `- and ${UU} more`)));
+                   const eU = [...dU.keys()].filter((UU => !WU.has(UU) && (!KU || dU.get(UU).some((UU => UU.isLiteralType)))));
+                   if (eU.length > 0) {
+                     const UU = `Events my code already sends that my data doesn't show yet, so they are built already: ${eU.join(", ")}.`;
+                     pU.push(SA(UU, gU("codeOnlyEvents")))
+                   }
+                   if (UU.analyticsHelpers.length > 0 && pU.push(`My code sends events through its own function${1===UU.analyticsHelpers.length?"":"s"} ${UU.analyticsHelpers.join(", ")}.`), pU.push(UU.tracksPlayerPositions ? "My code records where players are, for the heatmaps." : … [truncated]
+                     const uU = `Game callbacks my code defines, with their parameters and what runs them, the largest first: ${UU.callbacks.map((UU=>{const uU=[jA.get(UU.name),UU.chars>0?`${JA(UU.chars)} characters`:void 0].filter((UU=>void 0!==UU)),FU=kA(UU.name,UU.params);retur … [truncated]
+                     pU.push(SA(uU, gU("callbacks")))
+                   } else pU.push("My code defines no game callbacks.");
+                   const bU = null !== (tU = UU.messages) && void 0 !== tU ? tU : [];
+                   let qU = gU("playerText");
+                   if (bU.length > 0) {
+                     const UU = [`${EA} players, with where and its current line if known:`, ...ZA(yA(bU), Math.floor(FU * PA), (UU => `- and ${UU} more`))];
+                     pU.push(...UU), qU -= UU.join("\n").length + 1
+ ... (126 more added lines; see GitHub link above)
```

#### 371. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L21457-L21460` → after: `L9502-L9504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9502-L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9502-L9504) · [Before (L21457-L21460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L21457-L21460)

```diff
-       function NU() {
-         const UU = null !== pU && void 0 !== pU ? pU : "Rested Speed";
-         ZU.gameBridge.send("wakeUp", GU ? UU : null), xU.current = null, yU(!1), lU(null), aU(1), JU(!1), YU(!1)
-       }
+                 function Fo(UU) {
+                   return UU.split(" / ").pop()
+                 }
```

#### 372. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L21462-L22337` → after: `L9506-L9507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9506-L9507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9506-L9507) · [Before (L21462-L22337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L21462-L22337)

```diff
-       function zU() {
-         return !OU && (NU(), !0)
-       }
-       return (0, RU.i)("PlayerPhysicsTypeUpdate", (UU => {
-         UU !== xU.current && (xU.current = UU, UU === VU.n.SLEEPING ? (HU.current || (QU.current = ZU.gameBridge.lookup("cameraZoom", null), HU.current = !0), AU.current = !0, ZU.gameBridge.send("setCameraZoom", 3), yU(!0), aU(function() {
-           for (const UU of ZU.gameBridge.lookup("blocksStandingOn", null)) {
-             if (PU.c.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
-             if (PU.c.woolBeds.includes(UU)) return console.log(`Found woold bed: ${UU}`), 2;
-             if (PU.c.strongBeds.includes(UU)) return console.log(`Found strong bed ${UU}`), 3
-           }
-           return 1
-         }())) : (HU.current = !1, yU(!1), lU(null), aU(1)))
-       })), (0, DU.useEffect)((() => () => {
-         (0, MU.o)(eU)
-       }), []), (0, DU.useEffect)((() => {
-         oU ? (0, MU.r)(eU) : ((0, MU.o)(eU), AU.current && (ZU.gameBridge.send("setCameraZoom", QU.current), AU.current = !1))
- ... (860 more removed lines; see GitHub link above)
+                 function to(UU, uU) {
+                   return /^-?\d+$/.test(uU) ? `${UU} ${uU}` : uU
```

#### 373. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22339-L22411` → after: `L9509-L9513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9509-L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9509-L9513) · [Before (L22339-L22411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L22339-L22411)

```diff
-               })
-             })]
-           })
-         })
-       })
-     }
-   },
-   39634: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => pU
-     });
-     var qU = yU(68),
-       RU = yU(1440),
-       DU = yU(2251),
-       VU = yU(99),
-       kU = yU(21),
- ... (57 more removed lines; see GitHub link above)
+ 
+                 function ao(UU, uU) {
+                   for (const [FU, tU] of Object.entries(UU))
+                     if (FU !== tt)
+                       for (const [UU, aU] of Object.entries(tU)) uU(FU, UU, aU)
```

#### 374. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22413-L22961` → after: `L9515-L9519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9515-L9519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9515-L9519) · [Before (L22413-L22961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L22413-L22961)

```diff
-               }
-             })
-           },
-           children: [(0, PU.jsx)(hU.c, {
-             name: KU ? "check" : sU ? "up-from-bracket" : "copy"
-           }), " ", pU(KU ? "general:copied" : sU ? "worldSocial:share" : "general:copy")]
-         })]
-       })
-     }
-   },
-   39642: (UU, oU, yU) => {
-     yU.d(oU, {
-       b: () => PU,
-       c: () => hU,
-       f: () => TU
-     });
- ... (533 more removed lines; see GitHub link above)
+ 
+                 function go(UU, uU) {
+                   ao(UU, ((UU, FU, tU) => {
+                     for (const [aU, gU] of Object.entries(tU)) uU(UU, FU, aU, gU)
+                   }))
```

#### 375. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22963-L22969` → after: `L9521-L9525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9521-L9525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9521-L9525) · [Before (L22963-L22969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L22963-L22969)

```diff
-                 if (!eU.test(UU)) {
-                   oU.push({
-                     kind: "word",
-                     text: UU,
-                     delayMs: 0
-                   });
-                   continue
+                 const po = Ha, no = 864e5, No = 7, Ao = 6e4, oo = "-", Wo = .05, Ko = 1.95;
+ 
+                 function xo(UU) {
+                   let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+                   return Math.abs(UU - 1) < Wo ? "same" : (uU ? UU > 1 : UU < 1) ? "better" : "worse"
```

#### 376. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L22971-L22982` → after: `L9527-L9532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9527-L9532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9527-L9532) · [Before (L22971-L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L22971-L22982)

```diff
-                 let qU = !0;
-                 for (const RU of null !== (yU = UU.match(lU)) && void 0 !== yU ? yU : []) {
-                   var yU;
-                   const UU = oU.at(-1);
-                   qU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || eU.test(RU) || /[\p{L}\p{N}]/u.test(RU) ? (qU || oU.push({
-                     kind: "space",
-                     text: "\u200b"
-                   }), oU.push({
-                     kind: "word",
-                     text: RU,
-                     delayMs: 0
-                   }), qU = !1) : UU.text += RU
+ 
+                 function Lo(UU) {
+                   let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+                   return null !== UU && void 0 !== UU && Number.isFinite(UU) ? Number(UU.toFixed(uU)).toLocaleString("en-US", {
+                     maximumFractionDigits: uU
+                   }) : oo
```

#### 377. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23602-L23604` → after: `L9535-L9537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9535-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9535-L9537) · [Before (L23602-L23604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L23602-L23604)

```diff
-     function hU() {
-       return (0, RU.f)() ? null : TU
-     }
+                 function eo(UU) {
+                   return null === UU || void 0 === UU ? oo : Lo(UU / Ao, 1)
+                 }
```

#### 378. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23606-L23743` → after: `L9539-L9542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9539-L9542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9539-L9542) · [Before (L23606-L23743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L23606-L23743)

```diff
-     function PU(UU) {
-       return TU = UU, qU.m.MT(nU), () => {
-         TU === UU && (TU = null, qU.m.MT(nU))
-       }
-     }
-   },
-   39850: (UU, oU, yU) => {
-     yU.d(oU, {
-       d: () => Vy,
-       g: () => Dy
-     });
-     var qU = yU(3363),
-       RU = yU(734),
-       DU = yU(2861),
-       VU = yU(2898),
-       kU = yU.n(VU);
- ... (122 more removed lines; see GitHub link above)
+                 function bo(UU) {
+                   let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+                   return null !== UU && void 0 !== UU && Number.isFinite(UU) ? `${Lo(UU,uU)}%` : oo
+                 }
```

#### 379. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L23745-L24420` → after: `L9544-L9570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9544-L9570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9544-L9570) · [Before (L23745-L24420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L23745-L24420)

```diff
-     function IU(UU, oU) {
-       return {
-         type: "record",
-         name: UU,
-         fields: [{
-           name: "x",
-           type: oU
-         }]
-       }
-     }
-     const BU = {
-         type: "array",
-         items: {
-           type: "record",
-           name: "OtherEntityDeltaEntry",
-           fields: [{
- ... (660 more removed lines; see GitHub link above)
+                 function qo(UU, uU) {
+                   if (null === UU || null === uU || 0 === uU) return oo;
+                   const FU = Math.round((UU - uU) / uU * 100);
+                   return `${FU>0?"+":""}${FU}%`
+                 }
+                 const Co = {
+                   plain: {
+                     more: "above the median",
+                     less: "below the median"
+                   },
+                   sessionTime: {
+                     more: "longer than the median",
+                     less: "shorter than the median",
+                     note: "time, not players"
+                   },
+                   playsPerPlayer: {
+ ... (11 more added lines; see GitHub link above)
```

#### 380. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24422-L24424` → after: `L9572-L31688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR9572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L9572-L31688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L9572-L31688) · [Before (L24422-L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24422-L24424)

```diff
-               }
-               return VU > -ho[1] && qU.push((RU | VU << DU) & ho[3]), Po(qU)
-             }
+                 };
+ 
+                 function vo(UU, uU) {
+                   let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Co.plain;
+                   if (null === UU || void 0 === UU || null === uU || void 0 === uU || 0 === uU) return oo;
+                   const tU = UU / uU;
+                   if ("same" === xo(tU)) return "about the same";
+                   const aU = void 0 === FU.note ? "" : ` (${FU.note})`;
+                   if (tU >= Ko) return `better, ${Lo(tU,tU<10?1:0)} times the median${aU}`;
+                   const gU = Math.round(100 * Math.abs(tU - 1));
+                   return tU > 1 ? `better, ${gU}% ${FU.more}${aU}` : `worse, ${gU}% ${FU.less}${aU}`
+                 }
+ 
+                 function io(UU) {
+                   const uU = Math.round(UU);
+                   return 50 === uU ? ", half" : uU >= 33 && uU < 50 ? ", under half" : ""
+ ... (22101 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24426-L24428` → after: `L31690-L31693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31690-L31693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31690-L31693) · [Before (L24426-L24428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24426-L24428)

```diff
-             function DU(UU) {
-               return typeof no[UU] === ho[5] ? no[UU] = RU(To[UU]) : no[UU]
-             }
+                             function gU(UU) {
+                               return UU.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+                             }
+                             const pU = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${tU.source}`, "g");
```

#### 382. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24430-L24493` → after: `L31695-L31697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31695-L31697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31695-L31697) · [Before (L24430-L24493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24430-L24493)

```diff
-             function VU() {
-               const UU = require("path"),
-                 {
-                   version: oU
-                 } = require("../../package"),
-                 {
-                   version: yU
-                 } = require("@redacted/enterprise-plugin/package"),
-                 {
-                   version: qU
-                 } = require("@redacted/components/package"),
-                 {
-                   sdkVersion: RU
-                 } = require("@redacted/enterprise-plugin");
-               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), UU.resolve(__dirname, DU(102) + function(UU) {
-                 return typeof no[UU] === ho[5] ? no[UU] = function(UU) {
- ... (48 more removed lines; see GitHub link above)
+                             function nU(UU, uU) {
+                               return 2 === UU.length ? uU.replace(/^ (.*) $/, "$1") : uU
+                             }
```

#### 383. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24495-L24536` → after: `L31699-L31701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31699-L31701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31699-L31701) · [Before (L24495-L24536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24495-L24536)

```diff
-           function oU(UU) {
-             switch (((UU & ho[19]) !== ho[0]) * ho[1] + (UU < ho[0]) * ho[20]) {
-               case ho[0]:
-                 return [UU % ho[19], Math.trunc(UU / ho[21])];
-               case ho[1]:
-                 return [UU % ho[19] - ho[19], Math.trunc(UU / ho[21]) + ho[1]];
-               case ho[20]:
-                 return [((UU + ho[19]) % ho[19] + ho[19]) % ho[19], Math.round(UU / ho[21])];
-               case ho[17]:
-                 return [UU % ho[19], Math.trunc(UU / ho[21])]
-             }
-           }
-           let yU = UU([ho[20], ho[22]]),
-             qU = UU([ho[1], ho[20]]),
-             RU = yU + qU,
-             DU = RU - qU,
- ... (26 more removed lines; see GitHub link above)
+                             function NU(UU) {
+                               return "" === UU.trim()
+                             }
```

#### 384. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24538-L24563` → after: `L31703-L31734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31703-L31734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31703-L31734) · [Before (L24538-L24563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24538-L24563)

```diff
-           function mU(UU) {
-             return typeof no[UU] === ho[5] ? no[UU] = pU(To[UU]) : no[UU]
-           }
-           mo(ZU[ho[10]] = PU, nU[kU(ho[23])](ZU));
-           for (let wU = ho[0]; wU < ho[29]; wU++) mo(DU(nU, ho[0], ho[22], ho[2], ho[10]), DU(nU, ho[1], ho[30], ho[32], ho[15]), DU(nU, ho[20], ho[7], ho[29], ho[16]), DU(nU, ho[17], ho[9], ho[31], ho[27]), DU(nU, ho[0], ho[30], ho[29], ho[27]), DU(nU, ho[1], ho[7], ho[31], ho[1 … [truncated]
-           for (let KU = ho[0]; KU < oU; KU++) {
-             kU(114), nU[KU] += ZU[KU]
-           }
-           const CU = Math[mU(115)](oU * ho[22], VU[mU(116)] - hU);
-           for (let FU = ho[0]; FU < CU; FU++) {
-             function eU(UU) {
-               var oU, yU, qU, RU, DU, VU, kU;
-               for (mo(oU = "" + (UU || ""), yU = oU.length, qU = [], RU = ho[0], DU = ho[0], VU = -ho[1]), kU = ho[0]; kU < yU; kU++) {
-                 var MU = 'TtjHgGWa8|{sez=~ZhP,1Bm5DR#}]%cVAy)@^dI7rFb4EM9n>X(pY[_iQ6u"2qLlkv!Ox.CoKfSU&;J$?`*30w/+<:N'.indexOf(oU[kU]);
-                 if (MU !== -ho[1])
-                   if (VU < ho[0]) VU = MU;
- ... (10 more removed lines; see GitHub link above)
+                             function dU(UU) {
+                               const uU = [];
+                               for (const FU of UU.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) uU.length > 0 && uU[uU.length - 1].endsWith("\\") ? uU[uU.length - 1] += `|${FU}` : uU.push(FU);
+                               return uU.map((UU => UU.trim().replaceAll("\\|", "|")))
+                             }
+                             const AU = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;
+ 
+                             function oU(UU) {
+                               const uU = [],
+                                 FU = [{
+                                   indent: -1,
+                                   items: uU
+                                 }];
+                               let tU = null;
+                               for (const aU of UU) {
+                                 const UU = aU.match(AU);
+ ... (16 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24565-L24658` → after: `L31736-L31813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31736-L31813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31736-L31813) · [Before (L24565-L24658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24565-L24658)

```diff
-             function lU(UU) {
-               return typeof no[UU] === ho[5] ? no[UU] = eU(To[UU]) : no[UU]
-             }
-             lU(117), VU[hU + FU] ^= TU[FU]
-           }
-         }
-       }
-     })();
-     const Ko = [1, "b", 0, "h", 3, 9, 65, "e", "f", 4, 8, 255, "length", "c", "d", "undefined", void 0, 94, 63, 6, "fromCodePoint", 7, 12, "push", "a", "i", "g", 91, 8191, 88, 13, 14, 232, 5, 240, 99, 27, 142, 200, null, 57, 2, 82, 177, 62, 112, 104, 70, 38, 45, 249, 73, 216, 125 … [truncated]
- 
-     function Fo(...UU) {
-       return UU[Ko[12]] = Ko[0], typeof ny !== Ko[15] && ny ? (new ny).decode(new Ty(UU[Ko[2]])) : typeof hy !== Ko[15] && hy ? hy.from(UU[Ko[2]]).toString("utf-8") : my(UU[Ko[2]])
-     }
- 
-     function eo() {}
- 
- ... (78 more removed lines; see GitHub link above)
+                             function WU(UU) {
+                               const uU = UU.replace(/\r\n/g, "\n").split("\n"),
+                                 FU = [];
+                               let tU = 0;
+                               for (; tU < uU.length;) {
+                                 const UU = uU[tU];
+                                 if (NU(UU)) {
+                                   tU++;
+                                   continue
+                                 }
+                                 const aU = UU.match(/^\s*```\s*(\w*)\s*$/);
+                                 if (aU) {
+                                   const UU = [];
+                                   for (tU++; tU < uU.length && !/^\s*```\s*$/.test(uU[tU]);) UU.push(uU[tU]), tU++;
+                                   tU++, FU.push({
+                                     kind: "code",
+ ... (62 more added lines; see GitHub link above)
```

#### 386. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24660-L24758` → after: `L31815-L31856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31815-L31856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31815-L31856) · [Before (L24660-L24758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24660-L24758)

```diff
-             function RU(...UU) {
-               return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = yU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-             }
-             throw new Error(RU(109) + RU(110) + RU(Ko[98]) + RU(Ko[45]) + " v" + UU[Ko[2]])
-           }
-           return [Ko[2], Ko[0], Ko[41], Ko[4], Ko[9], Ko[33], Ko[19], Ko[21]].map(((...UU) => {
-             function yU(...UU) {
-               return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = function(...UU) {
-                 for (so(UU[Ko[12]] = Ko[0], UU[Ko[48]] = 'R:("0;u!1)_~|x+w,*6]@#9^/3z&cnXE{OrdPQbTW8%<DMkFmV$jA.5spB47oaNKJ}2lLY>[GieIfS?ZvyhqgtUC=H`', UU[Ko[1]] = "" + (UU[Ko[2]] || ""), UU[Ko[46]] = UU[Ko[1]].length, UU[Ko[14]] = [], UU[Ko[33]] = Ko[2], UU[Ko[8]] = Ko[2], UU[Ko … [truncated]
-                   if (UU[Ko[5]] = UU[Ko[48]].indexOf(UU[Ko[1]][UU[-Ko[47]]]), UU[Ko[5]] !== -Ko[0])
-                     if (UU[Ko[26]] < Ko[2]) UU[Ko[26]] = UU[Ko[5]];
-                     else {
-                       so(UU[Ko[26]] += UU[Ko[5]] * Ko[27], UU[Ko[33]] |= UU[Ko[26]] << UU[Ko[8]], UU[Ko[8]] += (UU[Ko[26]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
-                       do {
-                         so(UU[Ko[14]].push(UU[Ko[33]] & Ko[11]), UU[Ko[33]] >>= Ko[10], UU[Ko[8]] -= Ko[10])
-                       } while (UU[Ko[8]] > Ko[21]);
- ... (83 more removed lines; see GitHub link above)
+                             function KU(UU) {
+                               let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+                               const FU = WU(UU);
+                               let tU = "";
+                               const aU = [],
+                                 gU = [],
+                                 pU = new Map;
+                               for (const dU of FU) {
+                                 if ("heading" === dU.kind) {
+                                   var nU;
+                                   const UU = (null !== (nU = pU.get(dU.anchor)) && void 0 !== nU ? nU : 0) + 1;
+                                   pU.set(dU.anchor, UU), UU > 1 && (dU.anchor = `${dU.anchor}-${UU}`)
+                                 }
+                                 if ("heading" === dU.kind && 1 === dU.level && !tU) {
+                                   tU = dU.text;
+                                   continue
+ ... (26 more added lines; see GitHub link above)
```

#### 387. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24760-L24762` → after: `L31858-L31866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31858-L31866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31858-L31866) · [Before (L24760-L24762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24760-L24762)

```diff
-           function kU(...UU) {
-             return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = VU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-           }
+                             function xU(UU) {
+                               return [{
+                                 heading: null,
+                                 blocks: UU.intro
+                               }, ...UU.sections.map((UU => ({
+                                 heading: UU.heading,
+                                 blocks: UU.blocks
+                               })))]
+                             }
```

#### 388. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24764-L24786` → after: `L31868-L31870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31868-L31870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31868-L31870) · [Before (L24764-L24786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24764-L24786)

```diff
-           function MU(...UU) {
-             UU[Ko[12]] = Ko[2]
-           }
-           throw kU(Ko[53]) in eo && MU(), new Error(yU)
-         }
-         const qU = new Uint8Array(UU[Ko[0]][oU(Ko[72])](Zo));
-         Mo(RU(UU[Ko[2]]), UU[Ko[0]][oU(Ko[72])](Ko[2], Zo), Ko[0], qU);
-         const DU = new(Ro[Ko[7]][oU(Ko[73]) + Ko[7]])({
-           [oU(Ko[74])]: Ko[75]
-         });
-         if (DU[oU(Ko[76])](qU), DU[oU(130)] || !DU[oU(131)]) {
-           function ZU(...UU) {
-             for (so(UU[Ko[12]] = Ko[0], UU[Ko[0]] = 'xFpVP1Df`R_LsQ}lCb*O$Ht7?n!)KBT68[5kd=@#,v9(u2roAeUYS:4%&Zwh"]j{0|zgJ~/m.WaE3qG<MI+ci>^NX;y', UU[Ko[1]] = "" + (UU[Ko[2]] || ""), UU[Ko[13]] = UU[Ko[1]].length, UU[Ko[14]] = [], UU[Ko[7]] = Ko[2], UU[Ko[8]] = Ko[2], UU[Ko[21]]  … [truncated]
-               if (UU[Ko[25]] = UU[Ko[0]].indexOf(UU[Ko[1]][UU[Ko[3]]]), UU[Ko[25]] !== -Ko[0])
-                 if (UU[Ko[21]] < Ko[2]) UU[Ko[21]] = UU[Ko[25]];
-                 else {
- ... (7 more removed lines; see GitHub link above)
+                             function LU(UU) {
+                               return UU.flatMap((UU => "code" === UU.kind ? [UU] : "quote" === UU.kind ? LU(UU.blocks) : []))
+                             }
```

#### 389. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24788-L24790` → after: `L31872-L31903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31872-L31903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31872-L31903) · [Before (L24788-L24790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24788-L24790)

```diff
-           function nU(...UU) {
-             return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = ZU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-           }
+                             function eU(UU) {
+                               switch (UU.kind) {
+                                 case "heading":
+                                 case "paragraph":
+                                   return UU.text;
+                                 case "code":
+                                   return UU.code;
+                                 case "table":
+                                   return [UU.header, ...UU.rows].map((UU => UU.join(" "))).join(" ");
+                                 case "list": {
+                                   const uU = UU => UU.map((UU => `${UU.text} ${uU(UU.children)}`)).join(" ");
+                                   return uU(UU.items)
+                                 }
+                                 case "quote":
+                                   return UU.blocks.map(eU).join(" ");
+                                 case "rule":
+ ... (16 more added lines; see GitHub link above)
```

#### 390. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24792-L24827` → after: `L31905-L31907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31905-L31907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31905-L31907) · [Before (L24792-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24792-L24827)

```diff
-           function TU(...UU) {
-             function oU(...UU) {
-               return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = function(...UU) {
-                 for (so(UU[Ko[12]] = Ko[0], UU[Ko[78]] = '5YKkNHT#L/;x)q<ef$&t{0SDPu*Co+?@BgU~iMOR3>(A`zW4Zsv826b%!d1n}9Q"Ij7awE,y|.^c[_mFGr]pXhV:=Jl', UU[Ko[41]] = "" + (UU[Ko[2]] || ""), UU[Ko[77]] = UU[Ko[41]].length, UU[Ko[9]] = [], UU[Ko[76]] = Ko[2], UU[Ko[19]] = Ko[2], UU[ … [truncated]
-                   if (UU[Ko[25]] = UU[Ko[78]].indexOf(UU[Ko[41]][UU[Ko[10]]]), UU[Ko[25]] !== -Ko[0])
-                     if (UU[Ko[21]] < Ko[2]) UU[Ko[21]] = UU[Ko[25]];
-                     else {
-                       so(UU[Ko[21]] += UU[Ko[25]] * Ko[27], UU[Ko[76]] |= UU[Ko[21]] << UU[Ko[19]], UU[Ko[19]] += (UU[Ko[21]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
-                       do {
-                         so(UU[Ko[9]].push(UU[Ko[76]] & Ko[11]), UU[Ko[76]] >>= Ko[10], UU[Ko[19]] -= Ko[10])
-                       } while (UU[Ko[19]] > Ko[21]);
-                       UU[Ko[21]] = -Ko[0]
-                     } return UU[Ko[21]] > -Ko[0] && UU[Ko[9]].push((UU[Ko[76]] | UU[Ko[21]] << UU[Ko[19]]) & Ko[11]), Fo(UU[Ko[9]])
-               }(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-             }
-             UU[Ko[12]] = Ko[2],
- ... (20 more removed lines; see GitHub link above)
+                             function gU(UU) {
+                               return UU.slice(tU.length)
+                             }
```

#### 391. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24829-L24834` → after: `L31909-L31911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31909-L31911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31909-L31911) · [Before (L24829-L24834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24829-L24834)

```diff
-                     function yU(...UU) {
-                       return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = oU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-                     }
-                     throw Error(nU(Ko[57]) + yU(134) + yU(135) + UU[Ko[2]].toString(Ko[86]).toUpperCase() + (yU(136) + yU(137) + yU(138) + yU(Ko[100])))
-                   }
-                 }
+                             function pU(UU) {
+                               return UU.startsWith(aU("game-server-"))
+                             }
```

#### 392. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24836-L24838` → after: `L31913-L31941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31913-L31941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31913-L31941) · [Before (L24836-L24838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24836-L24838)

```diff
-                 function qU(...oU) {
-                   return oU[Ko[12]] = Ko[41], UU[Ko[0]](oU[Ko[2]] >> oU[Ko[0]] & Ko[18] | Ko[74])
-                 }
+                             function nU(UU) {
+                               return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
+                             }
+                             const NU = "ipv6_unsupported"
+                           }, 8139: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               b: () => oU,
+                               c: () => aU,
+                               d: () => WU
+                             });
+                             var tU = FU(8141);
+ 
+                             function aU(UU, uU) {
+                               return UU && uU === tU.o.DEFAULT
+                             }
+                             const gU = 150,
+ ... (13 more added lines; see GitHub link above)
```

#### 393. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24840-L24842` → after: `L31943-L31972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31943-L31972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31943-L31972) · [Before (L24840-L24842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24840-L24842)

```diff
-                 function RU(...oU) {
-                   return oU[Ko[12]] = Ko[0], (4294967168 & oU[Ko[2]]) == Ko[2] ? UU[Ko[0]](oU[Ko[2]]) : (oU[-Ko[84]] = "", (4294965248 & oU[Ko[2]]) == Ko[2] ? oU[-Ko[84]] = UU[Ko[0]](oU[Ko[2]] >> Ko[19] & Ko[87] | Ko[66]) : (4294901760 & oU[Ko[2]]) == Ko[2] ? so(yU(oU[Ko[2]]), oU … [truncated]
-                 }
+                             function WU(UU, uU, FU, tU) {
+                               let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1;
+                               UU.ft = uU ? Math.min(UU.ft + pU / gU * aU, pU) : 0, 0 === FU ? UU.lt = 0 : tU ? UU.lt = aU : UU.lt += aU;
+                               const oU = Math.min(UU.lt, gU) / gU,
+                                 WU = (nU + oU * NU) * FU;
+                               return UU.yVelocity *= Math.pow(dU, aU), Math.abs(UU.yVelocity) < AU && (UU.yVelocity = 0), WU
+                             }
+                           }, 6497: (UU, uU, FU) => {
+                             function tU(UU) {
+                               return {
+                                 notAfter: UU
+                               }
+                             }
+                             FU.d(uU, {
+                               A: () => oU,
+                               c: () => NU,
+ ... (14 more added lines; see GitHub link above)
```

#### 394. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24844-L24857` → after: `L31974-L31976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31974-L31976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31974-L31976) · [Before (L24844-L24857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24844-L24857)

```diff
-                 function DU(...oU) {
-                   if (oU[Ko[12]] = Ko[2], UU[-Ko[91]] >= UU[Ko[13]]) {
-                     function yU(...UU) {
-                       for (so(UU[Ko[12]] = Ko[0], UU[Ko[0]] = 'z15u_~^alk9|QvLb{/7nBd(OqM)yi#T@H?[<S"G%+Ztg8fR,3.4;s=Y`PU6DIh:$JAc!}Wr]X*CEVwjxp&om0F>KN2e', UU[Ko[92]] = "" + (UU[Ko[2]] || ""), UU[Ko[4]] = UU[Ko[92]].length, UU[Ko[9]] = [], UU[Ko[33]] = Ko[2], UU[Ko[8]] = Ko[2],  … [truncated]
-                         if (UU[Ko[25]] = UU[Ko[0]].indexOf(UU[Ko[92]][UU[Ko[3]]]), UU[Ko[25]] !== -Ko[0])
-                           if (UU[Ko[21]] < Ko[2]) UU[Ko[21]] = UU[Ko[25]];
-                           else {
-                             so(UU[Ko[21]] += UU[Ko[25]] * Ko[27], UU[Ko[33]] |= UU[Ko[21]] << UU[Ko[8]], UU[Ko[8]] += (UU[Ko[21]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
-                             do {
-                               so(UU[Ko[9]].push(UU[Ko[33]] & Ko[11]), UU[Ko[33]] >>= Ko[10], UU[Ko[8]] -= Ko[10])
-                             } while (UU[Ko[8]] > Ko[21]);
-                             UU[Ko[21]] = -Ko[0]
-                           } return UU[Ko[21]] > -Ko[0] && UU[Ko[9]].push((UU[Ko[33]] | UU[Ko[21]] << UU[Ko[8]]) & Ko[11]), Fo(UU[Ko[9]])
-                     }
+                             function nU(UU) {
+                               return uU => !UU.test(uU.input.slice(0, uU.index))
+                             }
```

#### 395. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24859-L24894` → after: `L31978-L31980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31978-L31980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31978-L31980) · [Before (L24859-L24894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24859-L24894)

```diff
-                     function qU(...UU) {
-                       return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = yU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-                     }
-                     throw Error(qU(140))
-                   }
-                   if (so(oU[Ko[24]] = UU[Ko[14]][UU[-Ko[91]]] & Ko[11], UU[-Ko[91]]++), (oU[Ko[24]] & Ko[66]) == Ko[74]) return oU[Ko[24]] & Ko[18];
-                   throw Error(function(...UU) {
-                     return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = function(...UU) {
-                       for (so(UU[Ko[12]] = Ko[0], UU[Ko[24]] = 'D!H2Jh1`.,/kx5(6u;C_W$v&w?eI8+nZPbRyN]Sof|jK4F~lg3@[U7OT:#^Q>*q9z%Etip0Lc)Bd}{am<AG=s"rVMXY', UU[Ko[1]] = "" + (UU[Ko[2]] || ""), UU[Ko[78]] = UU[Ko[1]].length, UU[Ko[9]] = [], UU[Ko[33]] = Ko[2], UU[Ko[19]] = Ko[2], … [truncated]
-                         if (UU[Ko[25]] = UU[Ko[24]].indexOf(UU[Ko[1]][UU[-Ko[90]]]), UU[Ko[25]] !== -Ko[0])
-                           if (UU[Ko[26]] < Ko[2]) UU[Ko[26]] = UU[Ko[25]];
-                           else {
-                             so(UU[Ko[26]] += UU[Ko[25]] * Ko[27], UU[Ko[33]] |= UU[Ko[26]] << UU[Ko[19]], UU[Ko[19]] += (UU[Ko[26]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
-                             do {
-                               so(UU[Ko[9]].push(UU[Ko[33]] & Ko[11]), UU[Ko[33]] >>= Ko[10], UU[Ko[19]] -= Ko[10])
-                             } while (UU[Ko[19]] > Ko[21]);
- ... (20 more removed lines; see GitHub link above)
+                             function NU(UU, uU) {
+                               return UU.index > 0 && new RegExp(`[${uU}]`).test(UU.input[UU.index - 1])
+                             }
```

#### 396. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24896-L24917` → after: `L31982-L32014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR31982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L31982-L32014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L31982-L32014) · [Before (L24896-L24917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24896-L24917)

```diff
-                     function RU(...UU) {
-                       return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = qU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-                     }
-                     throw Error(RU(Ko[37]))
-                   }
-                   if (UU[-Ko[91]] == UU[Ko[13]]) return Ko[55];
-                   if (so(oU[Ko[93]] = UU[Ko[14]][UU[-Ko[91]]] & Ko[11], UU[-Ko[91]]++), (oU[Ko[93]] & Ko[74]) == Ko[2]) return oU[Ko[93]];
-                   if ((oU[Ko[93]] & Ko[91]) == Ko[66]) {
-                     if (so(oU[Ko[7]] = DU(), oU[Ko[3]] = (oU[Ko[93]] & Ko[87]) << Ko[19] | oU[Ko[7]]), oU[Ko[3]] >= Ko[74]) return oU[Ko[3]];
-                     {
-                       function VU(...UU) {
-                         for (so(UU[Ko[12]] = Ko[0], UU[Ko[0]] = 'nFS)i[D5rxqzowC6yTMvm9bQBXL+OIp:K&h`]dNuk}a!fJ.lReG^E|37Pjcs=tZ1>8HYWU$?Ag{0#"2*%;<,_/~4@(V', UU[Ko[1]] = "" + (UU[Ko[2]] || ""), UU[Ko[13]] = UU[Ko[1]].length, UU[Ko[41]] = [], UU[Ko[7]] = Ko[2], UU[Ko[8]] = Ko[2], … [truncated]
-                           if (UU[Ko[25]] = UU[Ko[0]].indexOf(UU[Ko[1]][UU[Ko[3]]]), UU[Ko[25]] !== -Ko[0])
-                             if (UU[Ko[26]] < Ko[2]) UU[Ko[26]] = UU[Ko[25]];
-                             else {
-                               so(UU[Ko[26]] += UU[Ko[25]] * Ko[27], UU[Ko[7]] |= UU[Ko[26]] << UU[Ko[8]], UU[Ko[8]] += (UU[Ko[26]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
- ... (6 more removed lines; see GitHub link above)
+                             function dU(UU, uU, FU) {
+                               return function(UU) {
+                                 return void 0 !== UU && "function" !== typeof UU
+                               }(FU) ? function(UU, uU, FU) {
+                                 const tU = uU.flags.replace(/[gy]/g, ""),
+                                   aU = new RegExp(`[^${FU}](?:${uU.source})`, `${tU}g`),
+                                   gU = [],
+                                   pU = FU => {
+                                     const tU = FU.index + FU[0].length;
+                                     return ("" === FU[0] ? WU(UU, uU, tU) : tU) - 1
+                                   },
+                                   nU = new RegExp(`(?:${uU.source})`, `${tU}y`).exec(UU);
+                                 if (nU) {
+                                   if (gU.push(nU), !uU.global) return gU;
+                                   aU.lastIndex = pU(nU)
+                                 }
+ ... (17 more added lines; see GitHub link above)
```

#### 397. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24919-L24939` → after: `L32016-L32021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32016-L32021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32016-L32021) · [Before (L24919-L24939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24919-L24939)

```diff
-                       function kU(...UU) {
-                         return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = VU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-                       }
-                       throw Error(kU(143))
-                     }
-                   }
-                   if ((oU[Ko[93]] & Ko[34]) == Ko[91]) {
-                     if (so(oU[Ko[7]] = DU(), oU[Ko[68]] = DU(), oU[Ko[3]] = (oU[Ko[93]] & Ko[88]) << Ko[22] | oU[Ko[7]] << Ko[19] | oU[Ko[68]]), oU[Ko[3]] >= 2048) return yU(oU[Ko[3]]), oU[Ko[3]];
-                     {
-                       function MU(...UU) {
-                         for (so(UU[Ko[12]] = Ko[0], UU[Ko[101]] = 'OoCimVcQKeakSLA:,r1W+yf[_<7&BE{?jDIFZ.p"#(nR;$tl]`bNzGxdq6*PMTh}J2sXgH4U9u0%@~)^/=!v>8w53|Y', UU[Ko[99]] = "" + (UU[Ko[2]] || ""), UU[Ko[98]] = UU[Ko[99]].length, UU[-Ko[100]] = [], UU[Ko[7]] = Ko[2], UU[Ko[8]] =  … [truncated]
-                           if (UU[Ko[102]] = UU[Ko[101]].indexOf(UU[Ko[99]][UU[Ko[3]]]), UU[Ko[102]] !== -Ko[0])
-                             if (UU[-Ko[103]] < Ko[2]) UU[-Ko[103]] = UU[Ko[102]];
-                             else {
-                               so(UU[-Ko[103]] += UU[Ko[102]] * Ko[27], UU[Ko[7]] |= UU[-Ko[103]] << UU[Ko[8]], UU[Ko[8]] += (UU[-Ko[103]] & Ko[28]) > Ko[29] ? Ko[30] : Ko[31]);
-                               do {
- ... (5 more removed lines; see GitHub link above)
+                             function AU(UU, uU, FU, tU) {
+                               let aU = "",
+                                 gU = 0;
+                               for (const pU of dU(UU, uU, FU)) aU += UU.slice(gU, pU.index) + tU(pU), gU = pU.index + pU[0].length;
+                               return aU + UU.slice(gU)
+                             }
```

#### 398. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L24941-L25042` → after: `L32023-L32028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32023-L32028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32023-L32028) · [Before (L24941-L25042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L24941-L25042)

```diff
-                       function ZU(...UU) {
-                         return UU[Ko[12]] = Ko[0], typeof Co[UU[Ko[2]]] === Ko[15] ? Co[UU[Ko[2]]] = MU(wo[UU[Ko[2]]]) : Co[UU[Ko[2]]]
-                       }
-                       throw Error(ZU(144))
-                     }
-                   }
-                   if ((248 & oU[Ko[93]]) == Ko[34] && (so(oU[Ko[7]] = DU(), oU[Ko[68]] = DU(), oU[Ko[26]] = DU(), oU[Ko[3]] = (oU[Ko[93]] & Ko[21]) << Ko[89] | oU[Ko[7]] << Ko[22] | oU[Ko[68]] << Ko[19] | oU[Ko[26]]), oU[Ko[3]] >= Ko[81] && oU[Ko[3]] <= 1114111)) return oU[Ko[3]] … [truncated]
-                   throw Error(nU(Ko[96]))
-                 }
-                 so(UU[Ko[12]] = Ko[0], UU[Ko[0]] = String.fromCharCode), so(UU[Ko[14]] = Ko[16], UU[Ko[13]] = Ko[16], UU[-Ko[91]] = Ko[16]), so(UU[Ko[2]].version = nU(146), UU[Ko[2]].encode = function(...UU) {
-                   for (so(UU[Ko[12]] = Ko[0], UU[Ko[0]] = oU(UU[Ko[2]]), UU[-Ko[27]] = UU[Ko[0]].length, UU[Ko[13]] = -Ko[0], UU[Ko[9]] = Ko[16], UU[Ko[7]] = ""); ++UU[Ko[13]] < UU[-Ko[27]];) so(UU[Ko[9]] = UU[Ko[0]][UU[Ko[13]]], UU[Ko[7]] += RU(UU[Ko[9]]));
-                   return UU[Ko[7]]
-                 }, UU[Ko[2]].decode = function(...yU) {
-                   for (so(yU[Ko[12]] = Ko[0], UU[Ko[14]] = oU(yU[Ko[2]]), UU[Ko[13]] = UU[Ko[14]].length, UU[-Ko[91]] = Ko[2], yU[Ko[24]] = [], yU[Ko[1]] = Ko[16]);
-                     (yU[Ko[1]] = VU()) !== Ko[55];) yU[Ko[24]].push(yU[Ko[1]]);
-                   return function(...oU) {
- ... (86 more removed lines; see GitHub link above)
+                             function oU(UU, uU, FU) {
+                               const tU = [];
+                               let aU = 0;
+                               for (const gU of dU(UU, uU, FU)) tU.push(UU.slice(aU, gU.index)), aU = gU.index + gU[0].length;
+                               return [...tU, UU.slice(aU)]
+                             }
```

#### 399. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25044-L25101` → after: `L32030-L32050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32030-L32050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32030-L32050) · [Before (L25044-L25101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25044-L25101)

```diff
-         function RU(UU, oU) {
-           const yU = buildCharMap(UU),
-             qU = buildCharMap(oU);
-           for (let RU in yU)
-             if (yU[RU] !== qU[RU]) return Go[35];
-           return Object.keys(yU).length !== Object.keys(qU).length ? Go[35] : Go[51]
-         }
- 
-         function DU(...UU) {
-           UU[Go[13]] = Go[2];
-           return VU(UU[Go[1]]) !== 1 / 0
-         }
- 
-         function VU(...UU) {
-           if (UU[Go[13]] = Go[2], !UU[Go[1]]) return -Go[2];
-           const oU = VU(UU[Go[1]].left),
- ... (42 more removed lines; see GitHub link above)
+                             function WU(UU, uU, FU) {
+                               var tU;
+                               return FU + (uU.unicode && (null !== (tU = UU.codePointAt(FU)) && void 0 !== tU ? tU : 0) > 65535 ? 2 : 1)
+                             }
+                           }, 8186: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               e: () => tU,
+                               f: () => gU,
+                               h: () => aU,
+                               i: () => pU,
+                               j: () => NU,
+                               l: () => nU
+                             });
+                             const tU = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
+                               aU = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
+                               gU = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
+ ... (5 more added lines; see GitHub link above)
```

#### 400. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25103-L25121` → after: `L32052-L32075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32052-L32075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32052-L32075) · [Before (L25103-L25121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25103-L25121)

```diff
-           function ZU(...UU) {
-             return UU[Go[13]] = Go[2], typeof Oo[UU[Go[1]]] === Go[17] ? Oo[UU[Go[1]]] = MU(Jo[UU[Go[1]]]) : Oo[UU[Go[1]]]
-           }
-           return {
-             [ZU(118) + ZU(119)]: Go[35],
-             [Go[52]]: qU
-           }
-         }
-         const RU = yU[oU(120)](Go[43]),
-           VU = Do(qU) ? ko(qU, RU) : RU,
-           kU = DU[Go[39]][oU(Go[48])](VU[oU(Go[28])], VU[oU(Go[49]) + oU(Go[50])], VU[oU(Go[40]) + oU(Go[41])]);
-         return {
-           [oU(121) + oU(122)]: Go[51],
-           [Go[52]]: qU,
-           [oU(123) + oU(124)]: kU
-         }
- ... (3 more removed lines; see GitHub link above)
+                             function NU(UU, uU) {
+                               return nU(uU) > nU(UU) ? uU : UU
+                             }
+                           }, 8195: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               d: () => tU,
+                               g: () => gU,
+                               j: () => nU,
+                               m: () => dU
+                             });
+                             const tU = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((UU => `Key${UU}`)), ...Array.from({
+                                 length: 10
+                               }, ((UU, uU) => `Digit${uU}`)), ...Array.from({
+                                 length: 12
+                               }, ((UU, uU) => `F${uU+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown … [truncated]
+                                 length: 10
+ ... (8 more added lines; see GitHub link above)
```

#### 401. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25123-L25125` → after: `L32077-L32080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32077-L32080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32077-L32080) · [Before (L25123-L25125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25123-L25125)

```diff
-     function bo(UU) {
-       return DU.ZT.from(Uint8Array.from(UU))
-     }
+                             function nU(UU) {
+                               return /^Key[A-Z]$/.test(UU) ? "letter" : /^(Digit|Numpad)\d$/.test(UU) ? "digit" : pU.has(UU) ? "symbol" : null
+                             }
+                             const NU = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 402. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L25127-L25129` → after: `L32082-L32177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR32082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4eb33dfebedf7a80eda129788e912836137bb3e3...build/bloxd.io/gn1nl.b9ab5dee#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L32082-L32177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/gn1nl.b9ab5dee/bundles/bloxd.io/chunks/js/110.js#L32082-L32177) · [Before (L25127-L25129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4eb33dfebedf7a80eda129788e912836137bb3e3/bundles/bloxd.io/chunks/js/110.js#L25127-L25129)

```diff
-     function xo(UU) {
-       return Array.from(UU)
-     }
+                             function dU(UU) {
+                               return 1 << NU.indexOf(UU)
+                             }
+                           }, 6686: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               d: () => aU,
+                               f: () => tU,
+                               i: () => gU
+                             });
+                             const tU = "/index/studio/replay-segment-urls",
+                               aU = 20,
+                               gU = 50
+                           }, 8188: (UU, uU, FU) => {
+                             FU.d(uU, {
+                               e: () => EU,
+                               g: () => yU
+ ... (80 more added lines; see GitHub link above)
```
